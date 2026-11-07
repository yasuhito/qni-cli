const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  { spawn } = require("node:child_process");
const {
  initializeHome,
  cleanupOwnedHome,
  loopbackModels,
  credentialMounts,
} = require("./qni_pilot_environment");
const root = () => fs.mkdtempSync(path.join(os.tmpdir(), "qni-home-cleanup-"));
test("owned HOME cleanup requires closed consumers and an unchanged directory identity", () => {
  const dir = root(),
    home = path.join(dir, "active-home");
  const cp = require("node:child_process"),
    original = cp.spawnSync;
  cp.spawnSync = (command, args, options) => {
    assert.equal(command, "/usr/bin/lsof");
    assert.deepEqual(args, ["-t", "+D", home]);
    assert.equal(options.timeout, 5000);
    return { status: 1, stdout: "", stderr: "" };
  };
  try {
    initializeHome(home, {}, {});
    assert.throws(() => cleanupOwnedHome(home, { consumersEnded: false }));
    assert(fs.existsSync(home));
    const result = cleanupOwnedHome(home, { consumersEnded: true });
    assert.equal(result.deleted, true);
    assert(!fs.existsSync(home));
  } finally {
    cp.spawnSync = original;
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
test("scoped consumer check refuses deletion while an owned test process uses HOME", async () => {
  if (process.env.QNI_HOME_CONSUMER_NAMESPACE !== "1") {
    const env = { ...process.env, QNI_HOME_CONSUMER_NAMESPACE: "1" };
    delete env.NODE_TEST_CONTEXT;
    const result = require("node:child_process").spawnSync(
      "/usr/bin/unshare",
      [
        "--user",
        "--map-root-user",
        "--mount",
        "--pid",
        "--fork",
        "--mount-proc",
        "--kill-child=SIGKILL",
        process.execPath,
        "--test",
        "--test-reporter=tap",
        "--test-name-pattern",
        "^scoped consumer check refuses",
        __filename,
      ],
      {
        env,
        encoding: "utf8",
        timeout: 30000,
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
    return;
  }
  const dir = root(),
    home = path.join(dir, "active-home");
  initializeHome(home, {}, {});
  const child = spawn(
    process.execPath,
    ["-e", "console.log('ready');setInterval(()=>{},1000)"],
    { cwd: home, stdio: ["ignore", "pipe", "ignore"] }
  );
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("owned HOME consumer readiness timeout")),
        5000
      );
      child.stdout.once("data", () => {
        clearTimeout(timer);
        resolve();
      });
      child.once("error", (error) => {
        clearTimeout(timer);
        reject(error);
      });
      child.once("exit", () => {
        clearTimeout(timer);
        reject(new Error("consumer exited before readiness"));
      });
    });
    assert.throws(() => cleanupOwnedHome(home, { consumersEnded: true }));
    assert(fs.existsSync(home));
    await new Promise((resolve) => {
      child.once("close", resolve);
      child.kill("SIGTERM");
    });
    assert.equal(
      cleanupOwnedHome(home, { consumersEnded: true }).deleted,
      true
    );
  } finally {
    try {
      child.kill("SIGKILL");
    } catch {}
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
test("a replacement directory is not removed under the original HOME identity", () => {
  const dir = root(),
    home = path.join(dir, "active-home"),
    original = path.join(dir, "moved-owned-home");
  try {
    initializeHome(home, {}, {});
    fs.renameSync(home, original);
    fs.mkdirSync(home);
    assert.throws(() => cleanupOwnedHome(home, { consumersEnded: true }));
    assert(fs.existsSync(home));
    assert(fs.existsSync(original));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
test("unregistered directories cannot be removed as temporary HOME", () => {
  const dir = root(),
    home = path.join(dir, "active-home");
  try {
    fs.mkdirSync(home);
    assert.throws(() => cleanupOwnedHome(home, { consumersEnded: true }));
    assert(fs.existsSync(home));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
test("loopback model overrides are impossible for live protocols or nonmock callers", () => {
  for (const scope of [
    { validationOnly: false, mock: true, provider: "openai-codex" },
    { validationOnly: true, mock: false, provider: "openai-codex" },
    { validationOnly: true, mock: true, provider: "claude-bridge" },
  ])
    assert.throws(() => loopbackModels("http://127.0.0.1:1234", scope));
  for (const url of [
    "https://127.0.0.1:1234",
    "http://example.com:1234",
    "http://127.0.0.1:1234/path",
  ])
    assert.throws(() =>
      loopbackModels(url, {
        validationOnly: true,
        mock: true,
        provider: "openai-codex",
      })
    );
});
test("live credential mounts stay disabled even with a private synthetic credential file", () => {
  const dir = root(),
    file = path.join(dir, "synthetic.json");
  try {
    fs.writeFileSync(file, "synthetic-unread-value", { mode: 0o600 });
    assert.throws(
      () => credentialMounts("/synthetic/home", { pi: file }, "openai-codex"),
      /disabled/
    );
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
