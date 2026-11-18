// Offline preparation only. Bind planSha before freeze; approval belongs only in authorization.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_profile");
const ROOT =
  path.dirname(path.dirname(previous.output)) +
  "/full-native-luna-remaining-v2-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v2",
  lunaRemaining: true,
  lunaAfter024: true,
  predecessorRoot: path.dirname(previous.output),
  predecessorSeal:
    ROOT + "/preparation-01/execution-evidence-manifest-024.json",
  predecessorSealSha256:
    "898dabab4a036f192c8bc330383060d32b93ec4441f6c617c88fb6906e61f4f7",
  nativeToolSha256:
    "467784354e52c35590cfacb1d7c647c54f4e68c49815a33cfcb9294958571f8d",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "5b60f876f0ef11c4b4f19ed423e21966f390db7b3c833fea9ec5a25c3a2e398e",
  planSchema: "qni-native-luna-remaining-plan-v2",
  firstSlot: 25,
  slotCount: 737,
  plannedAnswers: 712,
  idWidth: 3,
  humanMessages: Object.freeze([]),
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 25,
    lastSlot: 736,
    sourcePlanSha256: previous.planSha,
    predecessorSealSha256:
      "898dabab4a036f192c8bc330383060d32b93ec4441f6c617c88fb6906e61f4f7",
    prefix024: "tool_security_violation; unfinished; pendingCleanup",
    originalFirstSlot: "0160",
    crossVersionCounterpart: null,
    projection:
      "openai-codex/gpt-6-luna; source order; unchanged IDs 025..736; 356 complete pairs",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v2_cell.js"),
});
