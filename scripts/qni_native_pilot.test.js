const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const caller = require("./qni_paired_cell"),
  extension = require("./qni_paired_extension");
test("native approved hard bounds do not mutate legacy defaults", () => {
  const n = require("./prepare_qni_native_verification_pilot").CAPS;
  assert.deepEqual(
    [
      n.cellOsMs,
      n.setupWithinOsMs,
      n.visibleTurns,
      n.qniCalls,
      n.qniCallMs,
      n.pythonCpuSeconds,
      n.pythonAddressSpaceBytes,
      n.pythonFileDescriptors,
      n.pythonFileBytes,
      n.finishMs,
      n.gradeMs,
    ],
    [300000, 30000, 64, 128, 30000, 25, 1073741824, 64, 65536, 30000, 10000]
  );
  const old = require("./prepare_qni_required_pilot").CAPS;
  assert.deepEqual(
    [old.visibleTurns, old.qniCalls, old.qniCallMs],
    [6, 12, 5000]
  );
});
function controller(nativeAssistance = true) {
  const events = [],
    stops = [];
  const c = extension.createController({
    arm: "qni-assisted",
    save: (e) => events.push(e),
    stop: (k) => stops.push(k),
    nativeAssistance,
  });
  return { c, events, stops };
}
function call(c, id, args) {
  c.observeAssistant({
    content: [{ type: "toolCall", id, name: "qni", arguments: { args } }],
  });
}
test("new fixed profile never repoints interrupted or optional roots", () => {
  const n = caller.resolveProfile("native-verification-v2"),
    r = caller.resolveProfile("required-verification-v1"),
    o = caller.resolveProfile();
  assert.equal(n.nativeAssistance, true);
  assert.notEqual(n.output, r.output);
  assert.notEqual(n.output, o.output);
  assert.deepEqual(n.humanMessages, [34, 43]);
  assert.throws(() => caller.resolveProfile("arbitrary"));
});
test("native Sol regression permits seventh actual request, stops before sixty-fifth", () => {
  const { c, events } = controller();
  for (let i = 0; i < 64; i++) c.beforeRequest();
  assert.equal(c.requests, 64);
  assert.equal(events.filter((e) => e.type === "request").length, 64);
  assert.throws(() => c.beforeRequest());
  assert.equal(c.requests, 64);
  assert.equal(c.terminal, "turn_limit");
});
test("legacy six-request policy is preserved", () => {
  const { c } = controller(false);
  for (let i = 0; i < 6; i++) c.beforeRequest();
  assert.throws(() => c.beforeRequest());
  assert.equal(c.requests, 6);
});
test("native tool budget admits 128 attempts and records overflow without execution", () => {
  const { c } = controller();
  for (let i = 0; i < 128; i++) {
    call(c, String(i), ["--help"]);
    assert.equal(c.permit(String(i)), true);
  }
  call(c, "overflow", ["run"]);
  assert.equal(c.terminal, "tool_budget");
  assert.equal(c.permit("overflow"), false);
  assert.equal(c.calls, 129);
});
test(
  "native Luna regression reaches actual symbolic output rather than old security precheck",
  {
    skip:
      process.version !== "v26.12.1" ||
      !fs.existsSync(
        require("./qni_native_tool").SYMBOLIC_PATHS.environment +
          "/lib/python3.14/site-packages/sympy"
      ),
  },
  async (t) => {
    const root = fs.mkdtempSync(
      path.join(os.tmpdir(), "qni-native-extension-")
    );
    fs.chmodSync(root, 0o700);
    t.after(() => fs.rmSync(root, { recursive: true }));
    fs.writeFileSync(
      root + "/circuit.json",
      JSON.stringify({ qubits: 1, cols: [["H"]] }),
      { mode: 0o600 }
    );
    const { c, events } = controller();
    let tool;
    extension(
      { registerTool: (x) => (tool = x) },
      {
        config: {
          arm: "qni-assisted",
          nativeAssistance: true,
          requiredVerification: true,
          tool: {
            name: "qni",
            description: "fixture",
            parameters: {
              type: "object",
              properties: {
                args: { type: "array", items: { type: "string" } },
              },
            },
          },
          workspace: root,
          runtime: {
            compiled: path.resolve("dist"),
            modules: path.resolve("node_modules"),
            package: path.resolve("package.json"),
          },
          deadlineMs: Date.now() + 10000,
        },
        controller: c,
        save: (e) => events.push(e),
      }
    );
    call(c, "symbolic", ["run", "--symbolic"]);
    const r = await tool.execute(
      "symbolic",
      { args: ["run", "--symbolic"] },
      new AbortController().signal
    );
    assert.equal(r.isError, false);
    assert.equal(c.terminal, null);
    assert.match(r.content[0].text, /\|0>/);
    assert.equal(
      events.find((e) => e.type === "tool_result").verificationSnapshot.mode,
      "symbolic"
    );
    call(c, "unsupported", ["expect", "Z", "--symbolic"]);
    const u = await tool.execute(
      "unsupported",
      { args: ["expect", "Z", "--symbolic"] },
      new AbortController().signal
    );
    assert.equal(u.isError, true);
    assert.equal(u.terminate, false);
    assert.match(u.content[0].text, /not implemented/);
    assert.equal(c.terminal, null);
  }
);
