// Fixed required-verification entrypoint; the checked hash is the shared library's.
const assert = require("node:assert/strict");
const caller = require("./qni_paired_cell");
const profileName = "required-verification-v1";
if (require.main === module)
  (async () => {
    const [mode, id, hash, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    let result;
    if (mode === "--run")
      result = await caller.runCell({
        id,
        checkedSourceSha: hash,
        profileName,
      });
    else {
      assert.equal(mode, "--finish");
      assert.equal(hash, undefined);
      result = await caller.finishCell(id, { profileName });
    }
    console.log(
      JSON.stringify({
        id,
        kind: result.kind ?? null,
        failure: result.failure ?? null,
      })
    );
    if (result.failure) process.exitCode = 1;
  })().catch(() => {
    console.error(
      "Required cell refused or stopped; sensitive error text omitted."
    );
    process.exitCode = 1;
  });
module.exports = { profileName, sourceSha: caller.sourceSha };
