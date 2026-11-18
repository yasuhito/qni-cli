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
    "adae423c3693f7c6a0df2a98928275a270d896f206ad2c6c63acf72cd5086a76",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "f74b72da17c2ee51ffc56780e408c6a87fe997255e75557a2a42b30b9204c22d",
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
