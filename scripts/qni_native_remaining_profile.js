// Instruction61 permits fixed remaining preparation, not live authority.
const path = require("node:path"),
  previous = require("./qni_native_continuation_profile");
const BASE =
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104",
  ROOT = BASE + "/full-native-remaining-v1-private";
const completedSealSha256 =
  "d47a88c13f0f087147b61ef7b1bbb6eeefb1483ec2a7f05f50d852591cd65c4d";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-full-remaining-v1",
  planDir: ROOT + "/candidate-plan-02",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-02/active-workspace",
  planSha: "c705a0cebd56a03d814fffa3c680439c18c9d8499c65033465ac2c79f9aeeaed",
  planSchema: "qni-native-full-remaining-plan-v1",
  remainingAfter0086: true,
  firstSlot: 87,
  plannedAnswers: 2559,
  completedRoot: BASE + "/full-native-continuation-v1-private",
  completedHead: "1a7a87d3ef822073506c4be352d1dcd566be6540",
  completedPlanSha: previous.planSha,
  completedSourceSha256:
    "4b4d10cc04f7b5865679becd137161b93258feec9a943856447cd3a89eb1ee28",
  completedSealSha256,
  classificationFixHead: "ac59d4dcd5ccbf3d0198b0887ec11923e2537bda",
  nativeToolSha256:
    "e36e28e49075b2a561948c507226b3f5504dbe860c436ad0a24ad9c7adc023e1",
  continuationScope: Object.freeze({
    firstSlot: 87,
    lastSlot: 2645,
    originalExecutionSealSha256: previous.originalExecutionSealSha256,
    prefix0033: "unadjudicated",
    continuationExecutionSealSha256: completedSealSha256,
    prefix0086: "tool_security_violation",
  }),
  humanMessages: Object.freeze([...previous.humanMessages, 57, 58, 59, 60, 61]),
  entrypoint: path.resolve(__dirname, "qni_native_remaining_cell.js"),
});
