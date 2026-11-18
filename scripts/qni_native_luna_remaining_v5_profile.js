// Preparation is not authority. Only v5 extends the non-model finish budget.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_v4_profile"),
  ROOT =
    path.dirname(path.dirname(previous.output)) +
    "/full-native-luna-remaining-v5-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v5",
  lunaV5: true,
  finishMs: 120000,
  finishTimeout: "120s",
  v4Root: path.dirname(previous.output),
  v4Seal: ROOT + "/preparation-01/execution-evidence-manifest-228.json",
  v4SealSha256:
    "8a8d0049fe68883b27de62efc9b9015167a39dfe3d371685eff364a821ce014e",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "094528ba7aaa6e5122dea76864820039deafe338efc2141046d2106396ec7f91",
  planSchema: "qni-native-luna-remaining-plan-v5",
  firstSlot: 229,
  plannedAnswers: 508,
  humanMessages: Object.freeze([]),
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 229,
    sourceV4PlanSha256: previous.planSha,
    v4SealSha256:
      "8a8d0049fe68883b27de62efc9b9015167a39dfe3d371685eff364a821ce014e",
    prefix228: "unadjudicated; never retried, regraded, rewritten or cleaned",
    finishBudgetChange:
      "v1/v3/v4 finish 30000ms; v5 finish 120000ms; motivated by 184 and 228; model-facing conditions unchanged",
    projection:
      "openai-codex/gpt-6-luna; source order; unchanged IDs 229..736; 254 complete pairs",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v5_cell.js"),
});
