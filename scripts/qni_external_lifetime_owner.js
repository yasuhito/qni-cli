// External measuring owner. No SDK imports, claims, results, stops or retries.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict"),
  { spawn } = require("node:child_process"),
  { writeNewJson } = require("./qni_durable_json");
const LIMIT_MS = 300000;
const shaFile = (f) =>
  crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
function linkFree(file) {
  assert.equal(path.resolve(file), file, "canonical path required");
  for (let p = file; ; p = path.dirname(p)) {
    try {
      assert(!fs.lstatSync(p).isSymbolicLink(), "symlink refused");
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
    if (p === path.dirname(p)) break;
  }
}
function statFields(text) {
  return text
    .slice(text.lastIndexOf(")") + 2)
    .trim()
    .split(/\s+/);
}
function captureInit(rootPid, rootFd) {
  if (rootFd === undefined) return null;
  const own = fs.readlinkSync("/proc/self/ns/pid");
  function walk(pid, fd, depth) {
    if (depth > 32) return null;
    const base = "/proc/self/fd/" + fd;
    const fields = statFields(fs.readFileSync(base + "/stat", "utf8"));
    if (["Z", "X"].includes(fields[0])) return null;
    const status = fs.readFileSync(base + "/status", "utf8"),
      ns = fs.readlinkSync(base + "/ns/pid"),
      ids = status
        .match(/^NSpid:\s+([\d\s]+)$/m)?.[1]
        .trim()
        .split(/\s+/)
        .map(Number);
    if (ids?.length > 1 && ids.at(-1) === 1 && ns !== own) {
      // Duplicate the held proc identity, never reopen a reusable numeric PID.
      const held = fs.openSync(
        base,
        fs.constants.O_RDONLY | fs.constants.O_DIRECTORY
      );
      return {
        fd: held,
        evidence: {
          initPid: pid,
          initNSpid: ids,
          pidNamespace: ns,
          initStartTicks: fields[19],
          observedAt: new Date().toISOString(),
          method:
            "held proc ancestry and directory identities; namespace init exit after Linux zap_pid_ns_processes",
        },
      };
    }
    const kids = fs
      .readFileSync(base + "/task/" + pid + "/children", "utf8")
      .trim();
    for (const kid of kids ? kids.split(/\s+/).map(Number) : []) {
      let childFd;
      try {
        childFd = fs.openSync(
          "/proc/" + kid,
          fs.constants.O_RDONLY |
            fs.constants.O_DIRECTORY |
            fs.constants.O_NOFOLLOW
        );
        const childFields = statFields(
          fs.readFileSync("/proc/self/fd/" + childFd + "/stat", "utf8")
        );
        if (Number(childFields[1]) !== pid) continue;
        // The held parent must still exist: prevents a reused parent PID from
        // proving ownership of an unrelated namespace after a traversal race.
        const parentFields = statFields(
          fs.readFileSync(base + "/stat", "utf8")
        );
        if (["Z", "X"].includes(parentFields[0])) continue;
        const found = walk(kid, childFd, depth + 1);
        if (found) return found;
      } catch (e) {
        if (!["ENOENT", "ESRCH", "EACCES", "EPERM"].includes(e.code)) throw e;
      } finally {
        if (childFd !== undefined) fs.closeSync(childFd);
      }
    }
    return null;
  }
  try {
    return walk(rootPid, rootFd, 0);
  } catch (e) {
    if (["ENOENT", "ESRCH", "EACCES", "EPERM"].includes(e.code)) return null;
    throw e;
  }
}
function initEnded(capture) {
  try {
    const fields = statFields(
      fs.readFileSync("/proc/self/fd/" + capture.fd + "/stat", "utf8")
    );
    assert.equal(
      fields[19],
      capture.evidence.initStartTicks,
      "proc identity drift"
    );
    // TASK_DEAD/zombie is reached after namespace init has killed and waited
    // for its namespace members. A zombie is not a running namespace consumer.
    return ["Z", "X"].includes(fields[0])
      ? {
          initTerminationConfirmed: true,
          procIdentityGone: false,
          exitState: fields[0],
        }
      : null;
  } catch (e) {
    if (["ENOENT", "ESRCH"].includes(e.code))
      return {
        initTerminationConfirmed: true,
        procIdentityGone: true,
        exitState: null,
      };
    throw e;
  }
}
function innerCommand(id, sourceSha) {
  const p = require("./qni_native_luna_remaining_v7_profile");
  return [
    "/usr/bin/timeout",
    "--signal=KILL",
    "300s",
    "/usr/bin/unshare",
    "--user",
    "--map-current-user",
    "--mount",
    "--pid",
    "--fork",
    "--mount-proc",
    "--kill-child=SIGKILL",
    process.execPath,
    p.entrypoint,
    "--run",
    id,
    sourceSha,
  ];
}
async function runOwned(options) {
  let {
    id,
    output,
    validationOnly = false,
    command,
    limitMs,
    onNamespaceObserved,
  } = options;
  assert(/^\d{3}$/.test(id), "invalid cell id");
  if (validationOnly === true) {
    assert(
      command?.length && Number.isFinite(limitMs) && limitMs > 0,
      "validation command and limit required"
    );
    const evidence = process.env.HOME + "/.local/share/qni-evidence",
      target = path.resolve(output);
    assert(
      target !== evidence &&
        !target.startsWith(evidence + "/") &&
        !evidence.startsWith(target + "/"),
      "evidence base forbidden in validation"
    );
  } else {
    assert.equal(validationOnly, false);
    assert.equal(command, undefined);
    assert.equal(limitMs, undefined);
    assert.equal(onNamespaceObserved, undefined);
    const c = require("./qni_paired_cell"),
      p = require("./qni_native_luna_remaining_v7_profile");
    assert.equal(
      options.checkedSourceSha,
      c.sourceSha(),
      "checked source required"
    );
    assert.equal(output, undefined);
    output = p.output;
    const plan = c.loadCandidate(undefined, p.name);
    c.assertEligible(id, output, p.name);
    c.validateAuthorization(plan, p.name);
    command = innerCommand(id, options.checkedSourceSha);
    limitMs = LIMIT_MS;
  }
  const cell = output + "/" + id,
    dest = cell + "/external-lifetime.json";
  linkFree(cell);
  // Refuse an existing destination even before spawn, including dangling links.
  try {
    fs.lstatSync(dest);
    throw new Error("existing evidence refused");
  } catch (e) {
    if (e.code !== "ENOENT") throw e;
  }
  const started = process.hrtime.bigint();
  const child = spawn(command[0], command.slice(1), { stdio: "inherit" });
  // Pin before yielding to libuv's child reaper; the spawned PID cannot be
  // reused before waitpid. Missing identity is a fail-closed observation.
  let rootFd;
  try {
    rootFd = fs.openSync(
      "/proc/" + child.pid,
      fs.constants.O_RDONLY | fs.constants.O_DIRECTORY | fs.constants.O_NOFOLLOW
    );
  } catch {}
  let capture = null,
    observationError = null;
  const observe = () => {
    if (capture || observationError) return;
    try {
      capture = captureInit(child.pid, rootFd);
      if (capture) onNamespaceObserved?.(child, capture.evidence);
    } catch (e) {
      observationError = e;
    }
  };
  const timer = setInterval(observe, 5);
  observe();
  try {
    const status = await new Promise((resolve, reject) => {
      child.once("error", reject);
      child.once("exit", (code, signal) => resolve({ code, signal }));
    });
    const elapsedMs = Number(process.hrtime.bigint() - started) / 1e6;
    clearInterval(timer);
    if (
      status.signal !== "SIGKILL" ||
      elapsedMs < limitMs ||
      !capture ||
      observationError
    )
      return status;
    let ended = initEnded(capture);
    // timeout can be reaped before unshare's SIGKILL cleanup has completed.
    // A bounded observation grace never signals processes or extends the run.
    const observationEnd = process.hrtime.bigint() + 1000000000n;
    while (!ended && process.hrtime.bigint() < observationEnd) {
      await new Promise((r) => setTimeout(r, 10));
      ended = initEnded(capture);
    }
    if (!ended) return status;
    linkFree(cell);
    if (fs.existsSync(cell + "/result.json")) return status;
    try {
      fs.lstatSync(cell + "/result.json");
      return status;
    } catch (e) {
      if (e.code !== "ENOENT") throw e;
    }
    try {
      linkFree(cell + "/claim.json");
      const s = fs.lstatSync(cell + "/claim.json");
      assert(s.isFile(), "claim must be regular");
    } catch (e) {
      if (e.code === "ENOENT") return status;
      throw e;
    }
    const claimSha256 = shaFile(cell + "/claim.json");
    writeNewJson(dest, {
      id,
      claimSha256,
      confirmedWallTimeout: true,
      ownedPidNamespaceEnded: true,
      limitMs: LIMIT_MS,
      elapsedMs,
      signal: status.signal,
      namespaceEvidence: { ...capture.evidence, ...ended },
      ownerScriptSha256: shaFile(__filename),
      at: new Date().toISOString(),
      provenanceNote:
        "measurement-based lifetime evidence; SIGKILL sender is not identified; status alone is ambiguous",
      ...(validationOnly
        ? { validationOnly: true, measuredLimitMs: limitMs }
        : {}),
    });
    return status;
  } finally {
    clearInterval(timer);
    if (capture) fs.closeSync(capture.fd);
    if (rootFd !== undefined) fs.closeSync(rootFd);
  }
}
if (require.main === module)
  (async () => {
    const [id, checkedSourceSha, ...extra] = process.argv.slice(2);
    assert.equal(extra.length, 0);
    const status = await runOwned({ id, checkedSourceSha });
    if (status.signal) process.kill(process.pid, status.signal);
    else process.exitCode = status.code;
  })().catch(() => {
    console.error("External lifetime owner refused; no model retry.");
    process.exitCode = 1;
  });
module.exports = { LIMIT_MS, shaFile, runOwned, innerCommand };
