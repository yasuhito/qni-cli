// Local projection only. Never modify or finish any historical cell.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  profile = require("./qni_native_luna_remaining_v8_profile"),
  previous = require("./prepare_qni_native_luna_remaining_v7"),
  v7 = require("./qni_native_luna_remaining_v7_profile"),
  continuation = require("./prepare_qni_native_continuation"),
  { safeRead } = require("./prepare_qni_native_full_study"),
  { checkV7Prefix } = require("./qni_luna_v7_prefix");
function checkOriginalPrefix() {
  previous.checkOriginalPrefix();
  return checkV7Prefix(profile);
}
function originalPrefixFiles() {
  // Prefix contents are checked by their complete namespace seals on every load.
  // Freeze seal bytes, not duplicate evidence entries already verified by guards.
  return [
    profile.v7Seal,
    profile.v6Seal,
    profile.v5Seal,
    profile.v4Seal,
    profile.v3Seal,
    profile.predecessorSeal,
  ];
}
function projectPlan(original, effective) {
  const plan = previous.projectPlan(original, effective);
  assert.notEqual(original.cells[506].pairId, original.cells[507].pairId);
  assert.equal(original.cells[507].pairId, original.cells[508].pairId);
  Object.assign(plan, {
    schema: profile.planSchema,
    conditionName: profile.name,
    workspace: profile.workspace,
    firstSlot: profile.firstSlot,
    plannedAnswers: profile.plannedAnswers,
    lineage: {
      ...plan.lineage,
      sourceV7PlanSha256: v7.planSha,
      sourceV7ConditionName: v7.name,
      v7SealSha256: profile.v7SealSha256,
      prefix371: profile.continuationScope.prefix371,
      finishBudgetChange: profile.continuationScope.finishBudgetChange,
      nativeToolSha256: profile.nativeToolSha256,
      guardChange: profile.continuationScope.guardChange,
      prefix506: profile.continuationScope.prefix506,
      lifetimeChange: profile.continuationScope.lifetimeChange,
      emptyFinalChange: profile.continuationScope.emptyFinalChange,
      crossVersionPair: null,
    },
    systemChangeDisclosure:
      "v8 empty reconstructed final becomes unavailable; all other behavior unchanged. v7 tool and all v5 caps retained. User prompts, settings and runtime unchanged; effective system CWD changes. Historical versions stay separate. 506 remains tool_internal_error; no retry/reclassification/regrade. 506/507 do not split a pair. Fresh LIVE approval required.",
    policy: {
      ...plan.policy,
      plannedDenominator:
        "230 fresh Luna answers; 115 complete pairs; all historical attempts remain separate",
    },
  });
  assert.equal(plan.caps.finishMs, 120000);
  plan.cells = plan.cells.slice(60).map((c) => ({
    ...c,
    conditionName: profile.name,
    workspace: profile.workspace,
    recordId: profile.name.replace("native-verification-", "") + "/" + c.id,
  }));
  assert.equal(plan.cells.length, 230);
  return plan;
}
function expected() {
  checkOriginalPrefix();
  assert.equal(
    continuation.hash(safeRead(__dirname, "qni_native_tool.js")),
    profile.nativeToolSha256,
    "v8 tool drift"
  );
  assert.equal(
    continuation.hash(safeRead(v7.planDir, "plan.json")),
    v7.planSha
  );
  continuation.verifyAcceptedRuntime(
    JSON.parse(safeRead(v7.planDir, "plan.json")).environmentPins
  );
  const source = require("./qni_native_luna_remaining_profile"),
    original = JSON.parse(safeRead(source.planDir, "plan.json")),
    old = JSON.parse(safeRead(v7.planDir, "plan.json")),
    files = {};
  assert.equal(
    continuation.hash(safeRead(source.planDir, "plan.json")),
    source.planSha
  );
  for (const [file, pin] of [
    ["system.txt", old.systemSha256],
    [old.toolFile, old.toolSha256],
    ...old.tasks.flatMap((t) =>
      Object.entries(t.armUserFiles).map(([arm, f]) => [
        f,
        t.userSha256ByArm[arm],
      ])
    ),
  ]) {
    const bytes = safeRead(v7.planDir, file);
    assert.equal(continuation.hash(bytes), pin);
    files[file] = bytes;
  }
  const effective = continuation.renderSystem(
    files["system.txt"],
    profile.workspace
  );
  return { files, effective, plan: projectPlan(original, effective) };
}
function checkContinuationPlan(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  previous.assertProductionWorktree();
  const data = expected(),
    bytes = safeRead(output, "plan.json");
  assert.equal(continuation.hash(bytes), profile.planSha);
  assert.deepEqual(JSON.parse(bytes), data.plan);
  assert.equal(
    safeRead(output, "effective-system.txt").toString(),
    data.effective
  );
  for (const [f, b] of Object.entries(data.files))
    assert.deepEqual(safeRead(output, f), b);
  return true;
}
function prepare(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  previous.assertProductionWorktree();
  assert(!fs.existsSync(output), "fresh v8 candidate required");
  const data = expected();
  assert.equal(fs.realpathSync(path.dirname(output)), path.dirname(output));
  process.umask(0o077);
  fs.mkdirSync(output, { mode: 0o700 });
  for (const [f, b] of Object.entries({
    ...data.files,
    "effective-system.txt": data.effective,
    "plan.json": JSON.stringify(data.plan, null, 2) + "\n",
  })) {
    const dest = path.join(output, f);
    fs.mkdirSync(path.dirname(dest), { recursive: true, mode: 0o700 });
    fs.writeFileSync(dest, b, { flag: "wx", mode: 0o600 });
  }
  return {
    planSha: continuation.hash(safeRead(output, "plan.json")),
    liveAuthorized: false,
  };
}
module.exports = {
  ...previous,
  projectPlan,
  checkOriginalPrefix,
  originalPrefixFiles,
  checkContinuationPlan,
  prepare,
};
if (require.main === module) {
  try {
    const [mode, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    if (mode === "--prepare") console.log(JSON.stringify(prepare()));
    else {
      assert.equal(mode, "--check");
      checkContinuationPlan();
    }
  } catch {
    console.error("Luna v8 preparation refused; no model dispatch.");
    process.exitCode = 1;
  }
}
