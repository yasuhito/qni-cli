const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const { compileFunction } = require("node:vm");
const { validateProbes } = require("./qni_autocheck_v2_check");

// Apply only this profile's changes to the pinned wide adapter.
const filename = require.resolve("./qni_dev_cell_16");
const source = fs.readFileSync(filename, "utf8");
const sha = (value) => createHash("sha256").update(value).digest("hex");
assert.equal(
  sha(source),
  "0b9bbaeddf4f244d8eaa9b7c4c64cbdbf7ac1b6a69b3ed2b5ca341dcdb347cef"
);

function adaptDriver(source) {
  function replace(before, after) {
    assert.equal(source.split(before).length, 2, "adapter anchor changed");
    source = source.replace(before, () => after);
  }
  const start =
    "    if (twoStage) {\n      stageOne = await promptStage(user);";
  const end =
    "\n    } else {\n      await session.prompt(user, { expandPromptTemplates: false });";
  assert.equal(source.split(start).length, 2);
  assert.equal(source.split(end).length, 2);
  const branch = source.slice(source.indexOf(start), source.indexOf(end));
  replace(
    branch,
    `
    if (twoStage) {
      stageOne = await promptStage(user);
      let candidate = stageOne;
      for (let round = 1; round <= 3 && !failure; round++) {
        let check;
        try {
          check = require("./qni_autocheck_v2_check").checkCandidate({
            candidate: candidate.submission === null ? null : candidate.finalText,
            task,
            target: options.target,
            compiled: runtime.compiled,
            artifacts,
            round,
            deadline: started + wallMs,
          });
        } catch {
          stop("auto_check_error");
          break;
        }
        autoChecks.push(check.status);
        if (Date.now() >= started + wallMs) stop("wall_timeout");
        if (failure || round === 3 || (round > 1 && check.status === "match")) break;
        const next = "公開された課題の目標を使った qni の状態検算です。"
          + " 結果を確認して必要なら回路を修正し、同じ中立 JSON だけを再提出してください。\\n"
          + JSON.stringify(check);
        candidate = stageTwo = await promptStage(next, candidate.endEvent);
      }`
  );
  replace(
    "  let stageOne, stageTwo;",
    `  let stageOne, stageTwo;
  const autoChecks = [];
  const finalTexts = new Map();
  const answerFor = (events) => {
    const end = events.findLast((event) =>
      event.type === "message_end" && event.message?.role === "assistant"
      && event.requestAdmitted !== false);
    return finalTexts.get(end?.turn) ?? "";
  };`
  );
  replace(
    "record.message = safeMessage(e.message);",
    `
        if (e.type === "message_end" && e.message.role === "assistant"
            && requestAdmitted !== false && !finalTexts.has(record.turn)) {
          finalTexts.set(record.turn, assistantText(e.message));
        }
        record.message = { ...safeMessage(e.message), content: [] };`
  );
  replace(
    "const finalText = assistantText(last);",
    "const finalText = answerFor(events.slice(startEvent));"
  );
  replace(": assistantText(last);", ": answerFor(events);");
  replace("    finalText,\n    modelRequests:", "    modelRequests:");
  replace(
    'const twoStage = variant === "two-stage-v1" || withCheck;',
    'const twoStage = variant === "auto-check-v2";'
  );
  const verification =
    '    if (arm === "qni-assisted" && !finalGrade.failure) {';
  const assignment = "\n  }\n  result.kind =";
  assert.equal(source.split(verification).length, 2);
  assert.equal(source.split(assignment).length, 2);
  replace(
    source.slice(source.indexOf(verification), source.indexOf(assignment)),
    ""
  );
  replace(
    "tools: twoStage ? template.declaredTools : cell.declaredTools,",
    "tools: cell.declaredTools,"
  );
  replace(
    "selectedStage = stageTwo?.submission != null ? stageTwo : stageOne,",
    "selectedStage = stageTwo ?? stageOne,"
  );
  replace(
    "    verification: null,",
    "    verification: null,\n    autoChecks,"
  );
  return source;
}

const anchor = "\n`;\nconst recordingFields";
assert.equal(source.split(anchor).length, 2);
const moduleInstance = { exports: {} };
const adapter = source.replace(
  anchor,
  () =>
    '\n  evaluationSource = require("./qni_autocheck_v2_patch").adaptDriver(evaluationSource);' +
    anchor
);
const adapterRequire = (id) =>
  id === "./qni_autocheck_v2_patch" ? { adaptDriver } : require(id);
adapterRequire.resolve = require.resolve;
compileFunction(adapter, ["require", "module", "__dirname", "__filename"], {
  filename,
})(adapterRequire, moduleInstance, __dirname, filename);
const { runDevCell } = moduleInstance.exports;
const { limits } = require("./qni_autocheck_v2_config");

async function runCell(options) {
  if (options.arm === "qni-assisted") {
    const target = JSON.parse(fs.readFileSync(options.targetFile, "utf8"));
    const plan = JSON.parse(
      fs.readFileSync(options.planDir + "/plan.json", "utf8")
    );
    const task = plan.tasks.find(({ taskId }) => taskId === options.taskId);
    assert.equal(target.promptSha256, task.userSha256ByArm["no-tools"]);
    assert(["exact", "global"].includes(target.phase));
    validateProbes(target.probes, task.qubits);
    options = { ...options, target };
  }
  return runDevCell({
    ...options,
    variant: options.arm === "qni-assisted" ? "auto-check-v2" : "baseline",
    effort: "low",
    limits,
    sharedPromptWorkspace: true,
    observeTransport: true,
  });
}

if (require.main === module) {
  runCell(JSON.parse(process.argv[2])).catch(() => {
    console.error("Auto-check cell refused.");
    process.exitCode = 1;
  });
}
module.exports = { runCell };
