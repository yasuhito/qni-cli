// Offline preparation only. Bind planSha before freeze; approval belongs only in authorization.
const path = require("node:path"),
  previous = require("./qni_native_remaining_profile");
const ROOT =
  path.dirname(path.dirname(previous.output)) +
  "/full-native-luna-remaining-v1-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v1",
  lunaRemaining: true,
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "30428b2ed0af24a8bcb1b5ad1bedacf091362d4e863efd161aae1d810cc8ce47",
  planSchema: "qni-native-luna-remaining-plan-v1",
  firstSlot: 0,
  slotCount: 737,
  plannedAnswers: 737,
  idWidth: 3,
  humanMessages: Object.freeze([]),
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 0,
    lastSlot: 736,
    sourcePlanSha256: previous.planSha,
    originalFirstSlot: "0087",
    crossVersionCounterpart: "0086",
    projection: "openai-codex/gpt-6-luna; source order; dense execution IDs",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_cell.js"),
});
