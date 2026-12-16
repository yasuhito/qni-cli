const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const [folder, priorRuntime] = process.argv
  .slice(2)
  .map((arg) => path.resolve(arg));
const read = (file) => {
  assert(fs.lstatSync(file).isFile(), "expected a regular file");
  return fs.readFileSync(file, "utf8");
};
const hash = (text) => createHash("sha256").update(text).digest("hex");
const runtime = {
  compiled: path.join(priorRuntime, "dist"),
  modules: path.join(priorRuntime, "node_modules"),
  package: path.join(priorRuntime, "package.json"),
};
const load = (modulePath) => require(path.join(runtime.compiled, modulePath));
const { loadBenchmarkTask } = load("evaluation_runner/benchmark_task");
const { convertNeutralCircuitJsonToQniSubmission } = load(
  "evaluation_runner/neutral_circuit_json_submission"
);
const { splitCommandLine } = load("qni_command_line");
const { inSubmissionDomain } = require("./submission-domain.cjs");
const { variantExecute } = require(
  path.join(priorRuntime, "scripts/qni_dev_cell")
);
const { classifyTool } = require(
  path.join(priorRuntime, "scripts/qni_native_tool")
);
const { checkArguments } = require(
  path.join(priorRuntime, "scripts/qni_dev_check_tool")
);
const execute = variantExecute("two-stage-check-required-v2");

async function verify() {
  const taskFile = path.join(folder, "task.md");
  const taskText = read(taskFile);
  const body = read(path.join(folder, "prompt.md"));
  const { parse } = require(path.join(runtime.modules, "yaml"));
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(
    taskText
  );
  assert(
    frontmatter && body.trim() === frontmatter[2].trim(),
    "task.md body must match prompt.md"
  );
  const { qubits } = parse(frontmatter[1]);
  assert(
    Number.isInteger(qubits) && qubits >= 6 && qubits <= 8,
    "qubit count must be 6 to 8"
  );
  const task = loadBenchmarkTask(taskFile);
  assert(!task.symbolic && !task.parameterized, "expected fixed numeric task");
  assert(
    task.allowedCommands.length &&
      task.allowedCommands.every(
        ({ argv }) => argv[0] === "add" && argv.length <= 2
      )
  );
  assert(
    task.gradingCases.every(({ checks }) => checks.tolerance === 1e-8),
    "grading tolerance"
  );
  const types = new Set(
    task.gradingCases.flatMap(({ checks }) =>
      checks.items.map(({ type }) => type)
    )
  );
  assert(
    [...types].every((type) => ["run", "unitary"].includes(type)),
    "grading check type"
  );
  const checksText = read(path.join(folder, "checks.json"));
  const checks = JSON.parse(checksText);
  assert(
    Array.isArray(checks) && checks.length >= (types.has("unitary") ? 2 : 1),
    "expected probe cases"
  );
  if (types.has("unitary"))
    assert(
      new Set(checks.map(({ input }) => input)).size >= 2,
      "unitary probes must differ"
    );
  const probeArgs = checks.map(({ input, target, phase }) => {
    for (const ket of [input, target]) {
      assert(
        typeof ket === "string" && Buffer.byteLength(ket) <= 4096,
        "ket size"
      );
      const basis = [...ket.matchAll(/\|([01]+)>/g)];
      assert(
        basis.length && basis.every(([, bits]) => bits.length === qubits),
        "ket width"
      );
    }
    const args = [
      "check",
      "state",
      "--input",
      input,
      "--target",
      target,
      "--phase",
      phase,
    ];
    assert(checkArguments(args, true), "v2 rejects check arguments");
    return args;
  });
  const wrongFolder = path.join(folder, "wrong");
  assert(fs.lstatSync(wrongFolder).isDirectory());
  const negativeFiles = fs
    .readdirSync(wrongFolder)
    .filter((name) => name.endsWith(".json"))
    .sort();
  assert(negativeFiles.length, "missing negatives");
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "qni-pilot6-verify-"));
  try {
    async function run(file, expectedGrade) {
      const input = read(file);
      assert(
        inSubmissionDomain(
          input,
          path.join(runtime.compiled, "angle_expression.js"),
          qubits
        ),
        "invalid numeric submission"
      );
      const submission = convertNeutralCircuitJsonToQniSubmission({
        submissionText: input,
        availableGates: task.availableGates,
      });
      const qniSubmission = path.join(scratch, "submission.qni");
      fs.writeFileSync(qniSubmission, submission);
      const grade = spawnSync(
        process.execPath,
        [
          path.join(runtime.compiled, "bin/qni.js"),
          "benchmark",
          "run",
          taskFile,
          qniSubmission,
          "--json",
        ],
        {
          cwd: scratch,
          encoding: "utf8",
          timeout: 10000,
          maxBuffer: 1 << 20,
          env: {
            HOME: scratch,
            PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
            LANG: "C.UTF-8",
          },
        }
      );
      assert.ifError(grade.error);
      const outcome = JSON.parse(grade.stdout);
      assert.equal(outcome.taskId, task.id);
      assert.equal(outcome.status, expectedGrade, path.basename(file));
      assert.equal(grade.status, expectedGrade === "passed" ? 0 : 1);
      if (expectedGrade === "failed")
        return { status: outcome.status, sha256: hash(input) };
      const workspace = fs.mkdtempSync(path.join(scratch, "candidate-"));
      const commands = submission.trim().split("\n").filter(Boolean);
      assert(
        commands.length > 0 && commands.length + checks.length + 1 <= 256,
        "reference tool call count"
      );
      const deadlineMs = Date.now() + 240000;
      for (const source of commands) {
        const [cli, ...argv] = splitCommandLine(source);
        assert(cli === "qni" && argv[0] === "add");
        const result = await execute(runtime, workspace, argv, undefined, {
          deadlineMs,
        });
        assert.equal(
          result.code,
          0,
          "v2 candidate construction: " + result.nativeClassification
        );
      }
      const view = await execute(runtime, workspace, ["view"], undefined, {
        deadlineMs,
      });
      // The native diagram can exceed the output cap for a deep circuit.
      // Verification uses check state and remains possible without the diagram.
      const viewStatus = {
        code: view.code,
        classification: classifyTool(view, null, ["view"]),
      };
      const circuit = JSON.parse(read(path.join(workspace, "circuit.json")));
      assert.equal(
        circuit.qubits,
        qubits,
        "candidate construction did not realize the declared width"
      );
      const probes = [];
      for (const args of probeArgs) {
        const result = await execute(runtime, workspace, args, undefined, {
          deadlineMs,
        });
        assert.equal(
          result.check?.status,
          "match",
          "v2 check: " + (result.check?.code || result.nativeClassification)
        );
        probes.push({
          status: result.check.status,
          inputBytes: Buffer.byteLength(args[3]),
          targetBytes: Buffer.byteLength(args[5]),
        });
      }
      return {
        status: outcome.status,
        operations: commands.length,
        probes,
        view: viewStatus,
      };
    }
    const referenceFile = path.join(folder, "reference.json");
    const reference = await run(referenceFile, "passed");
    const rejected = [];
    for (const name of negativeFiles)
      rejected.push({
        name,
        ...(await run(path.join(wrongFolder, name), "failed")),
      });
    return {
      id: task.id,
      qubits,
      types: [...types],
      reference,
      rejected,
      gradingSha256: hash(taskText),
      bodySha256: hash(body),
      referenceSha256: hash(read(referenceFile)),
      checksSha256: hash(checksText),
    };
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

verify()
  .then((result) => console.log(JSON.stringify(result)))
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
