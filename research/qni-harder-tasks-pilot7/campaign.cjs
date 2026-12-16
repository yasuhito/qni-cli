const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const { createHash, randomBytes } = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const repo = path.resolve(__dirname, "../..");
const base = path.join(
  os.homedir(),
  ".local/share/qni-evidence/dev-record-limit-v1"
);
const previous = path.join(base, "harder-pilot6-20261216-v1");
const [command, directory] = process.argv.slice(2);
const root = path.resolve(directory);
assert.equal(path.dirname(root), base);
assert.match(path.basename(root), /^harder-pilot7-\d{8}-v[0-9]+$/u);
const runtime = path.join(root, "runtime");
const isolated = path.join(root, "isolated");
const authorBrief = path.join(root, "author-brief");
const planDir = path.join(root, "plan");
const evidence = path.join(root, "cells-2400");
const read = (file) => fs.readFileSync(file, "utf8");
const json = (file) => JSON.parse(read(file));
const sha = (value) => createHash("sha256").update(value).digest("hex");
const write = (file, value) =>
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n", { flag: "wx" });
const assignment = read(path.join(__dirname, "assignments.tsv"))
  .trim()
  .split("\n")
  .map((line) => line.split("\t"));
const { renderUser } = require(path.join(repo, "scripts/qni_confirm_local"));
const { treeHash } = require(path.join(repo, "scripts/qni_assistance_pilot"));
const available = (dir, file) => fs.existsSync(path.join(dir, file));
const partDirectory = (phase, id) => path.join(isolated, `${phase}-${id}`);
const priorPlan = json(path.join(previous, "plan/plan.json"));
const node = priorPlan.environmentPins.nodeBinary;
const domains = {
  "submission-domain.cjs": path.join(
    repo,
    "research/qni-harder-tasks-pilot6/submission-domain.cjs"
  ),
  "numeric-domain.cjs": path.join(
    repo,
    "research/qni-harder-tasks-pilot5/submission-domain.cjs"
  ),
};
assert.equal(process.execPath, node);
process.umask(0o077);

function copyAuthoredTasks(source, target) {
  assert.equal(fs.realpathSync(source), source);
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) copyAuthoredTasks(from, to);
    else {
      assert(entry.isFile(), "author artifacts must be regular files");
      fs.copyFileSync(from, to, fs.constants.COPYFILE_EXCL);
    }
  }
}

function setup() {
  fs.mkdirSync(root);
  fs.mkdirSync(runtime);
  fs.mkdirSync(authorBrief);
  for (const entry of ["dist", "libexec", "scripts"]) {
    fs.cpSync(path.join(repo, entry), path.join(runtime, entry), {
      recursive: true,
    });
  }
  for (const entry of ["node_modules", ".python-symbolic", "package.json"]) {
    fs.symlinkSync(
      path.join(previous, "runtime", entry),
      path.join(runtime, entry)
    );
  }
  const authorRuntime = path.join(root, "author-runtime");
  fs.mkdirSync(authorRuntime);
  // The author mount excludes evaluation tasks, runner scripts and all evidence.
  for (const entry of ["dist", "libexec", "node_modules", "package.json"]) {
    fs.cpSync(
      fs.realpathSync(path.join(runtime, entry)),
      path.join(authorRuntime, entry),
      {
        recursive: true,
        verbatimSymlinks: true,
      }
    );
  }
  fs.copyFileSync(
    path.join(__dirname, "verify.cjs"),
    path.join(authorBrief, "verify.cjs")
  );
  for (const [name, source] of Object.entries(domains)) {
    fs.copyFileSync(source, path.join(authorBrief, name));
    fs.copyFileSync(source, path.join(runtime, "scripts", name));
  }
  fs.copyFileSync(
    path.join(previous, "isolated/control/config.toml"),
    path.join(authorBrief, "config.toml")
  );
  fs.mkdirSync(isolated);
}

function invoke(program, args, options) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const child = spawn(program, args, options);
    child.on("error", reject);
    child.on("close", (code, signal) =>
      resolve({ code, signal, elapsedMs: Date.now() - start })
    );
  });
}
async function pool(rows, numWorkers, launch) {
  let next = 0;
  let failure;
  await Promise.all(
    Array.from({ length: numWorkers }, async () => {
      while (!failure && next < rows.length) {
        try {
          await launch(rows[next++]);
        } catch (error) {
          failure ??= error;
        }
      }
    })
  );
  if (failure) throw failure;
}

async function modelSession(phase, id, family, idea) {
  const audit = phase === "audit" || phase === "reaudit";
  const dir = partDirectory(phase, id);
  if (available(dir, "status.json")) return json(path.join(dir, "status.json"));
  fs.mkdirSync(dir);
  fs.mkdirSync(path.join(dir, "work"));
  fs.mkdirSync(path.join(dir, "session"));
  if (audit || phase === "repair") {
    const source = phase === "reaudit" ? "repair" : "author";
    const taskDir = path.join(partDirectory(source, id), "work/tasks");
    if (fs.existsSync(taskDir))
      copyAuthoredTasks(taskDir, path.join(dir, "work/tasks"));
  }
  if (phase === "repair") {
    fs.copyFileSync(
      path.join(partDirectory("audit", id), "work/decisions.json"),
      path.join(dir, "work/previous-decisions.json"),
      fs.constants.COPYFILE_EXCL
    );
  }
  const prompt = path.join(dir, "prompt.txt");
  fs.writeFileSync(
    prompt,
    read(
      path.join(
        __dirname,
        audit ? "audit.txt" : phase === "repair" ? "repair.txt" : "author.txt"
      )
    ) +
      `\nTask ID prefix (append 01, 02, 03, 04 exactly): harder-pilot7/${family}/${id}/\nAssignment: ${idea}\n`
  );
  const files = [
    fs.openSync(prompt, "r"),
    fs.openSync(path.join(dir, "events.jsonl"), "wx"),
    fs.openSync(path.join(dir, "stderr"), "wx"),
  ];
  let status;
  try {
    status = await invoke(
      "/usr/bin/timeout",
      [
        "--signal=TERM",
        "--kill-after=15s",
        audit ? "1200s" : "1500s",
        "/usr/bin/bash",
        path.join(__dirname, "isolate.sh"),
        root,
        `${phase}-${id}`,
        audit ? "gpt-6.2-sol" : "gpt-6.2-astra",
      ],
      { stdio: files }
    );
  } finally {
    files.forEach((file) => fs.closeSync(file));
  }
  write(path.join(dir, "status.json"), status);
  console.log(JSON.stringify({ phase, id, ...status }));
  return status;
}

async function createTasks() {
  await pool(assignment, 4, async ([id, family, idea]) => {
    const creation = await modelSession("author", id, family, idea);
    if (
      creation.code === 0 ||
      available(partDirectory("author", id), "work/tasks")
    )
      await modelSession("audit", id, family, idea);
  });
}

async function repairTasks(ids) {
  await pool(
    assignment.filter(([id]) => !ids.length || ids.includes(id)),
    2,
    async ([id, family, idea]) => {
      const decisionFile = path.join(
        partDirectory("audit", id),
        "work/decisions.json"
      );
      if (!fs.existsSync(decisionFile)) return;
      const decisions = json(decisionFile);
      if (Object.values(decisions).every((row) => row.accepted === true))
        return;
      const repair = await modelSession("repair", id, family, idea);
      if (repair.code === 0) await modelSession("reaudit", id, family, idea);
    }
  );
}

async function prepare() {
  fs.mkdirSync(planDir, { recursive: true });
  const planFile = path.join(planDir, "plan.json");
  const tasks = fs.existsSync(planFile) ? json(planFile).tasks : [];
  const accepted = new Set(tasks.map(({ taskId }) => taskId));
  const rows = [];
  const original = priorPlan.tasks[0];
  const template = read(
    path.join(previous, "plan", original.armUserFiles["no-tools"])
  );
  const originalTask = path.join(
    previous,
    "runtime/benchmarks/quantum-katas",
    original.taskId + ".md"
  );
  const oldBody = read(originalTask)
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/u, "")
    .trim();
  assert.equal(sha(template), original.userSha256ByArm["no-tools"]);
  const filesDir = path.join(root, "verified-tasks");
  fs.mkdirSync(filesDir, { recursive: true });
  const yaml = require(path.join(runtime, "node_modules/yaml"));
  for (const [id, family] of assignment) {
    const decisionFile = path.join(
      partDirectory("audit", id),
      "work/decisions.json"
    );
    const decisions = fs.existsSync(decisionFile) ? json(decisionFile) : {};
    const reauditFile = path.join(
      partDirectory("reaudit", id),
      "work/decisions.json"
    );
    const reaudit = fs.existsSync(reauditFile) ? json(reauditFile) : {};
    for (const [index, qubits] of [10, 12, 14, 16].entries()) {
      const part = "0" + (index + 1);
      const taskId = `harder-pilot7/${family}/${id}/${part}`;
      const repaired =
        decisions[part]?.accepted !== true && reaudit[part]?.accepted === true;
      const decision = repaired ? reaudit[part] : decisions[part];
      if (accepted.has(taskId)) {
        rows.push({ taskId, decision, verified: true });
        continue;
      }
      if (
        decision?.accepted !== true ||
        typeof decision.reason !== "string" ||
        !decision.reason.trim()
      ) {
        rows.push({ taskId, decision: decision ?? null, verified: false });
        continue;
      }
      const from = path.join(
        partDirectory(repaired ? "repair" : "author", id),
        "work/tasks",
        part
      );
      const candidates = path.join(filesDir, family, id, part);
      fs.mkdirSync(candidates, { recursive: true });
      const to = fs.mkdtempSync(path.join(candidates, "candidate-"));
      copyAuthoredTasks(from, to);
      const taskFile = path.join(to, "task.md");
      assert(fs.lstatSync(taskFile).isFile());
      const [, spec, body] = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/u.exec(
        read(taskFile)
      );
      const header = yaml.parse(spec);
      const knownIds = [
        taskId,
        `harder-pilot7/${family}/${id}${part}`,
        `harder-pilot7/${family}/${id}-${part}`,
      ];
      assert(knownIds.includes(header.id), "unexpected author task ID");
      header.id = taskId;
      assert.equal(header.qubits, qubits);
      // The solver never sees this seed or the grading circuit.
      for (const item of header.checks?.items ?? []) {
        if (item.type === "unitary")
          item.random_probes.seed = randomBytes(32).toString("hex");
      }
      const taskText = `---\n${JSON.stringify(header)}\n---\n${body}`;
      fs.writeFileSync(taskFile, taskText);
      const stats = path.join(to, "validation.json");
      const errors = path.join(to, "validation.stderr");
      const output = fs.openSync(stats, "wx");
      const stderr = fs.openSync(errors, "wx");
      let verified;
      try {
        verified = await invoke(
          node,
          [path.join(__dirname, "verify.cjs"), to, runtime],
          {
            stdio: ["ignore", output, stderr],
          }
        );
      } finally {
        fs.closeSync(output);
        fs.closeSync(stderr);
      }
      rows.push({ taskId, decision, verified: verified.code === 0 });
      if (verified.code !== 0) continue;
      const gradeFile = path.join(
        runtime,
        "benchmarks/quantum-katas",
        taskId + ".md"
      );
      fs.mkdirSync(path.dirname(gradeFile), { recursive: true });
      fs.copyFileSync(taskFile, gradeFile);
      const userFile = "prompts/" + taskId + ".txt";
      const user = renderUser(template, oldBody, header.available_gates, body);
      const promptFile = path.join(planDir, userFile);
      fs.mkdirSync(path.dirname(promptFile), { recursive: true });
      fs.writeFileSync(promptFile, user);
      tasks.push({
        taskId,
        qubits,
        availableGates: header.available_gates,
        systemFile: "system.txt",
        taskFileSha256: sha(taskText),
        armUserFiles: { "no-tools": userFile },
        userSha256ByArm: { "no-tools": sha(user) },
      });
    }
  }
  const revisions = path.join(planDir, "revisions");
  fs.mkdirSync(revisions, { recursive: true });
  const revision = Date.now();
  write(path.join(revisions, revision + "-validation.json"), rows);
  for (const file of ["system.txt", "sol-model.json", "qni-tool.json"]) {
    if (!fs.existsSync(path.join(planDir, file)))
      fs.copyFileSync(
        path.join(previous, "plan", file),
        path.join(planDir, file),
        fs.constants.COPYFILE_EXCL
      );
  }
  const plan = {
    ...priorPlan,
    tasks,
    environmentPins: {
      ...priorPlan.environmentPins,
      compiledTreeSha256: treeHash(path.join(runtime, "dist")),
    },
  };
  const { verifyPins } = require(
    path.join(runtime, "scripts/qni_dev_preflight")
  );
  verifyPins(plan);
  const nextPlan = path.join(revisions, revision + "-plan.json");
  write(nextPlan, plan);
  const temp = planFile + ".new";
  fs.copyFileSync(nextPlan, temp, fs.constants.COPYFILE_EXCL);
  fs.renameSync(temp, planFile);
  console.log(JSON.stringify({ total: rows.length, accepted: tasks.length }));
}

const variant = (arm) =>
  arm === "qni-assisted" ? "two-stage-check-required-v2" : "baseline";
function resultDirectory(taskId, effort, arm) {
  return path.join(
    evidence,
    variant(arm),
    "rep0/cells",
    `${arm}-${effort}-${taskId.replaceAll("/", "__")}`
  );
}
async function evaluate(concurrency, priorBundles, excludedTasks = new Set()) {
  const plan = json(path.join(planDir, "plan.json"));
  assert(concurrency >= 2 && concurrency % 2 === 0);
  const alreadyScheduled = (taskId) =>
    priorBundles.includes(taskId.split("/")[2]);
  const arms = ["qni-assisted", "no-tools"];
  const efforts = ["max", "low"];
  const priorResults = plan.tasks
    .filter(({ taskId }) => alreadyScheduled(taskId))
    .flatMap(({ taskId }) =>
      efforts.flatMap((effort) =>
        arms.map((arm) =>
          path.join(resultDirectory(taskId, effort, arm), "result.json")
        )
      )
    );
  const schedule = plan.tasks
    .filter(
      ({ taskId }) => !excludedTasks.has(taskId) && !alreadyScheduled(taskId)
    )
    .flatMap(({ taskId }) =>
      ["max", "low"].map((effort) => ({
        taskId,
        effort,
        key: sha(JSON.stringify([taskId, effort, "pilot7-v1"])),
      }))
    )
    .sort((a, b) => a.key.localeCompare(b.key));
  fs.mkdirSync(path.join(root, "launches"), { recursive: true });
  async function cell(taskId, effort, arm) {
    const dest = resultDirectory(taskId, effort, arm);
    const file = path.join(dest, "result.json");
    if (fs.existsSync(file) && json(file).initialFailure !== "transport_error")
      return;
    for (let attempt = 0; attempt < 3; attempt++) {
      const started = Date.now();
      const name = path.basename(dest) + "-" + started;
      if (fs.existsSync(dest)) {
        const archive = path.join(root, "retired-cells", name);
        fs.mkdirSync(path.dirname(archive), { recursive: true });
        fs.renameSync(dest, archive);
      }
      const options = {
        taskId,
        effort,
        arm,
        rep: 0,
        variant: variant(arm),
        outRoot: evidence,
        planDir,
        limits: { wallMs: 2400000, modelRequests: 192, toolAttempts: 256 },
        observeTransport: true,
        sharedPromptWorkspace: true,
        modelCatalogSha256: sha(read(path.join(planDir, "sol-model.json"))),
        submissionDomainSha256: Object.fromEntries(
          Object.keys(domains).map((name) => [
            name,
            sha(read(path.join(runtime, "scripts", name))),
          ])
        ),
      };
      const launch = await invoke(
        "/usr/bin/timeout",
        [
          "--signal=KILL",
          "2430s",
          "/usr/bin/unshare",
          "--user",
          "--map-current-user",
          "--mount",
          "--pid",
          "--fork",
          "--mount-proc",
          "--kill-child=SIGKILL",
          node,
          path.join(runtime, "scripts/qni_dev_cell_16.js"),
          JSON.stringify(options),
        ],
        {
          cwd: runtime,
          stdio: "ignore",
          env: {
            HOME: os.homedir(),
            LANG: "C.UTF-8",
            PATH: path.dirname(node) + ":/usr/bin:/bin",
          },
        }
      );
      const result = fs.existsSync(file) ? json(file) : null;
      const record = {
        taskId,
        effort,
        arm,
        started,
        attempt,
        ...launch,
        saved: Boolean(result),
        kind: result?.kind ?? null,
      };
      write(path.join(root, "launches", name + ".json"), record);
      console.log(JSON.stringify(record));
      if (!result) throw new Error("cell has no structured result");
      if (
        [
          "auth_error",
          "identity_error",
          "quota_error",
          "ledger_error",
        ].includes(result.kind)
      )
        throw new Error("evaluation intake failed: " + result.kind);
      if (result.initialFailure !== "transport_error") return;
      if (attempt < 2)
        await new Promise((resolve) =>
          setTimeout(resolve, 5000 * (attempt + 1))
        );
    }
  }
  let reserved = 0;
  await pool(schedule, concurrency / 2, async ({ taskId, effort }) => {
    const orderedArms =
      parseInt(sha(taskId + effort)[0], 16) % 2 ? arms.toReversed() : arms;
    const unfinished = () =>
      priorResults.filter((file) => !fs.existsSync(file)).length;
    while (reserved + unfinished() + orderedArms.length > concurrency)
      await new Promise((resolve) => setTimeout(resolve, 2000));
    reserved += orderedArms.length;
    try {
      const outcomes = await Promise.allSettled(
        orderedArms.map((arm) => cell(taskId, effort, arm))
      );
      const failure = outcomes.find(({ status }) => status === "rejected");
      if (failure) throw failure.reason;
    } finally {
      reserved -= orderedArms.length;
    }
  });
}

async function main() {
  if (command === "setup") setup();
  else if (command === "author") await createTasks();
  else if (command === "repair") await repairTasks(process.argv.slice(4));
  else if (command === "prepare") await prepare();
  else if (command === "evaluate")
    await evaluate(Number(process.argv[4] ?? 8), process.argv.slice(5));
  else if (command === "evaluate-tail") {
    const prior = json(path.resolve(process.argv[5]));
    await evaluate(
      Number(process.argv[4]),
      [],
      new Set(prior.tasks.map(({ taskId }) => taskId))
    );
  } else throw new Error("expected setup, author, prepare or evaluate");
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
