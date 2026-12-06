const assert = require("node:assert/strict");
const { Then } = require("@cucumber/cucumber");

Then("照合結果の {word} は {string}", function (key, expected) {
  const result = JSON.parse(this.lastCommand.stdout || this.lastCommand.stderr);
  assert.equal(
    key.split(".").reduce((value, part) => value?.[part], result),
    expected
  );
});

Then("照合エラーは書式例を含む", function () {
  const result = JSON.parse(this.lastCommand.stderr);
  assert.match(result.message, /\nExample: qni check state --target /);
});
