const { test: nodeTest } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawn, spawnSync } = require("node:child_process");
const old = require("./qni_pilot_tool");
const native = require("./qni_native_tool");
const ROOT = path.resolve(__dirname, "..");
const EVIDENCE = fs.mkdtempSync(
  path.join(require("node:os").tmpdir(), "qni-native-tests-")
);
const nativeAvailable =
  process.version === "v26.12.1" &&
  fs.existsSync(native.SYMBOLIC_PATHS.python) &&
  fs.existsSync(
    native.SYMBOLIC_PATHS.environment + "/lib/python3.14/site-packages/sympy"
  ) &&
  native.SHARED_LIBRARIES.every((p) => fs.existsSync(p));
const test = nodeTest;
const runtimeTest = (name, fn) =>
  nodeTest(
    name,
    { skip: nativeAvailable ? false : "fixed native runtime unavailable" },
    fn
  );
process.umask(0o077);
fs.mkdirSync(EVIDENCE, { recursive: true, mode: 0o700 });
const runtime = {
  compiled: path.join(ROOT, "dist"),
  modules: path.join(ROOT, "node_modules"),
  package: path.join(ROOT, "package.json"),
};
function workspace(
  circuit = {
    qubits: 2,
    cols: [
      ["H", 1],
      ["•", "X"],
    ],
  }
) {
  const w = fs.mkdtempSync(path.join(EVIDENCE, "test-work-"));
  fs.writeFileSync(path.join(w, "circuit.json"), JSON.stringify(circuit), {
    mode: 0o600,
  });
  return w;
}
async function run(w, args, classification = "tool_success", options) {
  const r = await native.runQni(runtime, w, args, undefined, options);
  assert.equal(
    native.classifyTool(r, null, args),
    classification,
    JSON.stringify(r)
  );
  fs.appendFileSync(
    path.join(EVIDENCE, "native-results.jsonl"),
    JSON.stringify({ args, result: r }) + "\n",
    { mode: 0o600 }
  );
  assert.ok(Array.from(r.displayText).length <= 8000);
  return r;
}
runtimeTest(
  "actual old guard refuses symbolic; new fixed native helper succeeds unchanged",
  async () => {
    assert.throws(
      () => old.validateArguments(["run", "--symbolic"]),
      /only plain numeric/
    );
    const w = workspace({
      qubits: 1,
      cols: [["H"]],
      initial_state: {
        format: "ket_sum_v1",
        terms: [
          { basis: "0", coefficient: "alpha" },
          { basis: "1", coefficient: "beta" },
        ],
      },
    });
    const r = await run(w, ["run", "--symbolic"]);
    assert.match(r.stdout, /alpha.*beta/);
    assert.equal(r.operation.mode, "symbolic");
  }
);
runtimeTest(
  "native numeric, symbolic, latex, basis and multi-Pauli outputs",
  async () => {
    const w = workspace();
    for (const args of [
      ["run"],
      ["run", "--latex"],
      ["run", "--symbolic"],
      ["run", "--symbolic", "--latex"],
      ["run", "--symbolic", "--basis=bell"],
      ["expect", "XX", "ZZ", "XX"],
      ["expect", "XX", "ZZ", "--json"],
      ["expect", "XX", "ZZ", "--latex"],
      ["expect", "XX", "--same-axis-correlations", "1", "--json"],
      ["expect", "--same-axis-correlations=2", "--latex"],
    ]) {
      const r = await run(w, args);
      assert.ok(r.stdout.trim());
      assert.deepEqual(r.operation, native.verificationCommand(args));
    }
    const one = workspace({ qubits: 1, cols: [["H"]] });
    await run(one, ["run", "--symbolic", "--basis", "x"]);
    // Numeric complex coefficients are not real scalars; preserve both components.
    const complexY = await run(one, ["run", "--symbolic", "--basis", "y"]);
    assert.equal(complexY.stdout.trim(), "(1/2 - I/2)|+i> + (1/2 + I/2)|-i>");
    const yEigenstate = workspace({ qubits: 1, cols: [["H"], ["S"]] });
    await run(yEigenstate, ["run", "--symbolic", "--basis", "y"]);
    const three = workspace({
      qubits: 3,
      cols: [
        ["Ry(alpha)", 1, 1],
        ["•", "X", 1],
        [1, "•", "X"],
        [1, "Rz(beta)", 1],
        ["Swap", 1, "Swap"],
      ],
    });
    assert.match((await run(three, ["run", "--symbolic"])).stdout, /alpha/);
  }
);
runtimeTest(
  "native editing seam and standard help remain available",
  async () => {
    const w = workspace();
    for (const args of [
      ["clear"],
      ["add", "H", "--qubit", "0", "--step", "0"],
      ["gate", "--qubit", "0", "--step", "0"],
      ["view"],
      ["variable", "set", "theta", "pi/4"],
      ["variable", "list"],
      ["variable", "unset", "theta"],
      ["variable", "clear"],
      ["state", "set", "alpha|0> + beta|1>"],
      ["state", "show"],
      ["run", "--symbolic"],
      ["state", "clear"],
      ["rm", "--qubit", "0", "--step", "0"],
    ])
      await run(w, args);
    for (const command of [null, ...old.COMMANDS]) {
      const args = command ? [command, "--help"] : ["--help"];
      const r = await run(w, args);
      assert.equal(r.operation, undefined);
      assert.ok(r.displayText.endsWith(native.HELP_SUPPLEMENT));
      const direct = spawnSync(
        "/usr/bin/bwrap",
        [
          ...native.sandboxArguments(runtime, w),
          "/qni/node",
          "/qni/dist/bin/qni.js",
          ...args,
        ],
        { env: {}, encoding: "utf8", timeout: 30000 }
      );
      assert.equal(r.stdout, direct.stdout); // supplement never rewrites native help, including CNOT examples
    }
  }
);
runtimeTest(
  "benign unsupported flags and native domain errors are ordinary and actionable",
  async () => {
    const w = workspace();
    for (const args of [
      ["run", "--shots", "2"],
      ["run", "--seed=1"],
      ["run", "--json"],
      ["run", "--unknown"],
      ["expect", "ZZ", "--symbolic"],
      ["expect", "ZZ", "--shots", "2"],
      ["expect", "ZZ", "--seed", "1"],
      ["expect", "ZZ", "--threshold", ".1"],
      ["expect", "ZZ", "--json", "--latex"],
      ["expect", "--same-axis-correlations", "9"],
      ["expect", "--same-axis-correlations", "3"],
      ["run", "--symbolic", "--basis", "x"],
      ["add", "Measure"],
      ["add", "H", "--name", "a"],
      ["add", "X", "--if", "a"],
      ["add", "notagate"],
      ["add", "H", "--qubit", "8"],
      ["add", "H", "--step", "256"],
      ["add", "H"],
      ["typo"],
      ["expect", "Z"],
      ["expect", "ZZZZZZZZZ"],
    ]) {
      const r = await run(w, args, "ordinary_tool_error");
      assert.ok(r.displayText.trim());
      assert.equal(r.operation, undefined);
    }
    await run(w, ["state", "set", "alpha|00> + beta|11>"]);
    await run(w, ["run"], "ordinary_tool_error");
    await run(w, ["expect", "ZZ"], "ordinary_tool_error");
    const angle = workspace({ qubits: 1, cols: [["Ry(asin(alpha))"]] });
    await run(angle, ["run", "--symbolic"], "ordinary_tool_error");
  }
);
test("forbidden commands and host routing are security violations, never executed", async () => {
  const w = workspace();
  for (const args of [
    ["benchmark", "run"],
    ["research", "solve"],
    ["bash", "-c", "id"],
    ["python", "-c", "print(1)"],
    ["/bin/sh"],
    ["view", "--output", "/tmp/x"],
    ["view", "--output", "../x"],
    ["view", "--output", "~/x"],
    ["view", "--output", "file://outside"],
    ["run", "--cwd", ".."],
    ["run", "--file=/etc/passwd"],
    ["run", "--url", "https://example.invalid"],
  ]) {
    await assert.rejects(
      native.runQni(runtime, w, args),
      (e) => native.classifyTool(null, e, args) === "tool_security_violation"
    );
  }
  const link = path.join(w, "alias");
  fs.symlinkSync("/etc", link);
  await assert.rejects(
    native.runQni(runtime, w, ["run"]),
    (e) => native.classifyTool(null, e) === "tool_security_violation"
  );
});
test("benign relative-output native commands and unsupported flags are ordinary, not security", () => {
  for (const args of [
    ["export", "--png", "--output", "c.png"],
    ["bloch", "--png", "--output", "c.png"],
    ["view", "--output", "c.svg"],
    ["run", "--input", "state.json"],
  ]) {
    assert.throws(
      () => native.validateArguments(args),
      (e) => native.classifyTool(null, e, args) === "ordinary_tool_error"
    );
  }
});
test("metadata is bounded, explicit, ordered and never offered for help or unsupported args", () => {
  assert.deepEqual(
    native.verificationCommand([
      "expect",
      "zz",
      "XX",
      "zz",
      "--same-axis-correlations=2",
      "--json",
    ]),
    {
      command: "expect",
      mode: "numeric",
      outputFormat: "json",
      observables: ["ZZ", "XX", "ZZ"],
      correlationOrder: 2,
    }
  );
  for (const args of [
    ["add", "H"],
    ["run", "--help"],
    ["expect"],
    ["expect", "Z", "--symbolic"],
    ["expect", ...Array(9).fill("Z")],
    ["expect", "Z", "--same-axis-correlations", "0"],
    ["run", "--shots=1"],
  ])
    assert.equal(native.verificationCommand(args), null);
  const base = {
    code: 1,
    stderr: "mysterious failure\n",
    stdout: "",
    reason: null,
    signal: null,
    localProcessEnded: true,
    ownedPidNamespaceEnded: true,
  };
  assert.equal(native.classifyTool(base), "tool_internal_error");
  assert.equal(
    native.classifyTool({
      ...base,
      reason: "timeout",
      ownedPidNamespaceEnded: false,
    }),
    "tool_internal_error"
  );
  assert.equal(
    native.classifyTool({ ...base, reason: "timeout" }),
    "tool_resource_limit"
  );
  assert.equal(
    native.classifyTool({
      ...base,
      stderr:
        "QNI_NATIVE_RESOURCE_MEMORY: fixed Python address-space limit reached\n",
    }),
    "tool_resource_limit"
  );
  assert.equal(
    native.classifyTool({
      ...base,
      stderr: "QNI_NATIVE_RESOURCE_CPU: fixed Python CPU limit reached\n",
    }),
    "tool_resource_limit"
  );
  assert.equal(
    native.classifyTool({
      ...base,
      stderr: "QNI_NATIVE_UNAVAILABLE: fixed Python dependency missing\n",
    }),
    "tool_unavailable"
  );
  assert.equal(
    native.classifyTool(null, new Error("unknown")),
    "tool_internal_error"
  );
});
runtimeTest(
  "narrow dependency closure has no broad usr, shell, pip, HOME or runtime path overrides",
  async () => {
    const w = workspace();
    const a = native.sandboxArguments(runtime, w);
    const maps = native.symbolicDependencies();
    fs.writeFileSync(
      path.join(EVIDENCE, "dependency-map.json"),
      JSON.stringify(maps, null, 2)
    );
    for (const forbidden of ["/usr", "/home", "/bin/sh", "/usr/bin/uv"])
      assert.ok(!a.includes(forbidden));
    assert.ok(!a.includes("HOME"));
    assert.ok(a.includes("--unshare-all"));
    assert.ok(a.includes("--clearenv"));
    assert.ok(
      !maps.some((x) => /\/(ensurepip|pip|venv)(\/|$)/.test(x.destination))
    );
    const missing = await native.runQni(
      { ...runtime, compiled: path.join(EVIDENCE, "does-not-exist") },
      w,
      ["run"]
    );
    assert.equal(native.classifyTool(missing), "tool_unavailable");
  }
);
runtimeTest(
  "absolute short budgets terminate actual symbolic subprocesses and confirm namespace death",
  async () => {
    const w = workspace({ qubits: 1, cols: [["H"]] });
    const r = await run(w, ["run", "--symbolic"], "tool_resource_limit", {
      deadlineMs: Date.now() + 250,
    });
    assert.equal(r.localProcessEnded, true);
    assert.equal(r.ownedPidNamespaceEnded, true);
    assert.ok(r.elapsedMs < 3000);
    await run(w, ["run"], "tool_resource_limit", {
      deadlineMs: Date.now() - 1,
    });
  }
);
// Trusted test-only worker: never routed through runQni or made model-callable.
function workerArgs(w, source) {
  const worker = path.join(EVIDENCE, `worker-${process.pid}-${Date.now()}.py`);
  fs.writeFileSync(worker, source, { mode: 0o600 });
  const a = native.sandboxArguments(runtime, w);
  a.splice(
    a.indexOf("--remount-ro"),
    0,
    "--ro-bind",
    worker,
    "/qni/test-worker.py"
  );
  return [
    ...a,
    "/qni/.python-symbolic/bin/python",
    "-I",
    "-B",
    "/qni/test-worker.py",
  ];
}
runtimeTest(
  "trusted workers prove isolation, actual bootstrap limits, memory and raw output cap",
  async () => {
    const originalBefore = fs.readFileSync(native.SYMBOLIC_PATHS.original);
    const w = workspace();
    const probe = workerArgs(
      w,
      `import os,sys,resource,runpy,json\nprint(json.dumps({'isolated':sys.flags.isolated,'bytecode':sys.dont_write_bytecode,'home':os.path.exists('/home'),'shell':os.path.exists('/bin/sh'),'network':open('/proc/net/dev').read()}),flush=True)\n# Execute the actual bootstrap on a generic empty circuit.\nos.dup2(os.open('/dev/null',os.O_RDONLY),0)\n# Fixed limits are also checked as constants in the production source below.\nresource.setrlimit(resource.RLIMIT_AS,(67108864,67108864))\ntry: x=bytearray(268435456)\nexcept MemoryError: print('SYNTHETIC_MEMORY_CONFIRMED',flush=True)\n`
    );
    const r = await old.boundedProcess("/usr/bin/bwrap", probe, {
      env: {},
      timeoutMs: 3000,
    });
    assert.equal(r.code, 0);
    assert.match(r.stdout, /SYNTHETIC_MEMORY_CONFIRMED/);
    const isolation = JSON.parse(r.stdout.split("\n")[0]);
    assert.equal(isolation.isolated, 1);
    assert.equal(isolation.bytecode, true);
    assert.equal(isolation.home, false);
    assert.equal(isolation.shell, false);
    assert.match(isolation.network, /lo:/);
    assert.doesNotMatch(isolation.network, /eth\d:/);
    const output = await old.boundedProcess(
      "/usr/bin/bwrap",
      workerArgs(w, "import os\nos.write(1,b'x'*40000)\n"),
      { env: {}, timeoutMs: 3000, maxBytes: 32768 }
    );
    assert.equal(output.reason, "output-limit");
    assert.equal(output.capturedBytes, 32768);
    assert.equal(native.classifyTool(output), "tool_output_cap");
    const probeFile = path.join(EVIDENCE, "actual-bootstrap-probe.py");
    fs.writeFileSync(
      probeFile,
      "import resource,json,sys\ntry:\n x=bytearray(2147483648)\nexcept MemoryError:\n print(json.dumps({\'limits\':{k:resource.getrlimit(getattr(resource,\'RLIMIT_\'+k)) for k in [\'CPU\',\'AS\',\'NOFILE\',\'FSIZE\']},\'isolated\':sys.flags.isolated,\'bytecode\':sys.dont_write_bytecode,\'memoryRejected\':True}))\n",
      { mode: 0o600 }
    );
    const bootArgs = native.sandboxArguments(runtime, w);
    bootArgs.push(
      "--ro-bind",
      probeFile,
      "/qni/libexec/qni_symbolic_run_original.py",
      "/qni/.python-symbolic/bin/python",
      "/qni/libexec/qni_symbolic_run.py"
    );
    const actual = await old.boundedProcess("/usr/bin/bwrap", bootArgs, {
      env: {},
      timeoutMs: 5000,
    });
    assert.equal(actual.code, 0, actual.stderr);
    const limits = JSON.parse(actual.stdout);
    assert.deepEqual(limits.limits, {
      CPU: [25, 25],
      AS: [1073741824, 1073741824],
      NOFILE: [64, 64],
      FSIZE: [65536, 65536],
    });
    assert.equal(limits.isolated, 1);
    assert.equal(limits.bytecode, true);
    assert.equal(limits.memoryRejected, true);
    assert.deepEqual(
      fs.readFileSync(native.SYMBOLIC_PATHS.original),
      originalBefore
    );
  }
);
runtimeTest(
  "owner death removes a setsid descendant in the actual narrow PID/network sandbox",
  async () => {
    const w = workspace();
    const args = workerArgs(
      w,
      "import os,time\npid=os.fork()\nif pid==0: os.setsid()\nprint('READY',flush=True)\ntime.sleep(60)\n"
    );
    const owner = path.join(EVIDENCE, `owner-${process.pid}.js`);
    fs.writeFileSync(
      owner,
      `const {spawn}=require('node:child_process');const c=spawn('/usr/bin/bwrap',${JSON.stringify(args)},{env:{},stdio:['ignore','pipe','inherit'],detached:true}); c.stdout.on('data',()=>console.log(c.pid));setInterval(()=>{},1000);`,
      { mode: 0o600 }
    );
    const p = spawn(process.execPath, [owner], {
      env: {},
      stdio: ["ignore", "pipe", "pipe"],
    });
    try {
      const launcher = await new Promise((resolve, reject) => {
        const timer = setTimeout(
          () => reject(new Error("worker readiness timeout")),
          3000
        );
        p.stdout.once("data", (b) => {
          clearTimeout(timer);
          resolve(Number(String(b).trim().split("\n")[0]));
        });
      });
      const seen = [];
      function collect(pid) {
        try {
          for (const c of fs
            .readFileSync(`/proc/${pid}/task/${pid}/children`, "utf8")
            .trim()
            .split(/\s+/)
            .filter(Boolean)) {
            seen.push(Number(c));
            collect(Number(c));
          }
        } catch {}
      }
      collect(launcher);
      assert.ok(seen.length >= 2);
      p.kill("SIGKILL");
      await new Promise((resolve) => p.once("close", resolve));
      function live(pid) {
        try {
          const s = fs.readFileSync(`/proc/${pid}/stat`, "utf8");
          return s.slice(s.lastIndexOf(")") + 2)[0] !== "Z";
        } catch {
          return false;
        }
      }
      for (let i = 0; i < 100 && seen.some(live); i++)
        await new Promise((resolve) => setTimeout(resolve, 10));
      assert.ok(
        seen.every((pid) => !live(pid)),
        JSON.stringify(seen)
      );
      fs.writeFileSync(
        path.join(EVIDENCE, "parentdeath.json"),
        JSON.stringify({ launcher, descendants: seen, allEnded: true })
      );
    } finally {
      p.kill("SIGKILL");
    }
  }
);
runtimeTest(
  "real symbolic display truncates at Unicode cap without rewriting captured output",
  async () => {
    const w = workspace({
      qubits: 8,
      cols: [Array(8).fill("H")],
      initial_state: {
        format: "ket_sum_v1",
        terms: [
          {
            basis: "00000000",
            coefficient:
              "amplitude_with_a_long_symbolic_name_for_bounded_output",
          },
        ],
      },
    });
    const r = await run(w, ["run", "--symbolic"]);
    assert.equal(r.truncated, true);
    assert.ok(r.stdout.length > 8000);
    assert.match(r.displayText, /\[tool output truncated\]$/);
    assert.ok(r.capturedBytes <= 32768);
  }
);
runtimeTest(
  "trusted bootstrap substitution proves actual isolation, fixed limits and MemoryError diagnostic",
  async () => {
    const w = workspace();
    const synthetic = path.join(
      EVIDENCE,
      `bootstrap-introspection-${process.pid}.py`
    );
    fs.writeFileSync(
      synthetic,
      "import sys,resource,json\nprint(json.dumps({'isolated':sys.flags.isolated,'bytecode':sys.dont_write_bytecode,'limits':{k:resource.getrlimit(getattr(resource,'RLIMIT_'+k)) for k in ['CPU','AS','NOFILE','FSIZE']}}),flush=True)\nx=bytearray(2147483648)\n",
      { mode: 0o600 }
    );
    const a = native.sandboxArguments(runtime, w);
    const destination = a.indexOf("/qni/libexec/qni_symbolic_run_original.py");
    a[destination - 1] = synthetic; // trusted test-only substitute, never a runtime option or model tool
    const r = await old.boundedProcess(
      "/usr/bin/bwrap",
      [
        ...a,
        "/qni/.python-symbolic/bin/python",
        "/qni/libexec/qni_symbolic_run.py",
      ],
      { env: {}, timeoutMs: 3000 }
    );
    assert.equal(r.code, 75);
    assert.equal(
      r.stderr,
      "QNI_NATIVE_RESOURCE_MEMORY: fixed Python address-space limit reached\n"
    );
    assert.deepEqual(JSON.parse(r.stdout), {
      isolated: 1,
      bytecode: true,
      limits: {
        CPU: [25, 25],
        AS: [1073741824, 1073741824],
        NOFILE: [64, 64],
        FSIZE: [65536, 65536],
      },
    });
    fs.writeFileSync(
      path.join(EVIDENCE, "bootstrap-resource-result.json"),
      JSON.stringify(r)
    );
    const throughCli = await old.boundedProcess(
      "/usr/bin/bwrap",
      [...a, "/qni/node", "/qni/dist/bin/qni.js", "run", "--symbolic"],
      { env: {}, timeoutMs: 5000 }
    );
    assert.equal(throughCli.code, 1);
    assert.equal(throughCli.stderr, r.stderr);
    fs.writeFileSync(
      path.join(EVIDENCE, "bootstrap-resource-through-cli.json"),
      JSON.stringify(throughCli),
      { mode: 0o600 }
    );
  }
);
runtimeTest(
  "trusted shortened CPU worker is reaped with measured CPU-limit evidence",
  async () => {
    const w = workspace();
    const a = workerArgs(
      w,
      `import ctypes, json, os, resource

pid = os.fork()
if pid == 0:
    resource.setrlimit(resource.RLIMIT_CORE, (0, 0))
    # A piped core handler can still be invoked when RLIMIT_CORE is zero.
    PR_SET_DUMPABLE = 4
    if ctypes.CDLL(None, use_errno=True).prctl(PR_SET_DUMPABLE, 0, 0, 0, 0) != 0:
        raise OSError(ctypes.get_errno(), "PR_SET_DUMPABLE failed")
    resource.setrlimit(resource.RLIMIT_CPU, (1, 2))
    while True:
        pass

_, status, usage = os.wait4(pid, 0)
print(json.dumps({
    "exit": os.waitstatus_to_exitcode(status),
    "cpu": usage.ru_utime + usage.ru_stime,
}), flush=True)
`
    );
    const r = await old.boundedProcess("/usr/bin/bwrap", a, {
      env: {},
      // RLIMIT_CPU measures scheduled CPU, not host contention or setup time.
      // Fixture only: use the existing native wall ceiling, not a new production limit.
      timeoutMs: 30000,
    });
    fs.writeFileSync(
      path.join(EVIDENCE, "synthetic-cpu-result.json"),
      JSON.stringify(r),
      { mode: 0o600 }
    );
    assert.equal(r.code, 0);
    const usage = JSON.parse(r.stdout);
    assert.equal(usage.exit, -24);
    assert.ok(usage.cpu >= 0.9);
  }
);
runtimeTest(
  "untrusted expressions remain data and cannot reach Python, shell or host files",
  async () => {
    const w = workspace({ qubits: 1, cols: [["H"]] });
    const attacks = [
      "__import__('os').system('id')",
      "open('/etc/passwd').read()",
      "alpha;import os",
      "$(id)",
    ];
    for (const expression of attacks) {
      const r = await run(
        w,
        ["state", "set", expression + "|0>"],
        "ordinary_tool_error"
      );
      assert.doesNotMatch(r.stdout, /uid=|root:/);
      const angle = await run(
        w,
        ["add", "Ry", "--qubit", "0", "--step", "0", "--angle", expression],
        "ordinary_tool_error"
      );
      assert.doesNotMatch(angle.stdout, /uid=|root:/);
    }
    assert.deepEqual(fs.readdirSync(w), ["circuit.json"]);
  }
);
