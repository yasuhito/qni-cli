// Fixed pilot environment. Never reads credential contents or copies auth stores.
const fs = require("node:fs"),
  path = require("node:path"),
  crypto = require("node:crypto"),
  assert = require("node:assert/strict");
const POLICY = "isolated-home-no-live-auth-v2";
const ownedHomes = new Map();
const ROUTING =
  /^(?:PI_|ANTHROPIC_|CLAUDE_|CLAUDECODE$|OPENAI_|CODEX_|AZURE_|AWS_|GOOGLE_|GCLOUD_|CLOUDSDK_|VERTEX_|BEDROCK_|.*proxy|NODE_|LD_|SSL_CERT_|REQUESTS_CA_BUNDLE$)/i;
function cellEnvironment(home, guards, inherited = process.env) {
  const required = {
    CLAUDE_CODE_MAX_RETRIES: "0",
    CLAUDE_CODE_NO_MODEL_FALLBACK: "1",
    CLAUDE_CODE_DISABLE_MODEL_ACCESS_FALLBACK: "1",
    CLAUDE_CODE_DISABLE_NONSTREAMING_FALLBACK: "1",
  };
  if (
    !guards ||
    Object.keys(guards).length !== 4 ||
    Object.entries(required).some(([key, value]) => guards[key] !== value)
  )
    throw new Error("unapproved baseline guard configuration");
  for (const key of Object.keys(inherited))
    if (
      ROUTING.test(key) &&
      !(Object.hasOwn(guards, key) && inherited[key] === guards[key])
    )
      throw new Error("unapproved routing/auth/runtime environment present");
  return {
    PATH: path.dirname(process.execPath) + ":/usr/bin:/bin",
    HOME: home,
    USER: "pilot",
    LOGNAME: "pilot",
    SHELL: "/bin/sh",
    LANG: "C.UTF-8",
    LC_ALL: "C.UTF-8",
    TZ: "UTC",
    TMPDIR: path.join(home, "tmp"),
    XDG_CACHE_HOME: path.join(home, ".cache"),
    PI_CODING_AGENT_DIR: path.join(home, ".pi/agent"),
    CLAUDE_CONFIG_DIR: path.join(home, ".claude"),
    JITI_FS_CACHE: "false",
    ...guards,
  };
}
function validateBindings(bindings) {
  assert(bindings && typeof bindings === "object" && !Array.isArray(bindings));
  for (const [kind, file] of Object.entries(bindings)) {
    assert(
      ["pi", "claude"].includes(kind) &&
        typeof file === "string" &&
        path.isAbsolute(file),
      "invalid credential binding declaration"
    );
    let current = path.parse(file).root;
    for (const part of file.slice(current.length).split(path.sep)) {
      current = path.join(current, part);
      assert(
        !fs.lstatSync(current).isSymbolicLink(),
        "credential symlink denied"
      );
    }
    const s = fs.lstatSync(file);
    assert(
      s.isFile() && (s.mode & 0o777) === 0o600 && s.uid === process.getuid(),
      "credential binding must be an owned private regular file"
    );
  }
  return bindings;
}
function initializeHome(home, settings, bridge) {
  fs.mkdirSync(home, { mode: 0o700 });
  for (const dir of ["tmp", ".cache", ".pi/agent", ".claude"])
    fs.mkdirSync(path.join(home, dir), { recursive: true, mode: 0o700 });
  const entries = {
    ".pi/agent/settings.json": settings,
    ".pi/agent/models.json": { providers: {} },
    ".pi/agent/claude-bridge.json": bridge,
    ".claude/settings.json": { autoMemoryEnabled: false },
  };
  for (const [name, value] of Object.entries(entries))
    fs.writeFileSync(
      path.join(home, name),
      JSON.stringify(value, null, 2) + "\n",
      { mode: 0o600, flag: "wx" }
    );
  const identity = fs.lstatSync(home, { bigint: true });
  ownedHomes.set(home, { device: identity.dev, inode: identity.ino });
  return Object.keys(entries).map((name) => path.join(home, name));
}
function settingsHashes(files) {
  return files.map((file) => ({
    file,
    sha256: crypto
      .createHash("sha256")
      .update(fs.readFileSync(file))
      .digest("hex"),
  }));
}
function credentialMounts(
  home,
  bindings,
  provider,
  { validationOnly = false } = {}
) {
  validateBindings(bindings);
  assert(
    validationOnly,
    "live credential bindings disabled: refresh/writeback ownership requires review and explicit approval"
  );
  const destination = {
    pi: path.join(home, ".pi/agent/auth.json"),
    claude: path.join(home, ".claude/.credentials.json"),
  };
  return Object.entries(bindings)
    .filter(
      ([kind]) => kind === (provider === "openai-codex" ? "pi" : "claude")
    )
    .map(([kind, source]) => ({ source, destination: destination[kind] }));
}
function loopbackModels(url, { validationOnly, mock, provider }) {
  assert(
    validationOnly === true && mock === true && provider === "openai-codex",
    "model override is restricted to validationOnly Codex fixtures"
  );
  const parsed = new URL(url);
  assert(
    parsed.protocol === "http:" &&
      parsed.hostname === "127.0.0.1" &&
      parsed.port &&
      parsed.pathname === "/" &&
      !parsed.username &&
      !parsed.password &&
      !parsed.search &&
      !parsed.hash,
    "fixture endpoint must be explicit loopback HTTP origin"
  );
  assert(
    Object.keys(require("node:os").networkInterfaces()).every(
      (n) => n === "lo"
    ) &&
      fs.readFileSync("/proc/net/route", "utf8").trim().split("\n").length ===
        1,
    "fixture endpoint requires network isolation"
  );
  return { providers: { "openai-codex": { baseUrl: parsed.origin } } };
}
function cleanupOwnedHome(home, { consumersEnded }) {
  assert(
    consumersEnded === true,
    "temporary HOME consumers not confirmed ended"
  );
  const expected = ownedHomes.get(home),
    current = fs.lstatSync(home, { bigint: true });
  assert(
    expected &&
      current.isDirectory() &&
      !current.isSymbolicLink() &&
      current.dev === expected.device &&
      current.ino === expected.inode &&
      current.uid === BigInt(process.getuid()),
    "temporary HOME identity changed"
  );
  const check = require("node:child_process").spawnSync(
    "/usr/bin/lsof",
    ["-t", "+D", home],
    {
      env: { PATH: "/usr/bin:/bin", LANG: "C" },
      encoding: "utf8",
      timeout: 5000,
      maxBuffer: 65536,
    }
  );
  assert(
    !check.error && check.status === 1 && !check.stdout && !check.stderr,
    "temporary HOME still has consumers or consumer check failed"
  );
  const after = fs.lstatSync(home, { bigint: true });
  assert(
    after.isDirectory() &&
      !after.isSymbolicLink() &&
      after.dev === expected.device &&
      after.ino === expected.inode &&
      after.uid === BigInt(process.getuid()),
    "temporary HOME identity changed during consumer check"
  );
  fs.rmSync(home, { recursive: true, force: false });
  ownedHomes.delete(home);
  return {
    deleted: true,
    namespaceConsumersEnded: true,
    scopedLsofConfirmedEmpty: true,
  };
}
module.exports = {
  loopbackModels,
  cleanupOwnedHome,
  POLICY,
  cellEnvironment,
  validateBindings,
  initializeHome,
  settingsHashes,
  credentialMounts,
};
