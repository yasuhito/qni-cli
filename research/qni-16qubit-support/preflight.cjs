const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { compileFunction, constants } = require("node:vm");

const repo = path.resolve(__dirname, "../..");
const evidence = path.resolve(process.argv[2]);
const root = path.join(os.homedir(), ".local/share/qni-evidence/dev-record-limit-v1");
assert.equal(path.dirname(evidence), root);
assert.match(path.basename(evidence), /^support-16-\d{8}-v[0-9]+$/);
fs.mkdirSync(evidence, { mode: 0o700 });
const runtime = path.join(evidence, "runtime");
const compiled = path.join(runtime, "dist");
const scripts = path.join(runtime, "scripts");
const fixtures = path.join(runtime, "benchmarks/quantum-katas/preflight");
fs.mkdirSync(fixtures, { recursive: true });
for (const entry of ["scripts", "dist", "libexec"]) {
  fs.cpSync(path.join(repo, entry), path.join(runtime, entry), { recursive: true });
}
for (const entry of ["node_modules", "package.json"]) {
  fs.symlinkSync(path.join(repo, entry), path.join(runtime, entry));
}
const symbolic = fs.realpathSync(process.argv[3]);
fs.symlinkSync(symbolic, path.join(runtime, ".python-symbolic"));
const { runDevCell } = require(path.join(scripts, "qni_dev_cell_16.js"));
const { execute } = require(path.join(scripts, "qni_dev_tool_16.js"));

const sha = (value) => createHash("sha256").update(value).digest("hex");
const json = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
const rssHook = path.join(evidence, "measure-rss.cjs");
fs.writeFileSync(rssHook, 'process.once("exit", () => console.error("rss-kib=" + process.resourceUsage().maxRSS));\n');
function cli(cwd, args) {
  const started = performance.now();
  const output = spawnSync(process.execPath, ["--require", rssHook, path.join(compiled, "bin/qni.js"), ...args], {
    cwd, encoding: "utf8", timeout: 120_000, maxBuffer: 2 ** 22,
  });
  assert.ifError(output.error);
  return {
    exitCode: output.status,
    stdout: output.stdout,
    stderr: output.stderr.replace(/^rss-kib=\d+\n/m, ""),
    peakRssKiB: Number(/^rss-kib=(\d+)$/m.exec(output.stderr)?.[1]),
    wallMs: Math.round(performance.now() - started),
  };
}

// Reuse the offline SDK fixture, with actual tool calls and CLI grading.
const source = fs.readFileSync(path.join(scripts, "qni_dev_cell.test.js"), "utf8");
const begin = source.indexOf("function fakeSdk(");
const end = source.indexOf("const base =", begin);
assert(begin >= 0 && end > begin);
const url = "http://127.0.0.1:32199";
const { fakeSdk, fake, call, text } = compileFunction(
  source.slice(begin, end) + "\nreturn {fakeSdk,fake,call,text};",
  ["assert", "path", "paired", "model", "url"],
  { importModuleDynamically: constants.USE_MAIN_CONTEXT_DEFAULT_LOADER }
)(assert, path, require(path.join(scripts, "qni_paired_cell.js")), {
  provider: "openai-codex", id: "gpt-6-luna", api: "openai-codex-responses", baseUrl: url,
}, url);

async function preflight(qubits) {
  const planDir = path.join(evidence, String(qubits));
  fs.mkdirSync(planDir);
  const taskId = "preflight/wide-" + qubits;
  const taskFile = path.join(fixtures, "wide-" + qubits + ".md");
  const targets = Array.from({ length: qubits }, (_, q) => q);
  const operations = targets.map((q) => ({ gate: "H", targets: [q] }));
  const cols = Array.from({ length: qubits }, (_, q) => targets.map((wire) => wire === q ? "H" : 1));
  const reference = { qubits, cols };
  const availableGates = ["H(target)", "Z(target)", "GlobalPhase(angle, target)"];
  const task = {
    id: taskId, title: "密な状態を生成する作用", qubits,
    available_gates: availableGates, allowed_commands: ["qni add"],
    checks: {
      tolerance: 1e-8,
      items: [{
        type: "unitary", reference_circuit: reference, up_to_global_phase: true,
        random_probes: { count: 8, seed: sha("qni-preflight-" + qubits) },
      }],
    },
  };
  const taskText = `---\n${JSON.stringify(task)}\n---\n密な状態を生成する作用\n`;
  fs.writeFileSync(taskFile, taskText);
  const commands = targets.map((q) => `qni add H --qubit ${q} --step ${q}`).join("\n") + "\n";
  const singleBasisPhase = `qni add Z --qubit ${qubits - 1} --control ${targets.slice(0, -1)} --step ${qubits}\n`;
  const globalPhase = `qni add GlobalPhase --angle pi/3 --qubit ${qubits - 1} --step ${qubits}\n`;
  const graders = {};
  for (const [name, suffix, expected] of [
    ["identity-relative-to-target", "", "passed"],
    ["global-phase", globalPhase, "passed"],
    ["single-basis-phase", singleBasisPhase, "failed"],
  ]) {
    const submission = path.join(planDir, name + ".qni");
    fs.writeFileSync(submission, commands + suffix);
    const { stdout, stderr, ...metrics } = cli(planDir, ["benchmark", "run", taskFile, submission, "--json"]);
    assert.equal(stderr, "");
    const outcome = JSON.parse(stdout);
    assert.equal(outcome.status, expected, stdout);
    graders[name] = { ...metrics, status: outcome.status };
  }

  const user = "Return the fixture circuit.";
  fs.writeFileSync(path.join(planDir, "user.txt"), user);
  fs.writeFileSync(path.join(planDir, "system.txt"), "Offline fixture.");
  json(path.join(planDir, "qni-tool.json"), { name: "qni", description: "Offline qni tool" });
  json(path.join(planDir, "plan.json"), {
    caps: { ledgerBytes: 20 * 1024 * 1024 },
    cells: [{ arm: "qni-assisted", declaredTools: ["qni"], model: "gpt-6-luna", provider: "openai-codex" }],
    tasks: [{
      taskId, availableGates, systemFile: "system.txt",
      armUserFiles: { "no-tools": "user.txt" },
      userSha256ByArm: { "no-tools": sha(user) }, taskFileSha256: sha(taskText),
    }],
  });
  const answer = JSON.stringify({ operations });
  const updates = Array(176).fill([{ type: "thinking", thinking: "x".repeat(120_000) }]);
  const toolArgs = [
    ...targets.map((q) => ["add", "H", "--qubit", String(q), "--step", String(q)]),
    ["view", "--steps", "8:12"],
    ["run"],
    ["check", "state", "--target-circuit", JSON.stringify(reference)],
    ["check", "state", "--target", "|" + "0".repeat(qubits) + ">"],
  ];
  const tool = [];
  const cell = await runDevCell({
    arm: "qni-assisted", variant: "two-stage-check-required-v2",
    effort: "max", taskId, rep: 0, outRoot: planDir, planDir,
    limits: { wallMs: 2400000, modelRequests: 192, toolAttempts: 256 },
    fake: fake({
      sdk: fakeSdk({ responsesByPrompt: [
        [{ content: text(answer), updates }],
        [...toolArgs.map((args, index) => ({
          content: call("fixture-" + index, args), stopReason: "toolUse",
        })), { content: text(answer) }],
      ] }),
      grade: undefined, verifyRequired: undefined,
      execute: async (actualRuntime, workspace, args, signal, options) => {
        const started = performance.now();
        const result = await execute(actualRuntime, workspace, args, signal, options);
        tool.push({
          command: args[0], exitCode: result.code,
          status: result.check?.status, displayBytes: Buffer.byteLength(result.displayText),
          wallMs: Math.round(performance.now() - started),
        });
        assert.equal(result.code, 0, result.stderr);
        return result;
      },
    }),
  });
  const artifacts = path.join(planDir, "two-stage-check-required-v2/rep0/cells/qni-assisted-max-preflight__wide-" + qubits);
  assert.equal(cell.answerKind, "correct", JSON.stringify(cell.checkProcedure));
  assert.deepEqual(cell.checks.map(({ status }) => status), ["match", "mismatch"]);
  assert.equal(cell.checks[0].candidateMatches, true);
  const checkRuntime = cli(path.join(artifacts, "workspace"), toolArgs.at(-2));
  const displayRuntime = cli(path.join(artifacts, "workspace"), ["run", "--summary"]);
  return {
    qubits, graders, tool, checkRuntime: { wallMs: checkRuntime.wallMs, peakRssKiB: checkRuntime.peakRssKiB },
    displayRuntime: { wallMs: displayRuntime.wallMs, peakRssKiB: displayRuntime.peakRssKiB },
    targetBytes: Buffer.byteLength(JSON.stringify(reference)),
    eventsBytes: fs.statSync(path.join(artifacts, "events.jsonl")).size,
    cellWallMs: cell.elapsedMs, checkProcedure: cell.checkProcedure,
  };
}
(async () => {
  const results = [];
  for (const qubits of [12, 14, 16]) {
    results.push(await preflight(qubits));
    json(path.join(evidence, "results.json"), { node: process.version, results });
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
