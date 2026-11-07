// Offline fixed new series. No auth, model requests, claim reset or old-plan rewriting.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const paired = require("./prepare_qni_paired_pilot");
const required = require("./prepare_qni_required_pilot");
const BASE =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104";
const INPUT = BASE + "/paired-policy-review-private/candidate-plan-01";
const OUTPUT =
  BASE + "/paired-native-verification-v2-private/candidate-plan-02";
const INPUT_SHA =
  "398960948728fae750cf3ca75c66ee16db1c505971d1e1eb7441b399d41d4b3b";
const SOURCE_HEAD = "6e161d123d205e2a8aeb37c9e7937d77158a21a8";
const APPROVED_PLAN =
  "54d88ece673497c15069b26f9f290de8cfc30f1fb455e685b018ba516956eb04";
const CAPS = Object.freeze({
  ...required.CAPS,
  visibleTurns: 64,
  qniCalls: 128,
  qniCallMs: 30000,
  finishMs: 30000,
  aggregateAnswerAndFinishMs: 7920000,
  pythonCpuSeconds: 25,
  pythonAddressSpaceBytes: 1073741824,
  pythonFileDescriptors: 64,
  pythonFileBytes: 65536,
});
const REQUIRED =
  required.REQUIRED.replace(
    "run または expect",
    "run の数値・記号計算、または対応する数値 expect"
  ) +
  " 記号表示は一般入力の証明ではありません。検算後に最終 JSON を提出してください。";
const DESCRIPTION =
  "Tool for required verification of only your own candidate. Construct the candidate, inspect actual numeric or symbolic run output or numeric expect output, then submit final neutral JSON with the same gates. Configure inputs with state, separately from candidate gates. Pass separate argv strings. Supported unitary commands: add, rm, clear, gate, state, variable, view, run, expect and native help. run permits --symbolic, --latex and supported symbolic --basis x/y/bell; expect is numeric and permits up to 8 Paulis, --json, --latex, --same-axis-correlations K. expect --symbolic is not implemented. Measurement, shots, seed and threshold are outside this profile. Standard native help is unmodified and includes general syntax examples. No shell, arbitrary code/files, network, benchmark, research or hidden grading. Unsupported benign arguments and domain errors return actionable feedback and consume the same quota. A confirmed per-operation resource stop permits a smaller check within the original remaining budget. Security/internal/availability/capture/cleanup faults stop. Limits: initialization-inclusive 300 seconds, 64 visible model requests, 128 admitted tool attempts, each operation <=30 seconds and remaining cell time, 8 qubits, 256 steps, 65536 circuit bytes, 8000 returned Unicode characters. Numeric samples and symbolic display are not general-input proofs. Final JSON must obey task available_gates.";
const hash = (x) => crypto.createHash("sha256").update(x).digest("hex"),
  sha = (f) => hash(fs.readFileSync(f));
async function prepare(output = OUTPUT) {
  process.umask(0o077);
  assert.equal(path.resolve(output), OUTPUT);
  assert(!fs.existsSync(output), "new candidate required");
  assert.equal(sha(INPUT + "/plan.json"), INPUT_SHA);
  const root = path.resolve(__dirname, "..");
  assert.equal(
    sha(root + "/docs/plans/qni-assistance-paired-comparison-2026-11-04.md"),
    APPROVED_PLAN
  );
  const base = JSON.parse(fs.readFileSync(INPUT + "/plan.json"));
  const originalTool = JSON.parse(fs.readFileSync(INPUT + "/qni-tool.json"));
  const system = fs.readFileSync(INPUT + "/system.txt", "utf8");
  const { buildSystemPrompt } =
    await import("/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent/dist/core/system-prompt.js");
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  const write = (name, text) => {
    const f = path.join(output, name);
    fs.mkdirSync(path.dirname(f), { recursive: true, mode: 0o700 });
    fs.writeFileSync(f, text, { mode: 0o600, flag: "wx" });
  };
  const tool = { ...originalTool, description: DESCRIPTION };
  let shared;
  const tasks = base.tasks.map((t) => {
    const x = required.transform(
      system,
      fs.readFileSync(INPUT + "/" + t.userFile, "utf8"),
      originalTool
    );
    shared = x.system;
    const texts = {
      "no-tools": x.control,
      "qni-assisted": x.required.replace(required.REQUIRED, REQUIRED),
    };
    const armUserFiles = {},
      userSha256ByArm = {};
    for (const [arm, text] of Object.entries(texts)) {
      const f = "prompts/" + t.taskId + "/" + arm + ".txt";
      write(f, text);
      armUserFiles[arm] = f;
      userSha256ByArm[arm] = hash(text);
    }
    return {
      taskId: t.taskId,
      availableGates: t.availableGates,
      taskFileSha256: t.taskFileSha256,
      systemFile: "system.txt",
      systemSha256: hash(shared),
      armUserFiles,
      userSha256ByArm,
    };
  });
  const workspace = output + "/active-workspace";
  const effective = buildSystemPrompt({
    customPrompt: shared,
    cwd: workspace,
    selectedTools: [],
  });
  assert.equal(
    effective,
    buildSystemPrompt({
      customPrompt: shared,
      cwd: workspace,
      selectedTools: ["qni"],
    })
  );
  write("system.txt", shared);
  write("effective-system.txt", effective);
  write("qni-tool.json", JSON.stringify(tool, null, 2) + "\n");
  const plan = {
    ...base,
    schema: "qni-native-verification-plan-v2",
    conditionName: "native-verification-v2",
    baseCandidateSha256: INPUT_SHA,
    sourceHead: SOURCE_HEAD,
    humanMessages: [34, 43],
    approvedProposalSha256: APPROVED_PLAN,
    liveAuthorized: false,
    caps: CAPS,
    systemSha256: hash(shared),
    effectivePiSystemSha256: hash(effective),
    toolSha256: sha(output + "/qni-tool.json"),
    workspace,
    tasks,
    seed: paired.SEED,
    comparison:
      "required native numeric/symbolic qni verification versus reasoned self-check; not pure tool availability",
    verificationContract: {
      finalCandidateMatch:
        "same per-qubit gate traces, controls/targets; angle tolerance1e-12; independent placement only",
      successfulActualRunOrExpect: true,
      realOutputAndSubsequentAdmittedResponseBeforeFinal: true,
      answerGradePreserved: true,
      generalInputProof: false,
      primaryMetrics: [
        "answer correct / attempted",
        "compliant correct / attempted",
      ],
      noncomplianceExcluded: false,
    },
    policy: {
      ...base.policy,
      toolUse: "required native numeric/symbolic verification",
      primaryMetrics: [
        "answer correct / attempted",
        "compliant correct / attempted",
      ],
      knownResourcesContinueOnlyAfterConfirmedCleanup: true,
      unavailable: "preauth refusal or pause, never security",
      upstreamUsage: null,
    },
    history: {
      ...base.history,
      oldOptionalAnswersReused: false,
      interruptedRequired4And20UnstartedFrozen: true,
    },
  };
  plan.cells = base.cells.map((c) => {
    const t = tasks.find((t) => t.taskId === c.taskId);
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
  // Override inherited optional-policy metadata as well as executable caps.
  Object.assign(plan.policy, {
    primaryComparison: plan.comparison,
    primaryMetric: plan.policy.primaryMetrics.join("; "),
    ordinary_tool_error: {
      ...base.policy.ordinary_tool_error,
      status: "approved by human43",
      toolCallBudget: 128,
      sameVisibleTurnLimit: 64,
    },
    executionFailures: [
      ...base.policy.executionFailures.filter(
        (k) => k !== "tool_resource_limit"
      ),
      "tool_unavailable",
    ],
    terminalKinds: [
      ...base.policy.terminalKinds,
      "protocol_noncompliance",
      "tool_unavailable",
    ],
    terminalToolFailures:
      "security/internal/availability/raw capture/uncertain cleanup pause; confirmed per-operation resource stops return bounded corrective feedback within the original cell budget",
    protocol_noncompliance:
      "attempted; answer grade preserved; continue unstarted only after verified cleanup",
  });
  write("plan.json", JSON.stringify(plan, null, 2) + "\n");
  checkNativePlan(output);
  return {
    planSha: sha(output + "/plan.json"),
    toolSha: plan.toolSha256,
    systemSha: plan.systemSha256,
    effectiveSystemSha: plan.effectivePiSystemSha256,
  };
}
function checkNativePlan(output) {
  const p = JSON.parse(fs.readFileSync(output + "/plan.json"));
  assert.equal(p.schema, "qni-native-verification-plan-v2");
  assert.equal(p.conditionName, "native-verification-v2");
  assert.equal(p.baseCandidateSha256, INPUT_SHA);
  assert.equal(p.sourceHead, SOURCE_HEAD);
  assert.equal(p.approvedProposalSha256, APPROVED_PLAN);
  assert.equal(p.liveAuthorized, false);
  assert.deepEqual(p.caps, CAPS);
  assert.equal(p.policy.ordinary_tool_error.toolCallBudget, 128);
  assert.equal(p.policy.ordinary_tool_error.sameVisibleTurnLimit, 64);
  assert.equal(p.policy.primaryComparison, p.comparison);
  assert.equal(p.policy.primaryMetric, p.policy.primaryMetrics.join("; "));
  assert.equal(p.seed, paired.SEED);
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
    paired.makeSchedule()
  );
  assert.deepEqual(
    p.tasks.map((t) => t.taskId).sort(),
    [...paired.TASKS].sort()
  );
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
      checkNativePlan(OUTPUT);
      console.log("native pilot verified; no auth/model requests");
    }
  })().catch(() => {
    console.error("Native pilot preparation refused; no model dispatch.");
    process.exitCode = 1;
  });
module.exports = {
  prepare,
  checkNativePlan,
  CAPS,
  OUTPUT,
  INPUT_SHA,
  SOURCE_HEAD,
  APPROVED_PLAN,
  DESCRIPTION,
  REQUIRED,
};
