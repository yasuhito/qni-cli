// Local projection only. Never modify or finish any historical cell.
const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  profile = require("./qni_native_luna_remaining_v4_profile"),
  previous = require("./prepare_qni_native_luna_remaining_v3"),
  v3 = require("./qni_native_luna_remaining_v3_profile"),
  continuation = require("./prepare_qni_native_continuation"),
  { safeRead } = require("./prepare_qni_native_full_study"),
  { checkV3Prefix, v3PrefixFiles } = require("./qni_luna_v3_prefix");
function checkOriginalPrefix() {
  previous.checkOriginalPrefix();
  return checkV3Prefix(profile);
}
function originalPrefixFiles() {
  return [...previous.originalPrefixFiles(), ...v3PrefixFiles(profile)];
}
function projectPlan(original, effective) {
  const plan = previous.projectPlan(original, effective);
  assert.equal(original.cells[183].pairId, original.cells[184].pairId);
  assert.equal(original.cells[183].arm, "no-tools");
  assert.equal(original.cells[184].arm, "qni-assisted");
  assert.notEqual(original.cells[184].pairId, original.cells[185].pairId);
  Object.assign(plan, {
    schema: profile.planSchema,
    conditionName: profile.name,
    workspace: profile.workspace,
    firstSlot: profile.firstSlot,
    plannedAnswers: profile.plannedAnswers,
    lineage: {
      ...plan.lineage,
      sourceV3PlanSha256: v3.planSha,
      sourceV3ConditionName: v3.name,
      v3SealSha256: profile.v3SealSha256,
      prefix184: profile.continuationScope.prefix184,
      crossVersionPair: null,
    },
    systemChangeDisclosure:
      "User prompts, tool guard, caps and runtime unchanged. Effective system CWD changes. v1 25 attempts and v3 160 attempts remain separate; 184 unadjudicated, never retried/regraded/cleaned. Fresh LIVE approval required.",
    policy: {
      ...plan.policy,
      plannedDenominator:
        "552 fresh Luna answers; 276 complete pairs; v1 25 and v3 160 attempts remain separate; 184 stays in denominator",
    },
  });
  plan.cells = plan.cells.slice(160).map((c) => ({
    ...c,
    conditionName: profile.name,
    workspace: profile.workspace,
    recordId: profile.name.replace("native-verification-", "") + "/" + c.id,
  }));
  assert.equal(plan.cells.length, 552);
  return plan;
}
function expected() {
  checkOriginalPrefix();
  previous.checkContinuationPlan();
  const source = require("./qni_native_luna_remaining_profile"),
    original = JSON.parse(safeRead(source.planDir, "plan.json")),
    old = JSON.parse(safeRead(v3.planDir, "plan.json")),
    files = {};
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
    const bytes = safeRead(v3.planDir, file);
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
  assert(!fs.existsSync(output), "fresh v4 candidate required");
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
    console.error("Luna v4 preparation refused; no model dispatch.");
    process.exitCode = 1;
  }
}
