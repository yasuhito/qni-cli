// Linux PID namespace owns all descendants, including children that call setsid.
// Bubblewrap's parent-death signal and an independent timeout outlive JS timers.
const fs = require("node:fs"),
  path = require("node:path"),
  assert = require("node:assert/strict");
function lifetimeArguments(
  executable,
  args,
  { cwd, env, readOnly = [], writable = [], mounts = [], timeoutMs }
) {
  assert(Number.isFinite(timeoutMs) && timeoutMs > 0 && timeoutMs <= 360000);
  for (const policy of ["/etc/claude-code"])
    assert(
      !fs.existsSync(policy),
      "managed system policy requires separate review; do not hide or bypass it"
    );
  const result = [
    "--die-with-parent",
    "--new-session",
    "--unshare-user",
    "--unshare-pid",
    "--unshare-ipc",
    "--unshare-uts",
    "--hostname",
    "pilot",
    "--clearenv",
  ];
  const ro = new Set(["/usr", "/lib", "/lib64", ...readOnly, executable]);
  for (const source of [
    "/etc/resolv.conf",
    "/etc/hosts",
    "/etc/nsswitch.conf",
    "/etc/passwd",
    "/etc/group",
    "/etc/ssl/certs",
  ])
    if (fs.existsSync(source)) ro.add(source);
  for (const source of ro) {
    assert(path.isAbsolute(source));
    result.push("--ro-bind", fs.realpathSync(source), source);
  }
  result.push("--proc", "/proc", "--dev", "/dev", "--dir", "/tmp");
  for (const source of [...new Set(writable)]) {
    assert(path.isAbsolute(source) && fs.lstatSync(source).isDirectory());
    result.push("--bind", source, source);
  }
  for (const { source, destination } of mounts)
    result.push("--ro-bind", source, destination);
  for (const [name, value] of Object.entries(env))
    result.push("--setenv", name, value);
  result.push(
    "--chdir",
    cwd,
    "--remount-ro",
    "/",
    "--",
    "/usr/bin/timeout",
    "--signal=KILL",
    "--kill-after=1s",
    String(Math.ceil(timeoutMs / 1000)) + "s",
    executable,
    ...args
  );
  return result;
}
module.exports = { lifetimeArguments };
