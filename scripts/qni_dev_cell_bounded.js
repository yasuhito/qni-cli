// Development entry point for the frozen cell driver with a compact grading ledger.
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { compileFunction, constants } = require("node:vm");
const paired = require("./qni_paired_cell");
const { writeNewJson } = require("./qni_durable_json");

const frozenPath = require.resolve("./qni_dev_cell");
const extensionPath = require.resolve("./qni_paired_extension");
const sha256 = (input) => createHash("sha256").update(input).digest("hex");

function loadPairedExtension(modelRequests, toolAttempts) {
  assert([64, 128, 192].includes(modelRequests));
  assert([128, 256].includes(toolAttempts));
  if (modelRequests === 64 && toolAttempts === 128)
    return require("./qni_paired_extension");
  const source = fs.readFileSync(extensionPath, "utf8");
  assert.equal(
    sha256(source),
    "6bb6036225398fa0ddc274288d97e37334b122ee7a9b885aced2da858c21e2e3",
    "review the request budget against the changed paired extension"
  );
  const requests = "requests === (nativeAssistance ? 64 : 6)";
  const calls = "calls > (nativeAssistance ? 128 : 12)";
  assert.equal(source.split(requests).length, 2);
  assert.equal(source.split(calls).length, 2);
  const extension = { exports: {} };
  compileFunction(
    source
      .replace(
        requests,
        `requests === (nativeAssistance ? ${modelRequests} : 6)`
      )
      .replace(calls, `calls > (nativeAssistance ? ${toolAttempts} : 12)`),
    ["require", "module"],
    { filename: extensionPath }
  )(require, extension);
  return extension.exports;
}

function createGradingLedger(artifacts, stop) {
  const file = path.join(artifacts, "events.jsonl");
  let latest,
    latestWithUsage,
    failed = false;

  function append(event) {
    if (failed) return;
    try {
      fs.appendFileSync(file, JSON.stringify(event) + "\n", {
        mode: 0o600,
        flush: true,
      });
    } catch {
      failed = true;
      stop("ledger_error");
    }
  }

  function flushSnapshots() {
    // Accounting needs the last known usage and the last observed snapshot,
    // which can differ when the last snapshot has missing usage.
    if (latestWithUsage && latestWithUsage !== latest) append(latestWithUsage);
    if (latest) append(latest);
    latest = latestWithUsage = undefined;
  }

  function save(event) {
    const { type, message } = event;
    if (type === "message_start" || type === "message_update") {
      if (message?.role !== "assistant") return;
      if (
        latest &&
        (latest.turn !== event.turn ||
          latest.requestAdmitted !== event.requestAdmitted)
      ) {
        flushSnapshots();
      }
      latest = { ...event, message: { ...message, content: [] } };
      if (message.usage) latestWithUsage = latest;
      return;
    }
    if (type === "message_end" && message?.role === "assistant") {
      flushSnapshots();
      append({
        ...event,
        message: {
          ...message,
          content: message.content?.filter((part) => part.type !== "thinking"),
        },
      });
    } else if (
      (type === "message_end" && message?.role === "toolResult") ||
      ["request", "tool_attempt", "tool_result"].includes(type)
    ) {
      append(event);
    }
  }

  return { save, flushSnapshots };
}

const transportCategories = [
  ["headers_timeout", /\bresponse headers timed out\b/i],
  [
    "incomplete_stream",
    /stream ended (?:before a terminal response event|without a stop reason)/i,
  ],
  ["invalid_stream", /\binvalid codex sse json\b/i],
  ["socket_closed", /\b(?:UND_ERR_SOCKET|ECONNRESET|terminated)\b/i],
  [
    "network_timeout",
    /\b(?:UND_ERR_BODY_TIMEOUT|UND_ERR_HEADERS_TIMEOUT|ETIMEDOUT)\b/i,
  ],
];

function transportObservation(message, providerFailure) {
  const error = String(message.errorMessage ?? "");
  const category = transportCategories.find(([, pattern]) =>
    pattern.test(error)
  )?.[0];
  const httpStatus = /^(50[0234]):/.exec(error)?.[1];
  if (!providerFailure && !category && !httpStatus) return undefined;
  return {
    category,
    httpStatus: httpStatus === undefined ? undefined : Number(httpStatus),
    providerFailure,
  };
}

async function runDevCell(options) {
  const source = fs.readFileSync(frozenPath, "utf8");
  const frozenDriverSha256 = sha256(source);
  assert.equal(
    frozenDriverSha256,
    "1cef675651c3393c4e14d350d0b3a22904814c7cd0a3147847d1cd7e71beb536",
    "review the recording adapter against the changed cell driver"
  );
  const wallMs = options.limits?.wallMs ?? 300000;
  const modelRequests = options.limits?.modelRequests ?? 64;
  const toolAttempts = options.limits?.toolAttempts ?? 128;
  const extension = loadPairedExtension(modelRequests, toolAttempts);
  let evaluationSource = source;
  if ([450000, 1320000, 1800000, 2400000].includes(wallMs)) {
    // Extend only the wall-time ceiling. The shared deadline calculation,
    // startup budget and tool limits still come from the pinned driver.
    const ceiling = "wallMs > 0 && wallMs <= 300000";
    assert.equal(source.split(ceiling).length, 2);
    evaluationSource = source.replace(
      ceiling,
      "wallMs > 0 && wallMs <= " + wallMs
    );
  }
  if (options.observeTransport === true) {
    const projection = "record.message = safeMessage(e.message);";
    const toolHook = "else pairedExtension(pi, extensionOptions);";
    assert.equal(evaluationSource.split(projection).length, 2);
    assert.equal(evaluationSource.split(toolHook).length, 2);
    evaluationSource = evaluationSource
      .replace(
        toolHook,
        toolHook +
          `
          pi.on("provider_stream_event", ({ data }) =>
            observeProviderFailure(data, controller.requests));`
      )
      .replace(
        projection,
        projection +
          `
        if (e.type === "message_end" && e.message.role === "assistant" && e.message.stopReason === "error")
          record.transport = observeTransportFailure(e.message, controller.requests);`
      );
  }
  if (options.sharedPromptWorkspace === true) {
    // The two budgets use sibling evidence directories and the same displayed
    // cwd. The actual workspace still belongs to the individual cell.
    const workspaceDeclaration =
      /const promptWorkspace =\n[\s\S]*?\n      : workspace;/;
    assert.match(evaluationSource, workspaceDeclaration);
    evaluationSource = evaluationSource.replace(
      workspaceDeclaration,
      'const promptWorkspace = path.join(path.dirname(dest), "prompt-workspaces", effort + "-" + slug(taskId));'
    );
  }
  const recording = {
    policy: "grading-events-v1",
    driverSha256: sha256(fs.readFileSync(__filename)),
    frozenDriverSha256,
    frozenPairedSha256: paired.sourceSha(),
    transcriptCompacted: true,
    wallMs,
    modelRequests,
    toolAttempts,
    observeTransport: options.observeTransport === true,
    pairedExtensionSha256: sha256(fs.readFileSync(extensionPath)),
    sharedPromptWorkspace: options.sharedPromptWorkspace === true,
  };
  let ledger;
  const adaptedPaired = {
    ...paired,
    createLedger(artifacts, stop) {
      writeNewJson(path.join(artifacts, "recording.json"), recording);
      ledger = createGradingLedger(artifacts, stop);
      return ledger.save;
    },
    recoverEvents(artifacts) {
      ledger.flushSnapshots();
      return paired.recoverEvents(artifacts);
    },
  };

  // Resolve the frozen driver's CommonJS imports locally. Only this invocation
  // sees the ledger adapter, including if both entry points are loaded together.
  // Use a separate evidence root rather than mixing this policy with old runs.
  const frozen = { exports: {} };
  let providerFailure;
  compileFunction(
    evaluationSource.replace(
      "/qni-evidence/dev-loop-20261123",
      "/qni-evidence/dev-record-limit-v1"
    ),
    [
      "require",
      "module",
      "__dirname",
      "__filename",
      "observeProviderFailure",
      "observeTransportFailure",
    ],
    {
      filename: frozenPath,
      importModuleDynamically: constants.USE_MAIN_CONTEXT_DEFAULT_LOADER,
    }
  )(
    (id) => {
      if (id === "./qni_paired_cell") return adaptedPaired;
      if (id === "./qni_paired_extension") return extension;
      return require(id);
    },
    frozen,
    __dirname,
    frozenPath,
    (data, request) => {
      if (data?.type !== "response.failed" && data?.type !== "error") return;
      const code = data.code ?? data.error?.code ?? data.response?.error?.code;
      providerFailure = {
        request,
        event: data.type,
        code: [
          "server_error",
          "timeout",
          "deadline_exceeded",
          "request_timeout",
          "stream_timeout",
          "internal_error",
          "rate_limit_exceeded",
          "context_length_exceeded",
        ].includes(code)
          ? code
          : undefined,
      };
    },
    (message, request) =>
      transportObservation(
        message,
        providerFailure?.request === request ? providerFailure : undefined
      )
  );
  return frozen.exports.runDevCell(options);
}

if (require.main === module) {
  (async () => {
    assert.equal(process.argv.length, 3);
    const { kind, failure, elapsedMs } = await runDevCell(
      JSON.parse(process.argv[2])
    );
    console.log(JSON.stringify({ kind, failure, ms: elapsedMs }));
  })().catch(() => {
    console.error("Bounded dev cell refused; sensitive error text omitted.");
    process.exitCode = 1;
  });
}

module.exports = { runDevCell };
