const assert = require("node:assert/strict");
const test = require("node:test");
const pairedExtension = require("./qni_paired_extension");
const { PilotSafetyError } = require("./qni_pilot_tool");
const {
  parseBashCommand,
  adaptController,
  registerBashTool,
} = require("./qni_dev_bash_tool");

test("shell-style words preserve qni arguments and quoted literal metacharacters", () => {
  assert.deepEqual(parseBashCommand("qni state set '|00> + |11>'"), [
    "state",
    "set",
    "|00> + |11>",
  ]);
  assert.deepEqual(
    parseBashCommand("qni add Rz --angle='sqrt(2)/2' --qubit=0 --step=0"),
    ["add", "Rz", "--angle=sqrt(2)/2", "--qubit=0", "--step=0"]
  );
  assert.deepEqual(parseBashCommand("qni 'a'\\''b' ''"), ["a'b", ""]);
});

test("execution syntax and foreign commands never become qni argv", () => {
  for (const input of [
    "cat circuit.json",
    "qni run | qni run",
    "qni run > out",
    "qni run; qni run",
    "qni run && qni run",
    "qni run\nqni run",
    "qni run \r",
    "qni run `id`",
    "qni run $(id)",
    'qni state set "$HOME"',
    "qni state set 'unclosed",
  ])
    assert.throws(() => parseBashCommand(input), PilotSafetyError);
});

test("the declared bash tool sends canonical argv through the unchanged extension", async () => {
  const events = [];
  let tool;
  const save = (event) => events.push(event);
  const stop = (kind) => assert.equal(kind, "tool_security_violation");
  const controller = pairedExtension.createController({
    arm: "qni-assisted",
    save,
    stop,
    nativeAssistance: true,
  });
  adaptController(controller);
  const config = {
    arm: "qni-assisted",
    nativeAssistance: true,
    tool: { name: "bash" },
  };
  const execute = async (_runtime, _workspace, args) => {
    if (args[0] === "bash")
      throw new PilotSafetyError(
        "Forbidden command or host/file/network/code access."
      );
    assert.deepEqual(args, ["run"]);
    return {
      code: 0,
      stdout: "ok\n",
      stderr: "",
      localProcessEnded: true,
      ownedPidNamespaceEnded: true,
    };
  };
  registerBashTool(
    {
      registerTool: (value) => {
        tool = value;
      },
    },
    { config, controller, save, execute }
  );
  async function use(id, command) {
    controller.observeAssistant({
      content: [{ type: "toolCall", id, name: "bash", arguments: { command } }],
    });
    return tool.execute(id, { command });
  }
  assert.equal((await use("ok", "qni run")).details.kind, "tool_success");
  assert.equal(
    (await use("bad", "qni run && qni run")).details.kind,
    "tool_security_violation"
  );
  assert.deepEqual(
    events
      .filter((e) => e.type === "tool_attempt")
      .map((e) => [e.id, e.name, e.args.args]),
    [
      ["ok", "qni", ["run"]],
      ["bad", "qni", ["bash"]],
    ]
  );
});
