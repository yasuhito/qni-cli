// Offline derivation of a second, fixed pilot. Never opens auth or sends requests.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const {
  makeSchedule,
  SEED,
  MODELS,
  TASKS,
} = require("./prepare_qni_paired_pilot");
const BASE =
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104",
  INPUT = BASE + "/paired-policy-review-private/candidate-plan-01",
  OUTPUT = BASE + "/paired-required-verification-private/candidate-plan-01",
  BASE_SHA = "398960948728fae750cf3ca75c66ee16db1c505971d1e1eb7441b399d41d4b3b";
const hash = (x) => crypto.createHash("sha256").update(x).digest("hex"),
  sha = (f) => hash(fs.readFileSync(f));
const CAPS = {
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
};
const COMMON =
  "最終提出の前に、候補が課題と利用可能ゲートの条件を満たすか確認してください。";
const CONTROL =
  "追加の確認手順: 道具はありません。最終回答の前に、自分の推論で候補の正しさを確認してください。最終提出は同じ中立 JSON だけです。";
const REQUIRED =
  "追加の必須確認手順: 最終回答の前に、qni で提出予定の候補回路を構成し、run または expect を実行して実際に返された出力を確認してください。課題に関連する入力状態や性質を自分で選び、必要なら修正して再確認してください。入力状態の準備には state を使い、候補のゲートと分けてください。検算した候補と同じゲート操作を最終 JSON に提出してください。独立なゲートの並列配置はかまいません。全ゼロ入力だけの実行を任意入力の証明とは扱わないでください。説明や検算記録は最終回答に混ぜず、最終提出は同じ中立 JSON だけです。";
function transform(system, user, tool) {
  const optional =
    "提示された道具の利用は任意です。道具を使わずに解答してもかまいません。";
  assert.equal(system.split(optional).length, 2);
  const newTool = structuredClone(tool);
  newTool.description = newTool.description.replace(
    "Optional tool for checking only your own circuit. Tool use is optional; a final answer without tool calls is valid.",
    "Tool for the required verification workflow. Construct your candidate and inspect actual run/expect output before final JSON. Use state to configure test inputs separately from candidate gates."
  );
  assert(!/Tool use is optional|Optional tool/.test(newTool.description));
  return {
    system: system.replace(optional, COMMON),
    control:
      user.replace(
        "提示された道具だけを任意で使えます。",
        "許可された確認手段だけを使えます。"
      ) +
      "\n\n" +
      CONTROL,
    required:
      user.replace(
        "提示された道具だけを任意で使えます。",
        "許可された確認手段だけを使えます。"
      ) +
      "\n\n" +
      REQUIRED,
    tool: newTool,
  };
}
async function prepare(output = OUTPUT) {
  process.umask(0o077);
  assert.equal(path.resolve(output), OUTPUT);
  assert(!fs.existsSync(output), "new candidate required");
  assert.equal(sha(INPUT + "/plan.json"), BASE_SHA);
  const base = JSON.parse(fs.readFileSync(INPUT + "/plan.json"));
  assert.deepEqual(base.caps, CAPS);
  const plan = structuredClone(base),
    originalTool = JSON.parse(fs.readFileSync(INPUT + "/qni-tool.json")),
    system = fs.readFileSync(INPUT + "/system.txt", "utf8");
  const sdk =
      "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/system-prompt.js",
    { buildSystemPrompt } = await import(sdk);
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  const write = (name, text) => {
    const file = path.join(output, name);
    fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
    fs.writeFileSync(file, text, { mode: 0o600, flag: "wx" });
  };
  let shared, tool;
  plan.tasks = base.tasks.map((t) => {
    const input = transform(
      system,
      fs.readFileSync(INPUT + "/" + t.userFile, "utf8"),
      originalTool
    );
    shared = input.system;
    tool = input.tool;
    const files = {};
    const hashes = {};
    for (const [arm, text] of [
      ["no-tools", input.control],
      ["qni-assisted", input.required],
    ]) {
      const file = "prompts/" + t.taskId + "/" + arm + ".txt";
      write(file, text);
      files[arm] = file;
      hashes[arm] = hash(text);
    }
    return {
      taskId: t.taskId,
      availableGates: t.availableGates,
      taskFileSha256: t.taskFileSha256,
      systemFile: "system.txt",
      systemSha256: hash(shared),
      armUserFiles: files,
      userSha256ByArm: hashes,
    };
  });
  const workspace = output + "/active-workspace",
    none = buildSystemPrompt({
      customPrompt: shared,
      cwd: workspace,
      selectedTools: [],
    }),
    aided = buildSystemPrompt({
      customPrompt: shared,
      cwd: workspace,
      selectedTools: ["qni"],
    });
  assert.equal(none, aided);
  write("system.txt", shared);
  write("effective-system.txt", none);
  write("qni-tool.json", JSON.stringify(tool, null, 2) + "\n");
  Object.assign(plan, {
    schema: "qni-required-verification-plan-v1",
    conditionName: "required-verification-v1",
    baseCandidateSha256: BASE_SHA,
    sourceHead: "1dc2a6944c35810f63ec40427e24c6263c739429",
    liveAuthorized: false,
    systemSha256: hash(shared),
    effectivePiSystemSha256: hash(none),
    toolSha256: sha(output + "/qni-tool.json"),
    seed: SEED,
    orderRelationship:
      "same preregistered balanced order as optional pilot; all sessions and answers fresh",
    workspace,
    comparison:
      "required verification workflow plus qni versus reasoned self-check without tools; not pure availability",
  });
  plan.cells = base.cells.map((c) => {
    const t = plan.tasks.find((t) => t.taskId === c.taskId);
    return {
      ...c,
      conditionName: plan.conditionName,
      workspace,
      userFile: t.armUserFiles[c.arm],
      userSha256: t.userSha256ByArm[c.arm],
      systemSha256: plan.systemSha256,
      effectivePiSystemSha256: plan.effectivePiSystemSha256,
    };
  });
  plan.verificationContract = {
    candidateConstruction: true,
    successfulActualRunOrExpect: true,
    realOutputReturnedBeforeFinal: true,
    finalCandidateMatch:
      "same per-qubit gate traces, controls/targets; numeric angle tolerance1e-12; independent placement allowed, not arbitrary equivalent decompositions",
    snapshotBytes: 65536,
    finalJsonBytes: 65536,
    primary: "correct answer AND workflow compliance / attempted slots",
    noncomplianceKind: "protocol_noncompliance",
    answerGradePreserved: true,
    noncomplianceStopsCounterpart: false,
    meaningfulness:
      "record zero-only/nonzero input and observable identity separately; never posthoc correctness gate; no general-input proof",
  };
  plan.policy = {
    ...plan.policy,
    toolUse: "required for qni-assisted; reasoned self-check for no-tools",
    primaryComparison: plan.comparison,
    primaryMetric: plan.verificationContract.primary,
    answerMetric: "grade correct / attempted, reported separately",
    protocol_noncompliance:
      "attempted/nonpass primary outcome; continue unstarted after verified cleanup, no retry",
    upstreamUsage: null,
  };
  plan.history = {
    ...plan.history,
    optionalPilotResultPreserved: "23/24; no qni calls; not reused or replaced",
    priorMatrixAnswersReused: false,
    optionalAnswersReused: false,
  };
  write("plan.json", JSON.stringify(plan, null, 2) + "\n");
  checkRequiredPlan(output);
  return {
    planSha: sha(output + "/plan.json"),
    toolSha: plan.toolSha256,
    systemSha: plan.systemSha256,
    effectiveSystemSha: plan.effectivePiSystemSha256,
    users: plan.tasks.map((t) => ({
      taskId: t.taskId,
      hashes: t.userSha256ByArm,
    })),
  };
}
function checkRequiredPlan(output) {
  const p = JSON.parse(fs.readFileSync(output + "/plan.json"));
  assert.equal(p.schema, "qni-required-verification-plan-v1");
  assert.equal(p.conditionName, "required-verification-v1");
  assert.equal(p.baseCandidateSha256, BASE_SHA);
  assert.equal(p.sourceHead, "1dc2a6944c35810f63ec40427e24c6263c739429");
  assert.equal(p.seed, SEED);
  assert.equal(p.liveAuthorized, false);
  assert.deepEqual(p.caps, CAPS);
  assert.deepEqual(
    p.cells.map(({ id, pairId, provider, model, effort, taskId, arm }) => ({
      id,
      pairId,
      provider,
      model,
      effort,
      taskId,
      arm,
    })),
    makeSchedule()
  );
  assert.deepEqual(p.tasks.map((t) => t.taskId).sort(), [...TASKS].sort());
  const safe = (relative) => {
    assert(!path.isAbsolute(relative) && !relative.split("/").includes(".."));
    let f = output;
    for (const bit of relative.split("/")) {
      f = path.join(f, bit);
      assert(!fs.lstatSync(f).isSymbolicLink());
    }
    return fs.readFileSync(f);
  };
  assert.equal(hash(safe("system.txt")), p.systemSha256);
  assert.equal(hash(safe("effective-system.txt")), p.effectivePiSystemSha256);
  assert.equal(hash(safe("qni-tool.json")), p.toolSha256);
  for (const c of p.cells) {
    const t = p.tasks.find((t) => t.taskId === c.taskId);
    assert.equal(c.workspace, p.workspace);
    assert.equal(c.userFile, "prompts/" + c.taskId + "/" + c.arm + ".txt");
    assert.equal(c.userFile, t.armUserFiles[c.arm]);
    assert.equal(hash(safe(c.userFile)), c.userSha256);
    assert.equal(c.userSha256, t.userSha256ByArm[c.arm]);
    assert.equal(c.systemSha256, p.systemSha256);
    assert.equal(c.effectivePiSystemSha256, p.effectivePiSystemSha256);
    assert.deepEqual(c.declaredTools, c.arm === "qni-assisted" ? ["qni"] : []);
  }
  return true;
}
if (require.main === module)
  (async () => {
    const [mode, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    if (mode === "--prepare") console.log(JSON.stringify(await prepare()));
    else {
      assert.equal(mode, "--check");
      checkRequiredPlan(OUTPUT);
      console.log("required pilot verified; no model or auth access");
    }
  })().catch(() => {
    console.error("Required pilot preparation refused; no model dispatch.");
    process.exitCode = 1;
  });
module.exports = {
  prepare,
  checkRequiredPlan,
  transform,
  CAPS,
  COMMON,
  CONTROL,
  REQUIRED,
  OUTPUT,
  BASE_SHA,
};
