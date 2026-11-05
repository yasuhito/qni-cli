// Test-only synthetic OAuth fixture. No provider or transport is replaced.
import fs from "node:fs";
import path from "node:path";
if (!process.argv.includes("--version")) {
  const config = JSON.parse(fs.readFileSync(".pi/native-fixture.json"));
  if (config.validationOnly !== true) throw new Error("fixture only");
  fs.writeFileSync(
    path.join(process.env.HOME, "native-home-canary.json"),
    "SYNTHETIC_NATIVE_HOME_CANARY_NOT_RETAINED",
    { mode: 0o600, flag: "wx" }
  );
  const token =
    Buffer.from("{}").toString("base64url") +
    "." +
    Buffer.from(
      JSON.stringify({
        "https://api.openai.com/auth": {
          chatgpt_account_id: "synthetic-native-capture",
        },
      })
    ).toString("base64url") +
    ".fixture";
  fs.writeFileSync(
    path.join(process.env.PI_CODING_AGENT_DIR, "auth.json"),
    JSON.stringify({
      "openai-codex": {
        type: "oauth",
        access: token,
        refresh: "synthetic-refresh",
        expires: Date.now() + 3600000,
      },
    }),
    { mode: 0o600, flag: "wx" }
  );
}
