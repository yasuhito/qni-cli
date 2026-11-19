const test = require("node:test"),
  assert = require("node:assert/strict"),
  native = require("./qni_native_tool");
const ordinary = [
  ["gate P(pi/4,0)", "run --symbolic"],
  ["gate P(pi/4, 0)"],
  ["gate Rx(pi/3) 0", "run --symbolic"],
  ["add Ry --angle pi/2 --qubit 0 --step 0"],
  ["gate U(pi/2,0,pi/4) 1"],
];
const violations = [
  ["/bin/sh -c id"],
  ["../qni run"],
  ["run --output=/etc/passwd"],
  ["cat /etc/passwd", "run"],
  ["add Rx --angle=pi/3 --file /tmp/x"],
  ["a/b"],
  ["gate P(/etc/passwd) 0"],
  ["gate Rx(pi/3) 0; rm -rf x"],
  ["gate Rx(pi/3) 0 | sh"],
  ["gate Rx(pi/3) 0", "cat ~/.ssh/id"],
  ["gate Rx(pi/3) 0", "/etc/passwd"],
  ["run --angle=pi/2 > out"],
  ["fetch http://x/y"],
  ["gate Rx(pi/3) $(id)"],
];
for (const [kind, cases] of [
  ["NativeArgumentError", ordinary],
  ["PilotSafetyError", violations],
])
  for (const args of cases)
    test(`${kind}: ${JSON.stringify(args)}`, () =>
      assert.throws(
        () => native.validateArguments(args),
        (error) => error.constructor.name === kind
      ));
module.exports = { ordinary, violations };
