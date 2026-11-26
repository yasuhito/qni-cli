// Development evaluation driver: one cell (arm x effort x task) per call.
// It mirrors the session body of qni_paired_cell.js runCell and the grading and
// classification of finishCell, without the frozen-bundle machinery
// (authorization, freeze, seals, version profiles, predecessor order, pause files).
// Nothing here may write under the formal evidence root. Never pauses: a failed
// cell is recorded and the caller continues.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const paired = require("./qni_paired_cell"),
  pairedExtension = require("./qni_paired_extension"),
  { createController } = pairedExtension,
  { safeMessage } = require("./qni_native_cell"),
  { gradeKind } = require("./prepare_qni_paired_pilot"),
  { cellEnvironment, validateBindings } = require("./qni_pilot_environment"),
  { boundedProcess } = require("./qni_pilot_tool"),
  { writeNewJson } = require("./qni_durable_json"),
  { treeHash } = require("./qni_assistance_pilot"),
  { assertDevDestination, verifyPins } = require("./qni_dev_preflight"),
  devTool = require("./qni_dev_tool"),
  bashTool = require("./qni_dev_bash_tool");
const ROOT = path.resolve(__dirname, ".."),
  HOME = "/home/yasuhito",
  DEV_ROOT = HOME + "/.local/share/qni-evidence/dev-loop-20261123",
  V8_PLAN =
    HOME +
    "/.local/share/qni-evidence/model-effort-matrix-20261104/full-native-luna-remaining-v8-private/candidate-plan-01",
  VARIANTS = path.join(__dirname, "qni_dev_variants");
const sha = (data) => crypto.createHash("sha256").update(data).digest("hex"),
  shaFile = (file) => sha(fs.readFileSync(file)),
  read = (file) => JSON.parse(fs.readFileSync(file, "utf8")),
  slug = (taskId) => taskId.replace(/\//g, "__");
function sampleHostLoad() {
  const raw = fs.readFileSync("/proc/loadavg", "utf8").trim();
  return { at: new Date().toISOString(), raw };
}
function variantFiles(name, dir = VARIANTS) {
  const base = path.join(dir, name);
  assert(fs.existsSync(base + "/variant.json"), "unknown variant " + name);
  return fs
    .readdirSync(base)
    .sort()
    .map((f) => path.join(base, f));
}
const checkOptional = "two-stage-check-v1";
const checkRequired = "two-stage-check-required-v1";
const checkRequiredV2 = "two-stage-check-required-v2";
const needsCheck = (variant) =>
  variant === checkRequired || variant === checkRequiredV2;
const hasCheck = (variant) => variant === checkOptional || needsCheck(variant);
// The variant hash covers its files, the validator module, this driver and the built tree.
function variantSha256(name, options = {}) {
  const h = crypto.createHash("sha256");
  for (const file of variantFiles(name, options.variantsDir)) {
    h.update(path.basename(file) + "\0");
    h.update(fs.readFileSync(file));
  }
  h.update(shaFile(path.join(__dirname, "qni_dev_tool.js")));
  h.update(shaFile(__filename));
  if (name === "bash-cli-v1")
    h.update(shaFile(path.join(__dirname, "qni_dev_bash_tool.js")));
  if (hasCheck(name)) {
    h.update(shaFile(path.join(__dirname, "qni_dev_check_tool.js")));
    const extended = name === checkRequiredV2;
    h.update(
      extended
        ? (options.checkV2DistSha256 ?? treeHash(ROOT + "/dist-check-v2"))
        : (options.checkDistSha256 ?? treeHash(ROOT + "/dist-check"))
    );
    if (name === checkOptional)
      h.update(shaFile(path.join(VARIANTS, "two-stage-v1/stage-two.txt")));
    else
      h.update(
        shaFile(path.join(VARIANTS, checkOptional, "check-description.txt"))
      );
    if (extended)
      h.update(shaFile(path.join(VARIANTS, checkRequired, "stage-two.txt")));
  }
  h.update(options.distSha256 ?? treeHash(ROOT + "/dist"));
  return h.digest("hex");
}
function variantFile(name, file, dir = VARIANTS) {
  const p = path.join(dir, name, file);
  return fs.existsSync(p) ? p : null;
}
// Formal tool plus the variant's message and alias handling at the result boundary.
function variantExecute(variantName) {
  const native = require("./qni_native_tool");
  return async (runtime, workspace, args, signal, opts) => {
    if (hasCheck(variantName) && args?.[0] === "check") {
      const extended = variantName === checkRequiredV2;
      return require("./qni_dev_check_tool").runCheck(
        {
          ...runtime,
          compiled: ROOT + (extended ? "/dist-check-v2" : "/dist-check"),
        },
        workspace,
        args,
        signal,
        extended ? { ...opts, extended } : opts
      );
    }
    const r = devTool.resolveArguments(variantName, args);
    const result = await native.runQni(
      runtime,
      workspace,
      r.args,
      signal,
      opts
    );
    if (
      r.message &&
      result.nativeClassification === "ordinary_tool_error" &&
      result.code === 1
    ) {
      const text = r.message + "\n";
      return { ...result, stderr: text, ...native.capToolText(text) };
    }
    return result;
  };
}
const assistantText = (turn) =>
  (turn?.content ?? [])
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");

function submissionFor(task, submissionText) {
  const { convertNeutralCircuitJsonToQniSubmission } = require(
    ROOT + "/dist/evaluation_runner/neutral_circuit_json_submission.js"
  );
  try {
    return convertNeutralCircuitJsonToQniSubmission({
      availableGates: task.availableGates,
      submissionText,
    });
  } catch {
    return null;
  }
}

async function gradeSubmission(task, artifacts, submission, fakeGrade) {
  const candidate =
    submission ?? "qni __invalid-neutral-circuit-json-submission__\n";
  try {
    fs.writeFileSync(artifacts + "/submission.qni", candidate, {
      flag: "wx",
      mode: 0o600,
    });
    const grade = fakeGrade
      ? await fakeGrade(task, candidate)
      : await boundedProcess(
          process.execPath,
          [
            ROOT + "/dist/bin/qni.js",
            "benchmark",
            "run",
            ROOT + "/benchmarks/quantum-katas/" + task.taskId + ".md",
            artifacts + "/submission.qni",
            "--json",
          ],
          { cwd: ROOT, timeoutMs: 10000, maxBytes: 1048576 }
        );
    writeNewJson(artifacts + "/grade-output.json", grade);
    if (grade.reason || grade.signal)
      return { kind: null, failure: "grader_error" };
    const parsed = JSON.parse(grade.stdout);
    assert.equal(parsed.taskId, task.taskId);
    const kind =
      parsed.status === "disallowed" &&
      parsed.exitCode === 2 &&
      grade.code === 2
        ? "invalid_submission"
        : gradeKind(parsed, grade.code);
    return { kind, failure: kind === "grader_error" ? "grader_error" : null };
  } catch {
    return { kind: null, failure: "grader_error" };
  }
}

async function runDevCell(options) {
  const {
    arm,
    effort,
    taskId,
    rep,
    variant = "baseline",
    outRoot = DEV_ROOT,
    planDir = V8_PLAN,
    fake,
    limits = {},
  } = options;
  assert(["qni-assisted", "no-tools"].includes(arm), "unknown arm");
  assert(Number.isInteger(rep) && rep >= 0, "rep required");
  const promptLineOnly = variant === "prompt-line-only-v1";
  const toolDeclOnly = variant === "tool-decl-only-v1";
  const withCheck = hasCheck(variant);
  const requiresCheck = needsCheck(variant);
  const twoStage = variant === "two-stage-v1" || withCheck;
  if (promptLineOnly) assert.equal(arm, "no-tools");
  if (toolDeclOnly || twoStage) assert.equal(arm, "qni-assisted");
  const dest = assertDevDestination(outRoot);
  if (!fake)
    assert(
      dest === DEV_ROOT || dest.startsWith(DEV_ROOT + path.sep),
      "dev evidence root required"
    );
  process.umask(0o077);
  const started = Date.now(),
    hostLoadStart = sampleHostLoad();
  const plan = read(planDir + "/plan.json");
  const task = plan.tasks.find((t) => t.taskId === taskId);
  assert(task, "unknown task");
  const template = plan.cells.find((c) => c.arm === arm);
  assert(template, "no template cell for arm");
  assert.equal(template.provider, "openai-codex", "dev driver supports Luna");
  const artifacts = path.join(
      dest,
      variant,
      "rep" + rep,
      "cells",
      `${arm}-${effort}-${slug(taskId)}`
    ),
    workspace = artifacts + "/workspace";
  fs.mkdirSync(artifacts, { recursive: true, mode: 0o700 });
  const finished = artifacts + "/result.json";
  assert(!fs.existsSync(finished), "cell already finished");
  fs.mkdirSync(workspace, { mode: 0o700 });
  assert.equal(fs.readdirSync(workspace).length, 0);
  const useVariant =
    arm === "qni-assisted" || promptLineOnly ? variant : "baseline";
  const optionalVerification =
    useVariant === "optional-tool-v1" || toolDeclOnly;
  const userArm = toolDeclOnly || twoStage ? "no-tools" : arm;
  // Keep the delivered cwd section equal to the paired no-tools baseline.
  // The real working directory stays isolated under the current variant.
  const promptWorkspace =
    promptLineOnly || toolDeclOnly || twoStage
      ? path.join(
          dest,
          "baseline",
          "rep" + rep,
          "cells",
          `no-tools-${effort}-${slug(taskId)}`,
          "workspace"
        )
      : workspace;
  const bashInterface = useVariant === "bash-cli-v1";
  const systemFile =
      (arm === "qni-assisted" && variantFile(variant, "system-qni.txt")) ||
      planDir + "/" + task.systemFile,
    toolFile =
      (arm === "qni-assisted" && variantFile(variant, "qni-tool.json")) ||
      planDir + "/qni-tool.json";
  const system = fs.readFileSync(systemFile, "utf8"),
    originalUser = fs.readFileSync(
      planDir + "/" + task.armUserFiles[userArm],
      "utf8"
    );
  assert.equal(
    sha(originalUser),
    task.userSha256ByArm[userArm],
    "user prompt drift against the formal plan"
  );
  let user = originalUser;
  if (useVariant === "optional-tool-v1" || promptLineOnly) {
    const requiredInstructions = promptLineOnly
      ? /^追加の確認手順: [^\r\n]+$/gm
      : /^追加の必須確認手順: [^\r\n]+$/gm;
    assert.equal([...user.matchAll(requiredInstructions)].length, 1);
    const optionalInstructions = fs
      .readFileSync(variantFile(useVariant, "user-verification.txt"), "utf8")
      .trimEnd();
    user = user.replace(requiredInstructions, () => optionalInstructions);
  }
  if (systemFile === planDir + "/" + task.systemFile)
    assert.equal(sha(system), plan.systemSha256 ?? sha(system));
  const cell = {
    ...template,
    ...(bashInterface ? { declaredTools: ["bash"] } : {}),
    ...(twoStage ? { declaredTools: [] } : {}),
    id: `${arm}-${effort}-${slug(taskId)}`,
    effort,
    effectiveEffort: effort === "off" ? "none" : effort,
    taskId,
    userSha256: sha(user),
    systemSha256: sha(system),
    workspace,
  };
  const { buildSystemPrompt } = await import(
    path.join(path.dirname(paired.SDK), "core/system-prompt.js")
  );
  const systemShaAt = (cwd, selectedTools = cell.declaredTools) =>
    sha(
      buildSystemPrompt({
        customPrompt: system,
        cwd,
        selectedTools,
      })
    );
  const initialSystemSha256 = systemShaAt(workspace);
  cell.effectivePiSystemSha256 =
    promptWorkspace === workspace
      ? initialSystemSha256
      : systemShaAt(promptWorkspace);
  let session,
    requestAdmitted = false,
    failure = null;
  let stageOne, stageTwo;
  const requestIdentity = twoStage ? { ...cell } : cell;
  const resourceKinds = [
    "wall_timeout",
    "output_limit",
    "turn_limit",
    "tool_budget",
  ];
  const stop = (kind) => {
    if (
      !failure ||
      (resourceKinds.includes(failure) && !resourceKinds.includes(kind))
    )
      failure = kind;
    if (!fs.existsSync(artifacts + "/stop.json"))
      writeNewJson(artifacts + "/stop.json", { kind: failure });
    void session?.abort();
  };
  const save = paired.createLedger(artifacts, stop, plan.caps.ledgerBytes);
  const controller = createController({
    arm,
    save,
    stop,
    nativeAssistance: true,
  });
  if (bashInterface) bashTool.adaptController(controller);
  if (twoStage) {
    const observe = controller.observeAssistant;
    controller.observeAssistant = (message) => {
      if (
        !requestIdentity.declaredTools.length &&
        message.content?.some((part) => part.type === "toolCall")
      )
        controller.fail("tool_security_violation");
      observe(message);
    };
  }
  function finishPrompt(events) {
    failure ??= controller.terminal;
    const accounts = paired.accounting(events);
    const last = accounts.visibleTurns.at(-1);
    if (last?.stopReason === "length") failure ??= "output_limit";
    else if (!last || last.stopReason !== "stop") failure ??= "transport_error";
    return { accounts, last };
  }
  async function promptStage(text, startEvent = 0) {
    const start = Date.now(),
      requests = controller.requests,
      calls = controller.calls;
    try {
      await session.prompt(text, { expandPromptTemplates: false });
    } catch {
      failure ??= controller.terminal ?? "transport_error";
    }
    const elapsedMs = Date.now() - start;
    const events = paired.recoverEvents(artifacts);
    const { accounts, last } = finishPrompt(events.slice(startEvent));
    const finalText = assistantText(last);
    const submission = failure ? null : submissionFor(task, finalText);
    return {
      endEvent: events.length,
      finalText,
      submission,
      stats: {
        failure,
        elapsedMs,
        modelRequests: controller.requests - requests,
        toolAttempts: controller.calls - calls,
        outputTokens: accounts.observedReportedTotals?.output ?? null,
        usageIncomplete: Boolean(failure || accounts.usageIncomplete),
        submissionValid: submission !== null,
        answerKind: null,
        graderFailure: null,
      },
    };
  }
  const runtime = {
    compiled: ROOT + "/dist",
    modules: ROOT + "/node_modules",
    package: ROOT + "/package.json",
  };
  const setupMs = limits.setupMs ?? 30000,
    wallMs = limits.wallMs ?? 300000;
  assert(setupMs > 0 && setupMs <= 30000 && wallMs > 0 && wallMs <= 300000);
  let setup = true;
  const setupTimer = setTimeout(
      () => stop("wall_timeout"),
      Math.max(1, setupMs - (Date.now() - started))
    ),
    wallTimer = setTimeout(
      () => stop("wall_timeout"),
      Math.max(1, wallMs - (Date.now() - started))
    );
  const previousCwd = process.cwd(),
    previousEnv = { ...process.env },
    vSha = variantSha256(useVariant, fake?.variantOptions);
  try {
    writeNewJson(artifacts + "/claim.json", {
      cell,
      arm,
      effort,
      taskId,
      rep,
      variant: useVariant,
      variantSha256: vSha,
      requestedVariant: variant,
      started,
      workspace,
      hostLoadStart,
      devDriverSha256: shaFile(__filename),
    });
    assert.equal(sha(user), cell.userSha256);
    assert.equal(
      shaFile(ROOT + "/benchmarks/quantum-katas/" + task.taskId + ".md"),
      task.taskFileSha256
    );
    const { PI_TASK_SETTINGS, CLAUDE_BRIDGE_PROCESS_ENV } = require(
      ROOT + "/dist/research_solver.js"
    );
    if (!fake) {
      verifyPins(plan);
      try {
        validateBindings({ pi: HOME + "/.pi/agent/auth.json" });
      } catch {
        stop("auth_error");
        throw new Error("auth metadata refused");
      }
      writeNewJson(artifacts + "/auth-metadata.json", {
        ownerModeAndNoSymlinksConfirmed: true,
        valuesRead: false,
      });
      const closed = cellEnvironment(
        HOME,
        CLAUDE_BRIDGE_PROCESS_ENV,
        process.env
      );
      for (const key of Object.keys(process.env)) delete process.env[key];
      Object.assign(process.env, closed);
    }
    Object.assign(process.env, CLAUDE_BRIDGE_PROCESS_ENV);
    process.env.ENABLE_TOOL_SEARCH = "false";
    fs.mkdirSync(workspace + "/.pi", { mode: 0o700 });
    writeNewJson(workspace + "/.pi/claude-bridge.json", {
      askClaude: { enabled: false },
    });
    process.chdir(workspace);
    const sdk = fake?.sdk ?? (await import(paired.SDK));
    let modelRuntime = fake?.modelRuntime;
    if (!modelRuntime) {
      try {
        modelRuntime = await sdk.ModelRuntime.create({
          authPath: HOME + "/.pi/agent/auth.json",
          modelsPath: null,
          allowModelNetwork: false,
          refreshOnCreate: false,
        });
      } catch {
        stop("auth_error");
        throw new Error("native runtime refused");
      }
    }
    const settingsManager = sdk.SettingsManager.inMemory(PI_TASK_SETTINGS),
      agentDir = artifacts + "/sdk-state";
    const execute = fake?.execute ?? variantExecute(useVariant);
    const tool = read(toolFile);
    if (withCheck)
      tool.description +=
        "\n" +
        fs
          .readFileSync(
            variantFile(checkOptional, "check-description.txt"),
            "utf8"
          )
          .trimEnd();
    const extensionOptions = {
      config: {
        arm: twoStage ? "no-tools" : arm,
        // Capture observations for both required and optional verification.
        requiredVerification: true,
        nativeAssistance: true,
        deadlineMs: started + wallMs,
        tool,
        runtime,
        workspace,
      },
      controller,
      save,
      execute,
    };
    let bashExecution;
    const resourceLoader = new sdk.DefaultResourceLoader({
      cwd: workspace,
      agentDir,
      settingsManager,
      noExtensions: true,
      additionalExtensionPaths: [],
      extensionFactories: [
        (pi) => {
          if (promptWorkspace !== workspace)
            pi.on("before_agent_start", (event) => ({
              // Project one leading system message. Updating cwd as a
              // transcript patch would still expose the original cwd.
              systemPrompt: buildSystemPrompt({
                ...event.systemPromptOptions,
                cwd: promptWorkspace,
              }),
            }));
          if (bashInterface)
            bashExecution = bashTool.registerBashTool(pi, extensionOptions);
          else pairedExtension(pi, extensionOptions);
        },
      ],
      noSkills: true,
      noPromptTemplates: true,
      noThemes: true,
      noContextFiles: true,
      systemPrompt: system,
      appendSystemPromptOverride: () => [],
    });
    await resourceLoader.reload();
    const ext = resourceLoader.getExtensions();
    assert.equal(ext.errors.length, 0);
    assert.equal(ext.extensions.length, 1);
    assert.equal(ext.runtime.pendingProviderRegistrations.length, 0);
    const model = modelRuntime.getModel(cell.provider, cell.model);
    paired.checkModel(model, cell, Boolean(fake), fake?.expectedBaseUrl);
    ({ session } = await sdk.createAgentSession({
      cwd: workspace,
      agentDir,
      modelRuntime,
      model,
      thinkingLevel: cell.effort,
      settingsManager,
      sessionManager: sdk.SessionManager.inMemory(workspace),
      resourceLoader,
      // The SDK allowlist controls the registry as well as the initial
      // loadout. Keep only qni registered and clear the active loadout below.
      tools: twoStage ? template.declaredTools : cell.declaredTools,
    }));
    session.subscribe((e) => {
      const record = {
        type: e.type,
        at: Date.now(),
        turn: controller.requests,
        requestAdmitted,
      };
      if (e.message) {
        record.message = safeMessage(e.message);
        if (e.message.role === "toolResult") {
          for (const key of ["toolCallId", "toolName", "isError"])
            if (e.message[key] !== undefined)
              record.message[key] = e.message[key];
        }
      }
      if (e.assistantMessageEvent)
        record.deltaType = e.assistantMessageEvent.type;
      for (const key of [
        "toolName",
        "toolCallId",
        "isError",
        "turnIndex",
        "aborted",
        "willRetry",
      ])
        if (e[key] !== undefined) record[key] = e[key];
      save(record);
      if (/retry|compact|summary/.test(e.type)) stop("unexpected_recovery");
      if (
        e.type === "message_end" &&
        e.message?.role === "assistant" &&
        e.message.stopReason === "error"
      )
        stop(paired.runtimeFailureKind(e.message));
      if (
        e.type === "message_end" &&
        e.message?.role === "assistant" &&
        (e.message.provider !== cell.provider || e.message.model !== cell.model)
      )
        stop("identity_error");
    });
    await session.bindExtensions({
      mode: "rpc",
      abortHandler: () => {
        void session.abort();
      },
      onError: () => stop("tool_internal_error"),
    });
    if (twoStage) session.setActiveToolsByName([]);
    paired.bindBounds(session, controller, requestIdentity, (admitted) => {
      requestAdmitted = admitted;
    });
    assert.deepEqual(session.getActiveToolNames(), cell.declaredTools);
    if (bashInterface) {
      assert.equal(typeof bashExecution, "function");
      assert.equal(
        session.getToolDefinition("bash")?.execute,
        bashExecution,
        "the native Bash tool must not be used"
      );
    }
    assert.equal(session.thinkingLevel, cell.effort);
    assert.equal(sha(session.systemPrompt), initialSystemSha256);
    writeNewJson(artifacts + "/startup.json", {
      provider: model.provider,
      model: model.id,
      api: model.api,
      baseUrl: model.baseUrl,
      effort: cell.effort,
      tools: session.getActiveToolNames(),
      settings: PI_TASK_SETTINGS,
      systemSha256: sha(system),
      userSha256: sha(user),
      effectiveSystemSha256: cell.effectivePiSystemSha256,
      ...(promptWorkspace !== workspace ? { promptWorkspace } : {}),
      variant: useVariant,
      variantSha256: vSha,
    });
    if (failure || Date.now() - started >= setupMs) {
      stop("wall_timeout");
      throw new Error("setup expired before prompt");
    }
    setup = false;
    clearTimeout(setupTimer);
    if (twoStage) {
      stageOne = await promptStage(user);
      if (Date.now() - started >= wallMs) stop("wall_timeout");
      if (!failure) {
        const next = fs
          .readFileSync(
            variantFile(
              requiresCheck ? checkRequired : "two-stage-v1",
              "stage-two.txt"
            ),
            "utf8"
          )
          .trimEnd();
        requestIdentity.declaredTools = template.declaredTools;
        requestIdentity.effectivePiSystemSha256 = systemShaAt(
          promptWorkspace,
          requestIdentity.declaredTools
        );
        session.setActiveToolsByName(requestIdentity.declaredTools);
        writeNewJson(artifacts + "/stage-two-input.json", {
          userSha256: sha(next),
          effectiveSystemSha256: requestIdentity.effectivePiSystemSha256,
          tools: session.getActiveToolNames(),
        });
        stageTwo = await promptStage(next, stageOne.endEvent);
      }
    } else {
      await session.prompt(user, { expandPromptTemplates: false });
      finishPrompt(paired.recoverEvents(artifacts));
    }
  } catch (error) {
    // Opt-in diagnosis of setup refusals; assertion texts only, never credentials.
    if (process.env.QNI_DEV_DEBUG)
      console.error(
        "dev cell error:",
        String(error?.stack ?? error).slice(0, 700)
      );
    failure ??= setup ? "identity_error" : "transport_error";
  } finally {
    clearTimeout(setupTimer);
    clearTimeout(wallTimer);
    session?.dispose();
    process.chdir(previousCwd);
    for (const key of Object.keys(process.env)) delete process.env[key];
    Object.assign(process.env, previousEnv);
  }
  const events = paired.recoverEvents(artifacts);
  const accounts = paired.accounting(events),
    last = accounts.visibleTurns.at(-1),
    selectedStage = stageTwo?.submission != null ? stageTwo : stageOne,
    finalText = twoStage
      ? (selectedStage?.finalText ?? "")
      : assistantText(last);
  const result = {
    arm,
    effort,
    taskId,
    rep,
    variant: useVariant,
    requestedVariant: variant,
    variantSha256: vSha,
    initialFailure: failure,
    failure,
    kind: null,
    answerKind: null,
    verification: null,
    finalText,
    modelRequests: controller.requests,
    toolAttempts: controller.calls,
    observedReportedTotals: accounts.observedReportedTotals,
    usageIncomplete: Boolean(failure || accounts.usageIncomplete),
    hostLoadStart,
  };
  if (twoStage)
    result.stages = {
      first: stageOne?.stats ?? null,
      second: stageTwo?.stats ?? null,
      selected:
        !selectedStage || selectedStage.stats.failure
          ? null
          : selectedStage === stageTwo
            ? 2
            : 1,
    };
  // Finish in process: grading and the mandatory verification of the qni arm.
  if (!failure || selectedStage?.submission != null) {
    const finalGrade = await gradeSubmission(
      task,
      artifacts,
      twoStage ? selectedStage?.submission : submissionFor(task, finalText),
      fake?.grade
    );
    result.kind = finalGrade.kind;
    result.failure ??= finalGrade.failure;
    result.answerKind = finalGrade.kind;
    if (selectedStage) {
      selectedStage.stats.answerKind = finalGrade.kind;
      selectedStage.stats.graderFailure = finalGrade.failure;
    }
    if (stageOne && selectedStage !== stageOne) {
      const firstDir = path.join(artifacts, "stage-one");
      fs.mkdirSync(firstDir, { mode: 0o700 });
      const firstGrade = await gradeSubmission(
        task,
        firstDir,
        stageOne.submission,
        fake?.grade
      );
      stageOne.stats.answerKind = firstGrade.kind;
      stageOne.stats.graderFailure = firstGrade.failure;
    }
    result.verification = {
      required: false,
      status: "not-applicable",
      compliant: null,
    };
    if (arm === "qni-assisted" && !finalGrade.failure) {
      try {
        const verify =
          fake?.verifyRequired ??
          require("./qni_native_verification").verifyRequired;
        result.verification = await verify({
          events,
          finalText,
          availableGates: task.availableGates,
          compiled: ROOT + "/dist",
          artifacts,
        });
        result.verification.required = !optionalVerification;
        if (!optionalVerification && !result.verification.compliant)
          result.kind = "protocol_noncompliance";
      } catch {
        if (optionalVerification) result.verification.status = "unavailable";
        else result.failure ??= "tool_internal_error";
      }
    }
  }
  result.kind =
    result.initialFailure ?? result.failure ?? result.kind ?? "grader_error";
  if (withCheck) {
    const { summarizeChecks } = require("./qni_dev_check_tool");
    let finalCircuit = null;
    if (selectedStage?.submission != null) {
      // The frozen verifier may have reconstructed this already.
      const existing = path.join(
        artifacts,
        "required-final-candidate/circuit.json"
      );
      try {
        if (fs.existsSync(existing)) finalCircuit = read(existing);
        else {
          const dir = path.join(artifacts, "check-final");
          fs.mkdirSync(dir, { mode: 0o700 });
          finalCircuit =
            require("./qni_required_verification").reconstructFinal({
              finalText,
              availableGates: task.availableGates,
              compiled: ROOT + "/dist",
              artifacts: dir,
            });
        }
      } catch {
        // An unavailable candidate leaves the telemetry's equality field unknown.
      }
    }
    result.checks = summarizeChecks(
      events,
      finalCircuit,
      ROOT + "/dist",
      result.stages.selected === 2
    );
    if (requiresCheck) {
      const successfulChecks = result.checks.filter(
        (check) =>
          check.kind === "tool_success" &&
          ["match", "mismatch"].includes(check.status)
      ).length;
      result.checkProcedure = {
        required: true,
        successfulChecks,
        status:
          !stageTwo?.finalText.trim() || stageTwo.stats.failure
            ? "not-applicable"
            : successfulChecks
              ? "compliant"
              : "protocol_noncompliance",
      };
    }
  }
  // Tool usage counts for the analysis of friction (structured fields only).
  const errors = {};
  let ordinary = 0;
  for (const e of events) {
    if (e.type === "tool_result" && e.kind === "ordinary_tool_error") {
      ordinary++;
      const text = String(e.result?.stderr ?? "")
        .trim()
        .split("\n")[0]
        .slice(0, 160);
      errors[text] = (errors[text] ?? 0) + 1;
    }
  }
  result.counts = {
    modelRequests: result.modelRequests,
    toolAttempts: result.toolAttempts,
    ordinaryToolErrors: ordinary,
    errorMessages: errors,
  };
  result.elapsedMs = Date.now() - started;
  result.hostLoadEnd = sampleHostLoad();
  writeNewJson(finished, result);
  return result;
}
if (require.main === module)
  (async () => {
    const o = JSON.parse(process.argv[2]);
    assert.equal(process.argv.length, 3);
    const r = await runDevCell(o);
    console.log(
      JSON.stringify({ kind: r.kind, failure: r.failure, ms: r.elapsedMs })
    );
  })().catch(() => {
    console.error("Dev cell refused; sensitive error text omitted.");
    process.exitCode = 1;
  });
module.exports = {
  runDevCell,
  variantSha256,
  variantExecute,
  DEV_ROOT,
  V8_PLAN,
};
