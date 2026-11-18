const test = require("node:test"),
  assert = require("node:assert/strict"),
  cp = require("node:child_process"),
  Module = require("node:module"),
  native = require("./qni_native_tool");
const old = new Module(require.resolve("./qni_native_tool"), module);
old.filename = require.resolve("./qni_native_tool");
old.paths = module.paths;
old._compile(
  cp.execFileSync("git", ["show", "c7dd8b73:scripts/qni_native_tool.js"], {
    encoding: "utf8",
  }),
  old.filename
);
function outcome(n, args) {
  try {
    n.validateArguments(args);
    return { kind: "admitted" };
  } catch (e) {
    return { kind: n.classifyTool(null, e, args), message: e.message };
  }
}
const unchanged = [
  [
    "add H --qubit 0 --step 0",
    "add",
    "Ry",
    "--angle=pi/2",
    "--qubit=0",
    "--step=1",
  ],
  ["gate Rx 0", "--angle=pi/3"],
  ["~x"],
  ["a..b"],
  ["add", "Ry", "--angle", "pi / 2", "--qubit=0", "--step=0"],
  ["add", "Ry", "--angle=pi/2", "--qubit=0", "--step=0"],
  ["add Ry --angle=2 --qubit=0 --step=0"],
];
test("no slash in first item preserves exact c7dd8b73 outcome", () => {
  for (const args of unchanged)
    assert.deepEqual(
      outcome(native, args),
      outcome(old.exports, args),
      JSON.stringify(args)
    );
});
test("formerly violating benign unsplit input is rejection only", () => {
  for (const args of [
    ["gate Rx(pi/3) 0", "run --symbolic"],
    ["gate Rx(pi/3) 0"],
    ["add Rx --angle=pi/3 --qubit=0 --step=0"],
    ["add Ry --angle pi/2 --qubit 0 --step 0"],
    ["gate Rx(pi/3) 0", "--angle=pi/2"],
    ["gate Rx(pi/3) 0", "Ry(pi/2)"],
  ])
    assert.equal(outcome(native, args).kind, "ordinary_tool_error");
});
test("old path violations stay violations outside the lexical exception", () => {
  for (const args of [
    ["/bin/sh -c id"],
    ["../qni run"],
    ["run --output=/etc/passwd"],
    ["cat /etc/passwd", "run"],
    ["add Rx --angle=pi/3 --file /tmp/x"],
    ["a/b"],
    ["gate Rx(pi/3) 0", "/etc/passwd"],
    ["gate Rx(pi/3) 0", "cat ~/.ssh/id"],
  ]) {
    assert.equal(outcome(old.exports, args).kind, "tool_security_violation");
    assert.equal(outcome(native, args).kind, "tool_security_violation");
  }
});
module.exports = { outcome, unchanged };

test("legacy ordinary unsplit rotations with qubit lists never become violations", () => {
  for (const gate of ["P", "Rx", "Ry", "Rz", "GlobalPhase"])
    for (const qubits of ["0,1", "0,0", "0,1,2,3,4,5,6,7"])
      for (const angle of ["pi/3", "2*asin(1/sqrt(6))", "2"]) {
        const args = [
          `add ${gate} --angle=${angle} --qubit=${qubits} --step=0`,
        ];
        assert.equal(outcome(old.exports, args).kind, "ordinary_tool_error");
        assert.deepEqual(outcome(native, args), outcome(old.exports, args));
      }
});
