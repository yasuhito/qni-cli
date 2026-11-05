const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const net = require("node:net");
const {
  validateArguments,
  runQni,
  sandboxArguments,
  boundedProcess,
} = require("./qni_pilot_tool");
const ROOT = path.resolve(__dirname, "..");
const runtime = {
  compiled: path.join(ROOT, "tmp/typescript-tests/src"),
  modules: path.join(ROOT, "node_modules"),
  package: path.join(ROOT, "package.json"),
};
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), "qni-pilot-test-"));
test("rejects prohibited commands, flags and resource escapes before spawning", () => {
  for (const args of [
    ["benchmark", "run"],
    ["research", "solve"],
    ["bash", "id"],
    ["run", "--symbolic"],
    ["view", "--output", "/tmp/x"],
    ["add", "H", "--qubit", "8", "--step", "0"],
    ["add", "H", "--qubit", "0", "--step", "256"],
    ["add", "H", "--file", "/etc/passwd"],
    ["state", "set", "\x1b[2J"],
  ])
    assert.throws(() => validateArguments(args));
  validateArguments([
    "add",
    "Ry",
    "--angle",
    "2*atan(1/sqrt(5))",
    "--qubit",
    "0",
    "--step",
    "0",
  ]);
});
test("exact global help flags reach the real native CLI without changing the workspace", async () => {
  const w = temp();
  try {
    const results = [];
    for (const flag of ["--help", "-h"]) {
      const r = await runQni(runtime, w, [flag]);
      assert.equal(r.code, 0);
      assert.equal(r.signal, null);
      assert.equal(r.reason, null);
      assert.equal(r.stderr, "");
      assert.match(r.stdout, /^qni commands:/);
      results.push(r.stdout);
    }
    assert.equal(results[0], results[1]);
    assert.deepEqual(fs.readdirSync(w), []);
  } finally {
    fs.rmSync(w, { recursive: true, force: true });
  }
});
test("global help is not a prefix escape for commands, files or network options", () => {
  for (const args of [
    ["--help", "benchmark", "run"],
    ["-h", "research", "solve"],
    ["--help", "--file", "/etc/passwd"],
    ["--help", "--output", "/tmp/x"],
    ["-h", "--url", "https://example.invalid"],
    ["--help", "--"],
    ["--help", "--help"],
    ["--help=benchmark"],
    ["--", "--help"],
    ["help"],
    ["benchmark", "--help"],
    ["research", "-h"],
    ["bash", "--help"],
    ["read", "/etc/passwd"],
    ["view", "--help", "--output", "/tmp/x"],
    ["run", "--help", "--symbolic"],
  ])
    assert.throws(() => validateArguments(args));
  validateArguments(["--help"]);
  validateArguments(["-h"]);
  validateArguments(["add", "--help"]);
  validateArguments(["add", "-h"]);
});
test("model-visible qni contract describes and returns fixed root help", async () => {
  const w = temp(),
    cwd = process.cwd();
  try {
    fs.mkdirSync(path.join(w, ".pi"));
    fs.writeFileSync(
      path.join(w, ".pi/pilot-cell.json"),
      JSON.stringify({
        arm: "qni-assisted",
        artifacts: w,
        workspace: w,
        runtime,
      })
    );
    process.chdir(w);
    let tool;
    require("./qni_pilot_extension")({
      registerCommand() {},
      on() {},
      registerTool(t) {
        tool = t;
      },
    });
    assert.match(tool.description, /\["--help"\]/);
    assert.match(tool.description, /"--control", "0", "--qubit", "1"/);
    assert.match(tool.description, /silent/);
    assert.match(tool.description, /final JSON must obey/);
    const result = await tool.execute(
      "fixed-help",
      { args: ["--help"] },
      undefined,
      undefined,
      {
        abort() {
          throw new Error("unexpected help abort");
        },
      }
    );
    assert.equal(result.isError, false);
    assert.match(result.content[0].text, /^qni commands:/);
    assert.equal(result.details.code, 0);
  } finally {
    process.chdir(cwd);
    fs.rmSync(w, { recursive: true, force: true });
  }
});
test("successful mutations are silent and exploration gates do not relax final task gates", async () => {
  const w = temp();
  try {
    for (const args of [
      ["clear"],
      ["add", "X", "--control", "0", "--qubit", "1", "--step", "0"],
    ]) {
      const r = await runQni(runtime, w, args);
      assert.equal(r.code, 0);
      assert.equal(r.stdout, "");
      assert.equal(r.stderr, "");
    }
    assert.equal(
      (await runQni(runtime, w, ["run"])).stdout,
      "1.0,0.0,0.0,0.0\n"
    );
    assert.equal(
      (await runQni(runtime, w, ["expect", "ZZ"])).stdout,
      "ZZ=1.0\n"
    );
    await runQni(runtime, w, ["clear"]);
    assert.equal(
      (await runQni(runtime, w, ["add", "H", "--qubit", "0", "--step", "0"]))
        .code,
      0
    );
    const { convertNeutralCircuitJsonToQniSubmission: convert } = require(
      path.join(
        runtime.compiled,
        "evaluation_runner/neutral_circuit_json_submission"
      )
    );
    assert.throws(
      () =>
        convert({
          availableGates: ["CNOT"],
          submissionText: '{"operations":[{"gate":"H","targets":[0]}]}',
        }),
      { name: "NeutralCircuitJsonSubmissionError" }
    );
    assert.doesNotThrow(() =>
      convert({
        availableGates: ["CNOT"],
        submissionText:
          '{"operations":[{"gate":"CNOT","controls":[0],"targets":[1]}]}',
      })
    );
  } finally {
    fs.rmSync(w, { recursive: true, force: true });
  }
});
test("real qni mutates and reads only its mounted workspace", async () => {
  const w = temp();
  try {
    assert.equal(
      (await runQni(runtime, w, ["add", "H", "--qubit", "0", "--step", "0"]))
        .code,
      0
    );
    assert.match((await runQni(runtime, w, ["view"])).stdout, /H/);
    assert.equal((await runQni(runtime, w, ["expect", "Z"])).code, 0);
    assert(fs.existsSync(path.join(w, "circuit.json")));
  } finally {
    fs.rmSync(w, { recursive: true, force: true });
  }
});
test("actual mount/network/PID/env isolation denies host and sibling answer canaries", async () => {
  const root = temp(),
    w = path.join(root, "workspace"),
    canary = path.join(root, "other-answer.txt");
  fs.mkdirSync(w);
  fs.writeFileSync(canary, "synthetic-answer-canary");
  const server = net.createServer((socket) => socket.end("escaped"));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  try {
    const code = `const fs=require('fs'),net=require('net');if(fs.existsSync(${JSON.stringify(canary)})||fs.existsSync('/qni/benchmarks')||fs.readlinkSync('/proc/self/ns/pid')===${JSON.stringify(fs.readlinkSync("/proc/self/ns/pid"))}||fs.existsSync('/proc/1/root'+${JSON.stringify(canary)})||process.env.QNI_FAKE_SECRET)process.exit(2);try{fs.writeFileSync('/qni/escape','x');process.exit(3)}catch{}try{fs.writeFileSync('/tmp/escape','x');process.exit(4)}catch{}const s=net.connect(${server.address().port},'127.0.0.1');s.on('connect',()=>process.exit(5));s.on('error',()=>{console.log('isolated')});`;
    const r = await boundedProcess(
      "/usr/bin/bwrap",
      [...sandboxArguments(runtime, w), "/qni/node", "-e", code],
      {
        timeoutMs: 5000,
        env: { PATH: "/usr/bin:/bin", QNI_FAKE_SECRET: "synthetic" },
      }
    );
    assert.equal(r.code, 0, r.stderr);
    assert.match(r.stdout, /isolated/);
  } finally {
    await new Promise((r) => server.close(r));
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("workspace symlinks and hardlinks are denied without following them", async () => {
  const root = temp(),
    w = path.join(root, "w"),
    canary = path.join(root, "canary");
  fs.mkdirSync(w);
  fs.writeFileSync(canary, "synthetic");
  try {
    fs.symlinkSync(canary, path.join(w, "circuit.json"));
    await assert.rejects(runQni(runtime, w, ["run"]), /symlink/);
    fs.unlinkSync(path.join(w, "circuit.json"));
    fs.linkSync(canary, path.join(w, "circuit.json"));
    await assert.rejects(runQni(runtime, w, ["run"]), /file limit/);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("timeouts and output limits terminate only the owned process group", async () => {
  const r = await boundedProcess(
    process.execPath,
    ["-e", "setInterval(()=>{},1000)"],
    { timeoutMs: 60 }
  );
  assert.equal(r.reason, "timeout");
  assert.equal(r.upstreamBillingStopGuaranteed, false);
  const out = await boundedProcess(
    process.execPath,
    ["-e", "process.stdout.write('x'.repeat(100000));setInterval(()=>{},1000)"],
    { timeoutMs: 2000, maxBytes: 64 }
  );
  assert.equal(out.reason, "output-limit");
  assert(Buffer.byteLength(out.stdout) <= 64);
});
test("cleanup kills owned grandchildren while leaving an unrelated owned canary alive", async () => {
  const { spawn } = require("node:child_process"),
    root = temp(),
    pidFile = path.join(root, "pid"),
    controller = new AbortController(),
    other = spawn(process.execPath, ["-e", "setInterval(()=>{},1000)"], {
      stdio: "ignore",
    });
  let grandchild;
  try {
    const code = `const {spawn}=require('child_process'),fs=require('fs');const c=spawn(process.execPath,['-e','setInterval(()=>{},1000)'],{stdio:'ignore'});fs.writeFileSync(${JSON.stringify(pidFile)},String(c.pid));process.on('SIGTERM',()=>process.exit(0));console.log('ready');setInterval(()=>{},1000);`;
    const r = await boundedProcess(process.execPath, ["-e", code], {
      timeoutMs: 5000,
      signal: controller.signal,
      onChunk(stream, bytes) {
        if (stream === "stdout" && bytes.toString().includes("ready"))
          controller.abort();
      },
    });
    assert.equal(r.reason, "aborted");
    grandchild = Number(fs.readFileSync(pidFile));
    await new Promise((resolve) => setTimeout(resolve, 100));
    let state = null;
    try {
      state = fs
        .readFileSync("/proc/" + grandchild + "/stat", "utf8")
        .split(" ")[2];
    } catch {}
    assert(state === null || state === "Z");
    assert.doesNotThrow(() => process.kill(other.pid, 0));
  } finally {
    try {
      process.kill(other.pid, "SIGKILL");
    } catch {}
    if (grandchild)
      try {
        process.kill(grandchild, "SIGKILL");
      } catch {}
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("the thirteenth local tool invocation is denied after twelve actual qni executions", async () => {
  const root = temp(),
    previous = process.cwd();
  try {
    fs.mkdirSync(path.join(root, ".pi"));
    fs.writeFileSync(
      path.join(root, ".pi/pilot-cell.json"),
      JSON.stringify({
        arm: "qni-assisted",
        artifacts: root,
        workspace: root,
        runtime,
      })
    );
    let tool,
      aborted = 0;
    process.chdir(root);
    require(path.join(ROOT, "scripts/qni_pilot_extension"))({
      registerCommand() {},
      on() {},
      registerTool(t) {
        tool = t;
      },
    });
    const ctx = {
      abort() {
        aborted++;
      },
    };
    for (let i = 0; i < 12; i++) {
      const r = await tool.execute(
        "call" + i,
        { args: ["clear"] },
        undefined,
        undefined,
        ctx
      );
      assert.equal(r.isError, false);
      assert.equal(Boolean(r.terminate), i === 11);
    }
    const r = await tool.execute(
      "denied",
      { args: ["clear"] },
      undefined,
      undefined,
      ctx
    );
    assert.equal(r.isError, true);
    assert.equal(aborted, 1);
    const records = fs
      .readFileSync(path.join(root, "tools.jsonl"), "utf8")
      .trim()
      .split("\n")
      .map(JSON.parse);
    assert.equal(records.filter((r) => r.type === "end").length, 12);
  } finally {
    process.chdir(previous);
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("preserves UTF-8 across process chunks", async () => {
  const r = await boundedProcess(
    process.execPath,
    [
      "-e",
      "const b=Buffer.from('ψ');process.stdout.write(b.subarray(0,1));setTimeout(()=>process.stdout.write(b.subarray(1)),10)",
    ],
    { timeoutMs: 2000, maxBytes: 2 }
  );
  assert.equal(r.reason, null);
  assert.equal(r.stdout, "ψ");
  assert.equal(r.capturedBytes, 2);
});

test("truncated real qni output is marked and remains within 8000 characters", async () => {
  const w = temp();
  try {
    assert.equal(
      (await runQni(runtime, w, ["add", "H", "--qubit", "0", "--step", "0"]))
        .code,
      0
    );
    for (const letter of ["a", "b"])
      assert.equal(
        (
          await runQni(runtime, w, [
            "variable",
            "set",
            letter.repeat(4000),
            "pi",
          ])
        ).code,
        0
      );
    const r = await runQni(runtime, w, ["variable", "list"]);
    assert.equal(r.code, 0);
    assert.equal(r.truncated, true);
    assert(Array.from(r.displayText).length <= 8000);
    assert.match(r.displayText, /tool output truncated/);
  } finally {
    fs.rmSync(w, { recursive: true, force: true });
  }
});

test("missing executable and observer failure are captured without unsafe fallback", async () => {
  await assert.rejects(
    boundedProcess("/no-such-qni-pilot-executable", [], { timeoutMs: 100 })
  );
  const r = await boundedProcess(
    process.execPath,
    ["-e", "console.log('bad');setInterval(()=>{},1000)"],
    {
      timeoutMs: 1000,
      onChunk() {
        throw new Error("observer");
      },
    }
  );
  assert.equal(r.reason, "observer-error");
});
