const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync, spawn } = require("node:child_process");
const assert = require("node:assert/strict");

const { Given, Then, When } = require("@cucumber/cucumber");
const { parseDocument } = require("yaml");

const PROJECT_ROOT = path.resolve(__dirname, "../..");
const NODE_QNI_BIN = path.join(PROJECT_ROOT, "dist", "bin", "qni.js");
const PYTHON_SYMBOLIC = path.join(
  PROJECT_ROOT,
  ".python-symbolic",
  "bin",
  "python"
);
const MPLCONFIGDIR =
  process.env.MPLCONFIGDIR || path.join(os.tmpdir(), "qni-cli-matplotlib");
const ONE_QUBIT_INITIAL_STATE_COLS = new Map([
  ["|0>", [[1]]],
  ["|1>", [["X"]]],
  ["0.6|0> + 0.8|1>", [["Ry(1.8545904360032246)"]]],
  ["cos(theta/2)|0> + sin(theta/2)|1>", [["Ry(theta)"]]],
  ["cos(θ/2)|0> + sin(θ/2)|1>", [["Ry(theta)"]]],
]);
const TWO_QUBIT_INITIAL_STATE_COLS = new Map([
  ["|00>", [[1, 1]]],
  ["|01>", [[1, "X"]]],
  ["|10>", [["X", 1]]],
  ["|11>", [["X", "X"]]],
  ["0.6|00> + 0.8|01>", [[1, "Ry(1.8545904360032246)"]]],
]);

function splitCommand(command) {
  const words = [];
  let current = "";
  let quote = null;
  let escaping = false;
  let tokenStarted = false;

  for (const char of command) {
    if (escaping) {
      current += char;
      escaping = false;
      tokenStarted = true;
      continue;
    }

    if (char === "\\" && quote !== "'") {
      escaping = true;
      continue;
    }

    if (quote) {
      if (char === quote) {
        quote = null;
      } else {
        current += char;
      }
      continue;
    }

    if (char === "'" || char === '"') {
      quote = char;
      tokenStarted = true;
      continue;
    }

    if (/\s/.test(char)) {
      if (tokenStarted) {
        words.push(current);
        current = "";
        tokenStarted = false;
      }
      continue;
    }

    current += char;
    tokenStarted = true;
  }

  if (escaping) {
    current += "\\";
    tokenStarted = true;
  }

  if (quote) {
    throw new Error(`unterminated quote in command: ${command}`);
  }

  if (tokenStarted) {
    words.push(current);
  }

  return words;
}

function scenarioEnv(extraEnv = {}) {
  return {
    ...process.env,
    ...extraEnv,
    MPLCONFIGDIR,
  };
}

function runQniCommand(scenarioDir, command, extraEnv = {}) {
  return runNodeQniCommand(scenarioDir, command, extraEnv);
}

function runNodeDispatcherCommand(scenarioDir, command, extraEnv = {}) {
  return runNodeQniCommand(scenarioDir, command, extraEnv);
}

function runNodeDispatcherWithoutSymbolicRuntime(scenarioDir, command) {
  const argv = splitCommand(command);

  if (argv[0] !== "qni") {
    throw new Error(`command must start with qni: ${command}`);
  }

  const script = [
    "const { createDispatcher } = require(process.argv[1]);",
    "const status = createDispatcher({",
    "  cwd: process.argv[2],",
    "  env: { ...process.env, PATH: '' },",
    "  projectRoot: process.argv[2]",
    "}).run(JSON.parse(process.argv[3]));",
    "process.exitCode = status;",
  ].join("\n");
  const dispatcherPath = path.join(PROJECT_ROOT, "dist", "dispatcher.js");

  return captureSpawn(
    process.execPath,
    ["-e", script, dispatcherPath, scenarioDir, JSON.stringify(argv.slice(1))],
    scenarioDir
  );
}

function runNodeQniCommand(scenarioDir, command, extraEnv = {}) {
  const argv = splitCommand(command);

  if (argv[0] !== "qni") {
    throw new Error(`command must start with qni: ${command}`);
  }

  return captureSpawn(
    process.execPath,
    [NODE_QNI_BIN, ...argv.slice(1)],
    scenarioDir,
    scenarioEnv(extraEnv)
  );
}

function captureSpawn(command, args, cwd, env = process.env) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, env });
    const stdout = [];
    const stderr = [];

    child.stdout.on("data", (chunk) => stdout.push(chunk));
    child.stderr.on("data", (chunk) => stderr.push(chunk));
    child.on("error", reject);
    child.on("close", (code, signal) => {
      resolve({
        code,
        signal,
        stdout: Buffer.concat(stdout).toString("utf8"),
        stderr: Buffer.concat(stderr).toString("utf8"),
      });
    });
  });
}

function shellQuote(value) {
  return `'${value.replace(/'/gu, "'\\''")}'`;
}

function runQniCommandInTty(scenarioDir, command, extraEnv = {}) {
  const argv = splitCommand(command);

  if (argv[0] !== "qni") {
    throw new Error(`command must start with qni: ${command}`);
  }

  const ttyCommand = [process.execPath, NODE_QNI_BIN, ...argv.slice(1)]
    .map(shellQuote)
    .join(" ");

  return new Promise((resolve, reject) => {
    const child = spawn("script", ["-qfec", ttyCommand, "/dev/null"], {
      cwd: scenarioDir,
      env: scenarioEnv(extraEnv),
    });

    const stdout = [];
    const stderr = [];

    child.stdout.on("data", (chunk) => stdout.push(chunk));
    child.stderr.on("data", (chunk) => stderr.push(chunk));
    child.on("error", reject);
    child.on("close", (code, signal) => {
      resolve({
        code,
        signal,
        stdout: Buffer.concat(stdout).toString("utf8").replace(/\r\n/gu, "\n"),
        stderr: Buffer.concat(stderr).toString("utf8"),
      });
    });
  });
}

function normalizeMultilineText(value) {
  return value
    .replace(/\n+$/u, "")
    .split("\n")
    .map((line) => line.replace(/\s+$/u, ""))
    .join("\n");
}

function docStringContent(docString) {
  return typeof docString === "string" ? docString : docString.content;
}

function commandFailureMessage(result) {
  return [
    "expected command to succeed, but it failed",
    `exit status: ${result.code}`,
    "stdout:",
    result.stdout,
    "stderr:",
    result.stderr,
  ].join("\n");
}

function commandSuccessMessage(result) {
  return [
    "expected command to fail, but it succeeded",
    "stdout:",
    result.stdout,
    "stderr:",
    result.stderr,
  ].join("\n");
}

function writeCircuitJson(scenarioDir, data) {
  fs.writeFileSync(
    path.join(scenarioDir, "circuit.json"),
    `${JSON.stringify(data, null, 2)}\n`
  );
}

function quantumKatasSubmissionContent(status, relativePath) {
  const passedSubmissions = new Map([
    [
      "single-qubit-gates/amplitude-change.qni",
      "qni add Ry --angle pi/3 --qubit 0 --step 0\n",
    ],
    [
      "single-qubit-gates/prepare-rotated-state.qni",
      "qni add Rx --angle 5*pi/3 --qubit 0 --step 0\n",
    ],
    [
      "single-qubit-gates/prepare-arbitrary-state.qni",
      "qni add Ry --angle 2*pi/3 --qubit 0 --step 0\nqni add P --angle pi/3 --qubit 0 --step 1\n",
    ],
    [
      "multi-qubit-gates/compound-gate.qni",
      "qni add S --qubit 0 --step 0\nqni add Y --qubit 2 --step 0\n",
    ],
    [
      "multi-qubit-gates/preparing-bell-state.qni",
      "qni add H --qubit 0 --step 0\nqni add X --control 0 --qubit 1 --step 1\n",
    ],
    [
      "multi-qubit-gates/controlled-rotation.qni",
      "qni add Rx --angle pi/3 --control 0 --qubit 1 --step 0\n",
    ],
    [
      "multi-qubit-gates/arbitrary-controls.qni",
      "qni add X --qubit 1 --step 0\nqni add X --qubit 3 --step 0\nqni add X --control 0,1,2,3 --qubit 4 --step 1\nqni add X --qubit 1 --step 2\nqni add X --qubit 3 --step 2\n",
    ],
    [
      "single-qubit-gates/global-phase-i.qni",
      "qni add Z --qubit 0 --step 0\nqni add Y --qubit 0 --step 1\nqni add X --qubit 0 --step 2\n",
    ],
    [
      "single-qubit-gates/prepare-minus.qni",
      "qni add X --qubit 0 --step 0\nqni add H --qubit 0 --step 1\n",
    ],
    [
      "single-qubit-gates/sign-flip-on-zero.qni",
      "qni add X --qubit 0 --step 0\nqni add Z --qubit 0 --step 1\nqni add X --qubit 0 --step 2\n",
    ],
    [
      "single-qubit-gates/three-quarters-pi-phase.qni",
      "qni add S --qubit 0 --step 0\nqni add T --qubit 0 --step 1\n",
    ],
    ["single-qubit-gates/y-gate.qni", "qni add Y --qubit 0 --step 0\n"],
    ["basic-gates/basis-change.qni", "qni add H --qubit 0 --step 0\n"],
    ["basic-gates/bell-state-change-1.qni", "qni add Z --qubit 0 --step 0\n"],
    ["basic-gates/bell-state-change-2.qni", "qni add X --qubit 0 --step 0\n"],
    [
      "basic-gates/bell-state-change-3.qni",
      "qni add X --qubit 0 --step 0\nqni add Z --qubit 0 --step 1\n",
    ],
    [
      "basic-gates/fredkin-gate.qni",
      "qni add SWAP --control 0 --qubit 1,2 --step 0\n",
    ],
    [
      "basic-gates/global-phase-change.qni",
      "qni add GlobalPhase --angle 2π --control 0 --qubit 1 --step 0\n",
    ],
    [
      "basic-gates/phase-change-pi-over-3.qni",
      "qni add P --angle pi/3 --qubit 0 --step 0\n",
    ],
    ["basic-gates/phase-flip.qni", "qni add S --qubit 0 --step 0\n"],
    ["basic-gates/sign-flip.qni", "qni add Z --qubit 0 --step 0\n"],
    ["basic-gates/state-flip.qni", "qni add X --qubit 0 --step 0\n"],
    [
      "basic-gates/toffoli-gate.qni",
      "qni add X --control 0,1 --qubit 2 --step 0\n",
    ],
    [
      "basic-gates/two-qubit-gate-1.qni",
      "qni add X --control 0 --qubit 1 --step 0\n",
    ],
    [
      "basic-gates/two-qubit-gate-2.qni",
      "qni add Z --control 0 --qubit 1 --step 0\n",
    ],
    ["basic-gates/two-qubit-gate-3.qni", "qni add SWAP --qubit 0,1 --step 0\n"],
    [
      "basic-gates/two-qubit-gate-4.qni",
      "qni add X --control 0 --qubit 1 --step 0\nqni add X --qubit 1 --step 1\n",
    ],
    [
      "superposition/all-basis-vector-with-phase-flip-two-qubits.qni",
      "qni add H --qubit 0 --step 0\nqni add H --qubit 1 --step 0\nqni add Z --control 0 --qubit 1 --step 1\n",
    ],
    [
      "superposition/all-basis-vectors-two-qubits.qni",
      "qni add H --qubit 0 --step 0\nqni add H --qubit 1 --step 0\n",
    ],
    [
      "superposition/all-basis-vectors-with-phases-two-qubits.qni",
      "qni add H --qubit 0 --step 0\nqni add H --qubit 1 --step 0\nqni add Z --qubit 0 --step 1\nqni add S --qubit 1 --step 1\n",
    ],
    [
      "superposition/bell-state.qni",
      "qni add H --qubit 0 --step 0\nqni add X --control 0 --qubit 1 --step 1\n",
    ],
    [
      "superposition/ghz-state.qni",
      "qni add H --qubit 0 --step 0\nqni add X --control 0 --qubit 1 --step 1\nqni add X --control 0 --qubit 2 --step 2\n",
    ],
    [
      "superposition/minus-state.qni",
      "qni add X --qubit 0 --step 0\nqni add H --qubit 0 --step 1\n",
    ],
    ["superposition/plus-state.qni", "qni add H --qubit 0 --step 0\n"],
  ]);

  if (relativePath === "basic-gates/state-flip.qni") {
    switch (status) {
      case "failed":
        return "qni add H --qubit 0 --step 0\n";
      case "disallowed":
        return "qni run\n";
      case "error":
        return "qni add X --qubit nope --step 0\n";
      default:
        break;
    }
  }

  const content =
    relativePath.startsWith("preparing-states/") ||
    relativePath.startsWith("qft/")
      ? fs.readFileSync(
          path.join(
            PROJECT_ROOT,
            "benchmarks/solutions/quantum-katas",
            relativePath
          ),
          "utf8"
        )
      : passedSubmissions.get(relativePath);

  if (!content) {
    throw new Error(
      `unsupported Quantum Katas submission path: ${relativePath}`
    );
  }

  return content;
}

function writeQuantumKatasSubmissions(scenarioDir, status, submissionsDir) {
  const relativePaths = [
    "qft/all-basis-vectors.qni",
    "qft/all-even-vectors.qni",
    "qft/alternating-amplitudes.qni",
    "qft/binary-fraction-classical.qni",
    "qft/binary-fraction-inplace.qni",
    "qft/binary-fraction-quantum.qni",
    "qft/periodic-state.qni",
    "qft/qft.qni",
    "qft/rotation-gate.qni",
    "qft/signal-frequency.qni",
    "qft/single-qubit.qni",
    "qft/square-wave.qni",
    "preparing-states/controlled-rotation.qni",
    "preparing-states/hardy-state.qni",
    "preparing-states/three-states-two-qubits.qni",
    "preparing-states/three-states-two-qubits-phases.qni",
    "preparing-states/unequal-superposition.qni",
    "preparing-states/wstate-arbitrary.qni",
    "preparing-states/wstate-power-of-two.qni",
    "single-qubit-gates/amplitude-change.qni",
    "single-qubit-gates/prepare-rotated-state.qni",
    "single-qubit-gates/prepare-arbitrary-state.qni",
    "multi-qubit-gates/compound-gate.qni",
    "multi-qubit-gates/preparing-bell-state.qni",
    "multi-qubit-gates/controlled-rotation.qni",
    "multi-qubit-gates/arbitrary-controls.qni",
    "basic-gates/basis-change.qni",
    "basic-gates/bell-state-change-1.qni",
    "basic-gates/bell-state-change-2.qni",
    "basic-gates/bell-state-change-3.qni",
    "basic-gates/fredkin-gate.qni",
    "basic-gates/global-phase-change.qni",
    "basic-gates/phase-change-pi-over-3.qni",
    "basic-gates/phase-flip.qni",
    "basic-gates/sign-flip.qni",
    "basic-gates/state-flip.qni",
    "basic-gates/toffoli-gate.qni",
    "basic-gates/two-qubit-gate-1.qni",
    "basic-gates/two-qubit-gate-2.qni",
    "basic-gates/two-qubit-gate-3.qni",
    "basic-gates/two-qubit-gate-4.qni",
    "preparing-states/all-bell-states-0.qni",
    "preparing-states/all-bell-states-1.qni",
    "preparing-states/all-bell-states-2.qni",
    "preparing-states/all-bell-states-3.qni",
    "preparing-states/all-basis-vectors.qni",
    "preparing-states/even-odd.qni",
    "preparing-states/zero-and-bitstring.qni",
    "preparing-states/two-bitstrings.qni",
    "preparing-states/four-bitstrings.qni",
    "preparing-states/parity-bitstrings.qni",
    "single-qubit-gates/global-phase-i.qni",
    "single-qubit-gates/prepare-minus.qni",
    "single-qubit-gates/sign-flip-on-zero.qni",
    "single-qubit-gates/three-quarters-pi-phase.qni",
    "single-qubit-gates/y-gate.qni",
    "superposition/all-basis-vector-with-phase-flip-two-qubits.qni",
    "superposition/all-basis-vectors-two-qubits.qni",
    "superposition/all-basis-vectors-with-phases-two-qubits.qni",
    "superposition/bell-state.qni",
    "superposition/ghz-state.qni",
    "superposition/minus-state.qni",
    "superposition/plus-state.qni",
  ];

  for (const relativePath of relativePaths) {
    const actualPath = path.join(scenarioDir, submissionsDir, relativePath);

    fs.mkdirSync(path.dirname(actualPath), { recursive: true });
    fs.writeFileSync(
      actualPath,
      quantumKatasSubmissionContent(status, relativePath)
    );
  }
}

function writeMinimalSolveBenchmark(scenarioDir, benchmarkDir) {
  writeSolveBenchmarkTask({
    benchmarkDir,
    fileName: "state-flip.md",
    marker: "smoke-state-flip",
    scenarioDir,
    taskId: "smoke/state-flip",
    title: "Smoke State Flip",
  });
}

function writeTwoTaskSolveBenchmark(scenarioDir, benchmarkDir) {
  writeMinimalSolveBenchmark(scenarioDir, benchmarkDir);
  writeSolveBenchmarkTask({
    benchmarkDir,
    fileName: "state-return.md",
    marker: "smoke-state-return",
    scenarioDir,
    taskId: "smoke/state-return",
    title: "Smoke State Return",
  });
}

function writeSolveBenchmarkTask(options) {
  const taskPath = path.join(
    options.scenarioDir,
    options.benchmarkDir,
    options.fileName
  );

  fs.mkdirSync(path.dirname(taskPath), { recursive: true });
  fs.writeFileSync(
    taskPath,
    [
      "---",
      `id: ${options.taskId}`,
      `title: ${options.title}`,
      "source: qni-cli cucumber",
      "difficulty: smoke",
      "available_gates:",
      "  - H(target)",
      "allowed_commands:",
      "  - qni add",
      "grading_cases:",
      "  - id: hidden-input",
      "    setup_commands:",
      '      - qni state set "|0>"',
      "    checks:",
      "      tolerance: 1e-9",
      "      items:",
      "        - type: run",
      "          expected:",
      '            - basis: "|0>"',
      "              amplitude:",
      "                real: 0.7071067811865475",
      "                imaginary: 0",
      '            - basis: "|1>"',
      "              amplitude:",
      "                real: 0.7071067811865475",
      "                imaginary: 0",
      "---",
      "",
      `課題本文の目印: ${options.marker}`,
      "",
      "1量子ビットを |0> から均等な重ね合わせ状態へ変える量子回路を設計してください。",
      "",
    ].join("\n")
  );
}

function assertJsonContains(actual, expected) {
  if (Array.isArray(expected)) {
    assert.ok(
      Array.isArray(actual),
      `expected JSON array, got ${JSON.stringify(actual)}`
    );
    assert.ok(
      actual.length >= expected.length,
      `expected JSON array length at least ${expected.length}, got ${actual.length}`
    );
    expected.forEach((item, index) => assertJsonContains(actual[index], item));
    return;
  }

  if (expected && typeof expected === "object") {
    assert.ok(
      actual && typeof actual === "object" && !Array.isArray(actual),
      `expected JSON object, got ${JSON.stringify(actual)}`
    );
    for (const [key, value] of Object.entries(expected)) {
      assert.ok(
        Object.hasOwn(actual, key),
        `expected JSON object to have key: ${key}`
      );
      assertJsonContains(actual[key], value);
    }
    return;
  }

  assert.deepStrictEqual(actual, expected);
}

function filesUnder(dir) {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const actualPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return filesUnder(actualPath);
    }
    if (entry.isFile()) {
      return [actualPath];
    }
    return [];
  });
}

function projectFilePath(filePath) {
  return path.join(PROJECT_ROOT, filePath);
}

function quantumKatasTaskFiles() {
  return filesUnder(projectFilePath("benchmarks/quantum-katas"))
    .filter((filePath) => filePath.endsWith(".md"))
    .sort();
}

function markdownFrontmatterAndBody(markdown, filePath) {
  const match =
    /^---\r?\n(?<frontmatter>[\s\S]*?)\r?\n---(?:\r?\n|$)(?<body>[\s\S]*)$/u.exec(
      markdown
    );

  assert.ok(match?.groups, `expected Markdown frontmatter in ${filePath}`);
  return match.groups;
}

function markdownFrontmatterRecord(markdown, filePath) {
  const { frontmatter } = markdownFrontmatterAndBody(markdown, filePath);
  const document = parseDocument(frontmatter);

  assert.equal(
    document.errors.length,
    0,
    `expected valid YAML frontmatter in ${filePath}`
  );
  const value = document.toJS();

  assert.ok(
    value && typeof value === "object" && !Array.isArray(value),
    `expected frontmatter mapping in ${filePath}`
  );
  return value;
}

function quantumKatasTaskEntries() {
  return quantumKatasTaskFiles().map((taskFile) => {
    const relativePath = path.relative(PROJECT_ROOT, taskFile);
    const markdown = fs.readFileSync(taskFile, "utf8");
    const { body } = markdownFrontmatterAndBody(markdown, relativePath);

    return {
      body,
      frontmatter: markdownFrontmatterRecord(markdown, relativePath),
      relativePath,
    };
  });
}

function assertQuantumKatasTaskFailures(buildFailures) {
  const taskEntries = quantumKatasTaskEntries();

  assert.equal(taskEntries.length, 63, "expected Quantum Katas task count");
  assert.deepEqual(taskEntries.flatMap(buildFailures), []);
}

function researchRunsDir(scenarioDir) {
  return path.join(scenarioDir, "research", "runs");
}

function researchTrialDirs(scenarioDir) {
  const runsDir = researchRunsDir(scenarioDir);

  if (!fs.existsSync(runsDir)) {
    return [];
  }

  return fs
    .readdirSync(runsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => path.join(runsDir, entry.name))
    .sort();
}

function singleResearchTrialDir(scenarioDir) {
  const dirs = researchTrialDirs(scenarioDir);

  assert.equal(
    dirs.length,
    1,
    `expected exactly one research trial directory, found ${dirs.length}`
  );

  return dirs[0];
}

function researchTrialPath(scenarioDir, filePath) {
  return path.join(singleResearchTrialDir(scenarioDir), filePath);
}

function researchTimestamp(date) {
  const iso = date.toISOString();

  return `${iso.slice(0, 10)}T${iso.slice(11, 13)}${iso.slice(14, 16)}${iso.slice(17, 19)}Z`;
}

function researchTrialIdAt(timeMs, slug) {
  const date = new Date(Math.floor(timeMs / 1000) * 1000);

  return `${researchTimestamp(date)}-${slug}`;
}

function researchReportCreatedAtForId(id) {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2})(\d{2})(\d{2})Z/u.exec(id);

  if (!match) {
    return "2026-06-30T12:34:56.000Z";
  }

  return `${match[1]}-${match[2]}-${match[3]}T${match[4]}:${match[5]}:${match[6]}.000Z`;
}

function writeResearchReportJsonFile(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function writeResearchReportTrial(scenarioDir, id, options = {}) {
  const trialDir = path.join(researchRunsDir(scenarioDir), id);
  const status = options.status || "passed";

  fs.mkdirSync(trialDir, { recursive: true });
  writeResearchReportJsonFile(path.join(trialDir, "metadata.json"), {
    schemaVersion: 1,
    id,
    createdAt: researchReportCreatedAtForId(id),
    collaborator: "claude-sonnet-4",
    benchmark: "benchmarks/quantum-katas",
    submissions: "submissions",
    prompt: "prompt.md",
    response: "response.md",
    result: "result.json",
    status,
    ...researchReportScoreMetadata(options.includeScore, status),
  });
  writeResearchReportJsonFile(path.join(trialDir, "result.json"), {
    status,
    exitCode: researchReportStatusExitCode(status),
    summary: {
      total: 1,
      passed: status === "passed" ? 1 : 0,
      failed: status === "failed" ? 1 : 0,
      disallowed: status === "disallowed" ? 1 : 0,
      error: status === "error" ? 1 : 0,
    },
    results: [
      {
        task: "basic-gates/state-flip.md",
        taskId: "basic-gates/state-flip",
        title: "StateFlip",
        submission: "submissions/basic-gates/state-flip.qni",
        status,
        exitCode: researchReportStatusExitCode(status),
        checks: [
          { type: "run", status: status === "passed" ? "passed" : "failed" },
        ],
      },
    ],
  });
}

function writeResearchPlotTrial(scenarioDir, id, options) {
  const trialDir = path.join(researchRunsDir(scenarioDir), id);
  const status = options.status || "passed";
  const score = options.score || {
    passed: status === "passed" ? 1 : 0,
    total: 1,
    percent: status === "passed" ? 100 : 0,
    source: "result.json",
  };

  fs.mkdirSync(trialDir, { recursive: true });
  writeResearchReportJsonFile(path.join(trialDir, "metadata.json"), {
    schemaVersion: 1,
    id,
    createdAt: researchReportCreatedAtForId(id),
    collaborator: options.collaborator || "claude-sonnet-4",
    benchmark: options.benchmark || "benchmarks/quantum-katas",
    submissions: "submissions",
    prompt: "prompt.md",
    response: "response.md",
    result: "result.json",
    status,
    ...(Object.hasOwn(options, "score") ? { score: options.score } : {}),
    ...(Object.hasOwn(options, "model") ? { model: options.model } : {}),
    ...(Object.hasOwn(options, "tokens") ? { tokens: options.tokens } : {}),
    ...(Object.hasOwn(options, "cost") ? { cost: options.cost } : {}),
    ...(Object.hasOwn(options, "submissionProtocol")
      ? { submissionProtocol: options.submissionProtocol }
      : {}),
  });
  writeResearchReportJsonFile(
    path.join(trialDir, "result.json"),
    researchPlotResult(status, score)
  );
}

function writeResearchCompareInvalidResultDetailsTrial(scenarioDir, id) {
  const trialDir = path.join(researchRunsDir(scenarioDir), id);

  fs.mkdirSync(trialDir, { recursive: true });
  writeResearchReportJsonFile(path.join(trialDir, "metadata.json"), {
    schemaVersion: 1,
    id,
    createdAt: researchReportCreatedAtForId(id),
    collaborator: "bad-result-agent",
    benchmark: "benchmarks/quantum-katas",
    submissions: "submissions",
    prompt: "prompt.md",
    response: "response.md",
    result: "result.json",
    status: "passed",
  });
  writeResearchReportJsonFile(path.join(trialDir, "result.json"), {
    status: "passed",
    exitCode: 0,
    summary: {
      total: 1,
      passed: 1,
      failed: 0,
      disallowed: 0,
      error: 0,
    },
    results: [
      {
        title: "Task without id",
        status: "passed",
      },
    ],
  });
}

function researchPlotResult(status, score) {
  const total =
    Number.isInteger(score.total) && score.total >= 0 ? score.total : 1;
  const passed =
    Number.isInteger(score.passed) && score.passed >= 0 ? score.passed : 0;
  const unsuccessful = Math.max(0, total - passed);

  return {
    status,
    exitCode: researchReportStatusExitCode(status),
    summary: {
      total,
      passed,
      failed: status === "failed" ? unsuccessful : 0,
      disallowed: status === "disallowed" ? unsuccessful : 0,
      error: status === "error" ? unsuccessful : 0,
    },
    results: Array.from({ length: total }, (_, index) => ({
      task: `task-${index + 1}.md`,
      taskId: `task-${index + 1}`,
      title: `Task ${index + 1}`,
      submission: `submissions/task-${index + 1}.qni`,
      status: index < passed ? "passed" : status,
      exitCode: index < passed ? 0 : researchReportStatusExitCode(status),
      checks: [{ type: "run", status: index < passed ? "passed" : "failed" }],
    })),
  };
}

function snapshotResearchRuns(scenarioDir) {
  const runsDir = researchRunsDir(scenarioDir);
  const snapshot = new Map();

  if (!fs.existsSync(runsDir)) {
    return snapshot;
  }

  addDirectorySnapshot(snapshot, runsDir, "");
  return snapshot;
}

function addDirectorySnapshot(snapshot, root, relativeDir) {
  const absoluteDir = path.join(root, relativeDir);
  const entries = fs
    .readdirSync(absoluteDir, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name));

  for (const entry of entries) {
    const relativePath = path.join(relativeDir, entry.name);
    const absolutePath = path.join(root, relativePath);

    if (entry.isDirectory()) {
      snapshot.set(`${relativePath}/`, "<dir>");
      addDirectorySnapshot(snapshot, root, relativePath);
    } else if (entry.isFile()) {
      snapshot.set(relativePath, fs.readFileSync(absolutePath, "utf8"));
    }
  }
}

function researchReportScoreMetadata(includeScore, status) {
  if (!includeScore) {
    return {};
  }

  const passed = status === "passed" ? 1 : 0;

  return {
    score: {
      passed,
      total: 1,
      percent: passed * 100,
      source: "result.json",
    },
  };
}

function researchReportStatusExitCode(status) {
  switch (status) {
    case "passed":
      return 0;
    case "failed":
      return 1;
    case "disallowed":
      return 2;
    case "error":
      return 3;
    default:
      throw new Error(`unsupported research report trial status: ${status}`);
  }
}

function readResearchReportTrials(scenarioDir) {
  const { readResearchTrials } = require(
    path.join(PROJECT_ROOT, "dist", "research_report")
  );

  return readResearchTrials({ cwd: scenarioDir });
}

function readCircuitJson(scenarioDir) {
  return JSON.parse(
    fs.readFileSync(path.join(scenarioDir, "circuit.json"), "utf8")
  );
}

function appendCircuitJson(scenarioDir, data) {
  const actual = readCircuitJson(scenarioDir);
  const actualQubits = actual.qubits;
  const appendedQubits = data.qubits;

  if (actualQubits !== appendedQubits) {
    throw new Error(
      `qubit count mismatch: ${actualQubits} != ${appendedQubits}`
    );
  }

  writeCircuitJson(scenarioDir, {
    ...actual,
    cols: [...actual.cols, ...data.cols],
  });
}

function parseAsciiCircuit(asciiArt) {
  const script = [
    'const { parseAsciiCircuit, AsciiCircuitParserError } = require("./dist/view/ascii_circuit_parser");',
    'let input = "";',
    'process.stdin.setEncoding("utf8");',
    'process.stdin.on("data", (chunk) => { input += chunk; });',
    'process.stdin.on("end", () => {',
    "  try {",
    "    process.stdout.write(JSON.stringify({ ok: true, circuit: parseAsciiCircuit(input) }));",
    "  } catch (error) {",
    "    if (error instanceof AsciiCircuitParserError) {",
    "      process.stdout.write(JSON.stringify({ ok: false, error: error.message }));",
    "    } else {",
    "      throw error;",
    "    }",
    "  }",
    "});",
  ].join("\n");

  return JSON.parse(
    execFileSync("node", ["-e", script], {
      cwd: PROJECT_ROOT,
      env: scenarioEnv(),
      input: asciiArt,
      encoding: "utf8",
    })
  );
}

function writeAsciiCircuitJson(scenarioDir, asciiArt) {
  const result = parseAsciiCircuit(asciiArt);

  if (!result.ok) {
    throw new Error(result.error);
  }

  writeCircuitJson(scenarioDir, result.circuit);
}

function appendAsciiCircuitJson(scenarioDir, asciiArt) {
  const result = parseAsciiCircuit(asciiArt);

  if (!result.ok) {
    throw new Error(result.error);
  }

  appendCircuitJson(scenarioDir, result.circuit);
}

function directInitialState(state) {
  const {
    InitialStateError,
    initialStateQubitCount,
    parseInitialState,
  } = require(path.join(PROJECT_ROOT, "dist", "initial_state.js"));

  try {
    const parsedState = parseInitialState(state);

    return {
      ok: true,
      qubits: initialStateQubitCount(parsedState),
      state: parsedState,
    };
  } catch (error) {
    if (error instanceof InitialStateError) {
      return undefined;
    }

    throw error;
  }
}

function initialStateVectorCols(state) {
  for (const supportedStates of [
    ONE_QUBIT_INITIAL_STATE_COLS,
    TWO_QUBIT_INITIAL_STATE_COLS,
  ]) {
    const cols = supportedStates.get(state);

    if (cols) {
      return cols;
    }
  }

  throw new Error(`unsupported initial state: ${state}`);
}

function writeInitialStateVector(scenarioDir, docString) {
  const state = normalizeMultilineText(docString);
  const initialState = directInitialState(state);

  if (initialState) {
    writeCircuitJson(scenarioDir, {
      qubits: initialState.qubits,
      initial_state: initialState.state,
      cols: [Array(initialState.qubits).fill(1)],
    });
    return;
  }

  const cols = initialStateVectorCols(state);

  writeCircuitJson(scenarioDir, {
    qubits: cols[0].length,
    cols,
  });
}

function compactUnitCoefficients(text) {
  return text
    .replace(/^1(?:\.0+)?(?=\|)/u, "")
    .replace(/^1(?:\.0+)?i(?=\|)/u, "i")
    .replace(/(?<= \+ )1(?:\.0+)?(?=\|)/gu, "")
    .replace(/(?<= \+ )1(?:\.0+)?i(?=\|)/gu, "i")
    .replace(/(?<= - )1(?:\.0+)?(?=\|)/gu, "")
    .replace(/(?<= - )1(?:\.0+)?i(?=\|)/gu, "i")
    .replace(/^-1(?:\.0+)?(?=\|)/u, "-")
    .replace(/(?<= \+ )-1(?:\.0+)?(?=\|)/gu, "-")
    .replace(/^-1(?:\.0+)?i(?=\|)/u, "-i")
    .replace(/(?<= \+ )-1(?:\.0+)?i(?=\|)/gu, "-i");
}

function trimTrailingDecimalZeros(text) {
  return text.replace(/-?\d+\.\d+/gu, (number) =>
    number.replace(/(\.\d*?[1-9])0+$/u, "$1").replace(/\.0+$/u, "")
  );
}

function normalizeImaginaryUnit(text) {
  return text
    .replaceAll("*I", "i")
    .replace(/\bI\b/gu, "i")
    .replace(/\bi\*(?=[a-zA-Z_])/gu, "i")
    .replace(/\b-i\*(?=[a-zA-Z_])/gu, "-i");
}

function normalizeSymbolicShorthand(text) {
  return text
    .replaceAll("|+>", "sqrt(2)/2|0> + sqrt(2)/2|1>")
    .replaceAll("|->", "sqrt(2)/2|0> - sqrt(2)/2|1>");
}

function normalizeSymbolicAliases(text) {
  return text
    .replaceAll("θ", "theta")
    .replaceAll("α", "alpha")
    .replaceAll("β", "beta")
    .replaceAll("π", "pi")
    .replaceAll("√2", "sqrt(2)")
    .replace(/(\d(?:\.\d+)?)(?=sqrt\(2\))/gu, "$1*");
}

function normalizePhaseFactorOrder(text) {
  return text.replace(/exp\(([^)]+)\)([a-zA-Z_][a-zA-Z0-9_]*)/gu, "$2*exp($1)");
}

function normalizeSymbolicStateVector(stdout) {
  return compactUnitCoefficients(stdout.replace(/\n+$/u, ""));
}

function canonicalSymbolicNotation(text) {
  return trimTrailingDecimalZeros(
    normalizePhaseFactorOrder(
      normalizeSymbolicAliases(
        normalizeImaginaryUnit(normalizeSymbolicShorthand(text))
      )
    )
  );
}

function canonicalNamedBasisNotation(text) {
  return trimTrailingDecimalZeros(
    text
      .replaceAll("θ", "theta")
      .replaceAll("α", "alpha")
      .replaceAll("β", "beta")
      .replaceAll("π", "pi")
      .replaceAll("√2", "sqrt(2)")
      .replace(/(\d(?:\.\d+)?)(?=sqrt\(2\))/gu, "$1*")
  );
}

function assertSymbolicStateMatches(stdout, docString) {
  const actual = canonicalSymbolicNotation(
    normalizeSymbolicStateVector(stdout)
  );
  const expected = canonicalSymbolicNotation(docString);

  assert.equal(
    actual,
    expected,
    [
      "expected symbolic state vector to match",
      "expected:",
      expected,
      "actual:",
      actual,
    ].join("\n")
  );
}

function assertNamedBasisStateMatches(stdout, docString) {
  const actual = canonicalNamedBasisNotation(
    normalizeSymbolicStateVector(stdout)
  );
  const expected = canonicalNamedBasisNotation(docString);

  assert.equal(
    actual,
    expected,
    [
      "expected named-basis state vector to match",
      "expected:",
      expected,
      "actual:",
      actual,
    ].join("\n")
  );
}

function twoQubitInitialCols(state) {
  const cols = TWO_QUBIT_INITIAL_STATE_COLS.get(state);

  if (!cols) {
    throw new Error(`unsupported 2-qubit initial state: ${state}`);
  }

  return cols;
}

function pythonJson(script, args = []) {
  const output = execFileSync(PYTHON_SYMBOLIC, ["-c", script, ...args], {
    cwd: PROJECT_ROOT,
    env: {
      ...process.env,
      MPLCONFIGDIR,
    },
    encoding: "utf8",
  });
  return JSON.parse(output);
}

function assertPngSignature(actualPath, filePath) {
  const signature = fs.readFileSync(actualPath).subarray(0, 8);
  const pngSignature = Buffer.from([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
  ]);
  assert.deepEqual(
    signature,
    pngSignature,
    `expected file to be a PNG image: ${filePath}`
  );
}

function pngChunks(actualPath, filePath) {
  const png = fs.readFileSync(actualPath);
  assertPngSignature(actualPath, filePath);

  const chunks = [];
  let offset = 8;

  while (offset + 8 <= png.length) {
    const length = png.readUInt32BE(offset);
    const type = png.toString("ascii", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;

    assert.ok(
      dataEnd + 4 <= png.length,
      `expected complete PNG chunk ${type} in: ${filePath}`
    );

    chunks.push({ type, dataStart, length });
    offset = dataEnd + 4;

    if (type === "IEND") {
      break;
    }
  }

  return { png, chunks };
}

function apngMetadata(actualPath, filePath) {
  const { png, chunks } = pngChunks(actualPath, filePath);
  const animationControl = chunks.find((chunk) => chunk.type === "acTL");
  const frameChunks = chunks.filter((chunk) => chunk.type === "fcTL");

  return {
    animated: animationControl !== undefined,
    frameCount: animationControl
      ? png.readUInt32BE(animationControl.dataStart)
      : frameChunks.length,
  };
}

function pngMetadata(actualPath) {
  const script = `
from PIL import Image
import json
import sys

image = Image.open(sys.argv[1])
rgba = image.convert("RGBA")
alpha = rgba.getchannel("A")
transparent = alpha.getextrema()[0] < 255
print(json.dumps({
    "width": image.width,
    "height": image.height,
    "transparent": transparent
}))
`;
  return pythonJson(script, [actualPath]);
}

function imageIncludesColor(actualPath, hexColor) {
  const color = hexColor.replace(/^#/, "");
  const script = `
from PIL import Image
import json
import sys

image = Image.open(sys.argv[1]).convert("RGBA")
pixels = image.load()
width, height = image.size
target = tuple(int(sys.argv[2][index:index + 2], 16) for index in (0, 2, 4))
print(json.dumps(any(
    pixels[x, y][:3] == target and pixels[x, y][3] > 0
    for y in range(height)
    for x in range(width)
)))
`;
  return pythonJson(script, [actualPath, color]);
}

function circleNotationPhaseMetrics(real, imag) {
  const script = `
import importlib.util
import json
import math
import sys

import matplotlib.pyplot as plt

spec = importlib.util.spec_from_file_location("qni_circle_notation_render", sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

fig, ax = plt.subplots(figsize=(2, 2), dpi=module.DPI)
ax.set_axis_off()
ax.set_xlim(-2, 2)
ax.set_ylim(-2, 2)
ax.set_aspect("equal")

module.draw_basis_circle(
    ax,
    0.0,
    0.0,
    "|0>",
    complex(float(sys.argv[2]), float(sys.argv[3])),
    module.theme_config("light")
)

phase_lines = [
    line for line in ax.lines
    if len(line.get_xdata()) == 2 and len(line.get_ydata()) == 2
]
if phase_lines:
    line = phase_lines[0]
    xdata = list(line.get_xdata())
    ydata = list(line.get_ydata())
    needle_dx = xdata[1] - xdata[0]
    needle_dy = ydata[1] - ydata[0]
    needle_length = math.hypot(needle_dx, needle_dy)
    phase_visible = True
else:
    needle_dx = 0.0
    needle_dy = 0.0
    needle_length = 0.0
    phase_visible = False

center_dot_visible = any(
    line.get_marker() == "o" and len(line.get_xdata()) == 1 and len(line.get_ydata()) == 1
    for line in ax.lines
)

plt.close(fig)
print(json.dumps({
    "outer_radius": module.OUTER_RADIUS,
    "needle_dx": needle_dx,
    "needle_dy": needle_dy,
    "needle_length": needle_length,
    "phase_visible": phase_visible,
    "center_dot_visible": center_dot_visible
}))
`;
  const helperPath = path.join(
    PROJECT_ROOT,
    "libexec",
    "qni_circle_notation_render.py"
  );
  return pythonJson(script, [helperPath, String(real), String(imag)]);
}

function circleNotationOutlineMetrics() {
  const script = `
import importlib.util
import json
import sys

import matplotlib.pyplot as plt

spec = importlib.util.spec_from_file_location("qni_circle_notation_render", sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

fig, ax = plt.subplots(figsize=(2, 2), dpi=module.DPI)
ax.set_axis_off()
ax.set_xlim(-2, 2)
ax.set_ylim(-2, 2)
ax.set_aspect("equal")
fig.canvas.draw()

module.draw_basis_circle(
    ax,
    0.0,
    0.0,
    "|0>",
    complex(1.0, 0.0),
    module.theme_config("light")
)

outer = ax.patches[0]
linewidth_px = outer.get_linewidth() * fig.dpi / 72.0
origin = ax.transData.transform((0.0, 0.0))
unit_x = ax.transData.transform((1.0, 0.0))
pixels_per_data = unit_x[0] - origin[0]
half_linewidth_data = (linewidth_px / pixels_per_data) / 2.0

plt.close(fig)
print(json.dumps({
    "intended_radius": module.OUTER_RADIUS,
    "outline_radius": outer.get_radius(),
    "outline_inner_edge": outer.get_radius() - half_linewidth_data
}))
`;
  const helperPath = path.join(
    PROJECT_ROOT,
    "libexec",
    "qni_circle_notation_render.py"
  );
  return pythonJson(script, [helperPath]);
}

function blochLabelMetrics() {
  const script = `
import importlib.util
import json
import sys

spec = importlib.util.spec_from_file_location("qni_bloch_render", sys.argv[1])
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
print(json.dumps(module.label_metrics()))
`;
  const helperPath = path.join(PROJECT_ROOT, "libexec", "qni_bloch_render.py");
  return pythonJson(script, [helperPath]);
}

Given("作業ディレクトリに {string} を作る:", function (filePath, docString) {
  const actualPath = path.join(this.scenarioDir, filePath);

  fs.mkdirSync(path.dirname(actualPath), { recursive: true });
  fs.writeFileSync(actualPath, docStringContent(docString));
});

Given(
  "作業ディレクトリに solve 用の最小ベンチマークスイート {string} を作る",
  function (benchmarkDir) {
    writeMinimalSolveBenchmark(this.scenarioDir, benchmarkDir);
  }
);

Given(
  "作業ディレクトリに solve 用の2課題ベンチマークスイート {string} を作る",
  function (benchmarkDir) {
    writeTwoTaskSolveBenchmark(this.scenarioDir, benchmarkDir);
  }
);

function installFakePi(world, options = {}) {
  const binDir = path.join(world.scenarioDir, "fake-pi-bin");
  const configPath = path.join(world.scenarioDir, "fake-pi-config.json");
  const logPath = path.join(world.scenarioDir, "fake-pi-log.jsonl");
  fs.mkdirSync(binDir, { recursive: true });
  const existing = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf8"))
    : {};
  const config = {
    model: "fake-qni",
    available: true,
    content: '{"operations":[{"gate":"H","targets":[0]}]}',
    failFirst: false,
    failSecond: false,
    stopReason: "stop",
    errorMessage: null,
    badJsonl: false,
    omitOutput: false,
    exitAfter: 0,
    terminate: false,
    failVersion: false,
    responseModel: null,
    responseProvider: null,
    bridgeExtension: null,
    bridgeValidatesSettingSources: true,
    extraModels: [],
    ...existing,
    ...options,
  };
  fs.writeFileSync(configPath, JSON.stringify(config));
  const scriptPath = path.join(binDir, "pi");
  fs.writeFileSync(
    scriptPath,
    `#!/usr/bin/env node
const fs=require('node:fs');
const path=require('node:path');
const config=JSON.parse(fs.readFileSync(${JSON.stringify(configPath)},'utf8'));
const args=process.argv.slice(2);
const optionValue=(name)=>{const index=args.indexOf(name);return index<0?undefined:args[index+1]};
const extensions=args.flatMap((arg,index)=>arg==='-e'?[args[index+1]]:[]);
const readBridgeConfig=()=>{const file=path.join(process.cwd(),'.pi','claude-bridge.json');return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null};
const bridgeLoaded=()=>{
 if(!config.bridgeExtension||!args.includes('--no-extensions')||extensions.length!==1||extensions[0]!==config.bridgeExtension) return false;
 const sources=readBridgeConfig()?.provider?.settingSources;
 return !config.bridgeValidatesSettingSources||sources===undefined||(Array.isArray(sources)&&sources.every((source)=>['user','project','local'].includes(source)));
};
const modelRows=()=>{
 if(!config.bridgeExtension) return [...(config.available?[['fake-provider',config.model]]:[]),...config.extraModels];
 const [provider,...id]=config.model.split('/');
 return [...config.extraModels,...(bridgeLoaded()?[[provider,id.join('/')]]:[])];
};
if(args.includes('--version')){if(config.failVersion){fs.writeSync(2,'QNI_PRIVATE_DIAGNOSTIC_CANARY');process.exit(7)}console.log('9.9.9');process.exit(0)}
if(args.includes('--list-models')){
 const pattern=optionValue('--list-models');
 console.log('provider model context max-out thinking images');
 // Like Pi, a provider prefix filters providers exactly while the model id is a fuzzy search.
 const [patternProvider,patternModel]=pattern.includes('/')?[pattern.slice(0,pattern.indexOf('/')),pattern.slice(pattern.indexOf('/')+1)]:[undefined,pattern];
 for(const [provider,id] of modelRows()) if((patternProvider===undefined||patternProvider===provider)&&id.includes(patternModel)) console.log(provider+' '+id+' 1M 1K yes no');
 process.exit(0);
}
if(args[0]==='auth'&&args[1]==='check'){
 console.log(JSON.stringify({status:config.available?'ready':'missing',provider:'fake-provider'}));
 process.exit(config.available?0:1);
}
let calls=0;
if(fs.existsSync(${JSON.stringify(logPath)})) calls=fs.readFileSync(${JSON.stringify(logPath)},'utf8').trim().split(/\\n/u).filter(Boolean).length;
const settingsPath=path.join(process.cwd(),'.pi','settings.json');
const settings=fs.existsSync(settingsPath)?JSON.parse(fs.readFileSync(settingsPath,'utf8')):null;
const bridgeEnv=Object.fromEntries(['CLAUDE_CODE_MAX_RETRIES','CLAUDE_CODE_NO_MODEL_FALLBACK','CLAUDE_CODE_DISABLE_MODEL_ACCESS_FALLBACK','CLAUDE_CODE_DISABLE_NONSTREAMING_FALLBACK'].map(key=>[key,process.env[key]??null]));
fs.appendFileSync(${JSON.stringify(logPath)},JSON.stringify({args,cwd:process.cwd(),bridgeConfig:readBridgeConfig(),settings,bridgeEnv,entries:fs.readdirSync(process.cwd())})+'\\n');
if((config.failFirst&&calls===0)||(config.failSecond&&calls===1)){console.error('fake Pi failure');process.exit(1)}
if(config.badJsonl){console.log('invalid jsonl');process.exit(0)}
if(config.terminate){process.kill(process.pid,'SIGTERM')}
const responseProvider=config.responseProvider||(config.bridgeExtension?optionValue('--provider'):'fake-provider');
const responseModel=config.responseModel||(config.bridgeExtension?optionValue('--model'):config.model);
const message={role:'assistant',content:[{type:'thinking',thinking:'not saved'},{type:'text',text:config.content}],provider:responseProvider,model:responseModel,usage:{input:100,output:20,cacheRead:5,cacheWrite:0,totalTokens:125,cost:{input:0.00005,output:0.00007,cacheRead:0,cacheWrite:0,total:0.00012}},stopReason:config.stopReason,errorMessage:config.errorMessage,timestamp:Date.now()};
if(config.omitOutput)delete message.usage.output;
console.log(JSON.stringify({type:'session',version:3,id:'fake',timestamp:new Date().toISOString(),cwd:process.cwd()}));
console.log(JSON.stringify({type:'message_end',message}));
if(config.exitAfter){fs.writeSync(2,'QNI_PRIVATE_DIAGNOSTIC_CANARY'.repeat(4096));process.exit(config.exitAfter)}
`
  );
  fs.chmodSync(scriptPath, 0o755);
  world.fakePiConfigPath = configPath;
  world.fakePiLogPath = logPath;
  world.commandEnv = {
    ...(world.commandEnv || {}),
    PATH: `${binDir}${path.delimiter}${process.env.PATH || ""}`,
  };
}

Given("偽 Pi はモデル {string} を利用可能として報告する", function (model) {
  installFakePi(this, { model, available: true });
});

Given("偽 Pi はモデル {string} を利用不可として報告する", function (model) {
  installFakePi(this, { model, available: false });
});

Given("偽 Pi は次の最終回答を返す:", function (docString) {
  installFakePi(this, { content: docStringContent(docString) });
});

Given("偽 Pi は最終回答 {string} を返す", function (content) {
  installFakePi(this, { content });
});

Given("偽 Pi は1回目の課題呼び出しだけ失敗する", function () {
  installFakePi(this, { failFirst: true });
});

Given("偽 Pi は2回目の課題呼び出しだけ失敗する", function () {
  installFakePi(this, { failSecond: true });
});

Given("偽 Pi は不正な JSONL を返す", function () {
  installFakePi(this, { badJsonl: true });
});

Given(
  "偽 Pi は停止理由 {string} とエラー {string} を返す",
  function (stopReason, errorMessage) {
    installFakePi(this, { stopReason, errorMessage });
  }
);

Given("偽 Pi は出力トークン数を報告しない", function () {
  installFakePi(this, { omitOutput: true });
});

Given("偽 Pi は最終応答を返して終了コード {int} で終了する", function (code) {
  installFakePi(this, { exitAfter: code });
});

Given("偽 Pi は版確認で終了コード 7 を返す", function () {
  installFakePi(this, { failVersion: true });
});

Given("偽 Pi は自分に SIGTERM を送る", function () {
  installFakePi(this, { terminate: true });
});

Given("偽 Pi は応答モデル {string} を返す", function (model) {
  installFakePi(this, { responseModel: model });
});

Given(
  "偽 Pi は Claude Bridge 拡張機能 {string} でモデル {string} を提供する",
  function (extension, model) {
    const extensionPath = path.join(this.scenarioDir, extension);
    fs.mkdirSync(path.dirname(extensionPath), { recursive: true });
    fs.writeFileSync(extensionPath, "export default function () {}\n");
    installFakePi(this, {
      bridgeExtension: fs.realpathSync(extensionPath),
      model,
    });
  }
);

Given(
  "偽 Pi はプロバイダー {string} のモデル {string} も提供する",
  function (provider, model) {
    const config = JSON.parse(fs.readFileSync(this.fakePiConfigPath, "utf8"));
    installFakePi(this, {
      extraModels: [...config.extraModels, [provider, model]],
    });
  }
);

Given("偽 Pi は応答プロバイダー {string} を返す", function (provider) {
  installFakePi(this, { responseProvider: provider });
});

Given("偽 Pi の Claude Bridge は settingSources を検証しない", function () {
  installFakePi(this, { bridgeValidatesSettingSources: false });
});

Given(
  "作業ディレクトリに採点状態 {string} の Quantum Katas 提出物群 {string} を作る",
  function (status, submissionsDir) {
    writeQuantumKatasSubmissions(this.scenarioDir, status, submissionsDir);
  }
);

Given(/^空の 1 (?:qubit |量子ビット)回路がある$/, function () {
  writeCircuitJson(this.scenarioDir, {
    qubits: 1,
    cols: [[1]],
  });
});

Given(/^空の 2 (?:qubit |量子ビット)回路がある$/, function () {
  writeCircuitJson(this.scenarioDir, {
    qubits: 2,
    cols: [[1, 1]],
  });
});

Given(
  /^2 (?:qubit |量子ビット)の初期状態が "([^"]*)" である$/,
  function (state) {
    writeCircuitJson(this.scenarioDir, {
      qubits: 2,
      cols: twoQubitInitialCols(state),
    });
  }
);

Given("初期状態ベクトルは:", function (docString) {
  writeInitialStateVector(this.scenarioDir, docStringContent(docString));
});

Given(/^空の 3 (?:qubit 回路|量子ビット回路)がある$/, function () {
  writeCircuitJson(this.scenarioDir, {
    qubits: 3,
    cols: [[1, 1, 1]],
  });
});

Given(/^空の (16|31) 量子ビット回路がある$/, function (width) {
  const qubits = Number(width);
  writeCircuitJson(this.scenarioDir, {
    qubits,
    cols: [Array(qubits).fill(1)],
  });
});

Given("1項の記号出力上限を超える巨大な回路がある", function () {
  writeCircuitJson(this.scenarioDir, {
    qubits: 1_000_000_000,
    cols: [],
  });
});

Given("全量子ビットに H がある 17 量子ビット回路がある", function () {
  const qubits = 17;
  writeCircuitJson(this.scenarioDir, {
    qubits,
    cols: Array.from({ length: qubits }, (_, target) =>
      Array.from({ length: qubits }, (_, qubit) => (qubit === target ? "H" : 1))
    ),
  });
});

Given("厳密値の非ゼロ項上限を超える 30 量子ビット回路がある", function () {
  const qubits = 30;
  writeCircuitJson(this.scenarioDir, {
    qubits,
    cols: Array.from({ length: 17 }, (_, target) =>
      Array.from({ length: qubits }, (_, qubit) => (qubit === target ? "H" : 1))
    ),
  });
});

Given("リポジトリの qni コマンド列 {string} を実行", async function (filePath) {
  const commands = fs
    .readFileSync(projectFilePath(filePath), "utf8")
    .split("\n")
    .filter((line) => line.trim() !== "");

  for (const command of commands) {
    this.lastCommand = await runQniCommand(
      this.scenarioDir,
      command,
      this.commandEnv
    );
    assert.equal(
      this.lastCommand.code,
      0,
      commandFailureMessage(this.lastCommand)
    );
  }
});

When("{string} を実行", async function (command) {
  this.lastCommandText = command;
  this.lastCommand = await runQniCommand(
    this.scenarioDir,
    command,
    this.commandEnv
  );
});

When("{string} を記号実行環境なしで実行", async function (command) {
  this.lastCommandText = command;
  this.lastCommand = await runNodeDispatcherWithoutSymbolicRuntime(
    this.scenarioDir,
    command
  );
});

When("{string} を2回正常に実行", async function (command) {
  this.repeatedCommandResults = [
    await runQniCommand(this.scenarioDir, command, this.commandEnv),
    await runQniCommand(this.scenarioDir, command, this.commandEnv),
  ];
  this.repeatedCommandResults.forEach((result, index) => {
    if (result.code !== 0) {
      throw new Error(
        `expected repeated command #${index + 1} to succeed\n${commandFailureMessage(result)}`
      );
    }
  });
});

Given("標準出力を {string} として受け取った", function (stdout) {
  this.lastCommand = { code: 0, signal: null, stderr: "", stdout };
});

When("Node dispatcher で {string} を実行", async function (command) {
  this.lastCommand = await runNodeDispatcherCommand(
    this.scenarioDir,
    command,
    this.commandEnv
  );
});

Given("次の circuit.json がある:", function (docString) {
  fs.writeFileSync(
    path.join(this.scenarioDir, "circuit.json"),
    `${JSON.stringify(JSON.parse(docStringContent(docString)), null, 2)}\n`
  );
});

Given("次の回路図がある:", function (docString) {
  writeAsciiCircuitJson(this.scenarioDir, docStringContent(docString));
});

When("次の回路図を読み込もうとする:", function (docString) {
  this.lastAsciiParse = parseAsciiCircuit(docStringContent(docString));
});

When("次の回路図を適用:", function (docString) {
  appendAsciiCircuitJson(this.scenarioDir, docStringContent(docString));
});

When("次の回路を適用:", function (docString) {
  appendAsciiCircuitJson(this.scenarioDir, docStringContent(docString));
});

Given("{string} は存在しない", function (filePath) {
  const actualPath = path.join(this.scenarioDir, filePath);

  assert.equal(
    fs.existsSync(actualPath),
    false,
    `expected file not to exist: ${filePath}`
  );
});

Given("環境変数 {string} を {string} に設定する", function (name, value) {
  this.commandEnv ||= {};
  this.commandEnv[name] = value;
});

Given("slug {string} の保存先候補に既存の研究試行がある", function (slug) {
  const runsDir = researchRunsDir(this.scenarioDir);
  const baseTimeMs = Math.floor(Date.now() / 1000) * 1000;

  fs.mkdirSync(runsDir, { recursive: true });
  for (let offsetSeconds = -5; offsetSeconds <= 120; offsetSeconds += 1) {
    const trialId = researchTrialIdAt(baseTimeMs + offsetSeconds * 1000, slug);
    const trialDir = path.join(runsDir, trialId);

    fs.mkdirSync(trialDir, { recursive: true });
    fs.writeFileSync(
      path.join(trialDir, "trial.md"),
      `existing trial: ${trialId}\n`
    );
  }

  this.researchTrialDirsBeforeCommand = researchTrialDirs(this.scenarioDir);
});

Given("有効な研究試行 {string} を研究ログに保存済み", function (id) {
  writeResearchReportTrial(this.scenarioDir, id);
});

Given(
  "score を持つ有効な研究試行 {string} を研究ログに保存済み",
  function (id) {
    writeResearchReportTrial(this.scenarioDir, id, { includeScore: true });
  }
);

Given(
  "cost 指標を持つ有効な研究試行 {string} を研究ログに保存済み:",
  function (id, docString) {
    writeResearchPlotTrial(
      this.scenarioDir,
      id,
      JSON.parse(docStringContent(docString))
    );
  }
);

Given("cost 指標が不正な研究試行 {string} を研究ログに保存済み", function (id) {
  writeResearchPlotTrial(this.scenarioDir, id, {
    collaborator: "missing-cost-model",
    benchmark: "benchmarks/quantum-katas",
    status: "passed",
    score: { passed: 1, total: 1, percent: 100, source: "result.json" },
    tokens: {
      inputTokens: 1,
      outputTokens: 1,
      totalTokens: 2,
      source: "provider_usage",
    },
    cost: {},
  });
});

Given(
  "比較に必要な結果が不正な研究試行 {string} を研究ログに保存済み",
  function (id) {
    writeResearchCompareInvalidResultDetailsTrial(this.scenarioDir, id);
  }
);

Given("研究ログの現在の内容を記録する", function () {
  this.researchRunsSnapshot = snapshotResearchRuns(this.scenarioDir);
});

Given("無効な研究試行候補 {string} を研究ログに保存済み", function (id) {
  writeResearchReportTrial(this.scenarioDir, id);
});

When("{string} を TTY で実行", async function (command) {
  this.lastCommand = await runQniCommandInTty(
    this.scenarioDir,
    command,
    this.commandEnv
  );
});

When("研究試行レポート reader で研究試行を読み取る", function () {
  this.lastResearchTrials = readResearchReportTrials(this.scenarioDir);
});

Then("コマンドは成功", function () {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );
});

Then("コマンドは失敗", function () {
  assert.notEqual(
    this.lastCommand.code,
    0,
    commandSuccessMessage(this.lastCommand)
  );
});

Then("終了コードは {int}", function (expectedCode) {
  assert.equal(
    this.lastCommand.code,
    expectedCode,
    [
      `expected exit status: ${expectedCode}`,
      `actual exit status: ${this.lastCommand.code}`,
      "stdout:",
      this.lastCommand.stdout,
      "stderr:",
      this.lastCommand.stderr,
    ].join("\n")
  );
});

Then("標準出力は空", function () {
  assert.equal(this.lastCommand.stdout, "");
});

Then("量子ビット {int} の2回の測定値は異なる", function (qubit) {
  const values = this.lastCommand.stdout
    .trim()
    .split("\n")
    .map((line) => new RegExp(`^q${qubit}=([01])$`, "u").exec(line)?.[1])
    .filter((value) => value !== undefined);

  assert.equal(
    values.length,
    2,
    `expected exactly two q${qubit} measurement values`
  );
  assert.notEqual(
    values[0],
    values[1],
    `expected q${qubit} measurement values to differ`
  );
});

Then("状態ベクトルは:", async function (docString) {
  const result = await runQniCommand(this.scenarioDir, "qni run --symbolic");

  assert.equal(result.code, 0, commandFailureMessage(result));
  assertSymbolicStateMatches(result.stdout, docStringContent(docString));
});

Then("計算基底での状態ベクトルは:", async function (docString) {
  const result = await runQniCommand(this.scenarioDir, "qni run --symbolic");

  assert.equal(result.code, 0, commandFailureMessage(result));
  assertSymbolicStateMatches(result.stdout, docStringContent(docString));
});

Then("|+>, |-> 基底での状態ベクトルは:", async function (docString) {
  const result = await runQniCommand(
    this.scenarioDir,
    "qni run --symbolic --basis x"
  );

  assert.equal(result.code, 0, commandFailureMessage(result));
  assertNamedBasisStateMatches(result.stdout, docStringContent(docString));
});

Then("|+i>, |-i> 基底での状態ベクトルは:", async function (docString) {
  const result = await runQniCommand(
    this.scenarioDir,
    "qni run --symbolic --basis y"
  );

  assert.equal(result.code, 0, commandFailureMessage(result));
  assertNamedBasisStateMatches(result.stdout, docStringContent(docString));
});

Then("Bell 基底での状態ベクトルは:", async function (docString) {
  const result = await runQniCommand(
    this.scenarioDir,
    "qni run --symbolic --basis bell"
  );

  assert.equal(result.code, 0, commandFailureMessage(result));
  assertNamedBasisStateMatches(result.stdout, docStringContent(docString));
});

Then("標準出力に次を含む:", function (docString) {
  const expected = docStringContent(docString);

  assert.ok(
    this.lastCommand.stdout.includes(expected),
    [
      "expected stdout to include",
      "expected:",
      expected,
      "actual:",
      this.lastCommand.stdout,
    ].join("\n")
  );
});

Then("標準エラーに次を含む:", function (docString) {
  const expected = docStringContent(docString);

  assert.ok(
    this.lastCommand.stderr.includes(expected),
    [
      "expected stderr to include",
      "expected:",
      expected,
      "actual:",
      this.lastCommand.stderr,
    ].join("\n")
  );
});

Then("標準出力に次を含まない:", function (docString) {
  const unexpected = docStringContent(docString);

  assert.ok(
    !this.lastCommand.stdout.includes(unexpected),
    [
      "expected stdout not to include",
      "unexpected:",
      unexpected,
      "actual:",
      this.lastCommand.stdout,
    ].join("\n")
  );
});

Then("標準出力は Kitty graphics escape sequence を含む", function () {
  assert.ok(
    this.lastCommand.stdout.includes("\u001b_G"),
    [
      "expected stdout to include Kitty graphics escape sequence",
      `actual: ${JSON.stringify(this.lastCommand.stdout)}`,
    ].join("\n")
  );
});

Then(
  "標準出力は {int} 個以上の Kitty graphics escape sequence を含む",
  function (minimumCount) {
    const actualCount = [...this.lastCommand.stdout.matchAll(/\u001b_G/gu)]
      .length;

    assert.ok(
      actualCount >= minimumCount,
      [
        `expected stdout to include at least ${minimumCount} Kitty graphics escape sequences`,
        `actual: ${actualCount}`,
      ].join("\n")
    );
  }
);

Then("{string} の内容:", function (filePath, docString) {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );

  const actualPath = path.join(this.scenarioDir, filePath);
  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);

  const actual = JSON.parse(fs.readFileSync(actualPath, "utf8"));
  const expected = JSON.parse(docStringContent(docString));
  assert.deepEqual(actual, expected);
});

Then("{string} の JSON 内容:", function (filePath, docString) {
  const actualPath = path.join(this.scenarioDir, filePath);
  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);

  const actual = JSON.parse(fs.readFileSync(actualPath, "utf8"));
  const expected = JSON.parse(docStringContent(docString));
  assert.deepEqual(actual, expected);
});

Then("回路図:", function (docString) {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );

  assert.equal(
    normalizeMultilineText(this.lastCommand.stdout),
    normalizeMultilineText(docStringContent(docString))
  );
});

Then("標準出力:", function (docString) {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );

  assert.equal(
    normalizeMultilineText(this.lastCommand.stdout),
    normalizeMultilineText(docStringContent(docString))
  );
});

Then("2回の標準出力は一致する", function () {
  if (
    !Array.isArray(this.repeatedCommandResults) ||
    this.repeatedCommandResults.length !== 2
  ) {
    throw new Error("expected exactly two repeated command results");
  }
  assert.equal(
    this.repeatedCommandResults[1].stdout,
    this.repeatedCommandResults[0].stdout
  );
});

Then("expect の標準出力の seed は符号なし32ビット整数", function () {
  const match = /^shots=\d+ seed=(\d+) settings=/mu.exec(
    this.lastCommand.stdout
  );
  assert.notEqual(
    match,
    null,
    `unexpected expect summary: ${this.lastCommand.stdout}`
  );
  const seed = Number(match[1]);

  assert.ok(Number.isInteger(seed) && seed >= 0 && seed <= 0xffffffff);
});

Then("生成された seed で expect の標準出力全体を再現できる", async function () {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );
  const originalStdout = this.lastCommand.stdout;
  const match = /^shots=\d+ seed=(\d+) settings=/mu.exec(originalStdout);
  assert.notEqual(match, null, `unexpected expect summary: ${originalStdout}`);
  assert.equal(
    typeof this.lastCommandText,
    "string",
    "expected the original expect command"
  );

  const replay = await runQniCommand(
    this.scenarioDir,
    `${this.lastCommandText} --seed ${match[1]}`,
    this.commandEnv
  );
  assert.equal(replay.code, 0, commandFailureMessage(replay));
  assert.equal(replay.stdout, originalStdout);
});

Then("標準出力の shots は {int}", function (expectedShots) {
  const match = /^shots=(\d+) /mu.exec(this.lastCommand.stdout);
  assert.notEqual(
    match,
    null,
    `unexpected measurement summary: ${this.lastCommand.stdout}`
  );
  const shots = Number(match[1]);

  assert.equal(shots, expectedShots);
});

Then("標準出力の seed は {int}", function (expectedSeed) {
  const match = / seed=(\d+)$/mu.exec(this.lastCommand.stdout);
  assert.notEqual(
    match,
    null,
    `unexpected measurement summary: ${this.lastCommand.stdout}`
  );
  const seed = Number(match[1]);

  assert.equal(seed, expectedSeed);
});

Then("標準出力の seed は符号なし32ビット整数", function () {
  const match = / seed=(\d+)$/mu.exec(this.lastCommand.stdout);
  assert.notEqual(
    match,
    null,
    `unexpected measurement summary: ${this.lastCommand.stdout}`
  );
  const seed = Number(match[1]);

  assert.ok(Number.isInteger(seed) && seed >= 0 && seed <= 0xffffffff);
});

Then("標準出力の表:", function (docString) {
  const table = normalizeMultilineText(this.lastCommand.stdout)
    .split("\n")
    .slice(1)
    .join("\n");

  assert.equal(table, normalizeMultilineText(docStringContent(docString)));
});

Then("生成したシード値を指定すると通常の標準出力が一致する", async function () {
  const originalStdout = this.lastCommand.stdout;
  const match = /^shots=(\d+) seed=(\d+)$/mu.exec(originalStdout);
  assert.notEqual(
    match,
    null,
    `unexpected measurement summary: ${originalStdout}`
  );
  const replay = await runQniCommand(
    this.scenarioDir,
    `qni run --shots ${match[1]} --seed ${match[2]}`,
    this.commandEnv
  );

  assert.equal(replay.stdout, originalStdout);
});

Then("JSON 出力の shots は {int}", function (expectedShots) {
  assert.equal(JSON.parse(this.lastCommand.stdout).shots, expectedShots);
});

Then("JSON 出力の seed は {int}", function (expectedSeed) {
  assert.equal(JSON.parse(this.lastCommand.stdout).seed, expectedSeed);
});

Then("JSON 出力の seed は符号なし32ビット整数", function () {
  const seed = JSON.parse(this.lastCommand.stdout).seed;

  assert.ok(Number.isInteger(seed) && seed >= 0 && seed <= 0xffffffff);
});

Then("JSON 出力の測定分布:", function (docString) {
  const { classicalBits, results } = JSON.parse(this.lastCommand.stdout);

  assert.deepEqual(
    { classicalBits, results },
    JSON.parse(docStringContent(docString))
  );
});

Then(
  "生成したシード値を指定すると JSON の標準出力が一致する",
  async function () {
    const originalStdout = this.lastCommand.stdout;
    const output = JSON.parse(originalStdout);
    const replay = await runQniCommand(
      this.scenarioDir,
      `qni run --shots ${output.shots} --seed ${output.seed} --json`,
      this.commandEnv
    );

    assert.equal(replay.stdout, originalStdout);
  }
);

Then("標準出力の内容:", function (docString) {
  assert.equal(
    normalizeMultilineText(this.lastCommand.stdout),
    normalizeMultilineText(docStringContent(docString))
  );
});

Then("標準出力は次の JSON と一致する:", function (docString) {
  const actual = JSON.parse(this.lastCommand.stdout);
  const expected = JSON.parse(docStringContent(docString));

  assert.deepStrictEqual(actual, expected);
});

Then("標準エラー:", function (docString) {
  assert.equal(
    normalizeMultilineText(this.lastCommand.stderr),
    normalizeMultilineText(docStringContent(docString))
  );
});

Then("標準エラーは {string} の1行だけ", function (expected) {
  assert.equal(this.lastCommand.stderr, `${expected}\n`);
});

Then("標準エラーは次の1行だけ:", function (docString) {
  assert.equal(this.lastCommand.stderr, `${docStringContent(docString)}\n`);
});

Then("読み込みは成功", function () {
  assert.equal(this.lastAsciiParse.ok, true, this.lastAsciiParse.error);
});

Then("リポジトリファイル {string} は存在する", function (filePath) {
  assert.ok(
    fs.existsSync(projectFilePath(filePath)),
    `expected repository file to exist: ${filePath}`
  );
});

Then("Quantum Katas 課題はすべて available_gates を持つ", function () {
  assertQuantumKatasTaskFailures(({ frontmatter, relativePath }) => {
    const availableGates = frontmatter.available_gates;

    if (!Array.isArray(availableGates) || availableGates.length === 0) {
      return [`${relativePath}: available_gates must list at least one gate`];
    }

    return availableGates.flatMap((gate, index) =>
      typeof gate === "string" && gate.trim().length > 0
        ? []
        : [
            `${relativePath}: available_gates[${index}] must be a non-empty string`,
          ]
    );
  });
});

Then("Quantum Katas 課題本文は qni-cli 固有表現を含まない", function () {
  const forbiddenTerms = [
    "qni",
    ".qni",
    "qni add",
    "allowed_commands",
    "setup_commands",
  ];

  assertQuantumKatasTaskFailures(({ body, relativePath }) =>
    forbiddenTerms.flatMap((term) =>
      body.includes(term) ? [`${relativePath}: body contains ${term}`] : []
    )
  );
});

Then(
  "UTC秒精度タイムスタンプと slug {string} の研究試行ディレクトリが作られる",
  function (slug) {
    const trialDir = singleResearchTrialDir(this.scenarioDir);
    const trialId = path.basename(trialDir);

    assert.match(
      trialId,
      new RegExp(`^\\d{4}-\\d{2}-\\d{2}T\\d{6}Z-${slug}$`, "u")
    );
  }
);

Then("研究試行ファイル {string} が作られる", function (filePath) {
  const actualPath = researchTrialPath(this.scenarioDir, filePath);

  assert.ok(
    fs.statSync(actualPath).isFile(),
    `expected research trial file to exist: ${filePath}`
  );
});

Then("研究試行ディレクトリは作られない", function () {
  assert.deepEqual(researchTrialDirs(this.scenarioDir), []);
});

Then("研究試行ディレクトリ一覧は変わらない", function () {
  assert.deepEqual(
    researchTrialDirs(this.scenarioDir),
    this.researchTrialDirsBeforeCommand
  );
});

Then("研究試行ディレクトリ {string} が作られる", function (filePath) {
  const actualPath = researchTrialPath(this.scenarioDir, filePath);

  assert.ok(
    fs.statSync(actualPath).isDirectory(),
    `expected research trial directory to exist: ${filePath}`
  );
});

Then("研究試行ファイル {string} は {string} を含む", function (filePath, text) {
  const actualPath = researchTrialPath(this.scenarioDir, filePath);
  const actual = fs.readFileSync(actualPath, "utf8");

  assert.ok(
    actual.includes(text),
    [
      "expected research trial file to include text",
      `file: ${filePath}`,
      `expected: ${text}`,
    ].join("\n")
  );
});

Then(
  "研究試行ファイル {string} は次をすべて含む:",
  function (filePath, docString) {
    const actualPath = researchTrialPath(this.scenarioDir, filePath);
    const actual = fs.readFileSync(actualPath, "utf8");
    const expectedItems = docStringContent(docString)
      .split(/\r?\n/u)
      .filter((line) => line.length > 0);

    for (const expected of expectedItems) {
      assert.ok(
        actual.includes(expected),
        [
          "expected research trial file to include text",
          `file: ${filePath}`,
          `expected: ${expected}`,
          "actual:",
          actual,
        ].join("\n")
      );
    }
  }
);

function fakePiTaskCalls(world) {
  return fs
    .readFileSync(world.fakePiLogPath, "utf8")
    .trim()
    .split(/\r?\n/u)
    .filter(Boolean)
    .map(JSON.parse);
}

function partialSolveDirectory(world) {
  const match = /^Partial research solve artifacts: (.+)$/mu.exec(
    world.lastCommand.stderr
  );
  assert.ok(match, world.lastCommand.stderr);
  const directory = match[1];
  assert.equal(path.dirname(directory), fs.realpathSync(os.tmpdir()));
  assert.ok(path.basename(directory).startsWith("qni-research-solve-"));
  return directory;
}

Then("偽 Pi の課題呼び出し回数は {int}", function (count) {
  assert.equal(fakePiTaskCalls(this).length, count);
});

Then("偽 Pi の課題呼び出しは安全な実行設定だけを承認する", function () {
  const [record] = fakePiTaskCalls(this);
  assert.ok(record.args.includes("--approve"));
  assert.ok(record.args.includes("--offline"));
  assert.notEqual(record.cwd, this.scenarioDir);
  assert.deepEqual(record.entries, [".pi"]);
  assert.deepEqual(record.settings, {
    retry: { enabled: false, provider: { maxRetries: 0 } },
    transport: "sse",
    cacheWarming: "off",
    compaction: { enabled: false },
  });
});

Then(
  "偽 Pi の課題呼び出しは Claude Code の再試行と代替モデルを無効にする",
  function () {
    assert.deepEqual(fakePiTaskCalls(this)[0].bridgeEnv, {
      CLAUDE_CODE_MAX_RETRIES: "0",
      CLAUDE_CODE_NO_MODEL_FALLBACK: "1",
      CLAUDE_CODE_DISABLE_MODEL_ACCESS_FALLBACK: "1",
      CLAUDE_CODE_DISABLE_NONSTREAMING_FALLBACK: "1",
    });
  }
);

Then("部分記録の最初の呼び出しは次の部分 JSON を含む:", function (docString) {
  const directory = partialSolveDirectory(this);
  const calls = JSON.parse(
    fs.readFileSync(path.join(directory, "calls.json"), "utf8")
  );
  assert.equal(calls.calls.length, 1);
  assert.equal(fakePiTaskCalls(this).length, 1);
  assert.equal(
    fs.existsSync(path.join(this.scenarioDir, "research", "runs")),
    false
  );
  assertJsonContains(calls.calls[0], JSON.parse(docStringContent(docString)));
});

Then(
  "Pi の非ゼロ終了の診断は標準エラーに漏れず非公開で保持される",
  function () {
    const directory = partialSolveDirectory(this);
    const calls = JSON.parse(
      fs.readFileSync(path.join(directory, "calls.json"), "utf8")
    );
    const file = path.join(directory, calls.calls[0].diagnostic);
    const diagnostic = JSON.parse(fs.readFileSync(file, "utf8"));
    assert.equal(diagnostic.exitCode, 7);
    assert.ok(diagnostic.stderr.includes("QNI_PRIVATE_DIAGNOSTIC_CANARY"));
    assert.ok(Buffer.byteLength(diagnostic.stderr) <= 65536);
    assert.equal(fs.statSync(file).mode & 0o777, 0o600);
    assert.equal(
      this.lastCommand.stderr.includes("QNI_PRIVATE_DIAGNOSTIC_CANARY"),
      false
    );
  }
);

Then("Pi の準備確認の診断は標準エラーに漏れず非公開で保持される", function () {
  const match = /^Pi preflight failed; private diagnostic: (.+)$/mu.exec(
    this.lastCommand.stderr
  );
  assert.ok(match, this.lastCommand.stderr);
  const directory = path.dirname(match[1]);
  assert.equal(path.dirname(directory), fs.realpathSync(os.tmpdir()));
  assert.ok(path.basename(directory).startsWith("qni-pi-preflight-error-"));
  this.tempDirs ||= [];
  this.tempDirs.push(directory);
  const diagnostic = JSON.parse(fs.readFileSync(match[1], "utf8"));
  assert.equal(diagnostic.exitCode, 7);
  assert.ok(diagnostic.stderr.includes("QNI_PRIVATE_DIAGNOSTIC_CANARY"));
  assert.equal(fs.statSync(match[1]).mode & 0o777, 0o600);
  assert.equal(
    this.lastCommand.stderr.includes("QNI_PRIVATE_DIAGNOSTIC_CANARY"),
    false
  );
});

Then("部分記録の最初の呼び出しエラーは {string}", function (expected) {
  const calls = JSON.parse(
    fs.readFileSync(
      path.join(partialSolveDirectory(this), "calls.json"),
      "utf8"
    )
  );
  assert.equal(calls.calls[0].error, expected);
});

Then("部分記録は成功した1課題と実行エラーの1課題を保持する", function () {
  const directory = partialSolveDirectory(this);
  const calls = JSON.parse(
    fs.readFileSync(path.join(directory, "calls.json"), "utf8")
  );
  assert.deepEqual(
    calls.calls.map((call) => call.responseValidation.status),
    ["valid", "error"]
  );
  assert.equal(
    fs.existsSync(path.join(directory, calls.calls[0].prompt)),
    true
  );
  assert.equal(
    fs.existsSync(path.join(directory, calls.calls[0].response)),
    true
  );
  assert.equal(
    fs.existsSync(path.join(directory, calls.calls[0].submission)),
    true
  );
  assert.equal(fs.existsSync(path.join(directory, "result.json")), false);
});

Then(
  "偽 Pi の課題呼び出しは Claude Bridge 拡張機能 {string} とプロバイダー {string} のモデル {string} を指定する",
  function (extension, provider, model) {
    const records = fakePiTaskCalls(this);
    assert.equal(records.length, 1);
    const args = records[0].args;
    const valueAfter = (name) => args[args.indexOf(name) + 1];
    assert.deepEqual(
      {
        extensions: args.flatMap((arg, index) =>
          arg === "-e" ? [args[index + 1]] : []
        ),
        provider: valueAfter("--provider"),
        model: valueAfter("--model"),
      },
      {
        extensions: [fs.realpathSync(path.join(this.scenarioDir, extension))],
        provider,
        model,
      }
    );
  }
);

Then(
  "偽 Pi の課題呼び出しは拡張機能を読み込まずにプロバイダー {string} のモデル {string} を指定する",
  function (provider, model) {
    const records = fakePiTaskCalls(this);
    assert.equal(records.length, 1);
    const args = records[0].args;
    const valueAfter = (name) => args[args.indexOf(name) + 1];
    assert.deepEqual(
      {
        noExtensions: args.includes("--no-extensions"),
        extensions: args.filter((arg) => arg === "-e").length,
        provider: valueAfter("--provider"),
        model: valueAfter("--model"),
      },
      { noExtensions: true, extensions: 0, provider, model }
    );
  }
);

Then(
  "偽 Pi の課題呼び出しは Claude Bridge の隔離オプションをすべて含む",
  function () {
    const records = fakePiTaskCalls(this);
    assert.equal(records.length, 1);
    const args = records[0].args;
    for (const option of [
      "--mode",
      "json",
      "--thinking",
      "high",
      "--no-session",
      "--no-tools",
      "--no-context-files",
      "--no-skills",
      "--no-extensions",
      "--no-prompt-templates",
      "--system-prompt",
    ]) {
      assert.ok(args.includes(option), `missing Pi option: ${option}`);
    }
    assert.notEqual(records[0].cwd, this.scenarioDir);
    assert.equal(fs.existsSync(records[0].cwd), false);
  }
);

Then(
  "偽 Pi の課題呼び出し時の Claude Bridge 設定は次の JSON と等しい:",
  function (docString) {
    const records = fakePiTaskCalls(this);
    assert.equal(records.length, 1);
    assert.deepEqual(
      records[0].bridgeConfig,
      JSON.parse(docStringContent(docString))
    );
  }
);

Then("偽 Pi の課題呼び出しは隔離オプションをすべて含む", function () {
  const records = fs
    .readFileSync(this.fakePiLogPath, "utf8")
    .trim()
    .split(/\r?\n/u)
    .filter(Boolean)
    .map(JSON.parse);
  assert.equal(records.length, 1);
  const args = records[0].args;
  for (const option of [
    "--mode",
    "json",
    "--model",
    "fake-qni",
    "--thinking",
    "max",
    "--no-session",
    "--no-tools",
    "--no-context-files",
    "--no-skills",
    "--no-extensions",
    "--no-prompt-templates",
    "--system-prompt",
  ]) {
    assert.ok(args.includes(option), `missing Pi option: ${option}`);
  }
  assert.notEqual(records[0].cwd, this.scenarioDir);
  assert.equal(fs.existsSync(records[0].cwd), false);
});

Then(
  "研究試行ファイル {string} は次をすべて含まない:",
  function (filePath, docString) {
    const actualPath = researchTrialPath(this.scenarioDir, filePath);
    const actual = fs.readFileSync(actualPath, "utf8");
    const unexpectedItems = docStringContent(docString)
      .split(/\r?\n/u)
      .filter((line) => line.length > 0);

    for (const unexpected of unexpectedItems) {
      assert.ok(
        !actual.includes(unexpected),
        [
          "expected research trial file not to include text",
          `file: ${filePath}`,
          `unexpected: ${unexpected}`,
          "actual:",
          actual,
        ].join("\n")
      );
    }
  }
);

Then("研究試行ファイル {string} の内容は:", function (filePath, docString) {
  const actualPath = researchTrialPath(this.scenarioDir, filePath);
  const actual = fs.readFileSync(actualPath, "utf8");

  assert.equal(actual, docStringContent(docString));
});

Then("研究試行ファイル群は {string} を含まない", function (text) {
  const trialDir = singleResearchTrialDir(this.scenarioDir);
  const matchingFiles = filesUnder(trialDir).filter((filePath) =>
    fs.readFileSync(filePath, "utf8").includes(text)
  );

  assert.deepEqual(
    matchingFiles.map((filePath) => path.relative(trialDir, filePath)).sort(),
    []
  );
});

Then(
  "研究試行 JSON ファイル {string} は次の部分 JSON を含む:",
  function (filePath, docString) {
    const actualPath = researchTrialPath(this.scenarioDir, filePath);
    const actual = JSON.parse(fs.readFileSync(actualPath, "utf8"));
    const expected = JSON.parse(docStringContent(docString));

    assertJsonContains(actual, expected);
  }
);

Then("研究試行の calls 件数は {int}", function (expectedTotal) {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );
  const trialDir = singleResearchTrialDir(this.scenarioDir);
  const calls = JSON.parse(
    fs.readFileSync(path.join(trialDir, "calls.json"), "utf8")
  );

  assert.equal(calls.calls.length, expectedTotal);
});

Then("研究試行の score 分母は {int}", function (expectedTotal) {
  assert.equal(
    this.lastCommand.code,
    0,
    commandFailureMessage(this.lastCommand)
  );
  const trialDir = singleResearchTrialDir(this.scenarioDir);
  const metadata = JSON.parse(
    fs.readFileSync(path.join(trialDir, "metadata.json"), "utf8")
  );

  assert.equal(metadata.score.total, expectedTotal);
});

Then(
  "研究試行 JSON ファイル {string} の {string} は {string}",
  function (filePath, key, value) {
    const actualPath = researchTrialPath(this.scenarioDir, filePath);
    const actual = JSON.parse(fs.readFileSync(actualPath, "utf8"));

    assert.equal(actual[key], value);
  }
);

Then(
  "研究試行 JSON ファイル {string} の {string} は次の JSON と一致する:",
  function (filePath, key, docString) {
    const actualPath = researchTrialPath(this.scenarioDir, filePath);
    const actual = JSON.parse(fs.readFileSync(actualPath, "utf8"));
    const expected = JSON.parse(docStringContent(docString));

    assert.deepStrictEqual(actual[key], expected);
  }
);

Then(
  "研究試行 {string} のメタデータ JSON は {string} を含まない",
  function (id, key) {
    const actualPath = path.join(
      researchRunsDir(this.scenarioDir),
      id,
      "metadata.json"
    );
    const actual = JSON.parse(fs.readFileSync(actualPath, "utf8"));

    assert.equal(Object.hasOwn(actual, key), false);
  }
);

Then("読み取った研究試行数は {int}", function (expectedCount) {
  assert.equal(this.lastResearchTrials.length, expectedCount);
});

Then("読み取った研究試行ID一覧は:", function (docString) {
  assert.equal(
    this.lastResearchTrials.map((trial) => trial.id).join("\n"),
    normalizeMultilineText(docStringContent(docString))
  );
});

Then(
  "読み取った研究試行 {string} の status は {string}",
  function (id, expectedStatus) {
    const trial = this.lastResearchTrials.find((item) => item.id === id);

    assert.ok(trial, `expected research trial to be read: ${id}`);
    assert.equal(trial.status, expectedStatus);
  }
);

Then(
  "読み取った研究試行 {string} の invalidReason は {string} を含む",
  function (id, expectedReason) {
    const trial = this.lastResearchTrials.find((item) => item.id === id);

    assert.ok(trial, `expected research trial to be read: ${id}`);
    assert.equal(trial.kind, "invalid");
    assert.ok(
      trial.invalidReason.some((reason) => reason.includes(expectedReason)),
      [
        "expected invalid reason to include text",
        `trial: ${id}`,
        `expected: ${expectedReason}`,
        `actual: ${JSON.stringify(trial.invalidReason)}`,
      ].join("\n")
    );
  }
);

Then(
  "作業ディレクトリのファイル {string} は {string} を含む",
  function (filePath, text) {
    const actualPath = path.join(this.scenarioDir, filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected workspace file to exist: ${filePath}`
    );

    const actual = fs.readFileSync(actualPath, "utf8");
    assert.ok(
      actual.includes(text),
      [
        "expected workspace file to include text",
        `file: ${filePath}`,
        `expected: ${text}`,
      ].join("\n")
    );
  }
);

Then(
  "作業ディレクトリのファイル {string} は次を含む:",
  function (filePath, docString) {
    const actualPath = path.join(this.scenarioDir, filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected workspace file to exist: ${filePath}`
    );

    const actual = fs.readFileSync(actualPath, "utf8");
    const expected = docStringContent(docString);

    assert.ok(
      actual.includes(expected),
      [
        "expected workspace file to include text",
        `file: ${filePath}`,
        "expected:",
        expected,
        "actual:",
        actual,
      ].join("\n")
    );
  }
);

Then(
  "作業ディレクトリのファイル {string} は {string} を含まない",
  function (filePath, text) {
    const actualPath = path.join(this.scenarioDir, filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected workspace file to exist: ${filePath}`
    );

    const actual = fs.readFileSync(actualPath, "utf8");
    assert.ok(
      !actual.includes(text),
      [
        "expected workspace file not to include text",
        `file: ${filePath}`,
        `unexpected: ${text}`,
      ].join("\n")
    );
  }
);

Then(
  "作業ディレクトリのファイル {string} は自己完結 HTML の研究散布図である",
  function (filePath) {
    const actualPath = path.join(this.scenarioDir, filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected workspace file to exist: ${filePath}`
    );

    const actual = fs.readFileSync(actualPath, "utf8");
    assert.ok(
      actual.startsWith("<!doctype html>"),
      `expected self-contained HTML doctype: ${filePath}`
    );
    assert.ok(
      actual.includes("<svg"),
      `expected inline SVG scatter plot: ${filePath}`
    );
    assert.ok(
      !actual.includes("<script src="),
      `expected no external script: ${filePath}`
    );
    assert.ok(
      !actual.includes("https://"),
      `expected no external HTTPS reference: ${filePath}`
    );
    assert.ok(
      !actual.includes("http://"),
      `expected no external HTTP reference: ${filePath}`
    );
  }
);

Then("研究ログの内容は記録時点と一致する", function () {
  assert.deepEqual(
    snapshotResearchRuns(this.scenarioDir),
    this.researchRunsSnapshot
  );
});

Then(
  "リポジトリファイル {string} は {string} を含む",
  function (filePath, text) {
    const actualPath = projectFilePath(filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected repository file to exist: ${filePath}`
    );

    const actual = fs.readFileSync(actualPath, "utf8");
    assert.ok(
      actual.includes(text),
      [
        "expected repository file to include text",
        `file: ${filePath}`,
        `expected: ${text}`,
      ].join("\n")
    );
  }
);

Then(
  "リポジトリファイル {string} の frontmatter description は {string} を含む",
  function (filePath, text) {
    const actualPath = projectFilePath(filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected repository file to exist: ${filePath}`
    );

    const markdown = fs.readFileSync(actualPath, "utf8");
    const { description } = markdownFrontmatterRecord(markdown, filePath);

    assert.equal(
      typeof description,
      "string",
      `expected frontmatter description in ${filePath}`
    );
    assert.ok(
      description.includes(text),
      [
        "expected frontmatter description to include text",
        `file: ${filePath}`,
        `expected: ${text}`,
      ].join("\n")
    );
  }
);

Then(
  "リポジトリファイル {string} の最初の行は {string} である",
  function (filePath, text) {
    const actualPath = projectFilePath(filePath);
    assert.ok(
      fs.existsSync(actualPath),
      `expected repository file to exist: ${filePath}`
    );

    const [firstLine] = fs.readFileSync(actualPath, "utf8").split(/\r?\n/u);
    assert.equal(firstLine, text);
  }
);

Then("標準出力に淡色修飾付きラベル {string} を含む", function (label) {
  const chars = [...label];

  assert.ok(
    chars.length >= 2,
    `label must have at least 2 characters: ${label}`
  );

  const base = chars.slice(0, -1).join("");
  const suffix = chars.at(-1);
  const expected = `${base}\u001b[37;2m${suffix}\u001b[0m`;

  assert.ok(
    this.lastCommand.stdout.includes(expected),
    [
      "expected stdout to include dim-decorated label",
      `expected: ${JSON.stringify(expected)}`,
      `actual: ${JSON.stringify(this.lastCommand.stdout)}`,
    ].join("\n")
  );
});

Then("コマンドは失敗して標準エラー:", function (docString) {
  assert.notEqual(
    this.lastCommand.code,
    0,
    commandSuccessMessage(this.lastCommand)
  );

  assert.equal(
    normalizeMultilineText(this.lastCommand.stderr),
    normalizeMultilineText(docStringContent(docString))
  );
});

Then("{string} は PNG 画像である", function (filePath) {
  const actualPath = path.join(this.scenarioDir, filePath);

  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
  assertPngSignature(actualPath, filePath);
});

Then("{string} は APNG 画像である", function (filePath) {
  const actualPath = path.join(this.scenarioDir, filePath);

  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
  assert.equal(apngMetadata(actualPath, filePath).animated, true);
});

Then(
  "{string} は {int} フレーム以上の APNG 画像である",
  function (filePath, minimumFrames) {
    const actualPath = path.join(this.scenarioDir, filePath);

    assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
    assert.ok(
      apngMetadata(actualPath, filePath).frameCount >= minimumFrames,
      `expected APNG frame count to be at least ${minimumFrames}: ${filePath}`
    );
  }
);

Then("{string} は透過 PNG 画像である", function (filePath) {
  const actualPath = path.join(this.scenarioDir, filePath);

  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
  assertPngSignature(actualPath, filePath);
  assert.equal(pngMetadata(actualPath).transparent, true);
});

Then("{string} は不透過 PNG 画像である", function (filePath) {
  const actualPath = path.join(this.scenarioDir, filePath);

  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
  assertPngSignature(actualPath, filePath);
  assert.equal(pngMetadata(actualPath).transparent, false);
});

Then(
  "{string} の画像サイズは {int}x{int} である",
  function (filePath, width, height) {
    const actualPath = path.join(this.scenarioDir, filePath);

    assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
    const metadata = pngMetadata(actualPath);

    assert.deepEqual([metadata.width, metadata.height], [width, height]);
  }
);

Then("{string} は色 {string} のピクセルを含む", function (filePath, hexColor) {
  const actualPath = path.join(this.scenarioDir, filePath);

  assert.ok(fs.existsSync(actualPath), `expected file to exist: ${filePath}`);
  assert.ok(
    imageIncludesColor(actualPath, hexColor),
    `expected image to include color ${hexColor}: ${filePath}`
  );
});

Then(
  "{string} と {string} は異なるファイル内容である",
  function (lhsPath, rhsPath) {
    const actualLhsPath = path.join(this.scenarioDir, lhsPath);
    const actualRhsPath = path.join(this.scenarioDir, rhsPath);

    assert.ok(
      fs.existsSync(actualLhsPath),
      `expected file to exist: ${lhsPath}`
    );
    assert.ok(
      fs.existsSync(actualRhsPath),
      `expected file to exist: ${rhsPath}`
    );
    assert.notDeepEqual(
      fs.readFileSync(actualLhsPath),
      fs.readFileSync(actualRhsPath)
    );
  }
);

Then(
  /^(?:circle notation renderer では|circle notation の描画処理では)振幅 (\d+(?:\.\d+)?) の位相針の長さは外円の半径に等しい$/,
  function (real) {
    const metrics = circleNotationPhaseMetrics(real, 0.0);
    const actual = metrics.needle_length;
    const expected = metrics.outer_radius;

    assert.ok(
      metrics.phase_visible && Math.abs(actual - expected) <= 0.001,
      [
        "expected phase needle length to equal the outer radius for nonzero amplitudes",
        `actual: ${actual}`,
        `expected: ${expected}`,
      ].join("\n")
    );
  }
);

Then(
  /^(?:circle notation renderer では|circle notation の描画処理では)外円の輪郭線は内側へ食い込まない$/,
  function () {
    const metrics = circleNotationOutlineMetrics();
    const actual = metrics.outline_inner_edge;
    const expected = metrics.intended_radius;

    assert.ok(
      actual >= expected - 0.001,
      [
        "expected outline stroke not to intrude inside the intended outer radius",
        `actual: ${actual}`,
        `expected: ${expected}`,
      ].join("\n")
    );
  }
);

Then(
  /^(?:circle notation renderer では|circle notation の描画処理では)正の実数振幅の位相針は上を向く$/,
  function () {
    const metrics = circleNotationPhaseMetrics(1.0, 0.0);

    assert.ok(
      metrics.phase_visible &&
        Math.abs(metrics.needle_dx) <= 0.001 &&
        metrics.needle_dy > 0.0,
      [
        "expected positive real amplitude to point upward",
        `actual: ${JSON.stringify(metrics)}`,
      ].join("\n")
    );
  }
);

Then(
  /^(?:circle notation renderer では|circle notation の描画処理では)正の虚数振幅の位相針は左を向く$/,
  function () {
    const metrics = circleNotationPhaseMetrics(0.0, 1.0);

    assert.ok(
      metrics.phase_visible &&
        metrics.needle_dx < 0.0 &&
        Math.abs(metrics.needle_dy) <= 0.001,
      [
        "expected positive imaginary amplitude to point leftward",
        `actual: ${JSON.stringify(metrics)}`,
      ].join("\n")
    );
  }
);

Then(
  /^(?:circle notation renderer では|circle notation の描画処理では)振幅 0 のとき位相針は描画されない$/,
  function () {
    const metrics = circleNotationPhaseMetrics(0.0, 0.0);

    assert.equal(metrics.phase_visible, false);
  }
);

Then(
  /^(?:circle notation renderer では|circle notation の描画処理では)振幅 0 のとき中心ドットも描画されない$/,
  function () {
    const metrics = circleNotationPhaseMetrics(0.0, 0.0);

    assert.equal(metrics.center_dot_visible, false);
  }
);

Then(
  "ブロッホ球のラベル {string} の表示は z 軸の先端より上にある",
  function (label) {
    const metrics = blochLabelMetrics();
    const labelBox = metrics.labels[label].bbox;
    const axisTip = metrics.axis_tips.z;

    assert.ok(
      labelBox.bottom > axisTip.y,
      [
        `expected ${label} to render above the z-axis tip`,
        `bbox: ${JSON.stringify(labelBox)}`,
        `axis_tip: ${JSON.stringify(axisTip)}`,
      ].join("\n")
    );
  }
);

Then(
  "ブロッホ球のラベル {string} の表示は x 軸の先端より右にある",
  function (label) {
    const metrics = blochLabelMetrics();
    const labelBox = metrics.labels[label].bbox;
    const axisTip = metrics.axis_tips.x;

    assert.ok(
      labelBox.left > axisTip.x,
      [
        `expected ${label} to render to the right of the x-axis tip`,
        `bbox: ${JSON.stringify(labelBox)}`,
        `axis_tip: ${JSON.stringify(axisTip)}`,
      ].join("\n")
    );
  }
);

Then(
  "ブロッホ球のラベル {string} の表示は y 軸の先端より右にある",
  function (label) {
    const metrics = blochLabelMetrics();
    const labelBox = metrics.labels[label].bbox;
    const axisTip = metrics.axis_tips.y;

    assert.ok(
      labelBox.left > axisTip.x,
      [
        `expected ${label} to render to the right of the y-axis tip`,
        `bbox: ${JSON.stringify(labelBox)}`,
        `axis_tip: ${JSON.stringify(axisTip)}`,
      ].join("\n")
    );
  }
);

Then(
  "ブロッホ球のラベル {string} の表示は y 軸の先端より上にある",
  function (label) {
    const metrics = blochLabelMetrics();
    const labelBox = metrics.labels[label].bbox;
    const axisTip = metrics.axis_tips.y;

    assert.ok(
      labelBox.bottom > axisTip.y,
      [
        `expected ${label} to render above the y-axis tip`,
        `bbox: ${JSON.stringify(labelBox)}`,
        `axis_tip: ${JSON.stringify(axisTip)}`,
      ].join("\n")
    );
  }
);

Then("ブロッホ球のラベル {string} が表示される", function (label) {
  const metrics = blochLabelMetrics();

  assert.ok(
    Object.hasOwn(metrics.labels, label),
    `expected rendered labels to include ${label}`
  );
});

Then(
  "ブロッホ球のラベル {string} と {string} の表示領域は重ならない",
  function (firstLabel, secondLabel) {
    const metrics = blochLabelMetrics().labels;
    const first = metrics[firstLabel].bbox;
    const second = metrics[secondLabel].bbox;
    const overlap =
      first.left < second.right &&
      first.right > second.left &&
      first.bottom < second.top &&
      first.top > second.bottom;

    assert.ok(
      !overlap,
      [
        "expected rendered label boxes not to overlap",
        `${firstLabel}: ${JSON.stringify(first)}`,
        `${secondLabel}: ${JSON.stringify(second)}`,
      ].join("\n")
    );
  }
);
