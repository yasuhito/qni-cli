// Local projection only; no authorization creation or model dispatch.
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  previous = require("./prepare_qni_native_remaining"),
  source = require("./qni_native_remaining_profile"),
  profile = require("./qni_native_luna_remaining_profile"),
  continuation = require("./prepare_qni_native_continuation"),
  { safeRead } = require("./prepare_qni_native_full_study");
const hash = continuation.hash;
// Durable execution must use its own reviewed worktree, never this /tmp patch.
function assertProductionWorktree(root = path.resolve(__dirname, "..")) {
  assert.equal(fs.realpathSync(root), root, "Luna worktree alias denied");
  for (const base of [
    "/tmp",
    "/var/tmp",
    "/dev/shm",
    require("node:os").tmpdir(),
  ]) {
    const transient = fs.realpathSync(base);
    assert(
      root !== transient && !root.startsWith(transient + path.sep),
      "Luna production requires a durable isolated worktree"
    );
  }
}
function exists(file) {
  try {
    fs.lstatSync(file);
    return true;
  } catch (e) {
    if (e.code === "ENOENT") return false;
    throw e;
  }
}
function assertUnexecuted(root, workspace) {
  for (const file of ["authorization.json", "cells"])
    assert(!exists(path.join(root, file)), "overlapping remaining execution");
  assert(!exists(workspace), "overlapping remaining workspace");
}
function checkOriginalPrefix() {
  assertUnexecuted(path.dirname(source.output), source.workspace);
  previous.checkHistoricalPrefix();
  return true;
}
function originalPrefixFiles() {
  return [...previous.originalPrefixFiles(), source.planDir + "/plan.json"];
}
function projectPlan(original, effective) {
  assert.equal(original.schema, source.planSchema);
  assert.equal(original.conditionName, source.name);
  assert.equal(original.cells.length, 2559);
  for (const [i, cell] of original.cells.entries())
    assert.equal(cell.id, String(i + 87).padStart(4, "0"));
  const selected = original.cells.filter(
    (c) => c.provider === "openai-codex" && c.model === "gpt-6-luna"
  );
  assert.equal(selected.length, 737);
  assert.deepEqual(
    selected.slice(0, 3).map((c) => c.id),
    ["0087", "0090", "0091"]
  );
  assert.equal(selected.filter((c) => c.arm === "no-tools").length, 369);
  assert.equal(selected.filter((c) => c.arm === "qni-assisted").length, 368);
  assert.deepEqual(
    [...new Set(selected.map((c) => c.effort))].sort(),
    ["off", "low", "medium", "high", "xhigh", "max"].sort()
  );
  const pairs = new Map();
  for (const c of selected) {
    const pair = pairs.get(c.pairId) ?? [];
    pair.push(c);
    pairs.set(c.pairId, pair);
  }
  assert.equal(pairs.size, 369);
  for (const pair of pairs.values()) {
    if (pair.length === 1) assert.equal(pair[0].id, "0087");
    else {
      assert.equal(pair.length, 2);
      assert.deepEqual(pair.map((c) => c.arm).sort(), [
        "no-tools",
        "qni-assisted",
      ]);
      for (const key of [
        "taskId",
        "provider",
        "model",
        "effort",
        "effectiveEffort",
      ])
        assert.equal(pair[0][key], pair[1][key]);
    }
  }
  const plan = structuredClone(original);
  delete plan.preparationInstruction;
  Object.assign(plan, {
    schema: profile.planSchema,
    conditionName: profile.name,
    workspace: profile.workspace,
    firstSlot: 0,
    slotCount: 737,
    plannedAnswers: 737,
    preparationOnly: true,
    liveAuthorized: false,
    humanMessages: [],
    runtimeApproval: {
      implementationAndPreparationOnly: true,
      liveExecuteGranted: false,
      privateRuntimeRequiresFreeze: true,
      approvalProvenance: null,
      historicalSourceRuntimeApproval: original.runtimeApproval,
    },
    effectivePiSystemSha256: hash(effective),
    lineage: {
      ...plan.lineage,
      sourcePlanSha256: source.planSha,
      sourceConditionName: source.name,
      originalIdField: "originalId",
      crossVersionPair: {
        originalId: "0087",
        counterpartOriginalId: "0086",
        counterpartRoot: source.completedRoot,
        pooled: false,
      },
    },
    systemChangeDisclosure:
      "User prompt bytes unchanged; effective system CWD changes to the fresh Luna workspace. Historical approval does not authorize this projection.",
    policy: {
      ...plan.policy,
      plannedDenominator:
        "737 fresh Luna answers only; 368 complete pairs plus original0087 paired across versions with old0086; historical attempts remain separate",
    },
  });
  plan.cells = selected.map((c, i) => ({
    ...c,
    originalId: c.id,
    originalRecordId: c.recordId,
    id: String(i).padStart(3, "0"),
    conditionName: profile.name,
    workspace: profile.workspace,
    effectivePiSystemSha256: plan.effectivePiSystemSha256,
    recordId: "luna-remaining-v1/" + String(i).padStart(3, "0"),
  }));
  return plan;
}
function loadInputs() {
  checkOriginalPrefix();
  const bytes = safeRead(source.planDir, "plan.json");
  assert.equal(hash(bytes), source.planSha, "source remaining plan drift");
  const original = JSON.parse(bytes),
    files = {};
  function add(file, sha) {
    const content = safeRead(source.planDir, file);
    assert.equal(hash(content), sha, "source input drift");
    files[file] = content;
  }
  add("system.txt", original.systemSha256);
  add(original.toolFile, original.toolSha256);
  for (const task of original.tasks)
    for (const [arm, file] of Object.entries(task.armUserFiles))
      add(file, task.userSha256ByArm[arm]);
  return { original, files };
}
function expected() {
  const inputs = loadInputs(),
    effective = continuation.renderSystem(
      inputs.files["system.txt"],
      profile.workspace
    );
  previous.verifyRuntime(inputs.original.environmentPins);
  return {
    ...inputs,
    effective,
    plan: projectPlan(inputs.original, effective),
  };
}
function checkContinuationPlan(output = profile.planDir) {
  assert.equal(output, profile.planDir);
  assert(
    /^[a-f0-9]{64}$/.test(profile.planSha),
    "unbound Luna plan; review required"
  );
  assertProductionWorktree();
  const data = expected(),
    bytes = safeRead(output, "plan.json");
  assert.equal(hash(bytes), profile.planSha);
  assert.deepEqual(JSON.parse(bytes), data.plan);
  assert.equal(
    safeRead(output, "effective-system.txt").toString(),
    data.effective
  );
  for (const [file, content] of Object.entries(data.files))
    assert.deepEqual(safeRead(output, file), content);
  return true;
}
function prepare(output = profile.planDir) {
  assertProductionWorktree();
  assert.equal(output, profile.planDir);
  assert(
    !fs.existsSync(path.dirname(output)),
    "fresh Luna evidence root required"
  );
  const data = expected();
  let parent = path.dirname(output);
  while (!fs.existsSync(parent)) parent = path.dirname(parent);
  assert.equal(fs.realpathSync(parent), parent, "symlink output ancestor");
  process.umask(0o077);
  fs.mkdirSync(path.dirname(output), { mode: 0o700 });
  fs.mkdirSync(output, { mode: 0o700 });
  for (const [file, bytes] of Object.entries({
    ...data.files,
    "effective-system.txt": data.effective,
    "plan.json": JSON.stringify(data.plan, null, 2) + "\n",
  })) {
    const dest = path.join(output, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true, mode: 0o700 });
    fs.writeFileSync(dest, bytes, { flag: "wx", mode: 0o600 });
  }
  return {
    planSha: hash(safeRead(output, "plan.json")),
    liveAuthorized: false,
  };
}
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
    console.error("Luna preparation refused; no model dispatch.");
    process.exitCode = 1;
  }
}
module.exports = {
  assertProductionWorktree,
  projectPlan,
  prepare,
  checkContinuationPlan,
  checkOriginalPrefix,
  originalPrefixFiles,
  assertUnexecuted,
};
