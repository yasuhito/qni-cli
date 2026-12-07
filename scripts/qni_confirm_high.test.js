const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pairs } = require("./qni_confirm_local");

test("the high study schedules 4320 cells in a separate balanced order", () => {
  const tasks = Array.from({ length: 360 }, (_, i) => ({
    id: "example/" + i,
    group: "authored",
  }));
  const schedule = pairs(tasks, "high");
  assert.equal(schedule.length, 2160);
  assert(schedule.slice(0, 2160).every((p) => p.group === "authored"));
  const first = schedule.filter((p) => p.id === "example/0");
  assert.deepEqual(
    new Set(first.map((p) => p.effort)),
    new Set(["high", "xhigh", "max"])
  );
  for (const effort of ["high", "xhigh", "max"]) {
    const rounds = first.filter((p) => p.effort === effort);
    assert.equal(rounds.filter((p) => p.arms[0] === "no-tools").length, 1);
    assert.deepEqual(new Set(rounds.map((p) => p.rep)), new Set([0, 1]));
  }
});

test("the high monitor sends status to the bot and requests analysis from its own dispatch only after all cells finish", (t) => {
  const { monitor } = require("./qni_confirm_high_notify");
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-high-notify-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const write = (name, data) =>
    fs.writeFileSync(path.join(root, name + ".json"), JSON.stringify(data));
  const sent = [];
  const registration = {
    dispatch: "ctx_example",
    task: "task_example",
    worker: "worker",
  };
  const status = () => ({
    done: 12,
    remaining: 4308,
    infrastructure: {},
    eta: null,
  });
  const tick = () =>
    monitor(root, registration, status, (args) => sent.push(args));
  write("started", { at: new Date(Date.now() - 86400000).toISOString() });
  tick();
  tick();
  write("paused", { state: "quota_error" });
  tick();
  tick();
  write("completed", { done: 4320, remaining: 0 });
  tick();
  tick();
  assert.equal(sent.length, 3);
  assert.deepEqual(sent[0].slice(0, 5), [
    "send",
    "--to",
    "bot:ちさすみ",
    "--type",
    "status",
  ]);
  assert.equal(sent[1][0], "ask");
  assert.deepEqual(sent[2].slice(0, 5), [
    "send",
    "--to",
    "dispatch:ctx_example",
    "--subject",
    "グラフを作って",
  ]);
});
