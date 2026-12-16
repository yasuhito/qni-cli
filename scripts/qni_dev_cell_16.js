const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { compileFunction } = require("node:vm");
const wide = require("./qni_dev_tool_16");

const sha256 = (value) => createHash("sha256").update(value).digest("hex");
const filename = require.resolve("./qni_dev_cell_bounded");
const source = fs.readFileSync(filename, "utf8");
assert.equal(
  sha256(source),
  "231239be65d1231a0df5528f08f18e1ba89b5a5caa7ee198a068089056e38ffe"
);
const anchor = "  const recording = {";
assert.equal(source.split(anchor).length, 2);
const integration = `
  function replaceDriver(before, after) {
    assert.equal(evaluationSource.split(before).length, 2);
    evaluationSource = evaluationSource.replace(before, () => after);
  }
  replaceDriver("variantExecute(useVariant);", 'require("./qni_dev_tool_16").execute;');
  replaceDriver('treeHash(ROOT + "/dist-check-v2")', 'treeHash(ROOT + "/dist")');
  replaceDriver('timeoutMs: 10000, maxBytes: 1048576', 'timeoutMs: 90000, maxBytes: 1048576');
  replaceDriver(
    'variantFile(checkOptional, "check-description.txt")',
    'path.join(__dirname, "qni_dev_variants/check-16-description.txt")'
  );
  replaceDriver(
    'variantFile(\\n              requiresCheck ? checkRequired : "two-stage-v1",\\n              "stage-two.txt"\\n            )',
    'requiresCheck ? path.join(__dirname, "qni_dev_variants/check-16-stage-two.txt") : variantFile("two-stage-v1", "stage-two.txt")'
  );
  if (options.modelCatalogSha256 !== undefined) {
    const catalog = path.join(options.planDir, "sol-model.json");
    assert.equal(sha256(fs.readFileSync(catalog)), options.modelCatalogSha256);
    replaceDriver("modelsPath: null,", "modelsPath: " + JSON.stringify(catalog) + ",");
  }
  if (options.confirmatory) {
    for (const [id, digest] of Object.entries(options.confirmatory.submissionDomainSha256))
      assert.equal(sha256(fs.readFileSync(require.resolve(id))), digest);
    replaceDriver(
      'path.join(path.dirname(dest), "prompt-workspaces", effort + "-" + slug(taskId))',
      'path.join(' + JSON.stringify(options.planDir) + ', "prompt-workspaces", effort + "-" + slug(taskId))'
    );
    const file = 'ROOT + "/benchmarks/quantum-katas/" + task.taskId + ".md"';
    assert.equal(evaluationSource.split(file).length, 3);
    evaluationSource = evaluationSource.replaceAll(
      file, () => JSON.stringify(options.confirmatory.taskFile)
    );
    const entry = "function submissionFor(task, submissionText) {";
    replaceDriver(entry, entry + \`
      if (!require("../research/qni-harder-tasks-pilot6/submission-domain.cjs")
          .inSubmissionDomain(submissionText, ROOT + "/dist/angle_expression.js", task.qubits))
        return null;
    \`);
    replaceDriver(
      "  if (!failure || selectedStage?.submission != null) {",
      \`  const baselineSubmission =
    arm === "no-tools" && resourceKinds.includes(failure) && last?.stopReason === "stop"
      ? submissionFor(task, finalText)
      : null;
  if (!failure || selectedStage?.submission != null || baselineSubmission != null) {\`
    );
    replaceDriver(
      "result.failure ??= finalGrade.failure;",
      "if (finalGrade.failure) result.failure = finalGrade.failure;"
    );
  }
`;
const recordingFields = `
    profile: "numeric-check-16-v1",
    graderTimeoutMs: 90000,
    wideRunnerSha256: ${JSON.stringify(sha256(fs.readFileSync(__filename)))},
    wideToolSha256: sha256(fs.readFileSync(require.resolve("./qni_dev_tool_16"))),
    wideDescriptionSha256: sha256(fs.readFileSync(path.join(__dirname, "qni_dev_variants/check-16-description.txt"))),
    wideStageTwoSha256: sha256(fs.readFileSync(path.join(__dirname, "qni_dev_variants/check-16-stage-two.txt"))),
    modelCatalogSha256: options.modelCatalogSha256 ?? null,
    submissionDomainSha256: options.confirmatory?.submissionDomainSha256 ?? null,
`;
const adapted = { exports: {} };
function localRequire(id) {
  if (id === "./qni_paired_extension") {
    const extension = { exports: {} };
    const file = require.resolve(id);
    const body = fs.readFileSync(file, "utf8");
    assert.equal(
      sha256(body),
      "6bb6036225398fa0ddc274288d97e37334b122ee7a9b885aced2da858c21e2e3"
    );
    compileFunction(body, ["require", "module"], { filename: file })(
      localRequire,
      extension
    );
    return extension.exports;
  }
  return wide.dependencies[id] ?? require(id);
}
localRequire.resolve = require.resolve;
compileFunction(
  source.replace(anchor, () => integration + anchor + recordingFields),
  ["require", "module", "__dirname", "__filename"],
  { filename }
)(localRequire, adapted, __dirname, filename);
const { runDevCell } = adapted.exports;

if (require.main === module) {
  (async () => {
    assert.equal(process.argv.length, 3);
    const options = JSON.parse(process.argv[2]);
    if (options.modelCatalogSha256 !== undefined)
      options.planDir = path.resolve(options.planDir);
    const { kind, failure, elapsedMs } = await runDevCell(options);
    console.log(JSON.stringify({ kind, failure, ms: elapsedMs }));
  })().catch(() => {
    console.error("16-qubit dev cell refused; sensitive error text omitted.");
    process.exitCode = 1;
  });
}
module.exports = { runDevCell };
