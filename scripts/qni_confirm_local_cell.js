const assert = require("node:assert/strict");
const path = require("node:path");
const { runDevCell } = require("./qni_dev_cell");

(async () => {
  assert.equal(process.argv.length, 3);
  const input = JSON.parse(process.argv[2]);
  if (input.probe)
    return require("./qni_confirm_local_probe").probe(input.efforts);
  return runDevCell({
    ...input,
    planDir: path.resolve(__dirname, "../confirm-plan"),
  });
})().catch(() => {
  console.error("Local confirmatory cell refused");
  process.exitCode = 1;
});
