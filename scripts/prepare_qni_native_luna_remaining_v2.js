// Local projection only; no authorization creation or model dispatch.
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict"),
  previous = require("./prepare_qni_native_remaining"),
  source = require("./qni_native_luna_remaining_profile"),
  continuation = require("./prepare_qni_native_continuation"),
  { safeRead } = require("./prepare_qni_native_full_study");
const hash = continuation.hash;
function createPreparation(
  profile,
  peerName = "./qni_native_luna_remaining_v3_profile"
) {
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
    const peer = require(peerName);
    assertUnexecuted(path.dirname(peer.output), peer.workspace);
    assertUnexecuted(
      path.dirname(require("./qni_native_remaining_profile").output),
      require("./qni_native_remaining_profile").workspace
    );
    previous.checkHistoricalPrefix();
    require("./qni_luna_prefix").checkLunaPrefix(profile);
    return true;
  }
  function originalPrefixFiles() {
    return [
      ...previous.originalPrefixFiles(),
      ...require("./qni_luna_prefix").lunaPrefixFiles(profile),
    ];
  }
  function projectPlan(original, effective) {
    assert.equal(original.schema, source.planSchema);
    assert.equal(original.conditionName, source.name);
    assert.equal(original.cells.length, 737);
    original.cells.forEach((c, i) =>
      assert.equal(c.id, String(i).padStart(3, "0"))
    );
    assert.equal(original.cells[23].pairId, original.cells[24].pairId);
    assert.notEqual(original.cells[24].pairId, original.cells[25].pairId);
    const selected = original.cells.slice(25);
    assert.equal(selected.length, 712);
    for (let i = 0; i < selected.length; i += 2) {
      const a = selected[i],
        b = selected[i + 1];
      assert.equal(a.pairId, b.pairId);
      assert.deepEqual([a.arm, b.arm].sort(), ["no-tools", "qni-assisted"]);
      for (const k of [
        "taskId",
        "provider",
        "model",
        "effort",
        "effectiveEffort",
      ])
        assert.equal(a[k], b[k]);
    }
    const plan = structuredClone(original);
    Object.assign(plan, {
      schema: profile.planSchema,
      conditionName: profile.name,
      workspace: profile.workspace,
      firstSlot: 25,
      slotCount: 737,
      plannedAnswers: 712,
      preparationOnly: true,
      liveAuthorized: false,
      humanMessages: [],
      effectivePiSystemSha256: hash(effective),
      runtimeApproval: {
        implementationAndPreparationOnly: true,
        liveExecuteGranted: false,
        privateRuntimeRequiresFreeze: true,
        approvalProvenance: null,
        historicalSourceRuntimeApproval: original.runtimeApproval,
      },
      lineage: {
        ...plan.lineage,
        sourcePlanSha256: source.planSha,
        sourceConditionName: source.name,
        predecessorSealSha256: profile.predecessorSealSha256,
        prefix024:
          "tool_security_violation; unfinished; pendingCleanup; never retried or reclassified",
        nativeToolSha256: profile.nativeToolSha256,
        ...(profile.rejectedCandidate
          ? { rejectedCandidate: profile.rejectedCandidate }
          : {}),
        crossVersionPair: null,
      },
      systemChangeDisclosure:
        "User prompts unchanged; effective system CWD changes. Rejection-only lexical tool repair. All25 v1 attempts remain separate; 024 unchanged. Fresh LIVE approval required.",
      policy: {
        ...plan.policy,
        plannedDenominator:
          "712 fresh Luna answers; 356 complete pairs; v1 25 attempts remain separate",
      },
    });
    plan.cells = selected.map((c) => ({
      ...c,
      conditionName: profile.name,
      workspace: profile.workspace,
      effectivePiSystemSha256: plan.effectivePiSystemSha256,
      recordId: profile.name.replace("native-verification-", "") + "/" + c.id,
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
    continuation.verifyAcceptedRuntime(inputs.original.environmentPins);
    assert.equal(
      hash(safeRead(__dirname, "qni_native_tool.js")),
      profile.nativeToolSha256,
      "reviewed v2 tool drift"
    );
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
    assert(!exists(output), "fresh Luna candidate required");
    const data = expected();
    let parent = path.dirname(output);
    while (!fs.existsSync(parent)) parent = path.dirname(parent);
    assert.equal(fs.realpathSync(parent), parent, "symlink output ancestor");
    process.umask(0o077);
    assert.equal(fs.realpathSync(path.dirname(output)), path.dirname(output));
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
  return {
    assertProductionWorktree,
    projectPlan,
    prepare,
    checkContinuationPlan,
    checkOriginalPrefix,
    originalPrefixFiles,
    assertUnexecuted,
  };
}
const preparation = createPreparation(
  require("./qni_native_luna_remaining_v2_profile")
);
module.exports = { ...preparation, createPreparation };
if (require.main === module) {
  try {
    const [mode, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    if (mode === "--prepare")
      console.log(JSON.stringify(preparation.prepare()));
    else {
      assert.equal(mode, "--check");
      preparation.checkContinuationPlan();
    }
  } catch {
    console.error("Luna preparation refused; no model dispatch.");
    process.exitCode = 1;
  }
}
