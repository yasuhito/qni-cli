// Human43 approved new rules; interrupted required4/20 claims remain untouched.
const path = require("node:path");
const BASE =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/paired-native-verification-v2-private";
module.exports = Object.freeze({
  name: "native-verification-v2",
  planDir: BASE + "/candidate-plan-02",
  output: BASE + "/cells",
  workspace: BASE + "/candidate-plan-02/active-workspace",
  planSha: "a4d4952a879bcee9e0514470a78cfec8c857692063179934fbe44253f0801654",
  toolSha: "698afa6812c40d7f964dfc7ca2e3acd056cd7f2262f637ebd4108debfa11f846",
  inputSourceHead: "6e161d123d205e2a8aeb37c9e7937d77158a21a8",
  humanMessages: [34, 43],
  requiredVerification: true,
  nativeAssistance: true,
  entrypoint: path.resolve(__dirname, "qni_native_verification_cell.js"),
});
