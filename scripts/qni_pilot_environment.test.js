const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os");
const {
  cellEnvironment,
  initializeHome,
  settingsHashes,
  validateBindings,
  credentialMounts,
} = require("./qni_pilot_environment");
const guards = {
  CLAUDE_CODE_MAX_RETRIES: "0",
  CLAUDE_CODE_NO_MODEL_FALLBACK: "1",
  CLAUDE_CODE_DISABLE_MODEL_ACCESS_FALLBACK: "1",
  CLAUDE_CODE_DISABLE_NONSTREAMING_FALLBACK: "1",
};
test("closed environment drops unrelated secrets and host HOME/PATH without reading their configs", () => {
  const env = cellEnvironment("/synthetic/private-home", guards, {
    HOME: "/synthetic/host",
    PATH: "/synthetic/host-bin",
    UNRELATED_SECRET: "synthetic-secret",
  });
  assert.equal(env.HOME, "/synthetic/private-home");
  assert(!Object.hasOwn(env, "UNRELATED_SECRET"));
  assert(!env.PATH.includes("host-bin"));
  assert.equal(env.PI_CODING_AGENT_DIR, "/synthetic/private-home/.pi/agent");
  assert.equal(env.CLAUDE_CODE_MAX_RETRIES, "0");
});
for (const key of [
  "CLAUDE_CODE_USE_BEDROCK",
  "CLAUDE_CODE_USE_VERTEX",
  "ANTHROPIC_DEFAULT_SONNET_MODEL",
  "ANTHROPIC_MODEL",
  "ANTHROPIC_API_KEY",
  "CLAUDE_CODE_OAUTH_TOKEN",
  "OPENAI_BASE_URL",
  "OPENAI_API_KEY",
  "PI_CODING_AGENT_DIR",
  "PI_PACKAGE_DIR",
  "HTTP_PROXY",
  "https_proxy",
  "ALL_PROXY",
  "NO_PROXY",
  "GLOBAL_AGENT_HTTP_PROXY",
  "NODE_TLS_REJECT_UNAUTHORIZED",
  "AWS_PROFILE",
  "GOOGLE_APPLICATION_CREDENTIALS",
  "NODE_OPTIONS",
  "NODE_EXTRA_CA_CERTS",
  "LD_PRELOAD",
])
  test("refuses unapproved " + key + " without exposing its value", () => {
    assert.throws(
      () =>
        cellEnvironment("/synthetic/home", guards, {
          [key]: "DO_NOT_PRINT_SYNTHETIC_VALUE",
        }),
      (error) => !error.message.includes("DO_NOT_PRINT_SYNTHETIC_VALUE")
    );
  });
test("only exact baseline retry/fallback guards may be present in the inherited environment", () => {
  assert.equal(
    cellEnvironment("/synthetic/home", guards, guards).CLAUDE_CODE_MAX_RETRIES,
    "0"
  );
  assert.throws(() =>
    cellEnvironment("/synthetic/home", guards, { CLAUDE_CODE_MAX_RETRIES: "9" })
  );
  assert.throws(
    () =>
      cellEnvironment(
        "/synthetic/home",
        { ...guards, ANTHROPIC_BASE_URL: "DO_NOT_PRINT_SYNTHETIC_VALUE" },
        {}
      ),
    (error) => !error.message.includes("DO_NOT_PRINT_SYNTHETIC_VALUE")
  );
});
test("minimum global configs are private, hashed and not host configs", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-pilot-home-"));
  try {
    const files = initializeHome(
        path.join(root, "home"),
        { retry: { enabled: false } },
        { provider: { settingSources: [] } }
      ),
      before = settingsHashes(files);
    assert.equal(files.length, 4);
    for (const p of files) assert.equal(fs.statSync(p).mode & 0o777, 0o600);
    fs.appendFileSync(files[0], " ");
    assert.notDeepEqual(settingsHashes(files), before);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
test("credential declarations check metadata only and require explicit read-only mounts", () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-auth-binding-")),
    file = path.join(root, "fixture");
  try {
    fs.writeFileSync(file, "synthetic-unread-value", { mode: 0o600 });
    const read = fs.readFileSync;
    try {
      fs.readFileSync = () => {
        throw new Error("credential contents must not be read");
      };
      validateBindings({ pi: file });
      assert.deepEqual(
        credentialMounts("/synthetic/home", { pi: file }, "openai-codex", {
          validationOnly: true,
        }),
        [{ source: file, destination: "/synthetic/home/.pi/agent/auth.json" }]
      );
    } finally {
      fs.readFileSync = read;
    }
    assert.throws(() =>
      credentialMounts("/synthetic/home", {}, "claude-bridge")
    );
    fs.symlinkSync(file, path.join(root, "link"));
    assert.throws(() => validateBindings({ pi: path.join(root, "link") }));
    fs.chmodSync(file, 0o644);
    assert.throws(() => validateBindings({ pi: file }));
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
