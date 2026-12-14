const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const repo = path.resolve(__dirname, "../..");
const { assertDevDestination, verifyPins } = require(
  path.join(repo, "scripts/qni_dev_preflight")
);
const { V8_PLAN } = require(path.join(repo, "scripts/qni_dev_cell"));
const { renderUser } = require(path.join(repo, "scripts/qni_confirm_local"));
const { writeNewJson } = require(path.join(repo, "scripts/qni_durable_json"));
const sha = (bytes) => createHash("sha256").update(bytes).digest("hex");
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const [studyPath, destination] = process.argv.slice(2);
assert(studyPath && destination);
const main = assertDevDestination(studyPath);
const root = assertDevDestination(destination);
assert.equal(root, main + "-revisions");
const mainPlan = path.join(main, "plan");
const planDir = path.join(root, "plan");
const runtime = path.join(root, "runtime");
const source = read(path.join(mainPlan, "plan.json"));
verifyPins(source, { dist: path.join(runtime, "dist") });
const bounded = "scripts/qni_dev_cell_bounded.js";
assert.equal(
  sha(fs.readFileSync(path.join(main, "runtime", bounded))),
  sha(fs.readFileSync(path.join(runtime, bounded)))
);
const original = read(path.join(V8_PLAN, "plan.json"));
const old = original.tasks[0];
const oldBody = fs
  .readFileSync(
    path.join(repo, "benchmarks/quantum-katas", old.taskId + ".md"),
    "utf8"
  )
  .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
  .trim();
const template = fs.readFileSync(
  path.join(V8_PLAN, old.armUserFiles["no-tools"]),
  "utf8"
);
assert.equal(
  sha(renderUser(template, oldBody, old.availableGates, oldBody)),
  old.userSha256ByArm["no-tools"]
);
const { loadBenchmarkTask } = require(
  path.join(runtime, "dist/evaluation_runner/benchmark_task")
);
const already = new Set(source.tasks.map((row) => row.taskId));
const decisions = read(path.join(__dirname, "interference-revisions.json"));
assert.equal(decisions.length, 6);
assert.equal(new Set(decisions.map((row) => row.id)).size, decisions.length);
process.umask(0o077);
fs.mkdirSync(planDir);
for (const name of ["system.txt", original.toolFile]) {
  fs.copyFileSync(
    path.join(mainPlan, name),
    path.join(planDir, name),
    fs.constants.COPYFILE_EXCL
  );
}
const tasks = decisions
  .filter(({ verdict }) => verdict === "accept")
  .map(({ id, gradingSha256, bodySha256 }) => {
    assert.match(id, /^timelimit-pilot\/states\/interference\/0[124567]$/);
    assert(!already.has(id));
    const dir = path.join(
      __dirname,
      "revised-tasks",
      id.slice("timelimit-pilot/".length)
    );
    const grading = fs.readFileSync(path.join(dir, "task.md"));
    const body = fs.readFileSync(path.join(dir, "prompt.md"), "utf8");
    assert.equal(sha(grading), gradingSha256);
    assert.equal(sha(body), bodySha256);
    const target = path.join(runtime, "benchmarks/quantum-katas", id + ".md");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, grading, { flag: "wx" });
    const { id: taskId, availableGates } = loadBenchmarkTask(target);
    assert.equal(taskId, id);
    const user = renderUser(template, oldBody, availableGates, body);
    const userFile = "prompts/" + id + ".txt";
    const prompt = path.join(planDir, userFile);
    fs.mkdirSync(path.dirname(prompt), { recursive: true });
    fs.writeFileSync(prompt, user, { flag: "wx" });
    return {
      taskId,
      availableGates,
      systemFile: "system.txt",
      taskFileSha256: gradingSha256,
      armUserFiles: { "no-tools": userFile },
      userSha256ByArm: { "no-tools": sha(user) },
    };
  });
const seed = "qni-harder-timelimit-v1";
const order = (list) => list.sort((a, b) => a.key.localeCompare(b.key));
const schedule = ["max", "high"].flatMap((effort) =>
  order(
    tasks.map(({ taskId }) => {
      const key = sha([seed, effort, taskId].join("\n"));
      const cells = order(
        source.cells.flatMap(({ arm }) =>
          [300, 450].map((seconds) => ({
            arm,
            seconds,
            outerSeconds: seconds + 30,
            key: sha([key, arm, seconds].join("\n")),
          }))
        )
      );
      return { key, effort, taskId, cells };
    })
  )
);
writeNewJson(path.join(planDir, "plan.json"), { ...source, tasks });
writeNewJson(path.join(planDir, "schedule.json"), schedule);
console.log(
  JSON.stringify({
    supplementedTasks: tasks.length,
    cellsPerEffort: tasks.length * 4,
  })
);
