// Preparation is not live authority. v2 is preserved as rejected evidence.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_v2_profile");
const ROOT =
  path.dirname(path.dirname(previous.output)) +
  "/full-native-luna-remaining-v3-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v3",
  lunaV3: true,
  predecessorSeal:
    ROOT + "/preparation-01/execution-evidence-manifest-024.json",
  nativeToolSha256:
    "a862d9457ca107b091a0ba88d6a4059c0db8d2ef8cda4b85c4e7e32631258f28",
  planDir: ROOT + "/candidate-plan-02",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-02/active-workspace",
  planSha: "2243f8b80a1feec0ac88a09115a12968effe342c605f8c237e348ac9f29a52ba",
  planSchema: "qni-native-luna-remaining-plan-v3",
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    rejectedV2:
      "rejected in review before any execution: new false positive security violations absent in c7dd8b73",
    rejectedV2Root: path.dirname(previous.output),
  }),
  rejectedCandidate: Object.freeze({
    name: previous.name,
    root: path.dirname(previous.output),
    status: "rejected in review before any execution",
    reason:
      "5eb924ff introduced new false positive security violations absent in c7dd8b73",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v3_cell.js"),
});
