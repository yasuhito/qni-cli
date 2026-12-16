const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const [folder, root] = process.argv
  .slice(2, 4)
  .map((part) => path.resolve(part));
const direct = process.argv.includes("--direct");
const compiled = path.join(root, "dist");
const modules = path.join(root, "node_modules");
const runtime = { compiled, modules, package: path.join(root, "package.json") };
const mountedDomain = path.join(__dirname, "submission-domain.cjs");
const { inSubmissionDomain } = require(
  fs.existsSync(mountedDomain)
    ? mountedDomain
    : "../qni-harder-tasks-pilot6/submission-domain.cjs"
);
const read = (file) => {
  const stat = fs.lstatSync(file);
  assert(stat.isFile() && stat.size <= 4 * 1024 * 1024);
  return fs.readFileSync(file, "utf8");
};
const cli = (args, cwd) => {
  const result = spawnSync(
    process.execPath,
    [path.join(compiled, "bin/qni.js"), ...args],
    {
      cwd,
      encoding: "utf8",
      timeout: 90_000,
      maxBuffer: 2 ** 20,
    }
  );
  assert.ifError(result.error);
  return result;
};

async function verify() {
  const { parse } = require(path.join(modules, "yaml"));
  const { loadBenchmarkTask } = require(
    path.join(compiled, "evaluation_runner/benchmark_task")
  );
  const { convertNeutralCircuitJsonToQniSubmission } = require(
    path.join(compiled, "evaluation_runner/neutral_circuit_json_submission")
  );
  const { splitCommandLine } = require(path.join(compiled, "qni_command_line"));
  const wide = direct
    ? undefined
    : require(path.join(root, "scripts/qni_dev_tool_16"));
  const [taskFile, promptFile, referenceFile, derivationFile, checksFile] = [
    "task.md",
    "prompt.md",
    "reference.json",
    "derivation.md",
    "checks.json",
  ].map((name) => path.join(folder, name));
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/u.exec(
    read(taskFile)
  );
  assert(frontmatter && frontmatter[2].trim() === read(promptFile).trim());
  assert(read(derivationFile).trim());
  const { qubits } = parse(frontmatter[1]);
  assert([10, 12, 14, 16].includes(qubits));
  const task = loadBenchmarkTask(taskFile);
  const expectedType = /\/(?:block-unitary|fourier-action)\//u.test(task.id)
    ? "unitary"
    : "run";
  assert(!task.symbolic && !task.parameterized);
  assert(
    task.allowedCommands.length &&
      task.allowedCommands.every(({ argv }) => argv[0] === "add")
  );
  assert(
    task.gradingCases.every(
      ({ checks }) =>
        checks.tolerance === 1e-8 &&
        checks.items.every(
          (item) =>
            item.type === expectedType &&
            (item.type === "unitary"
              ? item.randomProbes && item.referenceCircuit.qubits === qubits
              : !item.upToGlobalPhase)
        )
    )
  );
  if (task.id.includes("/conditional-action/"))
    assert(task.gradingCases.length >= 2);
  const probes = JSON.parse(read(checksFile));
  assert(
    Array.isArray(probes) &&
      probes.length >=
        (expectedType === "unitary" ? 2 : task.gradingCases.length)
  );
  assert.equal(new Set(probes.map(({ input }) => input)).size, probes.length);
  const args = probes.map(({ input, phase, target, targetCircuit }) => {
    assert(typeof input === "string" && ["exact", "global"].includes(phase));
    assert((target === undefined) !== (targetCircuit === undefined));
    const value = target ?? JSON.stringify(targetCircuit);
    assert(
      Buffer.byteLength(value) <= 4096 && Buffer.byteLength(input) <= 4096
    );
    return [
      "check",
      "state",
      "--input",
      input,
      "--phase",
      phase,
      target === undefined ? "--target-circuit" : "--target",
      value,
      "--json",
    ];
  });
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "qni-pilot7-verify-"));
  async function checkSubmission(file, expected) {
    const submissionText = read(file);
    assert(
      inSubmissionDomain(
        submissionText,
        path.join(compiled, "angle_expression.js"),
        qubits
      ),
      "submission outside the task's numeric domain"
    );
    const { operations } = JSON.parse(submissionText);
    assert(operations.length > 0 && operations.length <= 256);
    for (const op of operations) {
      assert(
        [...(op.targets ?? []), ...(op.controls ?? [])].every(
          (q) => Number.isInteger(q) && q >= 0 && q < qubits
        )
      );
    }
    const submission = convertNeutralCircuitJsonToQniSubmission({
      availableGates: task.availableGates,
      submissionText,
    });
    const answerPath = path.join(temp, "answer.qni");
    fs.writeFileSync(answerPath, submission);
    const grade = cli(
      ["benchmark", "run", taskFile, answerPath, "--json"],
      temp
    );
    const outcome = JSON.parse(grade.stdout);
    assert.equal(outcome.status, expected, grade.stdout);
    assert.equal(grade.status, expected === "passed" ? 0 : 1);
    const workspace = fs.mkdtempSync(path.join(temp, "candidate-"));
    // Build in one process, through the same add command the tool executes.
    const { runAddCommand } = require(
      path.join(compiled, "commands/add_command")
    );
    for (const line of submission.trim().split("\n")) {
      const [qni, command, ...rest] = splitCommandLine(line);
      assert.equal(qni, "qni");
      assert.equal(command, "add");
      wide?.dependencies["./qni_native_tool"].validateArguments([
        command,
        ...rest,
      ]);
      assert.equal(runAddCommand([command, ...rest], { cwd: workspace }), 0);
    }
    const width = JSON.parse(read(path.join(workspace, "circuit.json"))).qubits;
    assert.equal(width, qubits);
    const statuses = [];
    for (const argv of args) {
      const result = direct
        ? cli(argv, workspace)
        : await wide.execute(runtime, workspace, argv);
      assert.equal(direct ? result.status : result.code, 0, result.stderr);
      statuses.push(JSON.parse(result.stdout).status);
    }
    return statuses;
  }
  try {
    const right = await checkSubmission(referenceFile, "passed");
    assert(right.every((status) => status === "match"));
    const wrongDir = path.join(folder, "wrong");
    const wrongFiles = fs
      .readdirSync(wrongDir)
      .filter((name) => name.endsWith(".json"));
    assert(wrongFiles.length);
    const wrong = [];
    for (const name of wrongFiles) {
      wrong.push(await checkSubmission(path.join(wrongDir, name), "failed"));
    }
    assert(wrong.some((statuses) => statuses.includes("mismatch")));
    return { taskId: task.id, qubits, type: expectedType, right, wrong };
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}
verify()
  .then((result) => console.log(JSON.stringify(result)))
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
