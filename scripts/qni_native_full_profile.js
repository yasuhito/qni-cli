// Human53 dependency / Human52 Bridge runtime / Human46 implementation approval is not live supervisor EXECUTE authority.
const path = require("node:path");
const BASE =
  "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/full-native-verification-v1-private";
module.exports = Object.freeze({
  name: "native-verification-full-v1",
  planDir: BASE + "/candidate-plan-03",
  output: BASE + "/cells",
  workspace: BASE + "/candidate-plan-03/active-workspace",
  planSha: "7dc1b681958cf579aec0f85209a034d21f9268f3dbbda9706ba1fd9e037ecaef",
  toolSha: "698afa6812c40d7f964dfc7ca2e3acd056cd7f2262f637ebd4108debfa11f846",
  inputSourceHead: "d1b255a556ee627dbdb7f804f802109ae92a8dce",
  humanMessages: Object.freeze([34, 43, 46, 49, 52, 53]),
  bridgeDependencyRoot:
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/pinned-runtime/bridge-0.9.3-deps-v1",
  bridgeDependencyTreeSha256:
    "450ac539b46442681b751cc2a1d65cf50266c27c4b3a1a1bacbca30434c84fa7",
  changeCaseVersion: "5.4.4",
  changeCaseTreeSha256:
    "7ddd15bfd822171f9ecb052382a54547469a9cc8e706330de0c5a2f173be9983",
  changeCaseIntegrity:
    "sha512-HRQyTk2/YPEkt9TnUPbOpr64Uw3KOicFWPVBb+xiHvd6eBx/qPr9xqfBFDT8P2vWsvvz4jbEkfDe71W3VyNu2w==",
  bridgePackage:
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/pinned-runtime/bridge-0.9.3-gitarchive-874fa7c-v1/package",
  bridgeSource:
    "/home/yasuhito/.local/share/qni-evidence/model-effort-matrix-20261104/pinned-runtime/bridge-0.9.3-gitarchive-874fa7c-v1/package/src/index.ts",
  bridgeSourceSha256:
    "459a92770980e877e6ab0f742f62b93edba0138ad672ef9855e6f133643b511a",
  bridgeTreeSha256:
    "e87d751e6802755b4092cc97701f328a98f06014e839a1d80c4ead8fabde0e69",
  globalNpmRoot: "/home/yasuhito/.pi/agent/npm/node_modules",
  globalNpmTreeSha256:
    "256a9fc1225f27d64f60f54c718cb73fb4a4dc18471b68399e12050ea337204a",
  nodeBinary: "/home/yasuhito/.local/share/mise/installs/node/26.12.1/bin/node",
  slotCount: 2646,
  idWidth: 4,
  requiredVerification: true,
  nativeAssistance: true,
  fullStudy: true,
  entrypoint: path.resolve(__dirname, "qni_native_full_cell.js"),
});
