// Fixed second pilot. Never repoints the completed optional pilot's claims.
const path = require("node:path");
const BASE =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/paired-required-verification-private";
module.exports = Object.freeze({
  name: "required-verification-v1",
  planDir: BASE + "/candidate-plan-01",
  output: BASE + "/cells",
  workspace: BASE + "/candidate-plan-01/active-workspace",
  planSha: "dfda81de421e9a5930539823ea2cf28120c27b0e645faced427a0bdbb4c6d7ef",
  toolSha: "35d082d14ef0e2b4db72a073b20cb2fd098d6357a92fe220e04496889d0fdc10",
  inputSourceHead: "1dc2a6944c35810f63ec40427e24c6263c739429",
  humanMessages: [34, 35, 39],
  requiredVerification: true,
  entrypoint: path.resolve(__dirname, "qni_required_cell.js"),
});
