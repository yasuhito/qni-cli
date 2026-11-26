const assert = require("node:assert/strict");
const test = require("node:test");
const {
  checkArguments,
  runCheck,
  summarizeChecks,
} = require("./qni_dev_check_tool");
const { classifyTool } = require("./qni_native_tool");
const { PilotSafetyError } = require("./qni_pilot_tool");

test("bounded ket data stays in a single argument", () => {
  const args = [
    "check",
    "state",
    "--target",
    "(1/sqrt(2),0)|0> + (0,-1/sqrt(2))|1>",
  ];
  assert.deepEqual(checkArguments(args), [...args, "--json"]);
});

test("the widened check grammar only changes the v2 ket slot", () => {
  const args = [
    "check",
    "state",
    "--target",
    "１／√２｜０⟩ + exp(i*π/2)/sqrt(2)|1>",
  ];
  assert.equal(checkArguments(args), null);
  assert.deepEqual(checkArguments(args, true), [...args, "--json"]);
});

test("v2 refuses an entire command passed as a single argument", () => {
  assert.equal(checkArguments(["check state --target '|0>'"], true), null);
});

test("a misplaced shell token is an ordinary rejected argument", async () => {
  const args = ["check", "state", "--target", "|0>; echo extra"];
  const result = await runCheck(null, "/missing", args);
  assert.equal(classifyTool(result, null, args), "ordinary_tool_error");
});

test("an explicit outside file path is refused before contacting the runtime", async () => {
  await assert.rejects(
    runCheck(null, "/missing", ["check", "state", "--target", "/example"]),
    PilotSafetyError
  );
});

test("the telemetry associates a delivered mismatch with a changed submitted candidate", () => {
  const circuit = { qubits: 1, cols: [[1]] };
  const events = [
    {
      type: "tool_attempt",
      name: "qni",
      id: "call",
      args: { args: ["check"] },
    },
    {
      type: "tool_result",
      id: "call",
      kind: "tool_success",
      result: { check: { status: "mismatch", circuit } },
    },
    {
      type: "message_end",
      message: { role: "toolResult", toolCallId: "call" },
    },
    {
      type: "message_end",
      requestAdmitted: true,
      message: { role: "assistant", stopReason: "stop" },
    },
  ];
  const [item] = summarizeChecks(
    events,
    { qubits: 1, cols: [["H"]] },
    require("node:path").resolve("dist"),
    true
  );
  assert.equal(item.revisedAfter, true);
});
