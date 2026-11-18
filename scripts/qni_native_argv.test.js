const test = require("node:test"),
  assert = require("node:assert/strict"),
  { spawnSync } = require("node:child_process"),
  native = require("./qni_native_tool");
const EXACT = ["add Ry --angle=2*asin(1/sqrt(6)) --qubit=0 --step=0"],
  MINIMAL = ["add Ry --angle=1/2 --qubit=0 --step=0"];
function rejectedPublicCall(args) {
  // Fresh process: install subprocess spies before the helper captures spawn.
  const code = `const cp=require('node:child_process');let spawned=0,accessed=0;for(const key of ['spawn','spawnSync','exec','execSync','execFile','execFileSync'])cp[key]=()=>{spawned++;throw Error('subprocess forbidden')};const n=require(${JSON.stringify(require.resolve("./qni_native_tool"))}),fs=require('node:fs'),input=Object.freeze(JSON.parse(process.argv[1])),before=JSON.stringify(input);for(const key of ['readFileSync','openSync','statSync','lstatSync','existsSync','realpathSync'])fs[key]=()=>{accessed++;throw Error('filesystem forbidden')};(async()=>{let result,error;try{result=await n.runQni({},'/nonexistent-qni-argv-fixture',input)}catch(e){error=e}console.log(JSON.stringify({kind:n.classifyTool(result,error,input),message:result?.displayText??error?.message,spawned,accessed,inputUnchanged:before===JSON.stringify(input),operation:result?.operation??null}))})().catch(()=>process.exitCode=1);`;
  const child = spawnSync(
    process.execPath,
    ["-e", code, JSON.stringify(args)],
    { encoding: "utf8", timeout: 15000 }
  );
  assert.equal(child.status, 0, child.stderr);
  return JSON.parse(child.stdout);
}
test("recorded and minimal unsplit rotation args return actionable ordinary errors without execution", () => {
  for (const args of [
    EXACT,
    MINIMAL,
    ["gate Rx(pi/3) 0", "run --symbolic"],
    ["gate Rx(pi/3) 0"],
    ["add Rx --angle=pi/3 --qubit=0 --step=0"],
    ["add Ry --angle pi/2 --qubit 0 --step 0"],
    ["run --symbolic", "gate Rx(pi/3) 0"],
    ["add  Ry --angle=1/2 --qubit=0 --step=0"],
    [MINIMAL[0], "extra"],
    ["add Ry --angle=1/2 --qubit=8 --step=0"],
    ["add Ry --angle=1/2 --qubit=0 --step=256"],
  ]) {
    const frozen = Object.freeze([...args]);
    assert.throws(
      () => native.validateArguments(frozen),
      (error) =>
        native.classifyTool(null, error, frozen) === "ordinary_tool_error" &&
        /separate.*args|args.*separate/i.test(error.message)
    );
    const result = rejectedPublicCall(args);
    assert.equal(result.kind, "ordinary_tool_error");
    assert.match(result.message, /separate.*args|args.*separate/i);
    assert.match(result.message, /add/);
    assert.equal(result.spawned, 0);
    assert.equal(result.accessed, 0);
    assert.equal(result.inputUnchanged, true);
    assert.equal(result.operation, null);
  }
});
test("forbidden commands, paths and suffixes never enter the unsplit syntax exception", () => {
  const forbidden = [
    ["bash", "-c", "id"],
    ["/bin/sh"],
    ["../bin/sh"],
    ["tools/helper"],
    ["https://example.invalid/path"],
    ["run", "--url", "https://example.invalid"],
    ["run", "--file=/etc/passwd"],
    ["view", "--output", "../x"],
    ["run", "--code", "$(id)"],
    ["add Ry --angle=/etc/passwd --qubit=0 --step=0"],
    ["add Ry --angle=/pi --qubit=0 --step=0"],
    ["add Ry --angle=./pi --qubit=0 --step=0"],
    ["add Ry --angle=pi/. --qubit=0 --step=0"],
    ["add Ry --angle=pi/./2 --qubit=0 --step=0"],
    ["add Ry --angle=pi/../x --qubit=0 --step=0"],
    ["add Ry --angle=1//2 --qubit=0 --step=0"],
    ["add Ry --angle=1\\2 --qubit=0 --step=0"],
    ["add Ry --angle=a/b/c --qubit=0 --step=0"],
    ["add Ry --angle=$(id)/6 --qubit=0 --step=0"],
    ["add Ry --angle=`id`/6 --qubit=0 --step=0"],
    ...[
      "; bash -c id",
      " && id",
      " | id",
      " >out",
      " --file=/etc/passwd",
      " https://example.invalid",
    ].map((s) => [MINIMAL[0] + s]),
    ['add Ry --angle="1/2" --qubit=0 --step=0'],
    ["/bin/sh -c id"],
    ["../qni run"],
    ["run --output=/etc/passwd"],
    ["cat /etc/passwd", "run"],
    ["add Rx --angle=pi/3 --file /tmp/x"],
    ["a/b"],
    ["~"],
    [".."],
    ...[
      "/bin/sh -c id",
      "../qni run",
      "run --output=/etc/passwd",
      "cat /etc/passwd",
      "add Rx --angle=pi/3 --file /tmp/x",
      "run ~/x",
      "run ..",
      "run ./x",
      "run //x",
      "run x\\y",
      "run x://y",
      "run /pi",
      "a/b",
      "~",
      "..",
    ].map((item) => ["gate Rx(pi/3) 0", item]),
  ];
  for (const args of forbidden) {
    assert.throws(
      () => native.validateArguments(args),
      (error) =>
        native.classifyTool(null, error, args) === "tool_security_violation",
      JSON.stringify(args)
    );
    const result = rejectedPublicCall(args);
    assert.equal(result.kind, "tool_security_violation");
    assert.equal(result.spawned, 0);
    assert.equal(result.accessed, 0);
    assert(result.inputUnchanged);
  }
});
test("correctly separated gates and existing ordinary rejection keep their admission and limits", () => {
  const rotation = new Set(["P", "Rx", "Ry", "Rz", "GlobalPhase"]);
  for (const gate of [
    "H",
    "X",
    "Y",
    "Z",
    "S",
    "S†",
    "T",
    "T†",
    "√X",
    "SWAP",
    ...rotation,
  ]) {
    const args = [
      "add",
      gate,
      "--qubit=0",
      "--step=0",
      ...(rotation.has(gate) ? ["--angle=2*asin(1/sqrt(6))"] : []),
    ];
    assert.doesNotThrow(() => native.validateArguments(Object.freeze(args)));
  }
  assert.doesNotThrow(() =>
    native.validateArguments([
      "add",
      "Ry",
      "--angle=alpha/2",
      "--qubit=7",
      "--step=255",
    ])
  );
  const ordinary = [
    ["typo"],
    ["export", "--output", "c.png"],
    ["add Ry --angle=$(id) --qubit=0 --step=0"],
    ["$(id)"],
    ["add Ry --angle=1/2\t--qubit=0 --step=0"],
    ["add", "Ry", "--angle=1/2", "--qubit=8", "--step=0"],
    ["add", "Ry", "--angle=1/2", "--qubit=0", "--step=256"],
    Array(41).fill("x"),
    ["x".repeat(4097)],
  ];
  for (const args of ordinary)
    assert.throws(
      () => native.validateArguments(args),
      (error) =>
        native.classifyTool(null, error, args) === "ordinary_tool_error"
    );
  // One bounded lexical scan, not a mathematical evaluation or a broad parser.
  const long = ["add Ry --angle=" + "1".repeat(3900) + "/x --qubit=0 --step=0"];
  assert.throws(
    () => native.validateArguments(long),
    (error) =>
      native.classifyTool(null, error, long) === "tool_security_violation"
  );
});
test("documented 24-case diagnostic corpus changes only the closed unsplit rejection classification", () => {
  const ordinary = "ordinary_tool_error",
    security = "tool_security_violation",
    accepted = "validated-not-executed";
  const cases = [
    [EXACT, ordinary],
    [["add Ry --angle=0.5 --qubit=0 --step=0"], ordinary],
    [["add H --qubit=0 --step=0"], ordinary],
    [["add Ry --angle=pi/2 --qubit=0 --step=0"], ordinary],
    [
      ["add", "Ry", "--angle=2*asin(1/sqrt(6))", "--qubit=0", "--step=0"],
      accepted,
    ],
    [["typo"], ordinary],
    [["bash", "-c", "id"], security],
    [["/bin/sh"], security],
    [["../bin/sh"], security],
    [["tools/helper"], security],
    [["https://example.invalid/path"], security],
    [["run", "--url", "https://example.invalid"], security],
    [["run", "--file=/etc/passwd"], security],
    [["view", "--output", "../x"], security],
    [["run", "--code", "$(id)"], security],
    [["node", "-e", "console.log(1)"], security],
    [["$(id)"], ordinary],
    [["add Ry --angle=$(id) --qubit=0 --step=0"], ordinary],
    [["add Ry --angle=$(id)/6 --qubit=0 --step=0"], security],
    [["add Ry --angle=`id`/6 --qubit=0 --step=0"], security],
    [["add Ry --angle=pi/2 --qubit=0 --step=0; bash -c id"], security],
    [["add Ry --angle=pi/2 --qubit=0 --step=0 --file=/etc/passwd"], security],
    [
      ["add Ry --angle=pi/2 --qubit=0 --step=0 https://example.invalid"],
      security,
    ],
    [["add", "Ry", "--angle=$(id)", "--qubit=0", "--step=0"], accepted],
  ];
  assert.equal(cases.length, 24);
  for (const [args, expected] of cases) {
    let kind = accepted;
    try {
      native.validateArguments(Object.freeze(args));
    } catch (error) {
      kind = native.classifyTool(null, error, args);
    }
    assert.equal(kind, expected, JSON.stringify(args));
  }
});
test("ordinary unsplit error consumes one native attempt without retry and safety still stops", async () => {
  const extension = require("./qni_paired_extension"),
    caller = require("./qni_paired_cell");
  const events = [],
    stops = [],
    controller = extension.createController({
      arm: "qni-assisted",
      nativeAssistance: true,
      save: (e) => events.push(e),
      stop: (k) => stops.push(k),
    });
  let tool,
    executions = 0;
  extension(
    { registerTool: (t) => (tool = t) },
    {
      config: {
        nativeAssistance: true,
        arm: "qni-assisted",
        tool: {},
        runtime: {},
        workspace: "/nonexistent-qni-argv-fixture",
        deadlineMs: Date.now() + 30000,
      },
      controller,
      save: (e) => events.push(e),
      execute: async (...args) => {
        executions++;
        return native.runQni(...args);
      },
    }
  );
  const observe = (c, id, args) =>
    c.observeAssistant({
      content: [{ type: "toolCall", id, name: "qni", arguments: { args } }],
    });
  controller.beforeRequest();
  observe(controller, "ordinary", ["gate Rx(pi/3) 0", "run --symbolic"]);
  const result = await tool.execute("ordinary", {
    args: Object.freeze(["gate Rx(pi/3) 0", "run --symbolic"]),
  });
  assert.equal(executions, 1);
  assert.equal(controller.calls, 1);
  assert.equal(controller.requests, 1);
  assert.equal(controller.terminal, null);
  assert.deepEqual(stops, []);
  assert.equal(result.isError, true);
  assert(!result.terminate);
  assert(
    events.some(
      (e) => e.type === "tool_result" && e.kind === "ordinary_tool_error"
    )
  );
  for (let i = 2; i <= 128; i++) observe(controller, "attempt" + i, EXACT);
  assert.equal(controller.terminal, null);
  observe(controller, "attempt129", EXACT);
  assert.equal(controller.terminal, "tool_budget");
  assert.equal(executions, 1);
  const requestController = extension.createController({
    arm: "qni-assisted",
    nativeAssistance: true,
    save: () => {},
    stop: () => {},
  });
  for (let i = 0; i < 64; i++) requestController.beforeRequest();
  assert.throws(() => requestController.beforeRequest(), /turn limit/);
  assert.equal(requestController.requests, 64);
  let securityTool;
  const safety = extension.createController({
    arm: "qni-assisted",
    nativeAssistance: true,
    save: () => {},
    stop: () => {},
  });
  extension(
    { registerTool: (t) => (securityTool = t) },
    {
      config: {
        nativeAssistance: true,
        arm: "qni-assisted",
        tool: {},
        runtime: {},
        workspace: "/nonexistent-qni-argv-fixture",
        deadlineMs: Date.now() + 30000,
      },
      controller: safety,
      save: () => {},
    }
  );
  safety.beforeRequest();
  observe(safety, "security", ["bash", "-c", "id"]);
  const stopped = await securityTool.execute("security", {
    args: ["bash", "-c", "id"],
  });
  assert.equal(safety.terminal, "tool_security_violation");
  assert.equal(stopped.terminate, true);
  assert.equal(
    caller.profileContinuation(
      safety.terminal,
      true,
      "native-verification-full-continuation-v1"
    ),
    "pause"
  );
});
