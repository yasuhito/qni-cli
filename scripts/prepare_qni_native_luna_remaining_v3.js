// Shared projection and seal checks, with the rejected v2 as the overlap peer.
const assert = require("node:assert/strict"),
  preparation =
    require("./prepare_qni_native_luna_remaining_v2").createPreparation(
      require("./qni_native_luna_remaining_v3_profile"),
      "./qni_native_luna_remaining_v2_profile"
    );
module.exports = preparation;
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
