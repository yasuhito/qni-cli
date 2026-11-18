// Local projection only. Never modify or finish any historical cell.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  profile = require("./qni_native_luna_remaining_v5_profile"),
  previous = require("./prepare_qni_native_luna_remaining_v4"),
  v4 = require("./qni_native_luna_remaining_v4_profile"),
  continuation = require("./prepare_qni_native_continuation"),
  { safeRead } = require("./prepare_qni_native_full_study"),
  { checkV4Prefix } = require("./qni_luna_v4_prefix");
function checkOriginalPrefix() {
  previous.checkOriginalPrefix();
  return checkV4Prefix(profile);
}
function originalPrefixFiles() {
  // Prefix contents are checked by their complete namespace seals on every load.
  // Freeze seal bytes, not duplicate evidence entries already verified by guards.
  return [profile.v4Seal, profile.v3Seal, profile.predecessorSeal];
}
function projectPlan(original, effective) {
  const plan = previous.projectPlan(original, effective);
  assert.equal(original.cells[227].pairId, original.cells[228].pairId);
  assert.equal(original.cells[227].arm, "no-tools");
  assert.equal(original.cells[228].arm, "qni-assisted");
  assert.notEqual(original.cells[228].pairId, original.cells[229].pairId);
  Object.assign(plan, {
    schema: profile.planSchema,
    conditionName: profile.name,
    workspace: profile.workspace,
    firstSlot: profile.firstSlot,
    plannedAnswers: profile.plannedAnswers,
    lineage: {
      ...plan.lineage,
      sourceV4PlanSha256: v4.planSha,
      sourceV4ConditionName: v4.name,
      v4SealSha256: profile.v4SealSha256,
      prefix228: profile.continuationScope.prefix228,
      finishBudgetChange: profile.continuationScope.finishBudgetChange,
      crossVersionPair: null,
    },
    systemChangeDisclosure:
      profile.continuationScope.finishBudgetChange +
      ". User prompts, tool guard and runtime unchanged; effective system CWD changes. v1 25, v3 160 and v4 44 attempts remain separate. 184/228 never retried/regraded/rewritten/cleaned. Fresh LIVE approval required.",
    policy: {
      ...plan.policy,
      plannedDenominator:
        "508 fresh Luna answers; 254 complete pairs; v1 25, v3 160 and v4 44 attempts remain separate; 184 and 228 stay in denominator",
    },
  });
  // Explicit v5-only override, with the original equality contract intact.
  assert.deepEqual(plan.caps, require("./prepare_qni_native_full_study").CAPS);
  plan.caps = {
    ...plan.caps,
    finishMs: profile.finishMs,
    aggregateAnswerAndFinishMs:
      plan.caps.plannedAnswers * (plan.caps.cellOsMs + profile.finishMs),
  };
  plan.cells = plan.cells.slice(44).map((c) => ({
    ...c,
    conditionName: profile.name,
    workspace: profile.workspace,
    recordId: profile.name.replace("native-verification-", "") + "/" + c.id,
  }));
  assert.equal(plan.cells.length, 508);
  return plan;
}
function expected() {
  checkOriginalPrefix();
  assert.equal(
    continuation.hash(safeRead(v4.planDir, "plan.json")),
    v4.planSha
  );
  continuation.verifyAcceptedRuntime(
    JSON.parse(safeRead(v4.planDir, "plan.json")).environmentPins
  );
  const source = require("./qni_native_luna_remaining_profile"),
    original = JSON.parse(safeRead(source.planDir, "plan.json")),
    old = JSON.parse(safeRead(v4.planDir, "plan.json")),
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
    const bytes = safeRead(v4.planDir, file);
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
  assert(!fs.existsSync(output), "fresh v5 candidate required");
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
    console.error("Luna v5 preparation refused; no model dispatch.");
    process.exitCode = 1;
  }
}
