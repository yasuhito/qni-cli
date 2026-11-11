const fs = require("node:fs"),
  path = require("node:path");

const MAX_RECORDS = 128,
  MAX_BYTES = 64 * 1024;

// Measurement only: no deadline enforcement, extension, scheduling or requests.
// The caller must check its remaining budget before expensive work.
function createFinishJournal(artifacts, finishDeadline) {
  if (!Number.isFinite(finishDeadline))
    throw new TypeError("finite finish deadline required");
  const started = process.hrtime.bigint(),
    file = path.join(artifacts, "finish-phases.jsonl");
  const fd = fs.openSync(file, "wx", 0o600);
  fs.closeSync(fd);
  let records = 0,
    bytes = 0,
    previousRecordWriteMs;

  function record(phase, event, error, actionElapsedMs) {
    if (typeof phase !== "string" || !/^[a-zA-Z0-9_.:-]{1,128}$/.test(phase))
      throw new TypeError("bounded phase identifier required");
    const now = Date.now(),
      entry = {
        phase,
        event,
        iso: new Date(now).toISOString(),
        elapsedMs: Number(process.hrtime.bigint() - started) / 1e6,
        remainingMs: finishDeadline - now,
      };
    if (previousRecordWriteMs !== undefined)
      entry.previousRecordWriteMs = previousRecordWriteMs;
    if (actionElapsedMs !== undefined) entry.actionElapsedMs = actionElapsedMs;
    if (event === "error") {
      // Never persist messages, callback results, stacks or arbitrary objects.
      const name = error instanceof Error ? error.name : "Error";
      entry.errorName =
        typeof name === "string" && /^[A-Za-z][A-Za-z0-9]{0,63}$/.test(name)
          ? name
          : "Error";
    }
    const line = JSON.stringify(entry) + "\n",
      size = Buffer.byteLength(line);
    if (records >= MAX_RECORDS || bytes + size > MAX_BYTES)
      throw new Error("finish journal record limit");
    const writeStarted = process.hrtime.bigint(),
      appendFd = fs.openSync(file, "a", 0o600);
    try {
      // Synchronous publication survives process death, not necessarily power loss.
      fs.writeFileSync(appendFd, line);
    } finally {
      fs.closeSync(appendFd);
    }
    previousRecordWriteMs =
      Number(process.hrtime.bigint() - writeStarted) / 1e6;
    records++;
    bytes += size;
  }

  return {
    mark(phase) {
      record(phase, "mark");
    },
    sync(phase, action) {
      record(phase, "start");
      const actionStarted = process.hrtime.bigint();
      let result;
      try {
        result = action();
      } catch (error) {
        const actionElapsedMs =
          Number(process.hrtime.bigint() - actionStarted) / 1e6;
        record(phase, "error", error, actionElapsedMs);
        throw error;
      }
      const actionElapsedMs =
        Number(process.hrtime.bigint() - actionStarted) / 1e6;
      record(phase, "end", undefined, actionElapsedMs);
      return result;
    },
    async async(phase, action) {
      record(phase, "start");
      const actionStarted = process.hrtime.bigint();
      let result;
      try {
        result = await action();
      } catch (error) {
        const actionElapsedMs =
          Number(process.hrtime.bigint() - actionStarted) / 1e6;
        record(phase, "error", error, actionElapsedMs);
        throw error;
      }
      const actionElapsedMs =
        Number(process.hrtime.bigint() - actionStarted) / 1e6;
      record(phase, "end", undefined, actionElapsedMs);
      return result;
    },
  };
}

module.exports = { createFinishJournal };
