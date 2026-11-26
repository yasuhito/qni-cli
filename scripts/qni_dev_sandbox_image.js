const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const crypto = require("node:crypto");
const {
  authRelative,
  checkedLocal,
  fixedHome,
  guestCommand,
  guestRepo,
  image,
  installRuntime,
  prepare,
  privilegedOuter,
} = require("./qni_dev_sandbox_trial");
const { resolvedDestination } = require("./qni_dev_preflight");
const { writeNewJson } = require("./qni_durable_json");

const evidenceParent = path.join(os.homedir(), ".local/share/qni-evidence");
const runId = process.env.QNI_DEV_SANDBOX_RUN_ID ?? "20261124";
assert(/^\d{8}(?:-[a-z0-9]+)*$/.test(runId), "invalid Sandbox run ID");
const evidenceRoot = path.join(evidenceParent, "dev-loop-sandbox-" + runId);
const imageFile = path.join(evidenceRoot, "image.json");
const region = "iad1";
const cellTimeout = 10 * 60 * 1000;
const buildTimeout = 15 * 60 * 1000;
const guestImageScript = path.join(
  guestRepo,
  "scripts",
  path.basename(__filename)
);
const sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");

function checkEvidenceRoot() {
  assert.equal(
    resolvedDestination(evidenceRoot),
    path.join(resolvedDestination(evidenceParent), path.basename(evidenceRoot)),
    "証跡の保存先が別の場所を指しています"
  );
}

function getVercelSdk(minimumMs, env = process.env) {
  const sdkPath = env.QNI_TRIAL_SANDBOX_SDK ?? "@vercel/sandbox";
  const accessToken = env.VERCEL_TOKEN;
  const teamId = env.VERCEL_TEAM_ID;
  const projectId = env.VERCEL_PROJECT_ID;
  if (accessToken || teamId || projectId) {
    assert(
      accessToken && teamId && projectId,
      "VERCEL_TOKEN・VERCEL_TEAM_ID・VERCEL_PROJECT_ID をすべて指定してください"
    );
    return {
      sdk: require(sdkPath),
      credentials: { token: accessToken, teamId, projectId },
    };
  }
  const token = env.VERCEL_OIDC_TOKEN;
  assert(
    token,
    "Vercel の認証がありません。アクセストークンの3項目か VERCEL_OIDC_TOKEN を指定してください"
  );
  let claims;
  try {
    claims = JSON.parse(Buffer.from(token.split(".")[1], "base64url"));
  } catch {
    assert.fail(
      "Vercel の OIDC トークンを読み取れません。認証ファイルを更新してください"
    );
  }
  assert(
    Number.isFinite(claims.exp) &&
      typeof claims.owner_id === "string" &&
      typeof claims.project_id === "string",
    "Vercel の OIDC トークンに必要な項目がありません"
  );
  assert(
    claims.exp * 1000 > Date.now(),
    "Vercel の OIDC トークンが期限切れです。認証ファイルを更新してください"
  );
  assert(
    claims.exp * 1000 - Date.now() >= minimumMs,
    "Vercel の OIDC トークンの残り時間が不足しています。認証ファイルを更新してください"
  );
  return {
    sdk: require(sdkPath),
    credentials: {
      token,
      teamId: claims.owner_id,
      projectId: claims.project_id,
    },
  };
}

function guestDigest() {
  assert(
    !fs.lstatSync(path.join(fixedHome, authRelative), {
      throwIfNoEntry: false,
    }),
    "認証ファイルが残っています"
  );
  const { treeHash } = require("./qni_assistance_pilot");
  const { symbolicDependencies } = require("./qni_native_tool");
  const systemFiles = [
    ...new Set([
      "/usr/bin/bwrap",
      "/usr/bin/timeout",
      "/usr/bin/unshare",
      "/usr/bin/setpriv",
      "/usr/bin/env",
      ...symbolicDependencies().map((entry) => entry.source),
    ]),
  ].sort();
  const manifest = {
    home: treeHash(fixedHome),
    system: systemFiles.map((file) => [file, treeHash(fs.realpathSync(file))]),
    packages: sha256(checkedLocal("/usr/bin/pacman", ["-Q"])),
  };
  process.stdout.write(sha256(JSON.stringify(manifest)));
}

async function readDigest(session, node) {
  const result = await session.runCommand(
    guestCommand(node, [], guestImageScript, ["--guest-digest"])
  );
  assert.equal(
    result.exitCode,
    0,
    "固定イメージのハッシュを計算できませんでした"
  );
  const digest = (await result.stdout()).trim();
  assert.match(
    digest,
    /^[a-f0-9]{64}$/,
    "固定イメージのハッシュの形式が不正です"
  );
  return digest;
}

async function verifyImage(session, manifest) {
  assert.equal(
    await readDigest(session, manifest.node),
    manifest.sha256,
    "固定イメージの内容が記録と一致しません"
  );
}

async function restoreImage(manifest, name) {
  assert(
    Date.parse(manifest.expiresAt) > Date.now(),
    "固定イメージの有効期限が切れています"
  );
  const { sdk, credentials } = getVercelSdk(cellTimeout + 60000);
  return sdk.Sandbox.create({
    ...credentials,
    name,
    source: { type: "snapshot", snapshotId: manifest.snapshotId },
    region: manifest.region,
    persistent: false,
    resources: { vcpus: 1 },
    timeout: cellTimeout,
    networkPolicy: "deny-all",
  });
}

async function smoke(session, node, checkState, checkV2) {
  const script = path.join(guestRepo, "scripts/qni_dev_sandbox_trial.js");
  const result = await session.runCommand(
    guestCommand(node, privilegedOuter, script, [
      "--guest-check",
      ...(checkV2 ? ["check-state-v2"] : checkState ? ["check-state"] : []),
    ])
  );
  assert.equal(
    result.exitCode,
    0,
    "固定イメージの qni 実行前検査が失敗しました"
  );
}

async function build() {
  checkEvidenceRoot();
  assert(
    !fs.existsSync(imageFile),
    "image.json が既にあります。期限を確認して保存先を移してください"
  );
  const { sdk, credentials } = getVercelSdk(buildTimeout + cellTimeout + 60000);
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "qni-dev-image-"));
  const staging = path.join(scratch, "home");
  let session;
  let snapshot;
  let restored;
  let stage = "梱包";
  try {
    fs.mkdirSync(staging);
    const checkDist = process.env.QNI_TRIAL_CHECK_DIST;
    const checkV2Dist = process.env.QNI_TRIAL_CHECK_V2_DIST;
    assert(
      !checkV2Dist || checkDist,
      "v2 study requires the original check build"
    );
    const sourceTree = process.env.QNI_TRIAL_SOURCE_TREE;
    const { node } = prepare(staging, 0, {
      allTasks: true,
      checkDist,
      checkV2Dist,
      sourceTree,
    });
    const { treeHash } = require("./qni_assistance_pilot");
    const checkDistSha256 = checkDist
      ? treeHash(path.join(staging, "qni/dist-check"))
      : null;
    const checkV2DistSha256 = checkV2Dist
      ? treeHash(path.join(staging, "qni/dist-check-v2"))
      : null;
    fs.copyFileSync(
      __filename,
      path.join(staging, "qni/scripts", path.basename(__filename))
    );
    const bundle = path.join(scratch, "image.tar.gz");
    checkedLocal("tar", [
      "-czf",
      bundle,
      "-C",
      staging,
      ...fs.readdirSync(staging),
    ]);
    const bundleBytes = fs.statSync(bundle).size;
    stage = "Sandbox の起動と準備";
    const sandbox = await sdk.Sandbox.create({
      ...credentials,
      image,
      region,
      persistent: false,
      resources: { vcpus: 1 },
      timeout: buildTimeout,
      networkPolicy: { allow: ["geo.mirror.pkgbuild.com", "archlinux.org"] },
    });
    session = sandbox.currentSession();
    await installRuntime(session, bundle);
    await session.update({ networkPolicy: "deny-all" });
    stage = "実行前検査とハッシュの計算";
    await smoke(session, node, checkDistSha256, checkV2DistSha256);
    const sha256 = await readDigest(session, node);
    stage = "スナップショット作成";
    const expiration = 7 * 24 * 60 * 60 * 1000;
    snapshot = await session.snapshot({ expiration });
    const manifest = {
      snapshotId: snapshot.snapshotId,
      sha256,
      node,
      region,
      bundleBytes,
      snapshotBytes: snapshot.sizeBytes,
      ...(sourceTree ? { sourceTree } : {}),
      ...(checkDistSha256 ? { checkDistSha256 } : {}),
      ...(checkV2DistSha256 ? { checkV2DistSha256 } : {}),
      expiresAt: new Date(Date.now() + expiration).toISOString(),
    };
    stage = "復元の検査";
    const start = performance.now();
    restored = (await restoreImage(manifest)).currentSession();
    manifest.restoreMs = Math.round(performance.now() - start);
    await verifyImage(restored, manifest);
    await smoke(restored, node, checkDistSha256, checkV2DistSha256);
    manifest.restoreVerifiedMs = Math.round(performance.now() - start);
    await restored.stop();
    restored = undefined;
    fs.mkdirSync(evidenceRoot, { recursive: true, mode: 0o700 });
    writeNewJson(imageFile, manifest);
    console.log(JSON.stringify({ ...manifest, imageFile }));
  } catch (error) {
    if (restored) await restored.stop().catch(() => {});
    if (session && !snapshot) await session.stop().catch(() => {});
    if (snapshot) await snapshot.delete().catch(() => {});
    throw error instanceof assert.AssertionError
      ? error
      : new Error("固定イメージの作成に失敗しました（" + stage + "）");
  } finally {
    fs.rmSync(scratch, { recursive: true, force: true });
  }
}

if (require.main === module) {
  const command = process.argv[2];
  Promise.resolve()
    .then(() => {
      if (command === "--guest-digest") return guestDigest();
      assert.equal(
        command,
        "--build",
        "usage: node scripts/qni_dev_sandbox_image.js --build"
      );
      return build();
    })
    .catch((error) => {
      console.error(error.message);
      process.exitCode = 1;
    });
}

module.exports = {
  cellTimeout,
  checkEvidenceRoot,
  evidenceRoot,
  getVercelSdk,
  imageFile,
  restoreImage,
  verifyImage,
};
