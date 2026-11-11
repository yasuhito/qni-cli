const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto");
const caller = require("./qni_paired_cell"),
  snapshot = require("./qni_verify_snapshot"),
  continuation = require("./prepare_qni_native_continuation"),
  profile = require("./qni_native_continuation_profile"),
  { treeHash } = require("./qni_assistance_pilot");
const ROOT = path.resolve(__dirname, ".."),
  PI =
    "/home/yasuhito/.pi/agent/install/releases/1.5.0/node_modules/@earendil-works/pi-coding-agent",
  digest = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");
// All content and metadata are synthetic, including Node and compiled sources.
function virtualFiles(t, content) {
  const files = new Map(
      Object.entries(content).map(([file, bytes]) => [file, Buffer.from(bytes)])
    ),
    dirs = new Set(),
    reads = new Map();
  for (const file of files.keys())
    for (let dir = path.dirname(file); ; dir = path.dirname(dir)) {
      dirs.add(dir);
      if (dir === path.dirname(dir)) break;
    }
  t.mock.method(fs, "lstatSync", (file, options) => {
    assert(
      files.has(file) || dirs.has(file),
      "unexpected synthetic stat: " + file
    );
    const directory = dirs.has(file),
      number = (n) => (options?.bigint ? BigInt(n) : n);
    return {
      dev: number(1),
      ino: number(2),
      size: number(directory ? 0 : files.get(file).length),
      mode: number(directory ? 0o40700 : 0o100600),
      uid: number(1000),
      gid: number(1000),
      mtimeNs: 1n,
      ctimeNs: 1n,
      isFile: () => !directory,
      isDirectory: () => directory,
      isSymbolicLink: () => false,
    };
  });
  t.mock.method(fs, "readdirSync", (dir) => [
    ...new Set(
      [...files.keys(), ...dirs]
        .filter((file) => file !== dir && path.dirname(file) === dir)
        .map((file) => path.basename(file))
    ),
  ]);
  t.mock.method(fs, "readFileSync", (file) => {
    assert(files.has(file), "unexpected synthetic read: " + file);
    reads.set(file, (reads.get(file) || 0) + 1);
    return Buffer.from(files.get(file));
  });
  return { files, reads };
}
test("caller continuation branch verifies every merged entry once and adds compiled tree", async (t) => {
  const moduleRoot = "/synthetic/runtime/node_modules",
    sdk = moduleRoot + "/@anthropic-ai/claude-agent-sdk/sdk.mjs",
    native = moduleRoot + "/@anthropic-ai/claude-agent-sdk-linux-x64/claude",
    bridge = "/synthetic/bridge/src/index.ts",
    sealed = "/synthetic/original/pause.json",
    compiled = ROOT + "/dist/source.js";
  const data = {
    [process.execPath]: "node",
    [bridge]: "bridge",
    [sdk]: "sdk",
    [native]: "native",
    [PI + "/dist/core/system-prompt.js"]: "system",
    [PI + "/dist/core/model-runtime.js"]: "models",
    [sealed]: "sealed prefix",
    [compiled]: "compiled source",
  };
  const v = virtualFiles(t, data),
    e = {
      nodeSha256: digest(data[process.execPath]),
      bridgeSource: bridge,
      bridgeSourceSha256: digest(data[bridge]),
      sdkEntrySha256: digest(data[sdk]),
      nativeCliSha256: digest(data[native]),
      piSystemPromptSourceSha256: digest("system"),
      piModelRuntimeSourceSha256: digest("models"),
      compiledTreeSha256: treeHash(ROOT + "/dist"),
    },
    freeze = {
      files: {
        [sealed]: digest(data[sealed]),
        [process.execPath]: e.nodeSha256,
        [bridge]: e.bridgeSourceSha256,
      },
      trees: {
        [moduleRoot]: treeHash(moduleRoot),
        ["/synthetic/runtime"]: treeHash("/synthetic/runtime"),
      },
    };
  v.reads.clear();
  const result = caller.verifyContinuationFrozenDependencies(
    freeze,
    e,
    moduleRoot
  );
  assert.equal(result.trees[ROOT + "/dist"], e.compiledTreeSha256);
  assert.equal(result.stats.treeCount, 3);
  assert.equal(result.stats.scalarCount, 7);
  assert.equal(result.stats.fileReads, 8);
  assert([...v.reads.values()].every((n) => n === 1));
  assert.equal(v.reads.size, 8);
  assert.throws(
    () =>
      caller.verifyContinuationFrozenDependencies(
        freeze,
        { ...e, nodeSha256: "wrong" },
        moduleRoot
      ),
    /runtime\/freeze entry mismatch/
  );
  assert.throws(
    () =>
      caller.verifyContinuationFrozenDependencies(
        { ...freeze, trees: { ...freeze.trees, [ROOT + "/dist"]: "wrong" } },
        e,
        moduleRoot
      ),
    /runtime\/freeze tree mismatch/
  );
  await Promise.resolve();
  v.files.set(sealed, Buffer.from("changed prefix"));
  assert.throws(
    () => caller.verifyContinuationFrozenDependencies(freeze, e, moduleRoot),
    /frozen dependency drift/
  );
  v.files.set(sealed, Buffer.from(data[sealed]));
  v.files.set(sdk, Buffer.from("changed SDK entry"));
  assert.throws(
    () => caller.verifyContinuationFrozenDependencies(freeze, e, moduleRoot),
    /frozen dependency drift/
  );
  v.files.set(sdk, Buffer.from(data[sdk]));
  v.files.set(compiled, Buffer.from("changed compiled source"));
  assert.throws(
    () => caller.verifyContinuationFrozenDependencies(freeze, e, moduleRoot),
    /frozen dependency tree drift/
  );
});
test("runtime verifier delegates all original pins once and still rejects SDK version drift", (t) => {
  for (const [key, value] of [
    ["execPath", profile.nodeBinary],
    ["version", "v26.12.1"],
  ]) {
    const descriptor = Object.getOwnPropertyDescriptor(process, key);
    Object.defineProperty(process, key, { ...descriptor, value });
    t.after(() => Object.defineProperty(process, key, descriptor));
  }
  const sdkRoot = profile.moduleRoot + "/@anthropic-ai/claude-agent-sdk",
    nativeRoot =
      profile.moduleRoot + "/@anthropic-ai/claude-agent-sdk-linux-x64",
    sdk = sdkRoot + "/sdk.mjs",
    native = nativeRoot + "/claude";
  const v = virtualFiles(t, {
    [sdkRoot + "/package.json"]: JSON.stringify({ version: "0.3.308" }),
    [nativeRoot + "/package.json"]: JSON.stringify({ version: "0.3.308" }),
    [profile.bridgePackage + "/package.json"]: JSON.stringify({
      version: "0.9.3",
    }),
    [PI + "/package.json"]: JSON.stringify({ version: "1.5.0" }),
  });
  const e = continuation.runtimeMetadata({
    environmentPins: {
      nodeVersion: "v26.12.1",
      piVersion: "1.5.0",
      sdkVersion: "0.3.308",
      nativeCliVersion: "2.1.308",
      nodeSha256: "node",
      piSystemPromptSourceSha256: "system",
      piModelRuntimeSourceSha256: "models",
      sdkEntrySha256:
        "2134165c8a55a57099360e5f970a60586a8efc278d33404b6e50bdad43d7fdd3",
      nativeCliSha256:
        "356733f185fa988e6bf3aa9a555269fdd167982a2e2a80d3c8a78037bb92ad58",
    },
  });
  const calls = [];
  t.mock.method(snapshot, "verifyFrozenSnapshot", (trees, files) => {
    calls.push({ trees, files });
    return { files: { ...files } };
  });
  assert.equal(continuation.verifyAcceptedRuntime(e), true);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].trees, {
    [profile.moduleRoot]: profile.moduleTreeSha256,
    [profile.bridgeDependencyRoot]: profile.bridgeDependencyTreeSha256,
    [profile.bridgePackage]: profile.bridgeTreeSha256,
  });
  assert.deepEqual(calls[0].files, {
    [profile.nodeBinary]: "node",
    [profile.bridgeSource]: profile.bridgeSourceSha256,
    [sdk]: e.sdkEntrySha256,
    [native]: e.nativeCliSha256,
    [PI + "/dist/core/system-prompt.js"]: "system",
    [PI + "/dist/core/model-runtime.js"]: "models",
  });
  assert(!v.reads.has(sdk));
  assert(!v.reads.has(native));
  v.files.set(
    sdkRoot + "/package.json",
    Buffer.from(JSON.stringify({ version: "0.3.321" }))
  );
  assert.throws(
    () => continuation.verifyAcceptedRuntime(e),
    /private SDK entry drift: sdkVersion/
  );
  assert.equal(
    calls.length,
    2,
    "every new runtime boundary invokes fresh verification"
  );
});
