const assert = require("node:assert/strict");
const { When, Then } = require("@cucumber/cucumber");
const { pairs } = require("../../scripts/qni_confirm_local");

When("Luna の高思考量の確認評価をモデルなしで1課題分計画する", function () {
  this.confirmatorySchedule = pairs(
    [{ id: "example/task", group: "authored" }],
    "high"
  );
});

Then("高思考量の計画は high・xhigh・max 各2組である", function () {
  assert.deepEqual(
    Object.fromEntries(
      Object.entries(
        Object.groupBy(this.confirmatorySchedule, (pair) => pair.effort)
      ).map(([effort, rows]) => [effort, rows.length])
    ),
    { high: 2, xhigh: 2, max: 2 }
  );
});
