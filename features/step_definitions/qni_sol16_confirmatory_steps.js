const assert = require("node:assert/strict");
const { Given, When, Then } = require("@cucumber/cucumber");
const { classify } = require("../../scripts/qni_sol16_confirmatory");

Given("採点に使える最終結果がない", function () {
  this.sol16Result = null;
});

When("外側の監視が枠を打ち切る", function () {
  this.sol16Outcome = classify(this.sol16Result, { status: 137 }, 0);
});

Then("枠は欠測になる", function () {
  assert.equal(this.sol16Outcome.score, null);
});

Then("枠は再試行対象外になる", function () {
  assert.equal(this.sol16Outcome.retryEligible, false);
});
