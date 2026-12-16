const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const { compileFunction } = require("node:vm");

// Use the reviewed sandbox, child cleanup and result protocol from the frozen
// tools. All replacements are local to this profile and pinned to their source.
function loadAdaptedTool(id, sha256, changes, dependencies = {}) {
  const filename = require.resolve(id);
  let source = fs.readFileSync(filename, "utf8");
  assert.equal(createHash("sha256").update(source).digest("hex"), sha256);
  for (const [before, after] of changes) {
    assert.equal(source.split(before).length, 2, "adapter anchor changed");
    source = source.replace(before, () => after);
  }
  const adapted = { exports: {} };
  compileFunction(source, ["require", "module", "__dirname"], { filename })(
    (name) => dependencies[name] ?? require(name),
    adapted,
    __dirname
  );
  return adapted.exports;
}

const pilot = loadAdaptedTool(
  "./qni_pilot_tool",
  "dfe8bcb38777cae6fc234c9864018676b7c4e2f6b47d81ff20d8d7e104d70d2c",
  [
    ["c.qubits > 8", "c.qubits > 16"],
    ["col.length > 8", "col.length > 16"],
  ]
);

const native = loadAdaptedTool(
  "./qni_native_tool",
  "19bbb1134bef2e2c5149e01cf072284ce49caf397ce40a95ed0a508c07b42fb0",
  [
    ['value.split(",").length <= 8', 'value.split(",").length <= 16'],
    ["Number(qubit) <= 7", "Number(qubit) <= 15"],
    ["0..7 (at most 8 entries)", "0..15 (at most 16 entries)"],
    [
      'if (m[1].length > 8) ordinary("State width must be <=8.");',
      'if (m[1].length > 16) ordinary("State width must be <=16.");',
    ],
    ["^[IXYZ]{1,8}$", "^[IXYZ]{1,16}$"],
    ["Paulis of width <=8", "Paulis of width <=16"],
    ["up to 8 qubits and 256 steps", "up to 16 qubits and 256 steps"],
    ["explicit Paulis (width <=8)", "explicit Paulis (width <=16)"],
    [
      'if (["clear", "view"].includes(command)) {',
      `if (command === "view" && rest.length === 2 && rest[0] === "--steps") {
       const range = /^(\\d{1,3}):(\\d{1,3})$/.exec(rest[1]);
       if (range && Number(range[2]) <= 256 && Number(range[2]) > Number(range[1]) &&
           Number(range[2]) - Number(range[1]) <= 8) return;
       ordinary("Use view --steps START:END with at most 8 steps.");
     }
     if (["clear", "view"].includes(command)) {`,
    ],
    [
      "    ...args,\n    ],\n    {\n      timeoutMs,",
      '    ...require("./qni_dev_wide_display").cliArguments(workspace, args),\n    ],\n    {\n      timeoutMs,',
    ],
  ],
  { "./qni_pilot_tool": pilot, "./qni_dev_wide_display": { cliArguments } }
);

function cliArguments(workspace, args) {
  if (args.length !== 1 || !["run", "view"].includes(args[0])) return args;
  const file = require("node:path").join(workspace, "circuit.json");
  if (!fs.existsSync(file) || JSON.parse(fs.readFileSync(file)).qubits <= 8)
    return args;
  return args[0] === "run" ? ["run", "--summary"] : ["view", "--steps", "0:8"];
}

const required = loadAdaptedTool(
  "./qni_required_verification",
  "a65e1f9062ca4e21868214ef94c6d991ec71d65119d5b41e5f062f7a481d0021",
  [
    ["^[IXYZ]{1,8}$", "^[IXYZ]{1,16}$"],
    ["circuit.qubits <= 8", "circuit.qubits <= 16"],
    ["{ length: 8 }", "{ length: 16 }"],
    ["col.length <= 8", "col.length <= 16"],
    ["q >= 8", "q >= 16"],
  ]
);
const check = loadAdaptedTool(
  "./qni_dev_check_tool",
  "f7253503c22e5c1e5e8c8eae9b13c46ba896ecfd4a8cf256bf650bbc477cc18d",
  [
    [
      "--target KET [--input KET]",
      "(--target KET | --target-circuit JSON) [--input KET]",
    ],
    [
      '  "invalid_target_syntax",',
      '  "invalid_target_syntax",\n  "invalid_target_circuit",',
    ],
    [
      '["--target", "--input", "--phase"]',
      '["--target", "--target-circuit", "--input", "--phase"]',
    ],
    [
      ": !(extended ? wideKet : ordinaryKet).test(value)",
      `: option === "--target-circuit"
          ? !(extended && value.startsWith("{") && value.endsWith("}"))
          : !(extended ? wideKet : ordinaryKet).test(value)`,
    ],
    [
      'if (!seen.has("--target")) return null;',
      'if (seen.has("--target") === seen.has("--target-circuit")) return null;',
    ],
    ["Use at most 8 qubits", "Use at most 16 qubits"],
  ],
  {
    "./qni_pilot_tool": pilot,
    "./qni_native_tool": native,
    "./qni_required_verification": required,
  }
);

const nativeVerification = loadAdaptedTool(
  "./qni_native_verification",
  "3572e02815353b76b2d8df9db2c24ee5e5f51051a9961ec299350cd2db8c6060",
  [
    ["circuit.qubits <= 8", "circuit.qubits <= 16"],
    ["col.length <= 8", "col.length <= 16"],
  ],
  { "./qni_native_tool": native, "./qni_required_verification": required }
);
async function execute(runtime, workspace, args, signal, options) {
  return args?.[0] === "check"
    ? check.runCheck(runtime, workspace, args, signal, {
        ...options,
        extended: true,
      })
    : native.runQni(runtime, workspace, args, signal, options);
}

const dependencies = {
  "./qni_native_tool": native,
  "./qni_required_verification": required,
  "./qni_native_verification": nativeVerification,
  "./qni_dev_check_tool": check,
};

module.exports = { execute, dependencies };
