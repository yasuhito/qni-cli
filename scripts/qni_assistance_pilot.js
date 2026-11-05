// One fixed cell per foreground invocation. --prepare never starts Pi.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { StringDecoder } = require("node:string_decoder");
const { boundedProcess, runQni } = require("./qni_pilot_tool");
const { lifetimeArguments } = require("./qni_pilot_lifetime");
const {
  POLICY,
  cellEnvironment,
  validateBindings,
  initializeHome,
  settingsHashes,
  credentialMounts,
  loopbackModels,
  cleanupOwnedHome,
} = require("./qni_pilot_environment");
const ROOT = path.resolve(__dirname, ".."),
  TASK = "basic-gates/two-qubit-gate-1",
  TREE = "c8ed36f52b2ad3d27cc9477696d64d1d333f0594";
const MODELS = [
  ["openai-codex", "gpt-6-luna"],
  ["openai-codex", "gpt-6.1-sol"],
  ["claude-bridge", "claude-sonnet-5-5"],
  ["claude-bridge", "claude-opus-5-5"],
];
const CAPS = {
  taskExecutions: 8,
  configuredAnswerWallTotalMs: 2400000,
  answerWallMs: 300000,
  setupMs: 30000,
  cellOuterMs: 360000,
  piOsLifetimeMs: 300000,
  toolMs: 5000,
  toolCharacters: 8000,
  visibleTurnsTarget: 6,
  executedQniCalls: 12,
  qubits: 8,
  steps: 256,
  circuitBytes: 65536,
  toolCapturedBytes: 32768,
  piStreamBytes: 20971520,
  argumentCharacters: 4096,
  argumentCount: 40,
  nodeHeapMiB: 256,
};
const hash = (data) => crypto.createHash("sha256").update(data).digest("hex");
const sha = (file) => hash(fs.readFileSync(file));
function treeHash(dir) {
  const h = crypto.createHash("sha256");
  function visit(p, relative) {
    const s = fs.lstatSync(p);
    h.update(relative + "\0");
    if (s.isSymbolicLink()) h.update("link:" + fs.readlinkSync(p));
    else if (s.isDirectory())
      for (const n of fs.readdirSync(p).sort())
        visit(path.join(p, n), relative + "/" + n);
    else h.update(fs.readFileSync(p));
  }
  visit(dir, "");
  return h.digest("hex");
}
const write = (p, value) =>
  fs.writeFileSync(p, JSON.stringify(value, null, 2) + "\n", {
    mode: 0o600,
    flag: "wx",
  });
function compiledModules(compiled) {
  return {
    ...require(path.join(compiled, "research_solve_prompt.js")),
    ...require(path.join(compiled, "research_solver.js")),
    ...require(
      path.join(
        compiled,
        "evaluation_runner/neutral_circuit_json_submission.js"
      )
    ),
  };
}
function sourceFiles() {
  return [
    "qni_assistance_pilot.js",
    "qni_pilot_tool.js",
    "qni_pilot_extension.js",
    "qni_pilot_environment.js",
    "qni_pilot_lifetime.js",
  ].map((n) => [path.join(__dirname, n), sha(path.join(__dirname, n))]);
}
function inspectEnvironment(bridgeExtension) {
  let environment;
  const sdkEntry = require.resolve("@anthropic-ai/claude-agent-sdk", {
    paths: [path.dirname(bridgeExtension)],
  });
  const piRelease = path.resolve(
    path.dirname(sdkEntry),
    "../../../../install/releases/1.5.0"
  );
  const piExecutable = fs.realpathSync(
    path.join(
      piRelease,
      "node_modules/@earendil-works/pi-coding-agent/dist/cli.js"
    )
  );
  const piVersion = execFileSync(
    process.execPath,
    [piExecutable, "--version"],
    {
      env: {
        PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
        HOME: "/nonexistent-qni-version-home",
        PI_CODING_AGENT_DIR: "/nonexistent-qni-version-home/.pi/agent",
        JITI_FS_CACHE: "false",
      },
      encoding: "utf8",
      timeout: 5000,
    }
  ).trim();
  assert.match(piVersion, /1\.5\.0/);
  const sdkPackage = path.join(path.dirname(sdkEntry), "package.json");
  const sdkVersion = JSON.parse(fs.readFileSync(sdkPackage)).version;
  assert.equal(sdkVersion, "0.3.293");
  const native = require.resolve(
    "@anthropic-ai/claude-agent-sdk-linux-x64/claude",
    { paths: [path.dirname(sdkEntry)] }
  );
  const versionRoot = fs.mkdtempSync(
    path.join(require("node:os").tmpdir(), "qni-pilot-version-")
  );
  const versionHome = path.join(versionRoot, "home");
  initializeHome(versionHome, {}, {});
  let nativeVersion, versionHomeCleanup;
  try {
    nativeVersion = execFileSync(
      "/usr/bin/bwrap",
      [
        "--unshare-net",
        ...lifetimeArguments(native, ["--version"], {
          cwd: versionHome,
          env: {
            PATH: "/usr/bin:/bin",
            HOME: versionHome,
            CLAUDE_CONFIG_DIR: path.join(versionHome, "config"),
          },
          writable: [versionHome],
          timeoutMs: 5000,
        }),
      ],
      { env: { PATH: "/usr/bin:/bin" }, encoding: "utf8", timeout: 6000 }
    ).trim();
    assert.match(nativeVersion, /2\.1\.293/);
  } finally {
    // execFileSync has reaped the owned Bubblewrap wrapper (or never spawned it).
    versionHomeCleanup = cleanupOwnedHome(versionHome, {
      consumersEnded: true,
    });
    fs.rmdirSync(versionRoot);
  }
  environment = {
    piExecutable,
    piSha256: sha(piExecutable),
    piVersion,
    runtimeReadOnly: [piRelease, path.resolve(path.dirname(sdkEntry), "../..")],
    sdkDirectory: path.dirname(sdkEntry),
    sdkTreeSha256: treeHash(path.dirname(sdkEntry)),
    sdkEntry,
    sdkEntrySha256: sha(sdkEntry),
    sdkPackage,
    sdkPackageSha256: sha(sdkPackage),
    sdkVersion,
    native,
    nativeVersion,
    versionHomeCleanup,
    nativeSha256: sha(native),
    bridgePackage: path.join(path.dirname(bridgeExtension), "../package.json"),
  };
  environment.bridgePackageSha256 = sha(environment.bridgePackage);
  environment.bridgeVersion = JSON.parse(
    fs.readFileSync(environment.bridgePackage)
  ).version;
  assert.equal(environment.bridgeVersion, "0.9.3");
  const scope = path.join(piRelease, "node_modules/@earendil-works");
  environment.piRuntimeTrees = [
    "pi-coding-agent",
    "pi-ai",
    "pi-agent-core",
  ].map((name) => {
    const directory = path.join(scope, name, "dist");
    return { directory, sha256: treeHash(directory) };
  });
  environment.osLifetimeTools = [
    "/usr/bin/bwrap",
    "/usr/bin/timeout",
    "/usr/bin/lsof",
  ].map((file) => ({ file, sha256: sha(file) }));
  environment.kernel = require("node:os").release();
  return environment;
}
function prepare(
  output,
  {
    compiled = path.join(ROOT, "dist"),
    bridgeExtension,
    validationOnly = false,
    credentialBindings = {},
  } = {}
) {
  assert(
    credentialBindings && Object.keys(credentialBindings).length === 0,
    "live credential bindings disabled pending refresh/writeback approval"
  );
  validateBindings(credentialBindings);
  process.umask(0o077);
  output = path.resolve(output);
  assert(
    !output.startsWith(ROOT + path.sep),
    "private output must be outside checkout"
  );
  assert(!fs.existsSync(output), "output must be new");
  if (!validationOnly)
    assert.equal(
      execFileSync("git", ["status", "--porcelain"], {
        cwd: ROOT,
        encoding: "utf8",
      }).trim(),
      "",
      "source must be clean"
    );
  assert.equal(
    execFileSync("git", ["rev-parse", "HEAD:benchmarks/quantum-katas"], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim(),
    TREE
  );
  assert(
    bridgeExtension && fs.lstatSync(bridgeExtension).isFile(),
    "explicit isolated bridge required"
  );
  if (!validationOnly)
    assert.equal(
      sha(bridgeExtension),
      "459a92770980e877e6ab0f742f62b93edba0138ad672ef9855e6f133643b511a",
      "use the approved setting-isolated Bridge"
    );
  const { buildResearchSolveTaskPrompts } = compiledModules(compiled);
  const task = buildResearchSolveTaskPrompts({
    benchmarkDir: "benchmarks/quantum-katas",
    context: { cwd: ROOT, env: {} },
    taskIds: [TASK],
  })[0];
  const old =
    "angle は pi を使った記号式の文字列です。数値ラジアンは使いません。";
  assert.equal(task.userPrompt.split(old).length, 2);
  const oldGround = "利用可能ゲート一覧と課題本文だけを根拠に、";
  assert.equal(task.systemPrompt.split(oldGround).length, 2);
  const system = task.systemPrompt.replace(
    oldGround,
    "利用可能ゲート一覧と課題本文、および提示された道具で自作回路を検算した結果を根拠に、"
  );
  const user =
    task.userPrompt.replace(
      old,
      "angle は具体的な pi (π, pi_N) または asin/acos/atan を含む実数ラジアンの式です。sqrt、四則演算、括弧、単項符号を使えます。関数は実数主値です。裸の数値ラジアン、未解決変数、複素数、属性参照、任意コードは使いません。"
    ) +
    "\n\n提示された道具だけを使えます。非公開の採点条件、標準解、過去の回答、資格情報、外部サービスを探さないでください。最終提出は同じ中立 JSON だけです。数値の検算は、全入力についての記号的証明ではありません。";
  const runtime = {
    compiled: fs.realpathSync(compiled),
    modules: fs.realpathSync(path.join(ROOT, "node_modules")),
    package: path.join(ROOT, "package.json"),
  };
  const environment = validationOnly
    ? null
    : inspectEnvironment(bridgeExtension);
  fs.mkdirSync(output, { mode: 0o700 });
  fs.writeFileSync(path.join(output, "system.txt"), system, { mode: 0o600 });
  fs.writeFileSync(path.join(output, "user.txt"), user, { mode: 0o600 });
  const cells = [];
  for (const [index, [provider, model]] of MODELS.entries())
    for (const arm of index % 2
      ? ["qni-assisted", "no-tools"]
      : ["no-tools", "qni-assisted"])
      cells.push({
        id: String(cells.length).padStart(2, "0"),
        provider,
        model,
        arm,
        thinking: "high",
        taskId: TASK,
      });
  const protocol = {
    schema: "qni-one-task-pilot-v3",
    environmentPolicy: POLICY,
    credentialBindings,
    realAuthTransportValidated: false,
    authHandlingStatus:
      "blocked: native refresh/writeback scope unapproved; read-only binds withdrawn",
    homeRetention:
      "nonsecret settings hashes only; owned temporary HOME removed after consumer checks",
    proposalStatus:
      "mock-validated; live auth ownership/writeback blocked; credentialBindings must remain empty",
    validationOnly,
    environment,
    sourceHead: execFileSync("git", ["rev-parse", "HEAD"], {
      cwd: ROOT,
      encoding: "utf8",
    }).trim(),
    taskTree: TREE,
    taskId: TASK,
    taskFile: task.taskPath,
    taskSha256: sha(task.taskPath),
    availableGates: task.availableGates,
    systemSha256: hash(system),
    userSha256: hash(user),
    runtime,
    runtimePackageSha256: sha(runtime.package),
    runtimeCompiledSha256: treeHash(runtime.compiled),
    dependencyLockSha256: sha(path.join(ROOT, "package-lock.json")),
    nodeSha256: sha(process.execPath),
    nodeVersion: process.version,
    dependencyTreeSha256: validationOnly ? null : treeHash(runtime.modules),
    pilotSources: sourceFiles(),
    bridgeExtension: fs.realpathSync(bridgeExtension),
    bridgeSourceSha256: treeHash(path.dirname(bridgeExtension)),
    heldAdditionalPilotExecutions: 16,
    additionalPilotAuthorized: false,
    caps: CAPS,
    requestedPolicy: {
      retry: false,
      fallback: false,
      compaction: false,
      cacheWarming: false,
      auxiliaryInference: false,
    },
    unverifiedUpstream: [
      "complete native request/auxiliary/retry accounting",
      "all native failure classes",
      "billing cessation after local termination",
      "usage lost on provider or process failure",
    ],
    nativeRequestCountBounded: false,
    tokenHardLimits: false,
    usageScope:
      "all observed Pi turns and partial events; upstream attempts may be unobservable",
    billingStopGuaranteed: false,
    pilotAuthorized: false,
    fullStudyAuthorized: false,
    cells,
  };
  write(path.join(output, "protocol.json"), protocol);
  return { protocol, sha256: sha(path.join(output, "protocol.json")), output };
}
function validateProtocol(folder) {
  const p = JSON.parse(fs.readFileSync(path.join(folder, "protocol.json")));
  assert.equal(p.environmentPolicy, POLICY);
  assert(
    p.credentialBindings && Object.keys(p.credentialBindings).length === 0,
    "live credential bindings remain disabled"
  );
  validateBindings(p.credentialBindings);
  assert.deepEqual(
    p.cells.map((x) => [x.provider, x.model]),
    MODELS.flatMap((x) => [x, x])
  );
  assert.equal(p.cells.length, 8);
  p.cells.forEach((c, i) => {
    assert.equal(c.id, String(i).padStart(2, "0"));
    assert.equal(
      c.arm,
      Math.floor(i / 2) % 2
        ? i % 2
          ? "no-tools"
          : "qni-assisted"
        : i % 2
          ? "qni-assisted"
          : "no-tools"
    );
  });
  assert.deepEqual(p.caps, CAPS);
  assert.deepEqual(p.pilotSources, sourceFiles());
  assert(p.cells.every((x) => x.taskId === TASK && x.thinking === "high"));
  assert.equal(p.taskTree, TREE);
  assert.equal(
    p.taskFile,
    path.join(ROOT, "benchmarks/quantum-katas", TASK + ".md")
  );
  assert.equal(sha(p.taskFile), p.taskSha256);
  assert.equal(sha(path.join(folder, "system.txt")), p.systemSha256);
  assert.equal(sha(path.join(folder, "user.txt")), p.userSha256);
  assert.equal(treeHash(p.runtime.compiled), p.runtimeCompiledSha256);
  assert.equal(sha(p.runtime.package), p.runtimePackageSha256);
  assert.equal(
    sha(path.join(ROOT, "package-lock.json")),
    p.dependencyLockSha256
  );
  assert.equal(sha(process.execPath), p.nodeSha256);
  assert.equal(process.version, p.nodeVersion);
  if (p.dependencyTreeSha256)
    assert.equal(treeHash(p.runtime.modules), p.dependencyTreeSha256);
  for (const [file, h] of p.pilotSources) assert.equal(sha(file), h);
  assert.equal(treeHash(path.dirname(p.bridgeExtension)), p.bridgeSourceSha256);
  if (!p.validationOnly)
    assert.equal(
      sha(p.bridgeExtension),
      "459a92770980e877e6ab0f742f62b93edba0138ad672ef9855e6f133643b511a"
    );
  if (p.environment) {
    const e = p.environment;
    for (const entry of e.osLifetimeTools)
      assert.equal(sha(entry.file), entry.sha256);
    assert.equal(require("node:os").release(), e.kernel, "kernel changed");
    assert.equal(treeHash(e.sdkDirectory), e.sdkTreeSha256);
    for (const [file, h] of [
      [e.piExecutable, e.piSha256],
      [e.sdkEntry, e.sdkEntrySha256],
      [e.sdkPackage, e.sdkPackageSha256],
      [e.native, e.nativeSha256],
      [e.bridgePackage, e.bridgePackageSha256],
    ])
      assert.equal(sha(file), h);
    for (const entry of e.piRuntimeTrees)
      assert.equal(treeHash(entry.directory), entry.sha256);
  }
  return p;
}
async function runRpc(command, args, options) {
  const {
    cell,
    artifacts,
    user,
    answerWallMs = 300000,
    setupMs = 30000,
  } = options;
  const controller = new AbortController(),
    decoder = new StringDecoder("utf8");
  let buffer = "",
    child,
    answerStart = null,
    answerEnd = null,
    settled = false,
    failure = null,
    answerTimer,
    setupTimer,
    phase = "commands";
  const turns = [],
    responses = new Set();
  const fail = (why) => {
    if (!failure) failure = why;
    if (answerStart !== null && answerEnd === null)
      answerEnd = performance.now();
    controller.abort();
  };
  const send = (type, id, extra = {}) =>
    child.stdin.write(JSON.stringify({ type, id, ...extra }) + "\n");
  const receive = (event) => {
    fs.appendFileSync(
      path.join(artifacts, "events.jsonl"),
      JSON.stringify(event) + "\n",
      { mode: 0o600 }
    );
    if (failure) {
      if (event.type === "message_end" && event.message?.role === "assistant")
        turns.push(event.message);
      return;
    }
    if (event.type === "response") {
      if (
        !["commands", "state", "ready", "answer"].includes(event.id) ||
        responses.has(event.id)
      )
        return fail("unexpected-rpc-response");
      responses.add(event.id);
      if (!event.success) return fail("rpc-command-error");
      if (event.id === "commands") {
        if (phase !== "commands") return fail("rpc-order-error");
        if (
          !event.data?.commands?.some(
            (x) =>
              x.name === "qni-pilot-ready" &&
              x.source === "extension" &&
              x.sourceInfo?.path ===
                path.join(__dirname, "qni_pilot_extension.js")
          )
        )
          return fail("missing-pilot-extension");
        phase = "state";
        send("get_state", "state");
      } else if (event.id === "state") {
        if (phase !== "state") return fail("rpc-order-error");
        const s = event.data;
        if (
          s?.model?.provider !== cell.provider ||
          s.model.id !== cell.model ||
          s.thinkingLevel !== "high" ||
          s.autoCompactionEnabled !== false ||
          s.model.baseUrl !==
            (options.expectedBaseUrl ??
              (cell.provider === "openai-codex"
                ? "https://chatgpt.com/backend-api"
                : "claude-bridge")) ||
          s.model.api !==
            (cell.provider === "openai-codex"
              ? "openai-codex-responses"
              : "claude-bridge")
        )
          return fail("startup-identity-error");
        phase = "ready";
        send("prompt", "ready", { message: "/qni-pilot-ready" });
      } else if (event.id === "ready") {
        if (phase !== "ready") return fail("rpc-order-error");
        if (event.data?.disposition !== "handled")
          return fail("readiness-not-handled");
        clearTimeout(setupTimer);
        phase = "answer";
        answerStart = performance.now();
        answerTimer = setTimeout(() => fail("answer-timeout"), answerWallMs);
        send("prompt", "answer", { message: user });
      } else if (event.id === "answer" && event.data?.disposition !== "started")
        return fail("answer-not-started");
      return;
    }
    if (
      event.type === "extension_ui_request" &&
      !["notify", "setStatus", "setWidget", "setTitle"].includes(event.method)
    )
      return fail("unexpected-user-interaction");
    if (/retry|compact|summary/.test(event.type ?? ""))
      return fail("unexpected-recovery-event");
    if (event.type === "message_end" && event.message?.role === "assistant") {
      const m = event.message;
      turns.push(m);
      if (m.provider !== cell.provider || m.model !== cell.model)
        return fail("response-identity-error");
      if (!Array.isArray(m.content)) return fail("malformed-assistant");
      if (
        m.content.some(
          (x) =>
            x.type === "toolCall" &&
            (cell.arm !== "qni-assisted" || x.name !== "qni")
        )
      )
        return fail("prohibited-tool-call");
      if (["error", "aborted", "length"].includes(m.stopReason))
        return fail("provider-execution-error");
      if (turns.length > 6) return fail("visible-turn-limit");
    }
    if (event.type === "agent_settled" && phase === "answer") {
      if (event.aborted && !failure) failure = "agent-aborted";
      answerEnd ??= performance.now();
      settled = true;
      clearTimeout(answerTimer);
      child.stdin.end();
    }
  };
  const result = await boundedProcess(command, args, {
    cwd: options.workspace,
    env: options.env,
    lifetime: options.lifetime,
    input: true,
    signal: controller.signal,
    timeoutMs: options.outerMs ?? 360000,
    maxBytes: 20 * 1024 * 1024,
    onStop: (why) => {
      failure ??= why;
      if (answerStart !== null) answerEnd ??= performance.now();
    },
    onSpawn: (c) => {
      child = c;
      setupTimer = setTimeout(() => fail("setup-timeout"), setupMs);
      send("get_commands", "commands");
    },
    onChunk: (stream, bytes) => {
      fs.appendFileSync(path.join(artifacts, stream + ".raw"), bytes, {
        mode: 0o600,
      });
      if (stream !== "stdout") return;
      buffer += decoder.write(bytes);
      if (buffer.length > 4 * 1024 * 1024) throw new Error("RPC line limit");
      let index;
      while ((index = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, index).replace(/\r$/, "");
        buffer = buffer.slice(index + 1);
        if (line) receive(JSON.parse(line));
      }
    },
  }).finally(() => {
    clearTimeout(setupTimer);
    clearTimeout(answerTimer);
  });
  if (!settled && !failure) failure = result.reason ?? "unexpected-pi-exit";
  if (result.code !== 0 && !failure) failure = "pi-exit-error";
  if (!turns.length && !failure) failure = "missing-terminal-assistant";
  const final = turns.at(-1),
    reported = turns.map((m, i) => ({
      turn: i + 1,
      provider: m.provider ?? null,
      model: m.model ?? null,
      stopReason: m.stopReason,
      usage: m.usage ?? null,
      scope: "Pi-visible-finalized-assistant",
    }));
  return {
    failure,
    settled,
    taskPromptSendAttempted: answerStart !== null,
    process: { ...result, stdout: undefined, stderr: undefined },
    answerWallMs:
      answerStart === null
        ? null
        : Math.round((answerEnd ?? performance.now()) - answerStart),
    visibleTurns: reported,
    finalText:
      (Array.isArray(final?.content) ? final.content : [])
        .filter((x) => x.type === "text")
        .map((x) => x.text)
        .join("") ?? null,
    usageIncomplete: Boolean(failure || observedTotals(turns) === null),
    observedReportedTotals: failure ? null : observedTotals(turns),
    allUpstreamUsage: null,
    upstreamBillingStopGuaranteed: false,
  };
}
function observedTotals(turns) {
  if (
    !turns.length ||
    turns.some(
      (m) =>
        !m.usage ||
        ["input", "output", "cacheRead", "cacheWrite"].some(
          (k) => !Number.isFinite(m.usage[k]) || m.usage[k] < 0
        )
    )
  )
    return null;
  const sums = {};
  for (const k of ["input", "output", "cacheRead", "cacheWrite"])
    sums[k] = turns.reduce((n, m) => n + m.usage[k], 0);
  sums.reasoning = turns.every((m) => Number.isFinite(m.usage.reasoning))
    ? turns.reduce((n, m) => n + m.usage.reasoning, 0)
    : null;
  return sums;
}
async function executeCell(
  folder,
  id,
  {
    allowModelCalls = false,
    approvedProtocolSha256,
    piCommand,
    answerWallMs,
    setupMs,
    outerMs,
  } = {}
) {
  process.umask(0o077);
  const cellStarted = performance.now();
  folder = fs.realpathSync(folder);
  const protocol = validateProtocol(folder);
  const mock = Boolean(piCommand);
  if (!mock) {
    assert.equal(
      approvedProtocolSha256,
      sha(path.join(folder, "protocol.json")),
      "exact human-approved protocol digest required"
    );
    assert(
      answerWallMs === undefined &&
        setupMs === undefined &&
        outerMs === undefined,
      "live time limits are fixed"
    );
  }
  assert(
    mock || allowModelCalls,
    "explicit --allow-model-calls required after human approval"
  );
  assert(
    !protocol.validationOnly || mock,
    "validation-only protocol cannot run paid calls"
  );
  assert(
    !fs.existsSync(path.join(folder, "STOP.json")),
    "pilot stopped for review"
  );
  const cell = protocol.cells.find((x) => x.id === id);
  assert(cell, "unknown cell");
  const codexLoopback = mock ? piCommand.fixture?.codexLoopbackUrl : undefined;
  const fixtureModels = codexLoopback
    ? loopbackModels(codexLoopback, {
        validationOnly: protocol.validationOnly,
        mock,
        provider: cell.provider,
      })
    : null;
  for (const previous of protocol.cells.slice(0, Number(id)))
    assert(
      fs.existsSync(path.join(folder, previous.id, "result.json")),
      "execute fixed order"
    );
  const artifacts = path.join(folder, id),
    workspace = path.join(folder, "active-workspace"),
    workspaceArchive = path.join(artifacts, "workspace"),
    home = path.join(folder, "active-home");
  fs.mkdirSync(artifacts, { mode: 0o700 });
  fs.mkdirSync(workspace, { mode: 0o700 });
  assert.deepEqual(fs.readdirSync(workspace), []);
  const workspaceIdentity = fs
    .statSync(workspace, { bigint: true })
    .ino.toString();
  write(path.join(artifacts, "claim.json"), {
    cell,
    validationOnly: mock,
    startedAt: new Date().toISOString(),
  });
  const common = compiledModules(protocol.runtime.compiled);
  fs.mkdirSync(path.join(workspace, ".pi"), { mode: 0o700 });
  const settings = {
    ...common.PI_TASK_SETTINGS,
    defaultTools: cell.arm === "qni-assisted" ? ["qni"] : [],
  };
  write(path.join(workspace, ".pi/settings.json"), settings);
  const bridgeSettings = {
    ...common.CLAUDE_BRIDGE_CONFIG,
    provider: {
      ...common.CLAUDE_BRIDGE_CONFIG.provider,
      strictMcpConfig: true,
      autoMemoryEnabled: false,
    },
    askClaude: { enabled: false },
    startupNoticeShown: new Date().toISOString().slice(0, 10),
  };
  write(path.join(workspace, ".pi/claude-bridge.json"), bridgeSettings);
  const configFiles = initializeHome(home, settings, bridgeSettings).concat([
    path.join(workspace, ".pi/settings.json"),
    path.join(workspace, ".pi/claude-bridge.json"),
  ]);
  if (fixtureModels)
    fs.writeFileSync(
      path.join(home, ".pi/agent/models.json"),
      JSON.stringify(fixtureModels, null, 2) + "\n",
      { mode: 0o600 }
    );
  const configHashes = settingsHashes(configFiles);
  write(path.join(artifacts, "nonsecret-settings.json"), configHashes);
  write(path.join(workspace, ".pi/pilot-cell.json"), {
    ...cell,
    runtime: protocol.runtime,
    workspace,
    artifacts,
  });
  if (mock && piCommand.fixture)
    write(path.join(workspace, ".pi/native-fixture.json"), {
      ...piCommand.fixture,
      validationOnly: true,
    });
  let result,
    homeConsumersEnded = true;
  try {
    const env = cellEnvironment(
      home,
      common.CLAUDE_BRIDGE_PROCESS_ENV,
      mock ? (piCommand.inheritedEnvironment ?? {}) : process.env
    );
    const mounts = credentialMounts(
      home,
      protocol.credentialBindings,
      cell.provider,
      { validationOnly: mock }
    );
    const probe = await runQni(protocol.runtime, workspace, [
      "add",
      "H",
      "--qubit",
      "0",
      "--step",
      "0",
    ]);
    assert.equal(probe.code, 0, "qni sandbox preflight");
    fs.unlinkSync(path.join(workspace, "circuit.json"));
    const command = piCommand?.command ?? process.execPath,
      prefix = piCommand?.prefix ?? [
        path.join(protocol.environment.piRuntimeTrees[0].directory, "cli.js"),
      ];
    const lifetime = {
      deadlineMs: CAPS.piOsLifetimeMs,
      readOnly: [
        __dirname,
        protocol.runtime.compiled,
        protocol.runtime.modules,
        protocol.runtime.package,
        path.dirname(protocol.bridgeExtension),
        ...(protocol.environment?.runtimeReadOnly ?? []),
        ...(piCommand?.readOnly ?? []),
        ...prefix.filter((p) => path.isAbsolute(p) && fs.existsSync(p)),
      ],
      writable: [workspace, artifacts, home],
      mounts,
    };
    homeConsumersEnded = false;
    const version = await boundedProcess(command, [...prefix, "--version"], {
      cwd: workspace,
      timeoutMs: 5000,
      maxBytes: 4096,
      env,
      lifetime,
    });
    homeConsumersEnded = version.ownedPidNamespaceEnded === true;
    assert.equal(version.code, 0);
    assert.match(version.stdout, /1\.5\.0/);
    const args = [
      ...prefix,
      "--mode",
      "rpc",
      "--approve",
      "--offline",
      "--provider",
      cell.provider,
      "--model",
      cell.model,
      "--thinking",
      "high",
      "--no-session",
      "--no-builtin-tools",
      "--no-context-files",
      "--no-skills",
      "--no-extensions",
      "--no-prompt-templates",
      ...(cell.provider === "claude-bridge"
        ? ["-e", protocol.bridgeExtension]
        : []),
      "-e",
      path.join(__dirname, "qni_pilot_extension.js"),
      "--system-prompt",
      fs.readFileSync(path.join(folder, "system.txt"), "utf8"),
    ];
    homeConsumersEnded = false;
    result = await runRpc(command, args, {
      cell,
      workspace,
      artifacts,
      user: fs.readFileSync(path.join(folder, "user.txt"), "utf8"),
      env,
      lifetime,
      expectedBaseUrl: codexLoopback
        ? new URL(codexLoopback).origin
        : undefined,
      answerWallMs,
      setupMs,
      outerMs,
    });
    homeConsumersEnded = result.process.ownedPidNamespaceEnded === true;
    validateProtocol(folder);
    assert.deepEqual(
      settingsHashes(configFiles),
      configHashes,
      "nonsecret settings changed during cell"
    );
    const stopFile = path.join(artifacts, "tool-stop.json");
    if (fs.existsSync(stopFile))
      result.failure = JSON.parse(fs.readFileSync(stopFile)).kind;
    if (!result.failure) {
      let submission;
      try {
        submission = common.convertNeutralCircuitJsonToQniSubmission({
          availableGates: protocol.availableGates,
          submissionText: result.finalText ?? "",
        });
      } catch (error) {
        if (error.name !== "NeutralCircuitJsonSubmissionError") throw error;
        result.conversionError = error.message;
        submission = "qni __invalid-neutral-circuit-json-submission__\n";
      }
      const file = path.join(artifacts, "submission.qni");
      fs.writeFileSync(file, submission, { mode: 0o600, flag: "wx" });
      const grade = await boundedProcess(
        process.execPath,
        [
          path.join(protocol.runtime.compiled, "bin/qni.js"),
          "benchmark",
          "run",
          protocol.taskFile,
          file,
          "--json",
        ],
        { cwd: ROOT, timeoutMs: 10000, maxBytes: 1024 * 1024 }
      );
      if (grade.reason) throw new Error("grading execution error");
      result.grading = JSON.parse(grade.stdout);
      result.gradingWallMs = grade.elapsedMs;
      assert.equal(result.grading.taskId, TASK);
      assert.equal(result.grading.exitCode, grade.code);
      if (result.grading.status === "error")
        throw new Error("unexplained grading error");
    }
  } catch (error) {
    result = {
      ...result,
      failure: "preparation-or-execution-error",
      error: error.message,
      usageIncomplete: true,
      allUpstreamUsage: null,
    };
  }
  try {
    fs.renameSync(workspace, workspaceArchive);
  } catch (error) {
    result = {
      ...result,
      failure: "workspace-archive-error",
      error: error.message,
    };
  }
  let homeCleanup;
  try {
    homeCleanup = cleanupOwnedHome(home, {
      consumersEnded: homeConsumersEnded,
    });
  } catch {
    homeCleanup = {
      deleted: false,
      blocked: true,
      homeRetained: true,
      private: true,
      path: home,
      reason: homeConsumersEnded
        ? "consumer-check-or-home-identity-unverified"
        : "consumer-exit-unconfirmed",
    };
    result = {
      ...result,
      failure: result.failure ?? "temporary-home-cleanup-blocked",
    };
  }
  result = {
    ...result,
    homeCleanup,
    cell,
    workspaceIdentity,
    workspaceModelPath: workspace,
    workspaceArchive,
    validationOnly: mock,
    operatorAssertedModelCallApproval: !mock && allowModelCalls,
    approvedProtocolSha256: mock ? null : approvedProtocolSha256,
    protocolSha256: sha(path.join(folder, "protocol.json")),
    finishedAt: new Date().toISOString(),
    cellWallMs: Math.round(performance.now() - cellStarted),
    upstreamBillingStopGuaranteed: false,
  };
  write(path.join(artifacts, "result.json"), result);
  if (result.failure)
    write(path.join(folder, "STOP.json"), {
      cell: cell.id,
      reason: result.failure,
      reviewRequired: true,
    });
  return result;
}
module.exports = {
  MODELS,
  TASK,
  prepare,
  validateProtocol,
  runRpc,
  executeCell,
  treeHash,
  observedTotals,
  inspectEnvironment,
};
if (require.main === module)
  (async () => {
    const [mode, folder, id, ...flags] = process.argv.slice(2);
    if (mode === "--prepare") {
      assert(
        flags.length === 0,
        "credential binding/write scopes are disabled pending approval"
      );
      const p = prepare(folder, { bridgeExtension: id });
      console.log(
        JSON.stringify({ protocolSha256: p.sha256, cells: 8, modelCalls: 0 })
      );
    } else if (mode === "--run-cell") {
      assert(
        flags.length === 3 &&
          flags[0] === "--allow-model-calls" &&
          flags[1] === "--protocol-sha" &&
          /^[a-f0-9]{64}$/.test(flags[2]),
        "explicit approval flag and exact protocol digest required"
      );
      const r = await executeCell(folder, id, {
        allowModelCalls: true,
        approvedProtocolSha256: flags[2],
      });
      console.log(
        JSON.stringify({
          cell: id,
          failure: r.failure ?? null,
          validationOnly: false,
        })
      );
      if (r.failure) process.exitCode = 1;
    } else
      throw new Error(
        "Use --prepare OUT ISOLATED_BRIDGE or --run-cell OUT ID --allow-model-calls --protocol-sha SHA (requires human approval)."
      );
  })().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
