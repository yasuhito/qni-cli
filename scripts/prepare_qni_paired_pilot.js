// Offline plan preparation only. This file has no model/auth/dispatch path.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict"),
  { execFileSync } = require("node:child_process");
const ROOT = path.resolve(__dirname, ".."),
  TREE = "c8ed36f52b2ad3d27cc9477696d64d1d333f0594",
  SEED = "qni-paired-high-24-v1-20261106";
const TASKS = [
  "basic-gates/two-qubit-gate-1",
  "preparing-states/three-states-two-qubits",
  "qft/qft",
];
const MODELS = [
  ["openai-codex", "gpt-6-luna"],
  ["openai-codex", "gpt-6.1-sol"],
  ["claude-bridge", "claude-sonnet-5-5"],
  ["claude-bridge", "claude-opus-5-5"],
];
const hash = (x) => crypto.createHash("sha256").update(x).digest("hex");
function ordered(values, seed, group) {
  return values
    .map((value) => ({
      value,
      key: hash(seed + "\0" + group + "\0" + JSON.stringify(value)),
    }))
    .sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0))
    .map((x) => x.value);
}
function makeSchedule(seed = SEED) {
  assert.equal(seed, SEED, "unapproved schedule seed");
  const models = ordered(MODELS, seed, "models"),
    tasks = ordered(TASKS, seed, "tasks"),
    pairs = [];
  for (const [mi, [provider, model]] of models.entries())
    for (const [ti, taskId] of tasks.entries())
      pairs.push({
        provider,
        model,
        taskId,
        first: (mi + ti) % 2 === 0 ? "no-tools" : "qni-assisted",
      });
  return ordered(pairs, seed, "pairs").flatMap((p, i) =>
    [p.first, p.first === "no-tools" ? "qni-assisted" : "no-tools"].map(
      (arm, j) => ({
        id: String(i * 2 + j).padStart(2, "0"),
        pairId: "pair-" + String(i).padStart(2, "0"),
        provider: p.provider,
        model: p.model,
        effort: "high",
        taskId: p.taskId,
        arm,
      })
    )
  );
}
const TOOL_DESCRIPTION =
  'Optional tool for checking only your own circuit. Tool use is optional; a final answer without tool calls is valid. Pass separate argv strings. Allowed commands: add, rm, clear, gate, state, variable, view, run, expect. Exact ["--help"] or ["-h"] and allowed-command help are supported; other commands shown in native help remain forbidden. Mutation success may have no output. run computes the configured numeric state; expect computes Pauli expectations. Numerical checks do not prove all inputs. The final JSON must obey the task available_gates. No shell, arbitrary files, network, benchmark, research or hidden grading. Ordinary argument, syntax and real-domain errors are returned for correction within the same overall time, turn and call limits and count as calls; security violations, internal faults and output capture caps stop the cell. At most 12 calls per run. Each call permits at most 8 qubits, 256 steps, 5 seconds and 8000 returned Unicode characters.';
const RESOURCE_KINDS = [
  "wall_timeout",
  "output_limit",
  "turn_limit",
  "tool_budget",
];
const EXECUTION_FAILURES = [
  "auth_error",
  "identity_error",
  "transport_error",
  "quota_error",
  "security_error",
  "unexpected_recovery",
  "ledger_error",
  "grader_error",
  "cleanup_error",
  "tool_security_violation",
  "tool_internal_error",
  "tool_output_cap",
  "tool_timeout",
  "tool_resource_limit",
];
const TERMINAL_KINDS = [
  "correct",
  "incorrect",
  "invalid_submission",
  ...RESOURCE_KINDS,
  ...EXECUTION_FAILURES,
];
function toolDisposition({ exitCode, fault = null }) {
  if (fault === "ordinary_cli") {
    assert.equal(exitCode, 1);
    return "ordinary_tool_error";
  }
  const kinds = {
    ordinary_validation: "ordinary_tool_error",
    security: "tool_security_violation",
    internal: "tool_internal_error",
    output_cap: "tool_output_cap",
    timeout: "tool_timeout",
    resource_limit: "tool_resource_limit",
  };
  if (fault !== null) {
    assert(Object.hasOwn(kinds, fault), "unknown tool fault");
    return kinds[fault];
  }
  return exitCode === 0 ? "tool_success" : "tool_internal_error";
}
function assertLiveEnvironment(pins) {
  assert.equal(
    pins.approvedForLive,
    true,
    "environment selection not approved"
  );
  assert.equal(pins.versionDrift, false, "environment version drift");
  assert.equal(
    pins.sdkVersion,
    pins.expectedSdkVersion,
    "SDK version mismatch"
  );
  assert(
    typeof pins.nativeCliVersion === "string" &&
      /^2\.1\.\d+$/.test(pins.nativeCliVersion),
    "native version unverified"
  );
}
function gradeKind(grade, exitCode) {
  if (grade?.exitCode !== exitCode) return "grader_error";
  if (grade?.status === "passed" && exitCode === 0) return "correct";
  if (grade?.status === "failed" && exitCode === 1) return "incorrect";
  if (grade?.status === "disallowed" && exitCode === 1)
    return "invalid_submission";
  return "grader_error";
}
function continuation(kind, consumersEnded) {
  assert(
    [...TERMINAL_KINDS, "ordinary_tool_error"].includes(kind),
    "unknown observation kind"
  );
  if (kind === "ordinary_tool_error")
    return consumersEnded === true ? "continue-current-cell" : "pause";
  return consumersEnded === true &&
    ["correct", "incorrect", "invalid_submission", ...RESOURCE_KINDS].includes(
      kind
    )
    ? "continue-unstarted"
    : "pause";
}
function summarizeSlots(rows, planned) {
  assert(Number.isInteger(planned) && planned > 0 && rows.length <= planned);
  const countsByKind = Object.fromEntries(
    TERMINAL_KINDS.map((kind) => [kind, 0])
  );
  for (const row of rows) {
    assert(TERMINAL_KINDS.includes(row.kind), "unknown terminal kind");
    countsByKind[row.kind]++;
  }
  const passed = rows.filter((r) => r.kind === "correct").length,
    attempted = rows.length,
    completed = rows.filter((r) =>
      ["correct", "incorrect", "invalid_submission"].includes(r.kind)
    ).length,
    notStarted = planned - attempted;
  return {
    planned,
    attempted,
    notStarted,
    countsByKind,
    passed,
    timeouts: rows.filter((r) => r.kind === "wall_timeout").length,
    endToEndAttemptedRate: attempted ? passed / attempted : null,
    plannedSuccessLowerBound: passed / planned,
    plannedSuccessUpperBound: (passed + notStarted) / planned,
    completedAnswerDenominator: completed,
    secondaryCompletedAnswerRate: completed ? passed / completed : null,
  };
}
function buildPrompts(compiled = path.join(ROOT, "dist")) {
  const { buildResearchSolveTaskPrompts } = require(
    path.join(compiled, "research_solve_prompt.js")
  );
  return buildResearchSolveTaskPrompts({
    benchmarkDir: "benchmarks/quantum-katas",
    context: { cwd: ROOT, env: {} },
    taskIds: TASKS,
  }).map((t) => {
    const old =
      "angle は pi を使った記号式の文字列です。数値ラジアンは使いません。";
    assert.equal(t.userPrompt.split(old).length, 2);
    const system =
      t.systemPrompt.replace(
        "利用可能ゲート一覧と課題本文だけを根拠に、",
        "利用可能ゲート一覧と課題本文を根拠に、"
      ) +
      "\n提示された道具の利用は任意です。道具を使わずに解答してもかまいません。";
    const user =
      t.userPrompt.replace(
        old,
        "angle は具体的な pi (π, pi_N) または asin/acos/atan を含む実数ラジアンの式です。sqrt、四則演算、括弧、単項符号を使えます。関数は実数主値です。裸の数値ラジアン、未解決変数、複素数、属性参照、任意コードは使いません。"
      ) +
      "\n\n提示された道具だけを任意で使えます。非公開の採点条件、標準解、過去の回答、資格情報、外部サービスを探さないでください。最終提出は同じ中立 JSON だけです。数値の検算は、全入力の記号的証明ではありません。";
    return {
      taskId: t.taskId,
      taskPath: t.taskPath,
      availableGates: t.availableGates,
      system,
      user,
      systemSha256: hash(system),
      userSha256: hash(user),
    };
  });
}
const shaFile = (f) => hash(fs.readFileSync(f));
const write = (file, value) =>
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", {
    mode: 0o600,
    flag: "wx",
  });
function prepare(
  output,
  { compiled = path.join(ROOT, "dist"), seed = SEED, environment = true } = {}
) {
  process.umask(0o077);
  assert.equal(seed, SEED, "unapproved schedule seed");
  output = path.resolve(output);
  assert(
    !output.startsWith(ROOT + path.sep),
    "private plan must be outside checkout"
  );
  assert(!fs.existsSync(output), "new plan output required");
  assert.equal(
    execFileSync("git", ["rev-parse", "HEAD:benchmarks/quantum-katas"], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim(),
    TREE
  );
  if (environment)
    assert.equal(
      execFileSync("git", ["status", "--porcelain"], {
        cwd: ROOT,
        encoding: "utf8",
      }).trim(),
      "",
      "freeze a clean source before preparation"
    );
  const sourceHead = execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim(),
    sourcePlot = path.join(
      ROOT,
      "research/plots/model-effort-matrix-2026-11-04.json"
    ),
    fullSettings = JSON.parse(fs.readFileSync(sourcePlot)).points.map((p) => ({
      provider: p.provider,
      model: p.model,
      effort: p.effort,
      effectiveEffort: p.effectiveEffort,
    }));
  assert.equal(fullSettings.length, 21);
  assert.equal(
    new Set(
      fullSettings.map(
        (s) => s.provider + "/" + s.model + "/" + s.effectiveEffort
      )
    ).size,
    21
  );
  const all = require(
    path.join(compiled, "research_solve_prompt.js")
  ).buildResearchSolveTaskPrompts({
    benchmarkDir: "benchmarks/quantum-katas",
    context: { cwd: ROOT, env: {} },
  });
  assert.equal(all.length, 63);
  fs.mkdirSync(output, { mode: 0o700 });
  const prompts = buildPrompts(compiled),
    system = prompts[0].system;
  assert(prompts.every((p) => p.system === system));
  fs.writeFileSync(output + "/system.txt", system, { mode: 0o600, flag: "wx" });
  const workspace = output + "/active-workspace";
  let effectiveSystem = null;
  const sdkRoot =
    "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent";
  if (environment) {
    const code = `import {buildSystemPrompt} from ${JSON.stringify(sdkRoot + "/dist/core/system-prompt.js")};process.stdout.write(buildSystemPrompt(JSON.parse(process.argv[1])));`;
    const render = (tools) =>
      execFileSync(
        process.execPath,
        [
          "--input-type=module",
          "-e",
          code,
          JSON.stringify({
            customPrompt: system,
            cwd: workspace,
            selectedTools: tools,
          }),
        ],
        {
          env: {
            PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
            HOME: "/nonexistent-qni-plan-home",
            PI_CODING_AGENT_DIR: "/nonexistent-qni-plan-home/.pi/agent",
          },
          encoding: "utf8",
          timeout: 5000,
        }
      );
    effectiveSystem = render([]);
    assert.equal(
      effectiveSystem,
      render(["qni"]),
      "arm-specific system rendering is forbidden"
    );
    fs.writeFileSync(output + "/effective-system.txt", effectiveSystem, {
      mode: 0o600,
      flag: "wx",
    });
  }
  const tasks = prompts.map((p) => {
    const relative = "prompts/" + p.taskId + "/user.txt";
    fs.mkdirSync(path.dirname(path.join(output, relative)), {
      recursive: true,
      mode: 0o700,
    });
    fs.writeFileSync(path.join(output, relative), p.user, {
      mode: 0o600,
      flag: "wx",
    });
    return {
      taskId: p.taskId,
      availableGates: p.availableGates,
      taskFileSha256: shaFile(p.taskPath),
      systemFile: "system.txt",
      systemSha256: p.systemSha256,
      userFile: relative,
      userSha256: p.userSha256,
    };
  });
  const tool = {
    name: "qni",
    description: TOOL_DESCRIPTION,
    parameters: {
      type: "object",
      properties: {
        args: {
          type: "array",
          items: { type: "string" },
          minItems: 1,
          maxItems: 40,
        },
      },
      required: ["args"],
      additionalProperties: false,
    },
  };
  write(output + "/qni-tool.json", tool);
  const cells = makeSchedule(seed).map((c) => {
    const t = tasks.find((t) => t.taskId === c.taskId);
    return {
      ...c,
      workspace,
      systemSha256: t.systemSha256,
      userSha256: t.userSha256,
      effectivePiSystemSha256:
        effectiveSystem === null ? null : hash(effectiveSystem),
      declaredTools: c.arm === "qni-assisted" ? ["qni"] : [],
      recordId: "pilot-v1/" + c.id,
      requiresFreshSession: true,
    };
  });
  const pins = [
    __filename,
    path.join(ROOT, "scripts/qni_pilot_tool.js"),
    path.join(ROOT, "src/research_solve_prompt.ts"),
    path.join(compiled, "research_solve_prompt.js"),
    path.join(compiled, "evaluation_runner/neutral_circuit_json_submission.js"),
    path.join(compiled, "evaluation_runner/benchmark_grading.js"),
    path.join(ROOT, "package-lock.json"),
  ].map((file) => ({ file, sha256: shaFile(file) }));
  let environmentPins = null;
  if (environment) {
    const bridge =
      "/tmp/qni-cli-baseline-evidence/bridge-isolated/package/src/index.ts";
    assert.equal(
      shaFile(bridge),
      "459a92770980e877e6ab0f742f62b93edba0138ad672ef9855e6f133643b511a"
    );
    const { treeHash } = require("./qni_assistance_pilot");
    environmentPins = {
      nodeVersion: process.version,
      nodeSha256: shaFile(process.execPath),
      piVersion: JSON.parse(fs.readFileSync(sdkRoot + "/package.json")).version,
      piSystemPromptSourceSha256: shaFile(
        sdkRoot + "/dist/core/system-prompt.js"
      ),
      piModelRuntimeSourceSha256: shaFile(
        sdkRoot + "/dist/core/model-runtime.js"
      ),
      compiledTreeSha256: treeHash(compiled),
      bridgeSource: bridge,
      bridgeSourceSha256: shaFile(bridge),
      sdkVersion: JSON.parse(
        fs.readFileSync(
          "/home/yasuhito/.pi/agent/npm/node_modules/@anthropic-ai/claude-agent-sdk/package.json"
        )
      ).version,
      sdkEntrySha256: shaFile(
        "/home/yasuhito/.pi/agent/npm/node_modules/@anthropic-ai/claude-agent-sdk/sdk.mjs"
      ),
      expectedSdkVersion: "0.3.308",
      expectedSdkEntrySha256:
        "2134165c8a55a57099360e5f970a60586a8efc278d33404b6e50bdad43d7fdd3",
      expectedNativeCliSha256:
        "356733f185fa988e6bf3aa9a555269fdd167982a2e2a80d3c8a78037bb92ad58",
      expectedNativeCliVersion: "2.1.308",
      nativeCliVersion: null,
      historicalReviewedStack: {
        sdkVersion: "0.3.293",
        nativeCliVersion: "2.1.293",
        evidencePreserved: true,
      },
      candidateSelectionOnly: true,
      approvedForLive: false,
      nativeCliSha256: shaFile(
        "/home/yasuhito/.pi/agent/npm/node_modules/@anthropic-ai/claude-agent-sdk-linux-x64/claude"
      ),
      bridgeVersion: JSON.parse(
        fs.readFileSync(
          "/tmp/qni-cli-baseline-evidence/bridge-isolated/package/package.json"
        )
      ).version,
      versionsWereNotCheckedUsingRealAuth: true,
    };
    assert.equal(environmentPins.piVersion, "1.5.0");
    if (
      environmentPins.nativeCliSha256 ===
      environmentPins.expectedNativeCliSha256
    )
      environmentPins.nativeCliVersion =
        environmentPins.expectedNativeCliVersion;
    environmentPins.historicalStackChanged =
      environmentPins.sdkVersion !==
      environmentPins.historicalReviewedStack.sdkVersion;
    environmentPins.versionDrift =
      environmentPins.sdkVersion !== environmentPins.expectedSdkVersion ||
      environmentPins.sdkEntrySha256 !==
        environmentPins.expectedSdkEntrySha256 ||
      environmentPins.nativeCliSha256 !==
        environmentPins.expectedNativeCliSha256 ||
      environmentPins.nativeCliVersion === null;
    environmentPins.reviewRequiredBeforeLive = true;
    assert.equal(environmentPins.bridgeVersion, "0.9.3");
  }
  const plan = {
    schema: "qni-paired-high-24-plan-v2",
    preparationOnly: true,
    fixtureOnly: !environment,
    liveAuthorized: false,
    dispatch: {
      available: false,
      modelCalls: 0,
      authOpened: false,
      benchmarkCallerImplemented: false,
      oldFunctionalRunCellForbidden: true,
      liveCommand: null,
    },
    sourceHead,
    sourcePins: pins,
    environmentPins,
    taskTree: TREE,
    seed,
    orderAlgorithm:
      "sha256 byte-sorted model/task permutations; checkerboard arm order; sha256 byte-sorted adjacent pairs",
    cells,
    tasks,
    systemSha256: hash(system),
    effectivePiSystemSha256:
      effectiveSystem === null ? null : hash(effectiveSystem),
    toolFile: "qni-tool.json",
    toolSha256: shaFile(output + "/qni-tool.json"),
    caps: {
      plannedAnswers: 24,
      perModelArmTasks: 3,
      cellOsMs: 300000,
      setupWithinOsMs: 30000,
      aggregateAnswerOsMs: 7200000,
      visibleTurns: 6,
      qniCalls: 12,
      qniCallMs: 5000,
      toolUnicode: 8000,
      toolCaptureBytes: 32768,
      ledgerBytes: 20971520,
      qubits: 8,
      steps: 256,
      circuitBytes: 65536,
      gradeMs: 10000,
      foregroundChunkMs: 900000,
    },
    full: {
      taskIds: all.map((t) => t.taskId),
      taskFiles: all.map((t) => ({
        taskId: t.taskId,
        sha256: shaFile(t.taskPath),
      })),
      settingsSource: sourcePlot,
      settingsSourceSha256: shaFile(sourcePlot),
      settings: fullSettings,
      tasksPerSettingArm: 63,
      arms: 2,
      answersPerReplicate: 2646,
      freshAnswersRequired: true,
      reusePilotAnswers: false,
      liveAuthorized: false,
      proposedUniformCellOsMs: 300000,
      proposedAggregateAnswerOsMs: 793800000,
    },
    captureFields: [
      "requested and observed provider/model/effort/tool declarations",
      "all partial usage snapshots and unique finalized assistant turns",
      "all tool attempts, args, actual outputs, exit status, rejections and durations",
      "setup/model/tool/posthoc-grade/overall monotonic time",
      "exact final answer and submission, independent posthoc grade and failure category",
      "planned/attempted/completed/partial/pair labels; unknown upstream usage remains null",
    ],
    policy: {
      retry: false,
      fallback: false,
      compaction: false,
      cacheWarming: false,
      automaticReplacement: false,
      toolUse: "optional",
      primaryComparison:
        "as-assigned tool availability; retain zero-tool answers; do not condition the primary comparison on actual tool use",
      wrongAnswerStopsCounterpart: false,
      correct: "continue-unstarted",
      incorrect: "continue-unstarted",
      invalid_submission: "continue-unstarted",
      resourceLimits: RESOURCE_KINDS,
      outputLimitScope:
        "provider response length only; tool capture overflow is terminal tool_output_cap; ledger overflow is ledger_error",
      resourceContinuation:
        "continue only after verified owned-process and workspace cleanup",
      ordinary_tool_error: {
        status:
          "proposed benchmark-only policy requiring exact 24-slot human approval",
        examples: [
          "known argument validation",
          "known syntax validation",
          "known real-domain validation",
        ],
        decision: "return bounded error as tool result; continue same cell",
        attemptsConsumedPerError: 1,
        toolCallBudget: 12,
        sameOsLifetimeMs: 300000,
        sameVisibleTurnLimit: 6,
        retrySameApiRequest: false,
        unchangedOldSmokeStopSemantics: true,
        exitCodeAloneDoesNotProveOrdinary: true,
        unknownFault: "tool_internal_error",
      },
      executionFailures: EXECUTION_FAILURES,
      terminalKinds: TERMINAL_KINDS,
      terminalToolFailures:
        "pause; retain attempted/nonpass primary denominator, never exclude aided failures post hoc",
      resume:
        "explicit operator approval, same frozen version, unstarted slots only; never rerun a claimed slot",
      sourceChange:
        "new versioned pilot, never patch and pool partial versions",
      primaryMetric:
        "end-to-end success / attempted slots, including timeouts; categories reported separately",
      plannedDenominator:
        "3 per model/arm in pilot, 63 in full; if paused report attempted/planned and bounds, never hide unstarted slots",
      partialLabels: [
        "attempted_terminal",
        "attempted_partial",
        "not_started_after_pause",
        "adjudication_pending",
        "invalidated_version_change",
      ],
      secondaryMetric:
        "completed-answer correctness; selection-biased if incomplete, never primary",
      pairLabels: ["complete", "one-sided", "not-started"],
      upstreamUsage: null,
      completeUpstreamRequestCount: null,
      reasoningIsOutputSubset: true,
    },
    authScope: {
      codex: {
        owner: "/home/yasuhito/.pi/agent/auth.json",
        normalReadLockRefreshWriteback: true,
        approvedForThisPilot: false,
        previousTwoRunApprovalDoesNotAuthorize24: true,
      },
      claude: {
        normalNativeOwner:
          "current user; metadata-only verification 2026-11-06",
        candidateFilesMetadata: {
          regularFiles: true,
          ownedByCurrentUser: true,
          mode: "600",
          pathSymlinks: false,
          valuesRead: false,
        },
        proposedNativeScope:
          "standard native credential/account read-lock-refresh-atomic-writeback; native session mirror in ~/.claude/projects for the fixed workspace; no manual global settings changes",
        exactLockTempNames:
          "native-owned adjacent locks and atomic temporary files; names not exhaustively traced",
        ordinarySettingsSources: [],
        approvedForThisPilot: false,
        credentialFileCandidate: "/home/yasuhito/.claude/.credentials.json",
        accountStateCandidate: "/home/yasuhito/.claude.json",
        bindOrWriteApproved: false,
        reviewRequiredBeforeLive: true,
        recheckOwnerModeAndNoSymlinksBeforeAuth: true,
        tokenInspection: false,
      },
      copyCredentials: false,
      customBroker: false,
      globalConfigMutation: false,
      globalConfigMeaning:
        "no deliberate global settings edits; standard native credential/account/session writeback is proposed separately for human approval",
      hardKillRefreshPersistenceGuaranteed: false,
      billingStopGuaranteed: false,
    },
    requiredBeforeLive: [
      "human selects proposed SDK0.3.308/native2.1.308 hashes or a new reviewed stack; candidate match alone is not approval",
      "independent plan/prompt review",
      "minimal comparative SDK cell caller and request-free transport/accounting validation",
      "human approves complete proposed native auth/account/session persistence scope with verified owner metadata",
      "human exact 24-slot/source/environment/prompt/order/cap approval",
    ],
    history: {
      priorMatrixAnswersReused: false,
      functionalSmokeAnswersReused: false,
      rawPublicationSeparateHold: true,
    },
  };
  write(output + "/plan.json", plan);
  checkPlan(output);
  return { output, plan, sha256: shaFile(output + "/plan.json") };
}
function checkPlan(output) {
  output = path.resolve(output);
  const p = JSON.parse(fs.readFileSync(output + "/plan.json"));
  assert.equal(p.schema, "qni-paired-high-24-plan-v2");
  assert.equal(p.seed, SEED, "unapproved schedule seed");
  assert.equal(p.preparationOnly, true);
  assert.equal(p.liveAuthorized, false);
  assert.equal(p.dispatch.available, false);
  assert.equal(p.cells.length, 24);
  assert.equal(p.toolFile, "qni-tool.json");
  assert.deepEqual(p.tasks.map((t) => t.taskId).sort(), [...TASKS].sort());
  for (const t of p.tasks)
    assert.equal(t.userFile, "prompts/" + t.taskId + "/user.txt");
  const readSafe = (relative) => {
    const allowed = [
      "system.txt",
      "effective-system.txt",
      "qni-tool.json",
      ...TASKS.map((t) => "prompts/" + t + "/user.txt"),
    ];
    assert(allowed.includes(relative));
    let f = output;
    assert(!fs.lstatSync(f).isSymbolicLink());
    for (const part of relative.split("/")) {
      f = path.join(f, part);
      assert(!fs.lstatSync(f).isSymbolicLink(), "plan input symlink denied");
    }
    assert(fs.lstatSync(f).isFile());
    return shaFile(f);
  };
  assert.equal(p.full.settings.length, 21);
  const sourcePlot = path.join(
    ROOT,
    "research/plots/model-effort-matrix-2026-11-04.json"
  );
  assert.equal(shaFile(sourcePlot), p.full.settingsSourceSha256);
  assert.deepEqual(
    p.full.settings,
    JSON.parse(fs.readFileSync(sourcePlot)).points.map(
      ({ provider, model, effort, effectiveEffort }) => ({
        provider,
        model,
        effort,
        effectiveEffort,
      })
    )
  );
  assert.equal(new Set(p.full.taskIds).size, 63);
  assert.equal(p.full.answersPerReplicate, 2646);
  assert.equal(p.policy.wrongAnswerStopsCounterpart, false);
  const expected = makeSchedule(p.seed);
  for (const [i, c] of p.cells.entries())
    for (const key of [
      "id",
      "pairId",
      "provider",
      "model",
      "taskId",
      "effort",
      "arm",
    ])
      assert.equal(c[key], expected[i][key]);
  assert.equal(readSafe("system.txt"), p.systemSha256);
  assert.equal(readSafe(p.toolFile), p.toolSha256);
  if (p.effectivePiSystemSha256 !== null)
    assert.equal(readSafe("effective-system.txt"), p.effectivePiSystemSha256);
  for (const t of p.tasks) {
    assert.equal(readSafe(t.userFile), t.userSha256);
    const pairCells = p.cells.filter((c) => c.taskId === t.taskId);
    for (const c of pairCells) {
      assert.equal(c.userSha256, t.userSha256);
      assert.equal(c.systemSha256, t.systemSha256);
      assert.deepEqual(
        c.declaredTools,
        c.arm === "qni-assisted" ? ["qni"] : []
      );
    }
  }
  assert.equal(new Set(p.cells.map((c) => c.workspace)).size, 1);
  return true;
}
if (require.main === module) {
  try {
    const [mode, output, ...extra] = process.argv.slice(2);
    assert(output && extra.length === 0);
    if (mode === "--prepare") {
      const p = prepare(output);
      console.log(
        JSON.stringify({
          planSha256: p.sha256,
          plannedAnswers: 24,
          modelCalls: 0,
          dispatchAvailable: false,
        })
      );
    } else {
      assert.equal(mode, "--check");
      checkPlan(output);
      console.log("offline plan verified; no model/auth access");
    }
  } catch {
    console.error(
      "Offline plan preparation refused. No model dispatch exists."
    );
    process.exitCode = 1;
  }
}
module.exports = {
  makeSchedule,
  buildPrompts,
  gradeKind,
  continuation,
  TOOL_DESCRIPTION,
  MODELS,
  TASKS,
  SEED,
  prepare,
  checkPlan,
  summarizeSlots,
  toolDisposition,
  assertLiveEnvironment,
};
