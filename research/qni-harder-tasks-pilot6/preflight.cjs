const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const [output, runtimeRoot] = process.argv.slice(2).map((p) => path.resolve(p));
const evidence = path.join(
  os.homedir(),
  ".local/share/qni-evidence/dev-record-limit-v1"
);
assert.equal(path.dirname(output), evidence);
assert.match(path.basename(output), /^harder-pilot6-\d{8}-v1$/);
assert.equal(
  runtimeRoot,
  path.join(evidence, "harder-pilot5-20261215-v1/runtime")
);

const node = process.execPath;
const compiled = path.join(runtimeRoot, "dist");
const checkCompiled = path.join(runtimeRoot, "dist-check-v2");
const runtime = {
  compiled,
  modules: path.join(runtimeRoot, "node_modules"),
  package: path.join(runtimeRoot, "package.json"),
};
const { variantExecute } = require(
  path.join(runtimeRoot, "scripts/qni_dev_cell")
);
const { checkArguments } = require(
  path.join(runtimeRoot, "scripts/qni_dev_check_tool")
);
const executeV2 = variantExecute("two-stage-check-required-v2");

function invoke(cwd, build, args, timeout = 10000) {
  const started = performance.now();
  const result = spawnSync(node, [path.join(build, "bin/qni.js"), ...args], {
    cwd,
    env: {
      HOME: cwd,
      PATH: path.dirname(node) + ":/usr/bin:/bin",
      LANG: "C.UTF-8",
    },
    encoding: "utf8",
    maxBuffer: 1 << 20,
    timeout,
  });
  assert.ifError(result.error);
  return { ...result, elapsedMs: Math.round(performance.now() - started) };
}

function diagnostics(result) {
  const { status, code, errorL2, phase, message } = JSON.parse(
    result.stdout || result.stderr
  );
  return {
    exitCode: result.status,
    status,
    code,
    errorL2,
    phase,
    message,
    elapsedMs: result.elapsedMs,
  };
}

function grade(workspace, task, submission) {
  const r = invoke(workspace, compiled, [
    "benchmark",
    "run",
    task,
    submission,
    "--json",
  ]);
  try {
    const data = JSON.parse(r.stdout || r.stderr);
    return {
      exitCode: r.status,
      status: data.status,
      error: data.error,
      elapsedMs: r.elapsedMs,
    };
  } catch {
    return {
      exitCode: r.status,
      error: r.stderr.trim(),
      elapsedMs: r.elapsedMs,
    };
  }
}

async function probe(qubits) {
  const workspace = path.join(output, String(qubits));
  fs.mkdirSync(workspace);
  const wire = qubits - 1;
  const ket = (bit) => `|${"0".repeat(wire)}${bit}>`;
  const angle = "acos(1/3)";
  const right = path.join(workspace, "reference.qni");
  const wrong = path.join(workspace, "wrong.qni");
  fs.writeFileSync(
    right,
    `qni add Ry --angle ${angle} --qubit ${wire} --step 0\n`
  );
  fs.writeFileSync(
    wrong,
    `qni add Ry --angle acos(1/4) --qubit ${wire} --step 0\n`
  );
  const add = invoke(workspace, compiled, [
    "add",
    "Ry",
    "--angle",
    angle,
    "--qubit",
    String(wire),
    "--step",
    "0",
  ]);
  assert.equal(add.status, 0, add.stderr);
  const circuit = JSON.parse(
    fs.readFileSync(path.join(workspace, "circuit.json"), "utf8")
  );
  assert.equal(circuit.qubits, qubits);

  const unitary = path.join(workspace, "unitary.md");
  const state = path.join(workspace, "state.md");
  function task(id, checks, setup = []) {
    return `---\n${JSON.stringify({
      id,
      title: id,
      available_gates: ["Ry(angle, target)"],
      allowed_commands: ["qni add"],
      grading_cases: [
        {
          id: "test",
          setup_commands: setup,
          checks: { tolerance: 1e-9, items: [checks] },
        },
      ],
    })}\n---\n\nOffline fixture.\n`;
  }
  fs.writeFileSync(
    unitary,
    task(`unitary-${qubits}`, {
      type: "unitary",
      up_to_global_phase: false,
      reference_circuit: circuit,
    })
  );
  fs.writeFileSync(
    state,
    task(
      `state-${qubits}`,
      {
        type: "run",
        up_to_global_phase: false,
        expected: [0, 1].map((bit) => ({
          basis: ket(bit),
          amplitude: { real: Math.sqrt(bit ? 1 / 3 : 2 / 3), imaginary: 0 },
        })),
      },
      [`qni state set "${ket(0)}"`]
    )
  );
  const dense = path.join(workspace, "dense.md");
  const denseReference = path.join(workspace, "dense-reference.qni");
  const denseWrong = path.join(workspace, "dense-wrong.qni");
  fs.writeFileSync(
    dense,
    task(
      `dense-${qubits}`,
      {
        type: "run",
        up_to_global_phase: false,
        expected: Array.from({ length: 2 ** qubits }, (_, i) => {
          const bits = i.toString(2).padStart(qubits, "0");
          const weight = bits.split("1").length - 1;
          return {
            basis: `|${bits}>`,
            amplitude: {
              real: Math.sqrt((1 / 3) ** weight * (2 / 3) ** (qubits - weight)),
              imaginary: 0,
            },
          };
        }),
      },
      [`qni state set "${ket(0)}"`]
    )
  );
  const denseCommands = Array.from(
    { length: qubits },
    (_, wire) => `qni add Ry --angle ${angle} --qubit ${wire} --step ${wire}`
  ).join("\n");
  fs.writeFileSync(denseReference, denseCommands + "\n");
  fs.writeFileSync(
    denseWrong,
    denseCommands.replace(angle, "acos(1/4)") + "\n"
  );

  const target = `sqrt(2/3)${ket(0)}+sqrt(1/3)${ket(1)}`;
  const args = [
    "check",
    "state",
    "--target",
    target,
    "--phase",
    "exact",
    "--json",
  ];
  const tool = await executeV2(runtime, workspace, args, undefined, {});
  let nativeView;
  try {
    const r = await executeV2(runtime, workspace, ["view"], undefined, {});
    nativeView = { exitCode: r.code, classification: r.nativeClassification };
  } catch (error) {
    nativeView = { error: error.message };
  }
  const denseTarget = Array.from(
    { length: 2 ** qubits },
    (_, i) => `1/sqrt(${2 ** qubits})|${i.toString(2).padStart(qubits, "0")}>`
  ).join("+");
  return {
    qubits,
    fixedStateGrade: {
      reference: grade(workspace, state, right),
      wrong: grade(workspace, state, wrong),
    },
    denseStateGrade: {
      reference: grade(workspace, dense, denseReference),
      wrong: grade(workspace, dense, denseWrong),
    },
    fixedUnitaryGrade: {
      reference: grade(workspace, unitary, right),
      wrong: grade(workspace, unitary, wrong),
    },
    cliCheckV2: diagnostics(invoke(workspace, checkCompiled, args)),
    v2ToolCheck: {
      exitCode: tool.code,
      classification: tool.nativeClassification,
      status: tool.check?.status,
      code: tool.check?.code,
    },
    v2ToolView: nativeView,
    denseTargetBytes: Buffer.byteLength(denseTarget),
    denseTargetAdmitted: Boolean(
      checkArguments(["check", "state", "--target", denseTarget], true)
    ),
  };
}

(async () => {
  const rows = [];
  for (const qubits of [8, 9, 10, 11, 12]) rows.push(await probe(qubits));
  fs.writeFileSync(
    path.join(output, "preflight-results.json"),
    JSON.stringify(rows, null, 2) + "\n",
    { flag: "wx" }
  );
  for (const row of rows) console.log(JSON.stringify(row));
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
