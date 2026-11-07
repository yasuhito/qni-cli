const { test: nodeTest } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const {
  prepare,
  executeCell,
  runRpc,
  observedTotals,
} = require("./qni_assistance_pilot");
const ROOT = path.resolve(__dirname, ".."),
  compiled = path.join(ROOT, "tmp/typescript-tests/src");
// Real scoped lsof checks must not scan an unrelated host's process table.
const test = (name, fn) =>
  nodeTest(name, async (context) => {
    if (process.env.QNI_RPC_CONSUMER_NAMESPACE === "1") return fn(context);
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const result = require("node:child_process").spawnSync(
      "/usr/bin/unshare",
      [
        "--user",
        "--map-current-user",
        "--mount",
        "--pid",
        "--fork",
        "--mount-proc",
        "--kill-child=SIGKILL",
        process.execPath,
        "--test",
        "--test-reporter=tap",
        "--test-name-pattern",
        "^" + escaped + "$",
        __filename,
      ],
      {
        env: {
          PATH: process.env.PATH,
          LANG: "C.UTF-8",
          QNI_RPC_CONSUMER_NAMESPACE: "1",
        },
        encoding: "utf8",
        timeout: 120000,
      }
    );
    assert.equal(result.error, undefined);
    assert.equal(result.status, 0, result.stdout + result.stderr);
    assert.match(
      result.stdout,
      /^# pass 1$/m,
      "namespace child must actually execute its selected test"
    );
    assert.match(result.stdout, /^# fail 0$/m);
  });
function temp() {
  return fs.mkdtempSync(path.join(os.tmpdir(), "qni-pilot-rpc-test-"));
}
function cleanupTestRoot(root) {
  // Never bypass a failed owned-HOME consumer check in a test finally block.
  if (fs.existsSync(path.join(root, "pilot/active-home"))) return;
  fs.rmSync(root, { recursive: true, force: true });
}
function fakeRpc() {
  return path.join(ROOT, "test/fixtures/qni_pilot_rpc.cjs");
}
function setup(root) {
  const dir = path.join(root, "bridge-src");
  fs.mkdirSync(dir);
  const bridge = path.join(dir, "bridge.js");
  fs.writeFileSync(
    bridge,
    "// synthetic bridge placeholder; never loaded by fixture"
  );
  return prepare(path.join(root, "pilot"), {
    compiled,
    bridgeExtension: bridge,
    validationOnly: true,
  });
}
test("prepares exactly eight fresh fixed-task cells with identical prompts and no model execution", () => {
  const root = temp();
  try {
    const p = setup(root);
    assert.equal(p.protocol.cells.length, 8);
    assert(
      p.protocol.cells.every(
        (c) =>
          c.taskId === "basic-gates/two-qubit-gate-1" && c.thinking === "high"
      )
    );
    assert.equal(p.protocol.tokenHardLimits, false);
    assert.equal(p.protocol.billingStopGuaranteed, false);
    assert(!fs.existsSync(path.join(p.output, "00")));
    assert.match(
      fs.readFileSync(path.join(p.output, "user.txt"), "utf8"),
      /asin\/acos\/atan/
    );
    assert.throws(() => setup(root));
  } finally {
    cleanupTestRoot(root);
  }
});
test("mock RPC executes all eight cells, grades privately and does not reuse either arm workspace", async () => {
  const root = temp();
  try {
    const p = setup(root),
      fake = fakeRpc(root),
      inodes = new Set(),
      modelPaths = new Set();
    for (const cell of p.protocol.cells) {
      const r = await executeCell(p.output, cell.id, {
        piCommand: { command: process.execPath, prefix: [fake, "ok"] },
      });
      assert.equal(r.failure, null, JSON.stringify(r));
      assert.equal(r.validationOnly, true);
      inodes.add(r.workspaceIdentity);
      modelPaths.add(r.workspaceModelPath);
      assert(!fs.existsSync(path.join(p.output, "active-workspace")));
      assert.equal(r.visibleTurns.length, 1);
      assert.equal(r.observedReportedTotals.output, 5);
      assert.equal(r.allUpstreamUsage, null);
      assert(["failed", "passed", "disallowed"].includes(r.grading.status));
      const circuit = path.join(p.output, cell.id, "workspace/circuit.json");
      assert.equal(fs.existsSync(circuit), cell.arm === "qni-assisted");
    }
    assert.equal(inodes.size, 8);
    assert.equal(modelPaths.size, 1);
    await assert.rejects(
      executeCell(p.output, "00", {
        piCommand: { command: process.execPath, prefix: [fake, "ok"] },
      })
    );
    await assert.rejects(
      executeCell(p.output, "08", {
        piCommand: { command: process.execPath, prefix: [fake, "ok"] },
      })
    );
  } finally {
    cleanupTestRoot(root);
  }
});
for (const mode of [
  "missing",
  "burst",
  "wrong",
  "endpoint",
  "response-wrong",
  "error",
  "recovery",
  "timeout",
  "duplicate",
  "malformed",
  "ui",
])
  test("stops on " + mode + " without fallback or a later cell", async () => {
    const root = temp();
    try {
      const p = setup(root),
        fake = fakeRpc(root);
      const r = await executeCell(p.output, "00", {
        piCommand: { command: process.execPath, prefix: [fake, mode] },
        answerWallMs: 70,
        setupMs: 2000,
        outerMs: 3000,
      });
      assert(r.failure);
      if (mode === "burst") {
        assert.equal(
          r.answerWallMs,
          null,
          "no task send after the first protocol error"
        );
        assert.equal(r.taskPromptSendAttempted, false);
        assert.equal(
          r.visibleTurns[0].usage.output,
          3,
          "retain late partial accounting after stop"
        );
      }
      assert(fs.existsSync(path.join(p.output, "STOP.json")));
      if (["missing", "wrong", "endpoint"].includes(mode))
        assert(!fs.existsSync(path.join(p.output, "00/ordinary-prompt-sent")));
      await assert.rejects(
        executeCell(p.output, "01", {
          piCommand: { command: process.execPath, prefix: [fake, "ok"] },
        })
      );
      assert.equal(r.upstreamBillingStopGuaranteed, false);
    } finally {
      cleanupTestRoot(root);
    }
  });
test("missing terminal usage remains unknown, not fabricated as zero", async () => {
  const root = temp();
  try {
    const p = setup(root),
      fake = fakeRpc(root),
      r = await executeCell(p.output, "00", {
        piCommand: {
          command: process.execPath,
          prefix: [fake, "missing-usage"],
        },
      });
    assert.equal(r.failure, null);
    assert.equal(r.usageIncomplete, true);
    assert.equal(r.visibleTurns[0].usage, null);
    assert.equal(r.observedReportedTotals, null);
  } finally {
    cleanupTestRoot(root);
  }
});
test("approval, validation-only and input-freeze gates stop before workspace creation", async () => {
  const root = temp();
  try {
    const p = setup(root);
    await assert.rejects(executeCell(p.output, "00"));
    await assert.rejects(
      executeCell(p.output, "00", {
        allowModelCalls: true,
        approvedProtocolSha256: p.sha256,
      })
    );
    assert(!fs.existsSync(path.join(p.output, "00")));
    fs.appendFileSync(path.join(p.output, "user.txt"), "tampered");
    await assert.rejects(
      executeCell(p.output, "00", {
        piCommand: { command: process.execPath, prefix: [fakeRpc(root), "ok"] },
      })
    );
    assert(!fs.existsSync(path.join(p.output, "00")));
  } finally {
    cleanupTestRoot(root);
  }
});

test("usage aggregates finalized messages only, with reasoning a subset of output", () => {
  assert.deepEqual(
    observedTotals([
      {
        usage: {
          input: 1,
          output: 7,
          cacheRead: 2,
          cacheWrite: 3,
          reasoning: 5,
        },
      },
      {
        usage: {
          input: 4,
          output: 8,
          cacheRead: 5,
          cacheWrite: 6,
          reasoning: 6,
        },
      },
    ]),
    { input: 5, output: 15, cacheRead: 7, cacheWrite: 9, reasoning: 11 }
  );
  assert.equal(observedTotals([{}]), null);
});
test("rejects inherited alternate-provider routing before sending a task", async () => {
  const root = temp(),
    old = process.env.CLAUDE_CODE_USE_BEDROCK;
  try {
    process.env.CLAUDE_CODE_USE_BEDROCK = "synthetic-route";
    const p = setup(root),
      r = await executeCell(p.output, "00", {
        piCommand: {
          command: process.execPath,
          prefix: [fakeRpc(root), "ok"],
          inheritedEnvironment: { CLAUDE_CODE_USE_BEDROCK: "synthetic-route" },
        },
      });
    assert(r.failure);
    assert(!fs.existsSync(path.join(p.output, "00/ordinary-prompt-sent")));
  } finally {
    if (old === undefined) delete process.env.CLAUDE_CODE_USE_BEDROCK;
    else process.env.CLAUDE_CODE_USE_BEDROCK = old;
    cleanupTestRoot(root);
  }
});
test("temporary HOME and credential canary are not retained in cell artifacts", async () => {
  const root = temp();
  try {
    const p = setup(root),
      r = await executeCell(p.output, "00", {
        piCommand: {
          command: process.execPath,
          prefix: [fakeRpc(root), "home-canary"],
        },
      });
    assert.equal(r.failure, null);
    assert(
      !fs.existsSync(path.join(p.output, "00/home")),
      "must not archive temporary HOME"
    );
    assert(
      !fs.existsSync(path.join(p.output, "active-home")),
      "owned temporary HOME must be cleaned after consumer exit"
    );
    assert.equal(r.homeCleanup.deleted, true);
    function scan(dir) {
      for (const name of fs.readdirSync(dir)) {
        const p = path.join(dir, name),
          s = fs.lstatSync(p);
        if (s.isDirectory()) scan(p);
        else if (s.isFile())
          assert(
            !fs
              .readFileSync(p)
              .includes(Buffer.from("SYNTHETIC_CANARY_NOT_RETAINED")),
            "credential canary leaked into retained artifacts"
          );
      }
    }
    scan(path.join(p.output, "00"));
  } finally {
    cleanupTestRoot(root);
  }
});
test("preparation refuses nonempty credential bindings before inspecting any credential path", () => {
  const root = temp();
  try {
    assert.throws(
      () =>
        prepare(path.join(root, "pilot"), {
          compiled,
          validationOnly: true,
          bridgeExtension: "/synthetic/not-present",
          credentialBindings: { pi: "/synthetic/not-present-secret" },
        }),
      /disabled/
    );
    assert(!fs.existsSync(path.join(root, "pilot")));
  } finally {
    cleanupTestRoot(root);
  }
});
test("startup failure explicitly reports retained private HOME without forcing deletion", async () => {
  const root = temp();
  let home;
  try {
    const p = setup(root);
    home = path.join(p.output, "active-home");
    const r = await executeCell(p.output, "00", {
      piCommand: { command: "relative-invalid-command", prefix: [] },
    });
    assert.equal(r.homeCleanup.homeRetained, true);
    assert.equal(r.homeCleanup.private, true);
    assert.equal(r.homeCleanup.path, home);
    assert.equal(r.homeCleanup.reason, "consumer-exit-unconfirmed");
    assert.equal(r.homeCleanup.deleted, false);
    assert(fs.existsSync(home));
    assert.equal(fs.statSync(home).mode & 0o777, 0o700);
    assert.deepEqual(
      JSON.parse(fs.readFileSync(path.join(p.output, "00/result.json")))
        .homeCleanup,
      r.homeCleanup
    );
  } finally {
    if (home && fs.existsSync(home))
      require("./qni_pilot_environment").cleanupOwnedHome(home, {
        consumersEnded: true,
      });
    cleanupTestRoot(root);
  }
});
test("lsof warning retains private HOME and reports an unverified consumer check", async () => {
  const root = temp(),
    cp = require("node:child_process"),
    spawnSync = cp.spawnSync;
  let home;
  try {
    const p = setup(root);
    home = path.join(p.output, "active-home");
    cp.spawnSync = (command, args, options) =>
      command === "/usr/bin/lsof" && args.includes(home)
        ? { status: 1, stdout: "", stderr: "synthetic warning" }
        : spawnSync(command, args, options);
    const r = await executeCell(p.output, "00", {
      piCommand: { command: process.execPath, prefix: [fakeRpc(root), "ok"] },
    });
    assert.equal(r.failure, "temporary-home-cleanup-blocked");
    assert.equal(r.homeCleanup.homeRetained, true);
    assert.equal(r.homeCleanup.private, true);
    assert.equal(r.homeCleanup.path, home);
    assert.equal(
      r.homeCleanup.reason,
      "consumer-check-or-home-identity-unverified"
    );
    assert.equal(r.homeCleanup.deleted, false);
    assert(fs.existsSync(home));
  } finally {
    cp.spawnSync = spawnSync;
    if (home && fs.existsSync(home))
      require("./qni_pilot_environment").cleanupOwnedHome(home, {
        consumersEnded: true,
      });
    cleanupTestRoot(root);
  }
});
module.exports = { fakeRpc };
