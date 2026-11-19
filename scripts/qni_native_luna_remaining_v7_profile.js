// Preparation is not authority. v7 adds measured external lifetime evidence only.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_v6_profile"),
  ROOT =
    path.dirname(path.dirname(previous.output)) +
    "/full-native-luna-remaining-v7-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v7",
  lunaV7: true,
  v6Root: path.dirname(previous.output),
  v6Seal: ROOT + "/preparation-01/execution-evidence-manifest-446.json",
  v6SealSha256:
    "27c68b73f22332fe1deceb7f770c60b9765883d8bd8b4c2923ff134209157933",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "6d836516be229eff46b3705d5f68507fa257640432ca6675ae15b6fac9dd0722",
  planSchema: "qni-native-luna-remaining-plan-v7",
  firstSlot: 447,
  plannedAnswers: 290,
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 447,
    sourceV6PlanSha256: previous.planSha,
    v6SealSha256:
      "27c68b73f22332fe1deceb7f770c60b9765883d8bd8b4c2923ff134209157933",
    prefix446:
      "transport_error; finished; pause immutable; never retried, reclassified or regraded",
    lifetimeChange:
      "external measuring owner only; existing finish classification path; 300s run and 120s finish unchanged",
    projection:
      "openai-codex/gpt-6-luna; source order; unchanged IDs 447..736; 290 answers; 145 complete pairs; 446/447 do not split a pair",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v7_cell.js"),
  owner: path.resolve(__dirname, "qni_external_lifetime_owner.js"),
});
