const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { createRequire } = require("node:module");
const { compileFunction } = require("node:vm");

const output = path.resolve(process.argv[2]);
const prior = path.join(
  path.dirname(output),
  "harder-pilot5-20261215-v1/runtime"
);
const repo = path.resolve(__dirname, "../..");
const snapshot = path.join(output, "recording-runtime");
const fixtureDir = path.join(snapshot, "benchmarks/quantum-katas/preflight");
assert.equal(
  path.dirname(output),
  path.join(os.homedir(), ".local/share/qni-evidence/dev-record-limit-v1")
);
assert.match(path.basename(output), /^harder-pilot6-\d{8}-v1$/);
fs.mkdirSync(snapshot);
fs.mkdirSync(fixtureDir, { recursive: true });
fs.cpSync(path.join(repo, "scripts"), path.join(snapshot, "scripts"), {
  recursive: true,
});
for (const entry of ["dist", "dist-check-v2", "node_modules", "package.json"])
  fs.symlinkSync(path.join(prior, entry), path.join(snapshot, entry));

const createLocal = createRequire(
  path.join(snapshot, "scripts/qni_dev_cell.test.js")
);
const paired = createLocal("./qni_paired_cell");
const { runDevCell } = createLocal("./qni_dev_cell_bounded");
const execute = createRequire(path.join(prior, "scripts/qni_dev_cell.js"))(
  "./qni_dev_cell"
).variantExecute("two-stage-check-required-v2");

// Reuse only the offline fixture SDK from the repository test.
const testSource = fs.readFileSync(
  path.join(repo, "scripts/qni_dev_cell.test.js"),
  "utf8"
);
const start = testSource.indexOf("function fakeSdk(");
const end = testSource.indexOf("const base =", start);
assert(start > 0 && end > start);
const { fakeSdk, fake, call, text } = compileFunction(
  testSource.slice(start, end) + "\nreturn {fakeSdk,fake,call,text};",
  ["assert", "path", "paired", "model", "url"],
  {
    importModuleDynamically:
      require("node:vm").constants.USE_MAIN_CONTEXT_DEFAULT_LOADER,
  }
)(
  assert,
  path,
  paired,
  {
    provider: "openai-codex",
    id: "gpt-6-luna",
    api: "openai-codex-responses",
    baseUrl: "http://127.0.0.1:32199",
  },
  "http://127.0.0.1:32199"
);

const sha = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex");

async function probe(qubits) {
  const fixture = path.join(output, String(qubits));
  const recordRoot = path.join(output, "recording-" + qubits);
  fs.mkdirSync(recordRoot);
  const taskId = "preflight/state-" + qubits;
  const definition = fs
    .readFileSync(path.join(fixture, "state.md"), "utf8")
    .replace(`"id":"state-${qubits}"`, `"id":"${taskId}"`);
  fs.writeFileSync(path.join(fixtureDir, `state-${qubits}.md`), definition);
  const user = "Return the fixture circuit.";
  const system = "Offline fixture.";
  fs.writeFileSync(path.join(recordRoot, "user.txt"), user);
  fs.writeFileSync(path.join(recordRoot, "system.txt"), system);
  fs.writeFileSync(path.join(recordRoot, "qni-tool.json"), '{"name":"qni"}');
  fs.writeFileSync(
    path.join(recordRoot, "plan.json"),
    JSON.stringify({
      caps: { ledgerBytes: 20 * 1024 * 1024 },
      cells: [
        {
          arm: "qni-assisted",
          declaredTools: ["qni"],
          model: "gpt-6-luna",
          provider: "openai-codex",
        },
      ],
      tasks: [
        {
          taskId,
          availableGates: ["Ry(angle, target)"],
          systemFile: "system.txt",
          armUserFiles: { "no-tools": "user.txt" },
          userSha256ByArm: { "no-tools": sha(user) },
          taskFileSha256: sha(definition),
        },
      ],
    })
  );
  const wire = qubits - 1;
  const answer = JSON.stringify({
    operations: [{ gate: "Ry", angle: "acos(1/3)", targets: [wire] }],
  });
  const zero = "0".repeat(wire);
  const args = [
    "check",
    "state",
    "--target",
    `sqrt(2/3)|${zero}0>+sqrt(1/3)|${zero}1>`,
  ];
  const updates = Array(176).fill([
    { type: "thinking", thinking: "x".repeat(120_000) },
  ]);
  const r = await runDevCell({
    arm: "qni-assisted",
    effort: "max",
    taskId,
    rep: 0,
    variant: "two-stage-check-required-v2",
    outRoot: recordRoot,
    planDir: recordRoot,
    limits: { wallMs: 2400000, modelRequests: 192, toolAttempts: 256 },
    fake: fake({
      sdk: fakeSdk({
        responsesByPrompt: [
          [{ content: text(answer), updates }],
          [
            { content: call("check-fixture", args), stopReason: "toolUse" },
            { content: text(answer) },
          ],
        ],
      }),
      grade: undefined,
      verifyRequired: undefined,
      variantOptions: { checkV2DistSha256: "0".repeat(64) },
      execute: async (runtime, workspace, parameters, signal, options) => {
        fs.copyFileSync(
          path.join(fixture, "circuit.json"),
          path.join(workspace, "circuit.json")
        );
        return execute(runtime, workspace, parameters, signal, options);
      },
    }),
  });
  const cell = path.join(
    recordRoot,
    "two-stage-check-required-v2/rep0/cells",
    "qni-assisted-max-preflight__state-" + qubits
  );
  const policy = JSON.parse(
    fs.readFileSync(path.join(cell, "recording.json"))
  ).policy;
  assert.equal(policy, "grading-events-v1");
  assert.equal(r.answerKind, "correct");
  assert.equal(r.checkProcedure.successfulChecks, qubits === 8 ? 1 : 0);
  return {
    qubits,
    policy,
    bytes: fs.statSync(path.join(cell, "events.jsonl")).size,
    answerKind: r.answerKind,
    kind: r.kind,
    checkProcedure: r.checkProcedure,
    checks: r.checks.map(({ status, code, kind }) => ({ status, code, kind })),
  };
}

(async () => {
  const rows = [];
  for (const width of [8, 10, 11, 12]) rows.push(await probe(width));
  fs.writeFileSync(
    path.join(output, "recording-results.json"),
    JSON.stringify(rows, null, 2) + "\n",
    { flag: "wx" }
  );
  for (const row of rows) console.log(JSON.stringify(row));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
