// Read-only runtime inspection. Never opens authentication files or creates a session.
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const { treeHash } = require("./qni_assistance_pilot");
const { SDK } = require("./qni_paired_cell");
const formalRoot = path.join(
  os.homedir(),
  ".local/share/qni-evidence/model-effort-matrix-20261104"
);
const planDir = path.join(
  formalRoot,
  "full-native-luna-remaining-v8-private/candidate-plan-01"
);
const shaFile = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
function resolvedDestination(destination) {
  let parent = path.resolve(destination);
  const suffix = [];
  while (!fs.existsSync(parent)) {
    // A dangling symlink must not be treated as a missing directory.
    try {
      fs.lstatSync(parent);
      throw new Error("dangling destination link");
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    suffix.unshift(path.basename(parent));
    parent = path.dirname(parent);
  }
  return path.join(fs.realpathSync(parent), ...suffix);
}
function assertDevDestination(destination, forbidden = formalRoot) {
  const target = resolvedDestination(destination);
  const root = resolvedDestination(forbidden);
  assert(
    target !== root && !target.startsWith(root + path.sep),
    "formal evidence destination forbidden"
  );
  return target;
}
function verifyPins(plan, options = {}) {
  const e = plan.environmentPins;
  const sdk = options.sdk ?? SDK;
  const piRoot = path.resolve(path.dirname(sdk), "..");
  const modules = e.moduleRoot;
  const files = [
    [e.nodeBinary, e.nodeSha256],
    [e.bridgeSource, e.bridgeSourceSha256],
    [piRoot + "/dist/core/system-prompt.js", e.piSystemPromptSourceSha256],
    [piRoot + "/dist/core/model-runtime.js", e.piModelRuntimeSourceSha256],
    [modules + "/@anthropic-ai/claude-agent-sdk/sdk.mjs", e.sdkEntrySha256],
    [
      modules + "/@anthropic-ai/claude-agent-sdk-linux-x64/claude",
      e.nativeCliSha256,
    ],
  ];
  const trees = [
    [e.bridgePackage, e.bridgeWholeTreeSha256],
    [e.bridgeDependencyRoot, e.bridgeDependencyTreeSha256],
    [modules, e.moduleTreeSha256],
    [options.dist ?? path.resolve(__dirname, "../dist"), e.compiledTreeSha256],
  ];
  assert.equal(process.version, e.nodeVersion, "node version drift");
  assert.equal(
    fs.realpathSync(process.execPath),
    fs.realpathSync(e.nodeBinary),
    "node path drift"
  );
  for (const [file, expected] of files) {
    assert.match(expected, /^[a-f0-9]{64}$/);
    assert.equal(shaFile(file), expected, "runtime file drift: " + file);
  }
  for (const [directory, expected] of trees) {
    assert.match(expected, /^[a-f0-9]{64}$/);
    assert.equal(
      treeHash(directory),
      expected,
      "runtime tree drift: " + directory
    );
  }
  return {
    files: files.length,
    trees: trees.length,
    credentialsRead: false,
    modelRequests: 0,
  };
}
if (require.main === module) {
  try {
    const plan = JSON.parse(
      fs.readFileSync(path.join(planDir, "plan.json"), "utf8")
    );
    console.log(JSON.stringify(verifyPins(plan)));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
module.exports = { assertDevDestination, resolvedDestination, verifyPins };
