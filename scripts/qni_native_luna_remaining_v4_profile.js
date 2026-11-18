// Offline preparation is not live authority. Preserve the unadjudicated v3 stop.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_v3_profile"),
  ROOT =
    path.dirname(path.dirname(previous.output)) +
    "/full-native-luna-remaining-v4-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v4",
  lunaV4: true,
  v3Root: path.dirname(previous.output),
  v3Seal: ROOT + "/preparation-01/execution-evidence-manifest-184.json",
  v3SealSha256:
    "896dfdb9b9dfc0123f94592794d6721a0c4fe200b9c44eda79c8a82a662ee01e",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "e114fc27c2522af702465b1ca84b0455b5d58e853132f5c263bc4b6b91687dcc",
  planSchema: "qni-native-luna-remaining-plan-v4",
  firstSlot: 185,
  plannedAnswers: 552,
  humanMessages: Object.freeze([]),
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 185,
    sourceV3PlanSha256: previous.planSha,
    v3SealSha256:
      "896dfdb9b9dfc0123f94592794d6721a0c4fe200b9c44eda79c8a82a662ee01e",
    prefix184: "unadjudicated; never retried, regraded, rewritten or cleaned",
    projection:
      "openai-codex/gpt-6-luna; source order; unchanged IDs 185..736; 276 complete pairs",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v4_cell.js"),
});
