const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { Given } = require("@cucumber/cucumber");

Given(
  "乱数状態で恒等回路と比較する課題と {string} の提出がある",
  function (testCase) {
    const source = {
      id: "wide-unitary",
      title: "16量子ビットの恒等回路",
      qubits: 16,
      available_gates: ["Z(target)", "GlobalPhase(angle, target)"],
      allowed_commands: ["qni add"],
      checks: {
        tolerance: 1e-8,
        items: [
          {
            type: "unitary",
            up_to_global_phase: true,
            reference_circuit: { qubits: 16, cols: [] },
            random_probes: { seed: "ab".repeat(32), count: 8 },
          },
        ],
      },
    };
    const controls = Array.from({ length: 15 }, (_, index) => index).join(",");
    const commands = {
      "basis-phase": `qni add Z --qubit 15 --control ${controls} --step 0\n`,
      "global-phase": "qni add GlobalPhase --angle pi/3 --qubit 15 --step 0\n",
    };
    assert.ok(commands[testCase]);
    fs.writeFileSync(
      path.join(this.scenarioDir, "task.md"),
      `---\n${JSON.stringify(source)}\n---\n`
    );
    fs.writeFileSync(
      path.join(this.scenarioDir, "answer.qni"),
      commands[testCase]
    );
  }
);
