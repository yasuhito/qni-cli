const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const {
  parse,
  resumeState,
  holdLock,
  checkStudy,
} = require("./qni_dev_sandbox_run");
const { getVercelSdk } = require("./qni_dev_sandbox_image");

function scratch(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "qni-sandbox-run-test-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

test("Sandbox runner accepts the local selectors with a Hobby concurrency limit", () => {
  const args = [
    "--variant",
    "baseline",
    "--rep",
    "42",
    "--split",
    "dev",
    "--arms",
    "no-tools",
    "--efforts",
    "off",
  ];
  assert.equal(parse(args).parallel, 2);
  assert.equal(parse([...args, "--parallel", "10"]).parallel, 10);
  assert.throws(() => parse([...args, "--parallel", "11"]), /--parallel/);
});

test("a launch with unknown delivery stays excluded on restart", (t) => {
  const root = scratch(t);
  const attempt = path.join(root, "attempt");
  const cell = path.join(root, "cell");
  fs.mkdirSync(attempt);
  assert.equal(resumeState([{ dir: attempt }], cell), "pending");
  fs.writeFileSync(path.join(attempt, "launched.json"), "{}");
  assert.equal(resumeState([{ dir: attempt }], cell), "delivery-unknown");
  assert.equal(fs.existsSync(path.join(attempt, "launched.json")), true);
});

test("the check study balances all six orders within each effort and repetition", () => {
  for (const rep of [0, 1]) {
    const groups = checkStudy(
      parse([
        "--rep",
        String(rep),
        "--variant",
        "baseline",
        "--arms",
        "no-tools",
      ])
    );
    assert.equal(groups.length, 126);
    for (const effort of ["off", "low", "medium"]) {
      const orders = new Map();
      for (const group of groups.filter((g) => g[0].c.effort === effort)) {
        assert.equal(new Set(group.map((entry) => entry.c.taskId)).size, 1);
        const key = group.map((entry) => entry.options.variant).join("/");
        orders.set(key, (orders.get(key) ?? 0) + 1);
      }
      assert.deepEqual([...orders.values()], [7, 7, 7, 7, 7, 7]);
    }
  }
});

test("a recovered result is published once and skipped on restart", (t) => {
  const root = scratch(t);
  const attempt = path.join(root, "attempt");
  const evidence = path.join(attempt, "evidence");
  const cell = path.join(root, "cell");
  fs.mkdirSync(evidence, { recursive: true });
  fs.writeFileSync(path.join(evidence, "result.json"), "{}");
  assert.equal(resumeState([{ dir: attempt }], cell), "completed");
  assert.equal(resumeState([{ dir: attempt }], cell), "completed");
  assert.equal(fs.existsSync(path.join(cell, "result.json")), true);
});

test("only one process can hold the runner lock", (t) => {
  const root = scratch(t);
  const fd = holdLock(root);
  try {
    assert.throws(() => holdLock(root), /別の Sandbox ランナー/);
  } finally {
    fs.closeSync(fd);
  }
  fs.closeSync(holdLock(root));
});

test("expired OIDC credentials stop before using the SDK", () => {
  const payload = Buffer.from(
    JSON.stringify({ exp: 1, owner_id: "team", project_id: "project" })
  ).toString("base64url");
  assert.throws(
    () =>
      getVercelSdk(0, {
        VERCEL_OIDC_TOKEN: "header." + payload + ".signature",
      }),
    /期限切れ/
  );
});

test("an access token bypasses the OIDC expiry check", (t) => {
  const sdkPath = path.join(scratch(t), "sdk.cjs");
  fs.writeFileSync(sdkPath, "module.exports = { Sandbox: {} };");
  const result = getVercelSdk(Number.MAX_SAFE_INTEGER, {
    QNI_TRIAL_SANDBOX_SDK: sdkPath,
    VERCEL_TOKEN: "test-access-token",
    VERCEL_TEAM_ID: "test-team",
    VERCEL_PROJECT_ID: "test-project",
    VERCEL_OIDC_TOKEN: "unused",
  });
  assert.deepEqual(result.credentials, {
    token: "test-access-token",
    teamId: "test-team",
    projectId: "test-project",
  });
  assert.deepEqual(result.sdk, { Sandbox: {} });
});

test("partial access-token configuration is rejected before using the SDK", () => {
  assert.throws(
    () => getVercelSdk(0, { VERCEL_TOKEN: "test-access-token" }),
    /すべて指定/
  );
});
