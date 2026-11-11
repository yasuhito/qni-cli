// Instruction56 permits offline preparation, not live EXECUTE authority.
const path = require("node:path");
const original = require("./qni_native_full_profile");
const BASE =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104";
const ROOT = BASE + "/full-native-continuation-v1-private";
const runtime = BASE + "/pinned-runtime/continuation-56-runtime-v1";
const bridge = BASE + "/pinned-runtime/bridge-0.9.3-continuation-v1/package";
module.exports = Object.freeze({
  ...original,
  name: "native-verification-full-continuation-v1",
  planDir: ROOT + "/candidate-plan-01",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-01/active-workspace",
  planSha: "cf23ee4a47c1b27cd2a39eef623b5ee603d208cdade3a844218ba8928c9997c2",
  moduleRoot: runtime + "/node_modules",
  moduleTreeSha256:
    "71fec41ed6268d65c2bf15f3ac2781368c8d97a9bf7d03b4361bd17b8de69142",
  // Compatibility identity for caller metadata; never the shared global SDK.
  globalNpmRoot: runtime + "/node_modules",
  globalNpmTreeSha256:
    "71fec41ed6268d65c2bf15f3ac2781368c8d97a9bf7d03b4361bd17b8de69142",
  bridgePackage: bridge,
  bridgeSource: bridge + "/src/index.ts",
  bridgeDependencyRoot: runtime,
  bridgeDependencyTreeSha256:
    "fb49f9d06613fa22ac650f9c7eeff2dc06a9acc856513cb8a2737ddf5993f8f5",
  originalRoot: BASE + "/full-native-verification-v1-private",
  originalPlanSha: original.planSha,
  originalExecutionSealSha256:
    "791c5125eb1b9a199c0a76e4474866276551dfae1c9c17c287ac6ecfe7941d4f",
  originalHead: "090f617590cb950953d322a84e8c7265b6aa8282",
  firstSlot: 34,
  slotCount: 2646,
  plannedAnswers: 2612,
  idWidth: 4,
  continuationOfFullStudy: true,
  humanMessages: Object.freeze([...original.humanMessages, 56]),
  entrypoint: path.resolve(__dirname, "qni_native_continuation_cell.js"),
});
