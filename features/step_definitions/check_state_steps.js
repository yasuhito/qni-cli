const assert = require("node:assert/strict");
const { Then } = require("@cucumber/cucumber");

Then("照合結果の {word} は {string}", function (key, expected) {
  const result = JSON.parse(this.lastCommand.stdout || this.lastCommand.stderr);
  assert.equal(
    key.split(".").reduce((value, part) => value?.[part], result),
    expected
  );
});
