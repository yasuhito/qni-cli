const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { pairs, renderUser, runPairs } = require("./qni_confirm_local");

test("all three effort settings start each condition twice in four repetitions", () => {
  const tasks = [
    { id: "confirmatory-authored/basic-gates/001", group: "authored" },
    { id: "confirmatory-random/clifford/2/a", group: "secondary" },
  ];
  const schedule = pairs(tasks);
  assert.equal(schedule.length, 24);
  for (const task of tasks) {
    for (const effort of ["off", "low", "medium"]) {
      const units = schedule.filter(
        (p) => p.id === task.id && p.effort === effort
      );
      assert.deepEqual(new Set(units.map((p) => p.rep)), new Set([0, 1, 2, 3]));
      assert.equal(units.filter((p) => p.arms[0] === "no-tools").length, 2);
    }
  }
  assert(schedule.slice(0, 12).every((p) => p.group === "authored"));
});

test("only the public task body and gate list enter the pinned prompt template", () => {
  const example =
    "# task\n\n## available_gates\n\n- H(target)\n\n## response_format\n\nJSON\n\n## neutral_task_body\n\nOLD BODY\n\nEND";
  assert.equal(
    renderUser(
      example,
      "OLD BODY",
      ["X(target)", "CNOT(control, target)"],
      "# New public body\n"
    ),
    "# task\n\n## available_gates\n\n- X(target)\n- CNOT(control, target)\n\n## response_format\n\nJSON\n\n## neutral_task_body\n\n# New public body\n\nEND"
  );
});

test("resume seals a claimed cell with a missing result and runs only its mate", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-confirm-resume-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const task = {
    id: "example/task",
    effort: "low",
    rep: 0,
    group: "authored",
    arms: ["no-tools", "qni-assisted"],
  };
  const requested = [];
  const options = {
    root,
    schedule: [task],
    hostBusy: () => false,
    launch: async (cell) => {
      requested.push(cell.arm);
      if (cell.arm === "no-tools") throw new Error("interruption");
      return "finished";
    },
  };
  await assert.rejects(runPairs(options), /interruption/);
  await runPairs(options);
  await runPairs(options);
  assert.deepEqual(requested, ["no-tools", "qni-assisted"]);
});

test("a recovered authentication failure halts before dispatching the next arm", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-confirm-auth-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const task = {
    id: "example/task",
    effort: "low",
    rep: 0,
    group: "authored",
    arms: ["no-tools", "qni-assisted"],
  };
  const options = {
    root,
    schedule: [task],
    hostBusy: () => false,
    launch: async () => {
      throw new Error("interruption");
    },
  };
  await assert.rejects(runPairs(options), /interruption/);
  await runPairs({
    ...options,
    recovered: () => "auth_error",
    launch: () =>
      assert.fail("no additional dispatch while authentication is paused"),
  });
  assert.equal(
    JSON.parse(fs.readFileSync(path.join(root, "paused.json"))).state,
    "auth_error"
  );
});
