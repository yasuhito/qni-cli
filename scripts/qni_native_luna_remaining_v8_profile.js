// Preparation is not authority. v8 only changes empty reconstructed-final handling.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_v7_profile"),
  ROOT =
    path.dirname(path.dirname(previous.output)) +
    "/full-native-luna-remaining-v8-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v8",
  lunaV8: true,
  v7Root: path.dirname(previous.output),
  v7Seal: ROOT + "/preparation-01/execution-evidence-manifest-506.json",
  v7SealSha256:
    "95939bb67f8b8a5befba9687036e1aea6dc0310b1b9a08478fc6fae474638457",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "8d3bdf95bd3493afdc6f69c6b7baf9d3b5b5b42da25310b6e9142b08f9e64021",
  planSchema: "qni-native-luna-remaining-plan-v8",
  firstSlot: 507,
  plannedAnswers: 230,
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 507,
    sourceV7PlanSha256: previous.planSha,
    v7SealSha256:
      "95939bb67f8b8a5befba9687036e1aea6dc0310b1b9a08478fc6fae474638457",
    prefix506:
      "tool_internal_error; finished; pause immutable; never retried, reclassified or regraded",
    emptyFinalChange:
      "empty reconstructed final is unavailable before directory creation; all nonempty behavior unchanged",
    projection:
      "openai-codex/gpt-6-luna; source order; unchanged IDs 507..736; 230 answers; 115 complete pairs; 506/507 do not split a pair",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v8_cell.js"),
  owner: path.resolve(__dirname, "qni_external_lifetime_owner_v8.js"),
});
