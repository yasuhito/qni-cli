// Foreground runner for the development evaluation loop. Sequential by default, at
// most two parallel cells, resumable, load-gated. Each cell runs in its own process under
// the same outer limits as the formal checked argv (timeout, user/mount/pid namespaces).
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  { spawn } = require("node:child_process");
const { loadSplit } = require("./qni_dev_split");
const DEV_ROOT = "/home/yasuhito/.local/share/qni-evidence/dev-loop-20261123",
  NODE = process.execPath,
  CELL = path.join(__dirname, "qni_dev_cell.js"),
  ORDER_SEED = "qni-dev-loop-order-20261123-v1",
  INFRA = new Set([
    "auth_error",
    "identity_error",
    "transport_error",
    "quota_error",
    "unexpected_recovery",
  ]);
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex"),
  slug = (taskId) => taskId.replace(/\//g, "__");
function parse(argv) {
  const o = {
    efforts: ["off", "low", "medium"],
    arms: ["qni-assisted", "no-tools"],
    parallel: 1,
    split: "dev",
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") o.dryRun = true;
    else if (a === "--final-test") o.finalTest = true;
    else if (a === "--variant") o.variant = argv[++i];
    else if (a === "--rep") o.rep = Number(argv[++i]);
    else if (a === "--split") o.split = argv[++i];
    else if (a === "--efforts") o.efforts = argv[++i].split(",");
    else if (a === "--arms") o.arms = argv[++i].split(",");
    else if (a === "--max") o.max = Number(argv[++i]);
    else if (a === "--parallel") o.parallel = Number(argv[++i]);
    else throw new Error("unknown option " + a);
  }
  if (!o.variant) throw new Error("--variant required");
  if (!Number.isInteger(o.rep) || o.rep < 0) throw new Error("--rep required");
  if (!["dev", "test"].includes(o.split)) throw new Error("bad --split");
  if (![1, 2].includes(o.parallel)) throw new Error("--parallel is 1 or 2");
  return o;
}
// Paired cells are adjacent; the arm that goes first alternates by a seeded hash.
function plan(o) {
  const tasks = o.split === "dev" ? loadSplit().dev : loadSplit().test;
  const pairs = [];
  for (const taskId of tasks)
    for (const effort of o.efforts)
      pairs.push({
        taskId,
        effort,
        key: sha(`${ORDER_SEED}\n${o.rep}\n${taskId}\n${effort}`),
      });
  pairs.sort((a, b) => a.key.localeCompare(b.key));
  const cells = [];
  for (const p of pairs) {
    const arms = [...o.arms];
    if (parseInt(p.key.slice(0, 2), 16) % 2) arms.reverse();
    for (const arm of arms)
      cells.push({ arm, effort: p.effort, taskId: p.taskId });
  }
  return cells;
}
const cellDir = (o, c) =>
  path.join(
    DEV_ROOT,
    o.variant,
    "rep" + o.rep,
    "cells",
    `${c.arm}-${c.effort}-${slug(c.taskId)}`
  );
function hostBusy() {
  const [one, , fifteen] = fs
    .readFileSync("/proc/loadavg", "utf8")
    .split(/\s+/)
    .map(Number);
  const cpu = Number(
    fs
      .readFileSync("/proc/pressure/cpu", "utf8")
      .split("\n")[0]
      .split(/\s+/)[2]
      .split("=")[1]
  );
  return one > 32 || fifteen > 32 || cpu >= 10;
}
function runOne(o, c) {
  const dir = cellDir(o, c);
  // Never delete evidence: an interrupted cell directory is moved aside.
  if (fs.existsSync(dir) && !fs.existsSync(dir + "/result.json"))
    fs.renameSync(dir, `${dir}.interrupted-${Date.now()}`);
  const json = JSON.stringify({
    arm: c.arm,
    effort: c.effort,
    taskId: c.taskId,
    rep: o.rep,
    variant: o.variant,
  });
  return new Promise((resolve) => {
    const child = spawn(
      "/usr/bin/timeout",
      [
        "--signal=KILL",
        "330s",
        "/usr/bin/unshare",
        "--user",
        "--map-current-user",
        "--mount",
        "--pid",
        "--fork",
        "--mount-proc",
        "--kill-child=SIGKILL",
        NODE,
        CELL,
        json,
      ],
      {
        // Same closed environment as the formal checked argv rows.
        cwd: path.resolve(__dirname, ".."),
        env: {
          PATH: path.dirname(NODE) + ":/usr/bin:/bin",
          HOME: "/home/yasuhito",
          LANG: "C.UTF-8",
        },
        stdio: ["ignore", "pipe", "pipe"],
      }
    );
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.on("close", (code, signal) => {
      let result = null;
      try {
        result = JSON.parse(fs.readFileSync(dir + "/result.json", "utf8"));
      } catch {}
      resolve({ code, signal, result, out: out.trim().slice(-200) });
    });
  });
}
async function main(argv) {
  const o = parse(argv);
  const cells = plan(o);
  const marker = path.join(DEV_ROOT, o.variant, "test-run.marker");
  if (o.split === "test") {
    if (!o.finalTest)
      throw new Error("the test split needs --final-test and is used once");
    if (fs.existsSync(marker) && !o.dryRun)
      throw new Error("the test split was already used for this variant");
  }
  if (o.dryRun) {
    for (const c of cells.slice(0, o.max ?? cells.length))
      console.log(`${c.arm}\t${c.effort}\t${c.taskId}`);
    console.log(`cells: ${Math.min(cells.length, o.max ?? cells.length)}`);
    return;
  }
  fs.mkdirSync(DEV_ROOT, { recursive: true, mode: 0o700 });
  if (o.split === "test") {
    fs.mkdirSync(path.dirname(marker), { recursive: true, mode: 0o700 });
    fs.writeFileSync(marker, new Date().toISOString() + "\n", { flag: "wx" });
  }
  const todo = cells
    .filter((c) => !fs.existsSync(cellDir(o, c) + "/result.json"))
    .slice(0, o.max ?? cells.length);
  const ledger = path.join(DEV_ROOT, "ledger.jsonl");
  let consecutiveInfra = 0,
    stopped = false,
    done = 0;
  const counts = {};
  async function worker() {
    while (todo.length && !stopped) {
      while (hostBusy()) await new Promise((r) => setTimeout(r, 30000));
      const c = todo.shift();
      if (!c) break;
      const r = await runOne(o, c);
      const kind = r.result?.kind ?? "no_result";
      const infra =
        !r.result || INFRA.has(r.result.failure) || INFRA.has(r.result.kind);
      consecutiveInfra = infra ? consecutiveInfra + 1 : 0;
      counts[kind] = (counts[kind] ?? 0) + 1;
      done++;
      fs.appendFileSync(
        ledger,
        JSON.stringify({
          at: new Date().toISOString(),
          variant: o.variant,
          rep: o.rep,
          split: o.split,
          ...c,
          kind,
          answerKind: r.result?.answerKind ?? null,
          verification: r.result?.verification?.status ?? null,
          ordinaryToolErrors: r.result?.counts?.ordinaryToolErrors ?? null,
          exit: r.code,
          signal: r.signal,
        }) + "\n"
      );
      console.log(
        `${done} ${c.arm} ${c.effort} ${c.taskId} ${kind}${r.result?.verification ? " " + r.result.verification.status : ""}`
      );
      if (consecutiveInfra >= 3) {
        stopped = true;
        console.log("STOP: 3 consecutive infrastructure errors");
      }
    }
  }
  await Promise.all(Array.from({ length: o.parallel }, worker));
  console.log(JSON.stringify({ done, remaining: todo.length, counts }));
  if (stopped) process.exitCode = 2;
}
if (require.main === module)
  main(process.argv.slice(2)).catch((e) => {
    console.error(e.message);
    process.exitCode = 1;
  });
module.exports = { parse, plan, cellDir, hostBusy };
