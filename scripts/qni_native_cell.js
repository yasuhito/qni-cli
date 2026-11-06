// One approved cell per foreground command. No auth access on import or --finish.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict"),
  { spawnSync } = require("node:child_process");
const { cellEnvironment, loopbackModels } = require("./qni_pilot_environment"),
  { observedTotals } = require("./qni_assistance_pilot"),
  { boundedProcess } = require("./qni_pilot_tool");
const ROOT = path.resolve(__dirname, ".."),
  BASE =
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104",
  INPUT = BASE + "/pilot-direct-native-proposal-private",
  OUTPUT = BASE + "/pilot-native-caller-private/cells",
  SMOKE_OUTPUT = BASE + "/pilot-native-help-smoke-private/cell",
  WORKSPACE = INPUT + "/active-workspace",
  AUTH = "/home/yasuhito/.pi/agent/auth.json";
const SMOKE_INSTRUCTION =
  "\n\n追加の道具往復確認: qniで検算してから回答する。これは性能比較ではない。最終回答の前に、qni で課題の回路を作成し、run または expect を実行して、実際に返された出力を確認してください。検算結果を確認してから、同じ中立 JSON だけを最終回答として返してください。非公開の採点機能や標準解にはアクセスしないでください。";
const SDK =
  "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/index.js";
const HASHES = {
  system: "c9b7be91cec83592eb4d49511a558bc101c128ab325fc11cd931306a535fc7ca",
  user: "46d37788ffc3d99bd385cda69e6501d6779d796ca0300d7906df19b7d3e196ff",
  effective: "0d184d4306655b8ac6191190a064b3122dc243eaceb15ca66c8b23492c80ef68",
};
const sha = (x) => crypto.createHash("sha256").update(x).digest("hex"),
  sourceSha = () => sha(fs.readFileSync(__filename));
const write = (file, value) =>
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", {
    mode: 0o600,
    flag: "wx",
  });
function validateExecution(arm, checkedSourceSha, inOwnedNamespace) {
  assert(["no-tools", "qni-assisted"].includes(arm), "unapproved arm");
  assert.equal(
    checkedSourceSha,
    sourceSha(),
    "checked source hash required before auth access"
  );
  assert(inOwnedNamespace, "run inside the approved bounded PID namespace");
}
function knownUsage(message) {
  const u = message?.usage;
  return u &&
    ["input", "output", "cacheRead", "cacheWrite"].every(
      (k) => Number.isFinite(u[k]) && u[k] >= 0
    ) &&
    Object.values(u).some((n) => Number.isFinite(n) && n > 0)
    ? u
    : null;
}
function safeMessage(m) {
  return {
    role: m.role,
    provider: m.provider ?? null,
    model: m.model ?? null,
    api: m.api ?? null,
    content: m.content,
    usage: knownUsage(m),
    reportedPiUsage: m.usage ?? null,
    stopReason: m.stopReason,
    errorMessageOmitted: Boolean(m.errorMessage),
  };
}
function verifySmoke(records) {
  const starts = new Map();
  let built = false;
  const outputs = [];
  if (!records.length)
    return { passed: false, status: "unused", verificationOutputs: [] };
  for (const record of records) {
    if (record.type === "error" || record.type === "blocked")
      return { passed: false, status: "error", verificationOutputs: outputs };
    if (record.type === "start") starts.set(record.id, record.args);
    if (record.type === "end") {
      if (record.result?.code !== 0)
        return { passed: false, status: "error", verificationOutputs: outputs };
      const args = starts.get(record.id) ?? [];
      if (args[0] === "add") built = true;
      if (
        built &&
        ["run", "expect"].includes(args[0]) &&
        record.result.displayText?.trim()
      )
        outputs.push({
          id: record.id,
          args,
          output: record.result.displayText,
        });
    }
  }
  return {
    passed: outputs.length > 0,
    status: outputs.length ? "verified" : "verification-missing",
    verificationOutputs: outputs,
  };
}
async function authMetadata() {
  const { getAgentDir } = await import(
    path.join(path.dirname(SDK), "config.js")
  );
  assert.equal(
    path.resolve(getAgentDir(), "auth.json"),
    AUTH,
    "normal native auth location ambiguity"
  );
  for (let p = AUTH; p !== path.dirname(p); p = path.dirname(p))
    assert(!fs.lstatSync(p).isSymbolicLink(), "native auth symlink ambiguity");
  const s = fs.lstatSync(AUTH);
  assert(
    s.isFile() && s.uid === process.getuid() && (s.mode & 0o777) === 0o600,
    "native auth owner/type/mode ambiguity"
  );
  return {
    expectedLocationConfirmed: true,
    ownerMatches: true,
    mode: "0600",
    valuesInspected: false,
    contentsHashed: false,
  };
}
async function runCell({
  arm,
  checkedSourceSha,
  smoke = false,
  validationOnly = false,
  modelRuntime,
  output = smoke ? SMOKE_OUTPUT : OUTPUT,
  workspace = WORKSPACE,
  expectedBaseUrl = "https://chatgpt.com/backend-api",
} = {}) {
  process.umask(0o077);
  const started = Date.now();
  if (!validationOnly) {
    validateExecution(arm, checkedSourceSha, process.pid === 1);
    assert.equal(output, smoke ? SMOKE_OUTPUT : OUTPUT);
    assert.equal(workspace, WORKSPACE);
    assert.equal(expectedBaseUrl, "https://chatgpt.com/backend-api");
    assert(!modelRuntime, "native runtime may not be substituted");
  } else {
    assert(
      modelRuntime,
      "request-free validation requires injected in-memory auth runtime"
    );
    loopbackModels(expectedBaseUrl, {
      validationOnly: true,
      mock: true,
      provider: "openai-codex",
    });
  }
  assert(["no-tools", "qni-assisted"].includes(arm), "unapproved arm");
  if (smoke)
    assert.equal(arm, "qni-assisted", "smoke is one fixed qni-assisted run");
  const id = smoke || arm === "no-tools" ? "00" : "01";
  if (id === "01") {
    const first = JSON.parse(fs.readFileSync(output + "/00/finish.json"));
    assert(
      !first.failure && first.grading?.status === "passed",
      "first cell failed or is unfinished; no second run"
    );
  }
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  const artifacts = path.join(output, id);
  fs.mkdirSync(artifacts, { mode: 0o700 });
  if (!fs.existsSync(workspace)) fs.mkdirSync(workspace, { mode: 0o700 });
  assert(
    fs.lstatSync(workspace).isDirectory() &&
      !fs.lstatSync(workspace).isSymbolicLink() &&
      fs.readdirSync(workspace).length === 0,
    "workspace must be fresh and empty"
  );
  const system = fs.readFileSync(INPUT + "/system.txt", "utf8"),
    baseUser = fs.readFileSync(INPUT + "/user.txt", "utf8");
  assert.equal(sha(system), HASHES.system);
  assert.equal(sha(baseUser), HASHES.user);
  const user = baseUser + (smoke ? SMOKE_INSTRUCTION : "");
  fs.writeFileSync(artifacts + "/user.txt", user, { mode: 0o600, flag: "wx" });
  const taskSha256 = sha(
    fs.readFileSync(
      ROOT + "/benchmarks/quantum-katas/basic-gates/two-qubit-gate-1.md"
    )
  );
  assert.equal(
    taskSha256,
    "50e6fb634f407c868484e9804099e25425ce2fc5ebb8472b8b7b5c11c239c2f9",
    "approved task changed"
  );
  write(artifacts + "/claim.json", {
    arm,
    validationOnly,
    sourceSha256: sourceSha(),
    smoke,
    systemSha256: sha(system),
    userSha256: sha(user),
    taskSha256,
    started,
    provider: "openai-codex",
    model: "gpt-6-luna",
    effort: "high",
    timeoutMs: 300000,
  });
  const runtime = {
    compiled: path.join(ROOT, "dist"),
    modules: path.join(ROOT, "node_modules"),
    package: path.join(ROOT, "package.json"),
  };
  fs.mkdirSync(workspace + "/.pi", { mode: 0o700 });
  write(workspace + "/.pi/pilot-cell.json", {
    arm,
    artifacts,
    workspace,
    runtime,
    provider: "openai-codex",
    model: "gpt-6-luna",
  });
  const previousCwd = process.cwd();
  process.chdir(workspace);
  let session,
    failure = null,
    setup = true,
    ledgerBytes = 0,
    ledgerStopped = false;
  const turns = [];
  const save = (event) => {
    if (ledgerStopped) return;
    const line = JSON.stringify(event) + "\n";
    ledgerBytes += Buffer.byteLength(line);
    if (ledgerBytes > 20 * 1024 * 1024) {
      ledgerStopped = true;
      failure = "ledger-byte-limit";
      write(artifacts + "/ledger-stop.json", { ledgerBytes });
      void session?.abort();
      return;
    }
    fs.appendFileSync(artifacts + "/events.jsonl", line, { mode: 0o600 });
  };
  const setupTimer = setTimeout(() => {
    failure = "setup-timeout";
    save({ type: "setup-timeout" });
    if (session) void session.abort();
  }, 30000);
  try {
    if (!validationOnly) {
      write(artifacts + "/auth-metadata.json", await authMetadata());
      const { CLAUDE_BRIDGE_PROCESS_ENV } = require(
        path.join(runtime.compiled, "research_solver.js")
      );
      const closed = cellEnvironment(
        "/home/yasuhito",
        CLAUDE_BRIDGE_PROCESS_ENV,
        process.env
      );
      for (const key of Object.keys(process.env)) delete process.env[key];
      Object.assign(process.env, closed);
    }
    const {
        createAgentSession,
        DefaultResourceLoader,
        ModelRuntime,
        SessionManager,
        SettingsManager,
      } = await import(SDK),
      { PI_TASK_SETTINGS } = require(
        path.join(runtime.compiled, "research_solver.js")
      );
    modelRuntime ??= await ModelRuntime.create({
      authPath: AUTH,
      modelsPath: null,
      allowModelNetwork: false,
      refreshOnCreate: false,
    });
    const model = modelRuntime.getModel("openai-codex", "gpt-6-luna");
    assert(
      model &&
        model.api === "openai-codex-responses" &&
        model.baseUrl === expectedBaseUrl &&
        !model.headers,
      "native provider identity/config mismatch"
    );
    const settingsManager = SettingsManager.inMemory(PI_TASK_SETTINGS),
      agentDir = artifacts + "/sdk-state";
    const resourceLoader = new DefaultResourceLoader({
      cwd: workspace,
      agentDir,
      settingsManager,
      noExtensions: true,
      additionalExtensionPaths: [
        path.join(__dirname, "qni_pilot_extension.js"),
      ],
      noSkills: true,
      noPromptTemplates: true,
      noThemes: true,
      noContextFiles: true,
      systemPrompt: system,
      appendSystemPromptOverride: () => [],
    });
    await resourceLoader.reload();
    const extensions = resourceLoader.getExtensions();
    assert.equal(extensions.errors.length, 0, "extension load failure");
    assert.equal(extensions.extensions.length, 1, "unexpected extension");
    assert.equal(
      resourceLoader.getSkills().skills.length +
        resourceLoader.getPrompts().prompts.length +
        resourceLoader.getAgentsFiles().agentsFiles.length,
      0,
      "unexpected resources"
    );
    ({ session } = await createAgentSession({
      cwd: workspace,
      agentDir,
      modelRuntime,
      model,
      thinkingLevel: "high",
      settingsManager,
      sessionManager: SessionManager.inMemory(workspace),
      resourceLoader,
      tools: arm === "qni-assisted" ? ["qni"] : [],
    }));
    session.subscribe((event) => {
      const record = { type: event.type, at: Date.now() };
      if (event.message) record.message = safeMessage(event.message);
      if (event.assistantMessageEvent)
        record.deltaType = event.assistantMessageEvent.type;
      for (const key of [
        "toolName",
        "toolCallId",
        "args",
        "result",
        "isError",
        "turnIndex",
        "aborted",
        "willRetry",
      ])
        if (event[key] !== undefined) record[key] = event[key];
      save(record);
      if (event.type === "tool_execution_start" && event.toolName !== "qni") {
        failure = "unapproved-tool-attempt";
        void session.abort();
      }
      if (
        smoke &&
        event.type === "tool_execution_end" &&
        (event.isError || event.result?.isError)
      ) {
        failure = "smoke-tool-error";
        void session.abort();
      }
      if (event.type === "message_end" && event.message?.role === "assistant") {
        turns.push(safeMessage(event.message));
        if (
          event.message.provider !== "openai-codex" ||
          event.message.model !== "gpt-6-luna"
        ) {
          failure = "provider-model-drift";
          void session.abort();
        }
        const attempts = turns.flatMap((m) =>
          (m.content ?? []).filter((c) => c.type === "toolCall")
        );
        if (
          attempts.some((t) => arm !== "qni-assisted" || t.name !== "qni") ||
          attempts.length > 12
        ) {
          failure = "unapproved-or-excess-tool-attempt";
          void session.abort();
        }
      }
      if (/retry|compact|summary/.test(event.type)) {
        failure = "forbidden-recovery";
        void session.abort();
      }
    });
    await session.bindExtensions({
      mode: "rpc",
      abortHandler: () => {
        void session.abort();
      },
      onError: () => {
        failure = "extension-error";
        void session.abort();
      },
    });
    assert.deepEqual(
      session.getActiveToolNames(),
      arm === "qni-assisted" ? ["qni"] : []
    );
    assert.equal(session.thinkingLevel, "high");
    assert.equal(session.model.provider, "openai-codex");
    assert.equal(session.model.id, "gpt-6-luna");
    assert.equal(
      sha(session.systemPrompt),
      HASHES.effective,
      "approved effective system changed"
    );
    write(artifacts + "/startup.json", {
      provider: session.model.provider,
      model: session.model.id,
      api: session.model.api,
      baseUrl: session.model.baseUrl,
      effort: session.thinkingLevel,
      tools: session.getActiveToolNames(),
      settings: PI_TASK_SETTINGS,
      effectiveSystemSha256: sha(session.systemPrompt),
      normalAuth: !validationOnly,
    });
    assert(
      !failure && Date.now() - started < 30000,
      "setup exceeded its approved budget"
    );
    setup = false;
    clearTimeout(setupTimer);
    await session.prompt(user, { expandPromptTemplates: false });
    if (fs.existsSync(artifacts + "/tool-stop.json"))
      failure ??= JSON.parse(
        fs.readFileSync(artifacts + "/tool-stop.json")
      ).kind;
    const last = turns.at(-1);
    if (!last || last.stopReason !== "stop")
      failure ??= "model-did-not-complete";
  } catch {
    failure ??= setup ? "native-setup-failed" : "native-answer-failed";
  } finally {
    clearTimeout(setupTimer);
    session?.dispose();
    process.chdir(previousCwd);
  }
  const last = turns.at(-1),
    finalText = (last?.content ?? [])
      .filter((c) => c.type === "text")
      .map((c) => c.text)
      .join("");
  const toolAttempts = turns.flatMap((m) =>
    (m.content ?? []).filter((c) => c.type === "toolCall")
  );
  let smokeVerification = null;
  if (smoke) {
    const file = artifacts + "/tools.jsonl";
    smokeVerification = verifySmoke(
      fs.existsSync(file)
        ? fs.readFileSync(file, "utf8").trim().split("\n").map(JSON.parse)
        : []
    );
    if (!smokeVerification.passed)
      failure ??= "smoke-" + smokeVerification.status;
  }
  const result = {
    arm,
    smoke,
    smokeVerification,
    validationOnly,
    failure,
    toolAttempts,
    phase: setup ? "setup" : "answer",
    sourceSha256: sourceSha(),
    elapsedMs: Date.now() - started,
    visibleTurns: turns,
    finalText,
    observedReportedTotals: observedTotals(
      turns.map((m) => ({ ...m, usage: knownUsage(m) }))
    ),
    allUpstreamUsage: null,
    usageIncomplete: Boolean(
      failure || ledgerStopped || turns.some((m) => !knownUsage(m))
    ),
    upstreamBillingStopGuaranteed: false,
  };
  write(artifacts + "/result.json", result);
  return result;
}
async function finishCell(
  arm,
  {
    smoke = false,
    output = smoke ? SMOKE_OUTPUT : OUTPUT,
    workspace = WORKSPACE,
  } = {}
) {
  assert(["no-tools", "qni-assisted"].includes(arm));
  if (smoke) assert.equal(arm, "qni-assisted");
  const artifacts = output + "/" + (smoke || arm === "no-tools" ? "00" : "01");
  const check = spawnSync("/usr/bin/lsof", ["-t", "+D", workspace], {
    env: { PATH: "/usr/bin:/bin", LANG: "C" },
    encoding: "utf8",
    timeout: 5000,
  });
  assert(
    !check.error && check.status === 1 && !check.stdout && !check.stderr,
    "model/tool consumers not confirmed ended"
  );
  const result = fs.existsSync(artifacts + "/result.json")
    ? JSON.parse(fs.readFileSync(artifacts + "/result.json"))
    : {
        arm,
        smoke,
        failure: "model-process-interrupted",
        observedReportedTotals: null,
        allUpstreamUsage: null,
        usageIncomplete: true,
      };
  if (!result.failure || (smoke && result.finalText)) {
    const { convertNeutralCircuitJsonToQniSubmission } = require(
      path.join(
        ROOT,
        "dist/evaluation_runner/neutral_circuit_json_submission.js"
      )
    );
    let submission;
    try {
      submission = convertNeutralCircuitJsonToQniSubmission({
        availableGates: ["CNOT"],
        submissionText: result.finalText,
      });
    } catch {
      submission = "qni __invalid-neutral-circuit-json-submission__\n";
    }
    fs.writeFileSync(artifacts + "/submission.qni", submission, {
      mode: 0o600,
      flag: "wx",
    });
    const grade = await boundedProcess(
      process.execPath,
      [
        ROOT + "/dist/bin/qni.js",
        "benchmark",
        "run",
        ROOT + "/benchmarks/quantum-katas/basic-gates/two-qubit-gate-1.md",
        artifacts + "/submission.qni",
        "--json",
      ],
      { cwd: ROOT, timeoutMs: 10000, maxBytes: 1048576 }
    );
    write(artifacts + "/grade-output.json", grade);
    if (grade.reason || grade.signal)
      result.failure ??= "grading-process-failed";
    else {
      try {
        result.grading = JSON.parse(grade.stdout);
        assert.equal(result.grading.taskId, "basic-gates/two-qubit-gate-1");
        assert.equal(result.grading.exitCode, grade.code);
        if (grade.code !== 0 || result.grading.status !== "passed")
          result.failure ??= "grading-not-passed";
      } catch {
        result.failure ??= "grading-result-invalid";
      }
    }
  }
  fs.renameSync(workspace, artifacts + "/workspace");
  result.workspaceConsumersConfirmedEnded = true;
  write(artifacts + "/finish.json", result);
  return result;
}
if (require.main === module)
  (async () => {
    const [mode, arm, hash, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    let r;
    if (mode === "--run") r = await runCell({ arm, checkedSourceSha: hash });
    else if (mode === "--smoke") {
      assert.equal(hash, undefined);
      r = await runCell({
        arm: "qni-assisted",
        smoke: true,
        checkedSourceSha: arm,
      });
    } else if (mode === "--finish-smoke") {
      assert.equal(arm, undefined);
      assert.equal(hash, undefined);
      r = await finishCell("qni-assisted", { smoke: true });
    } else {
      assert.equal(mode, "--finish");
      assert.equal(hash, undefined);
      r = await finishCell(arm);
    }
    console.log(
      JSON.stringify({
        arm: r.arm,
        failure: r.failure ?? null,
        allUpstreamUsage: null,
      })
    );
    if (r.failure) process.exitCode = 1;
  })().catch(() => {
    console.error(
      "Native cell refused or stopped; sensitive error text omitted."
    );
    process.exitCode = 1;
  });
module.exports = {
  runCell,
  finishCell,
  validateExecution,
  knownUsage,
  safeMessage,
  sourceSha,
  HASHES,
  WORKSPACE,
  OUTPUT,
  SMOKE_OUTPUT,
  SMOKE_INSTRUCTION,
  verifySmoke,
};
