// Fixed instruction61 preparation. Never rewrites either earlier series.
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
const previous = require("./prepare_qni_native_continuation"),
  prefix = require("./qni_remaining_prefix"),
  profile = require("./qni_native_remaining_profile"),
  { safeRead } = require("./prepare_qni_native_full_study");
const hash = previous.hash;
function checkOriginalPrefix() {
  const luna = require("./qni_native_luna_remaining_profile");
  require("./prepare_qni_native_luna_remaining").assertUnexecuted(
    path.dirname(luna.output),
    luna.workspace
  );
  return checkHistoricalPrefix();
}
function checkHistoricalPrefix() {
  previous.checkOriginalPrefix();
  prefix.checkContinuationPrefix();
  return true;
}
function originalPrefixFiles() {
  return [
    ...new Set([
      ...previous.originalPrefixFiles(),
      ...prefix.continuationPrefixFiles(),
    ]),
  ];
}
function loadInputs() {
  checkOriginalPrefix();
  const inputs = previous.loadInputs();
  prefix.checkContinuationPrefix();
  return inputs;
}
function buildPlan(inputs, effective) {
  const plan = previous.buildPlan(inputs, effective);
  Object.assign(plan, {
    schema: profile.planSchema,
    conditionName: profile.name,
    workspace: profile.workspace,
    firstSlot: 87,
    plannedAnswers: 2559,
    preparationInstruction: 61,
    systemChangeDisclosure:
      "User prompt bytes unchanged; effective system CWD changes to the fresh remaining workspace; the two earlier source versions remain separate.",
    humanMessages: [...profile.humanMessages],
    runtimeApproval: {
      ...plan.runtimeApproval,
      instruction: 61,
      privateRuntimeRestorationInstruction: 56,
      remainingPreparationInstruction: 61,
      liveExecuteGranted: false,
    },
    lineage: {
      ...plan.lineage,
      completedContinuationRoot: profile.completedRoot,
      completedContinuationHead: profile.completedHead,
      completedContinuationPlanSha256: profile.completedPlanSha,
      completedContinuationSealSha256: profile.completedSealSha256,
      prefix0086:
        "tool_security_violation; immutable despite separately diagnosed false positive",
      classificationFixHead: profile.classificationFixHead,
      nativeToolSha256: profile.nativeToolSha256,
    },
    history: { ...plan.history, completedContinuationFrozen: true },
    policy: {
      ...plan.policy,
      plannedDenominator:
        "2559 fresh remaining answers; original denominator 2646; original0033 unadjudicated; all87 prefix attempts preserved separately",
    },
  });
  plan.cells = plan.cells.slice(53).map((cell, i) => {
    assert.equal(cell.id, String(i + 87).padStart(4, "0"));
    return {
      ...cell,
      conditionName: profile.name,
      workspace: profile.workspace,
      recordId: "full-remaining-v1/" + cell.id,
    };
  });
  return plan;
}
function verifyRuntime(environment) {
  previous.verifyAcceptedRuntime(environment);
  assert.equal(
    hash(safeRead(__dirname, "qni_native_tool.js")),
    profile.nativeToolSha256,
    "reviewed classification repair drift"
  );
}
function checkContinuationPlan(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  assert(/^[a-f0-9]{64}$/.test(profile.planSha), "unready remaining plan");
  const inputs = loadInputs(),
    effective = previous.renderSystem(
      inputs.files["system.txt"],
      profile.workspace
    ),
    bytes = safeRead(output, "plan.json");
  assert.equal(hash(bytes), profile.planSha);
  previous.checkPlanData(JSON.parse(bytes), buildPlan(inputs, effective));
  assert.equal(
    safeRead(output, "effective-system.txt").toString("utf8"),
    effective
  );
  verifyRuntime(JSON.parse(bytes).environmentPins);
  for (const [file, content] of Object.entries(inputs.files))
    assert.deepEqual(safeRead(output, file), content);
  return true;
}
async function prepare(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  assert(!fs.existsSync(output), "new remaining candidate required");
  const inputs = loadInputs(),
    effective = previous.renderSystem(
      inputs.files["system.txt"],
      profile.workspace
    ),
    plan = buildPlan(inputs, effective);
  verifyRuntime(plan.environmentPins);
  let parent = path.dirname(output);
  while (!fs.existsSync(parent)) parent = path.dirname(parent);
  assert.equal(fs.realpathSync(parent), parent, "symlink output ancestor");
  process.umask(0o077);
  fs.mkdirSync(output, { recursive: true, mode: 0o700 });
  function write(file, content) {
    const dest = path.join(output, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true, mode: 0o700 });
    fs.writeFileSync(dest, content, { flag: "wx", mode: 0o600 });
  }
  for (const [file, content] of Object.entries(inputs.files))
    write(file, content);
  write("effective-system.txt", effective);
  write("plan.json", JSON.stringify(plan, null, 2) + "\n");
  return {
    planSha: hash(safeRead(output, "plan.json")),
    liveAuthorized: false,
    readiness:
      "PREPARED ONLY; new HEAD/freeze/review/checked EXECUTE still required",
  };
}
if (require.main === module)
  (async () => {
    const [mode, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    if (mode === "--prepare") console.log(JSON.stringify(await prepare()));
    else {
      assert.equal(mode, "--check");
      checkContinuationPlan();
      console.log("Remaining plan verified; no model requests");
    }
  })().catch(() => {
    console.error("Remaining preparation refused; no model dispatch.");
    process.exitCode = 1;
  });
module.exports = {
  prepare,
  checkContinuationPlan,
  checkOriginalPrefix,
  checkHistoricalPrefix,
  originalPrefixFiles,
  loadInputs,
  buildPlan,
  verifyRuntime,
};
