// Real bounded CLI outputs, no SDK/auth/model calls.
const { test } = require("node:test"),
  a = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  { runQni, validateArguments } = require("./qni_pilot_tool"),
  {
    captureVerification,
    verifyRequired,
  } = require("./qni_required_verification");
const compiled = path.resolve("tmp/typescript-tests/src"),
  runtime = {
    compiled,
    modules: path.resolve("node_modules"),
    package: path.resolve("package.json"),
  },
  finalText =
    '{"operations":[{"gate":"H","targets":[0]},{"gate":"H","targets":[1]}]}';
function evidence(args, result, snapshot, addArgs, addResult) {
  return [
    { type: "tool_attempt", id: "add", args: { args: addArgs } },
    { type: "tool_result", id: "add", kind: "tool_success", result: addResult },
    { type: "tool_attempt", id: "numeric", args: { args } },
    {
      type: "tool_result",
      id: "numeric",
      kind: "tool_success",
      result,
      verificationSnapshot: snapshot,
    },
    {
      type: "message_end",
      message: {
        role: "toolResult",
        toolCallId: "numeric",
        content: [{ type: "text", text: result.displayText }],
      },
    },
    {
      type: "message_end",
      requestAdmitted: true,
      message: { role: "assistant", stopReason: "stop" },
    },
  ];
}
test("real CLI multi-Pauli/plain/JSON results verify and retain all observables", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-expect-grammar-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const workspace = root + "/workspace";
  fs.mkdirSync(workspace, { mode: 0o700 });
  const addArgs = ["add", "H", "--qubit", "0", "--step", "0"],
    addResult = await runQni(runtime, workspace, addArgs);
  a.equal(addResult.code, 0);
  a.equal(
    (
      await runQni(runtime, workspace, [
        "add",
        "H",
        "--qubit",
        "1",
        "--step",
        "0",
      ])
    ).code,
    0
  );
  const cases = [
    ["expect", "ZI", "IZ"],
    ["expect", "ZZ", "--json"],
    ["expect", "--json", "ZI", "IZ"],
    ["expect", "II", "ZI"],
    ["expect", "II", "II", "--json"],
    ["expect", "ZI", "--json", "IZ"],
    ["expect", "--json", "--json", "II"],
  ];
  for (const [i, args] of cases.entries()) {
    validateArguments(args);
    const result = await runQni(runtime, workspace, args);
    a.equal(result.code, 0);
    a.equal(result.reason, null);
    const snapshot = captureVerification(workspace, args);
    a(snapshot, "allowed numeric invocation must be captured");
    const obs = args.slice(1).filter((x) => x !== "--json");
    a.deepEqual(snapshot.observables, obs);
    const artifacts = root + "/case-" + i;
    fs.mkdirSync(artifacts, { mode: 0o700 });
    const events = evidence(args, result, snapshot, addArgs, addResult),
      v = verifyRequired({
        events,
        finalText,
        availableGates: ["H", "X"],
        compiled,
        artifacts,
      });
    a.equal(v.compliant, true);
    a.equal(v.status, "verified");
    a.deepEqual(v.checks[0].observables, obs);
    a.equal(
      v.checks[0].outputFormat,
      args.includes("--json") ? "json" : "plain"
    );
    a.equal(
      v.meaningfulness.identityObservableOnly,
      obs.every((x) => /^I+$/.test(x))
    );
    a.equal(v.meaningfulness.generalInputProof, false);
    if (i === 0) {
      const different = root + "/different",
        early = root + "/early";
      fs.mkdirSync(different);
      fs.mkdirSync(early);
      a.equal(
        verifyRequired({
          events,
          finalText: '{"operations":[{"gate":"X","targets":[0]}]}',
          availableGates: ["H", "X"],
          compiled,
          artifacts: different,
        }).status,
        "different-candidate"
      );
      const final = events.pop();
      events.unshift(final);
      a.equal(
        verifyRequired({
          events,
          finalText,
          availableGates: ["H"],
          compiled,
          artifacts: early,
        }).compliant,
        false
      );
    }
  }
});
test("unknown flags, absent Paulis, oversize and nonnumeric help are not captured", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qni-expect-negative-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const args of [
    ["expect"],
    ["expect", "--json"],
    ["expect", "ZI", "--json=true"],
    ["expect", "ZI", "--shots", "10"],
    ["expect", "ZI", "--file", "x"],
    ["expect", "--help"],
    ["expect", "--latex", "ZI"],
    ["expect", "ZIZIZIZIZ"],
    ["expect", ...Array(9).fill("I")],
    ["run", "--json"],
  ])
    a.equal(captureVerification(dir, args), null);
});
