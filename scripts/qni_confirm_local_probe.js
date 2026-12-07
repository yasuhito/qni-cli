const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync } = require("node:child_process");
const { SDK } = require("./qni_paired_cell");
const { runDevCell } = require("./qni_dev_cell");
const { boundedProcess } = require("./qni_pilot_tool");

const repo = path.resolve(__dirname, "..");
const planDir = path.join(repo, "confirm-plan");
const candidate = "two-stage-check-required-v2";
const digest = (value) =>
  crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");

async function probe(efforts = ["low"]) {
  const scratch = fs.mkdtempSync(
    path.join(os.tmpdir(), "qni-confirm-offline-")
  );
  try {
    execFileSync(
      process.execPath,
      [
        path.join(__dirname, "qni_dev_sandbox_trial.js"),
        "--guest-check",
        "check-state-v2",
      ],
      { cwd: repo, stdio: "inherit" }
    );
    const sdk = await import(SDK);
    const piAi = path.join(path.dirname(SDK), "../../pi-ai/dist");
    const { stream } = await import(piAi + "/api/openai-codex-responses.js");
    const { createAssistantMessageEventStream } = await import(
      piAi + "/utils/event-stream.js"
    );
    const runtime = await sdk.ModelRuntime.create({
      authPath: scratch + "/absent",
      modelsPath: null,
      refreshOnCreate: false,
      allowModelNetwork: false,
    });
    const url = "http://127.0.0.1:1";
    const getModel = runtime.getModel.bind(runtime);
    runtime.getModel = (...args) => ({ ...getModel(...args), baseUrl: url });
    runtime.hasConfiguredAuth = () => true;
    const apiKey =
      "x." +
      Buffer.from(
        JSON.stringify({
          "https://api.openai.com/auth": {
            chatgpt_account_id: "offline-fixture",
          },
        })
      ).toString("base64") +
      ".x";
    let payloads = [];
    runtime.streamSimple = (model, context, options) => {
      const fixture = createAssistantMessageEventStream();
      void stream(model, context, {
        ...options,
        apiKey,
        onPayload(body) {
          payloads.push(body);
          throw new Error("offline capture before HTTP");
        },
      })
        .result()
        .then((outcome) => {
          const message = {
            ...outcome,
            content: [{ type: "text", text: '{"operations":[]}' }],
            stopReason: "stop",
            errorMessage: undefined,
          };
          fixture.push({ type: "start", partial: message });
          fixture.push({ type: "done", reason: "stop", message });
        });
      return fixture;
    };
    const plan = JSON.parse(fs.readFileSync(planDir + "/plan.json"));
    const scheduled = new Set(
      JSON.parse(fs.readFileSync(planDir + "/schedule.json")).map(
        (pair) => pair.id
      )
    );
    const tool = JSON.parse(fs.readFileSync(planDir + "/qni-tool.json"));
    const extension = fs
      .readFileSync(
        path.join(
          __dirname,
          "qni_dev_variants/two-stage-check-v1/check-description.txt"
        ),
        "utf8"
      )
      .trimEnd();
    const nextText = fs
      .readFileSync(
        path.join(
          __dirname,
          "qni_dev_variants/two-stage-check-required-v1/stage-two.txt"
        ),
        "utf8"
      )
      .trimEnd();
    const fake = {
      sdk,
      modelRuntime: runtime,
      expectedBaseUrl: url,
      grade: async (task) => ({
        code: 0,
        stdout: JSON.stringify({
          taskId: task.taskId,
          status: "passed",
          exitCode: 0,
        }),
      }),
      verifyRequired: async () => ({ compliant: true, status: "verified" }),
    };
    const normalize = ({ prompt_cache_key, ...body }) => digest(body);
    const checks = [];
    for (const { taskId } of plan.tasks.filter((task) =>
      scheduled.has(task.taskId)
    ))
      for (const effort of efforts) {
        payloads = [];
        const common = {
          taskId,
          rep: 0,
          effort,
          outRoot: scratch,
          planDir,
          fake,
        };
        const baseline = await runDevCell({ ...common, arm: "no-tools" });
        const assisted = await runDevCell({
          ...common,
          arm: "qni-assisted",
          variant: candidate,
        });
        assert.equal(baseline.failure, null);
        assert.equal(assisted.failure, null);
        assert.equal(payloads.length, 3, taskId);
        const [control, first, second] = payloads;
        assert.equal(normalize(control), normalize(first), taskId);
        assert.equal(first.tools, undefined);
        assert(!first.input.some((item) => item.type === "additional_tools"));
        assert.equal(first.prompt_cache_key, second.prompt_cache_key);
        const declarations = second.input.filter(
          (item) => item.type === "additional_tools"
        );
        assert.deepEqual(
          declarations.flatMap((item) =>
            item.tools.map(({ name, description, parameters }) => ({
              name,
              description,
              parameters,
            }))
          ),
          [{ ...tool, description: tool.description + "\n" + extension }]
        );
        assert.equal(
          second.input.findLast((item) => item.role === "user").content[0].text,
          nextText
        );
        checks.push([taskId, effort, normalize(first)]);
      }
    console.log(
      JSON.stringify({
        matched: checks.length,
        payloadDigests: digest(checks),
        modelRequestsSent: 0,
        checkV2AndExistingCommands: "passed",
      })
    );
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

async function gradeReferences(manifest) {
  const rows = fs
    .readFileSync(path.join(manifest, "files-and-paths.jsonl"), "utf8")
    .trimEnd()
    .split("\n")
    .map(JSON.parse);
  const plan = JSON.parse(fs.readFileSync(planDir + "/plan.json"));
  assert.equal(rows.length, 552);
  const { convertNeutralCircuitJsonToQniSubmission: convert } = require(
    path.join(repo, "dist/evaluation_runner/neutral_circuit_json_submission.js")
  );
  const scratch = fs.mkdtempSync(
    path.join(os.tmpdir(), "qni-confirm-reference-")
  );
  try {
    for (const row of rows) {
      const task = plan.tasks.find((t) => t.taskId === row.id);
      const role = row.group === "public" ? "answer" : "reference.json";
      const answer = fs.readFileSync(row.paths[role]);
      assert.equal(
        crypto.createHash("sha256").update(answer).digest("hex"),
        row.files.find((f) => f.file === role).sha256
      );
      const submit = path.join(scratch, "submission.qni");
      fs.writeFileSync(
        submit,
        convert({
          availableGates: task.availableGates,
          submissionText: answer.toString("utf8"),
        })
      );
      const grade = await boundedProcess(
        process.execPath,
        [
          repo + "/dist/bin/qni.js",
          "benchmark",
          "run",
          repo + "/benchmarks/quantum-katas/" + row.id + ".md",
          submit,
          "--json",
        ],
        { cwd: repo, timeoutMs: 10000, maxBytes: 1048576 }
      );
      assert.equal(grade.reason, null, row.id);
      assert.equal(grade.code, 0, row.id);
      const result = JSON.parse(grade.stdout);
      assert.equal(result.taskId, row.id);
      assert.equal(result.status, "passed", row.id);
    }
    console.log(
      JSON.stringify({ referencesPassed: rows.length, modelRequestsSent: 0 })
    );
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

module.exports = { probe, gradeReferences };
