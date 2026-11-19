// Preparation is not authority. v6 changes rejection classification only.
const path = require("node:path"),
  previous = require("./qni_native_luna_remaining_v5_profile"),
  ROOT =
    path.dirname(path.dirname(previous.output)) +
    "/full-native-luna-remaining-v6-private";
module.exports = Object.freeze({
  ...previous,
  name: "native-verification-luna-remaining-v6",
  lunaV6: true,
  finishMs: 120000,
  finishTimeout: "120s",
  v5Root: path.dirname(previous.output),
  v5Seal: ROOT + "/preparation-01/execution-evidence-manifest-371.json",
  v5SealSha256:
    "f1932c5e30e7b653ddff80fe6ec7da10c5f390298fce1a9e7e72a12a49efe80b",
  nativeToolSha256:
    "19bbb1134bef2e2c5149e01cf072284ce49caf397ce40a95ed0a508c07b42fb0",
  planDir: ROOT + "/candidate-plan-02",
  output: ROOT + "/cells",
  workspace: ROOT + "/candidate-plan-02/active-workspace",
  planSha: "bc78d9488ce8c5520d136297cca71edb7f2852b06e228aa5a8544b55cb4d66ea",
  planSchema: "qni-native-luna-remaining-plan-v6",
  firstSlot: 372,
  plannedAnswers: 365,
  humanMessages: Object.freeze([]),
  continuationScope: Object.freeze({
    ...previous.continuationScope,
    firstSlot: 372,
    sourceV5PlanSha256: previous.planSha,
    v5SealSha256:
      "f1932c5e30e7b653ddff80fe6ec7da10c5f390298fce1a9e7e72a12a49efe80b",
    prefix371:
      "tool_security_violation; finished; pendingCleanup true; never retried, reclassified or regraded",
    guardChange:
      "rejection-only dangerous-shape recognition; admitted commands unchanged; all v5 caps retained",
    projection:
      "openai-codex/gpt-6-luna; source order; unchanged IDs 372..736; 365 answers; 371/372 split pair-0691; 372 no-tools; 182 complete pairs plus one cross-version counterpart",
  }),
  entrypoint: path.resolve(__dirname, "qni_native_luna_remaining_v6_cell.js"),
});
