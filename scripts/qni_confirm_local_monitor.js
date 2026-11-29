const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { createHash } = require("node:crypto");
const { writeNewJson } = require("./qni_durable_json");

const sha = (file) =>
  createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const parse = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

function monitor(root, registration, status, verifyRelease) {
  const notify = path.join(root, "notifications");
  fs.mkdirSync(notify, { recursive: true, mode: 0o700 });
  const { orca, worker, task, dispatch } = registration;
  const proc = ["orchestration"];
  function once(key, args) {
    const attempt = path.join(notify, key + ".attempt.json");
    if (fs.existsSync(attempt)) return;
    writeNewJson(attempt, { at: new Date().toISOString() });
    const receipt = execFileSync(orca, [...proc, ...args], {
      encoding: "utf8",
      timeout: 30000,
    });
    writeNewJson(path.join(notify, key + ".receipt.json"), { receipt });
  }
  const indices = ["--task-id", task, "--dispatch-id", dispatch];
  const details = `進捗 ${status.done}/13248、残り ${status.remaining}、実行中 ${status.active}、インフラ障害 ${JSON.stringify(status.infrastructure)}、見込み ${status.eta ?? "未算出"}`;
  const pause = path.join(root, "paused.json");
  const completed = fs.existsSync(path.join(root, "completed.json"));
  if (fs.existsSync(pause) && !completed) {
    const { state } = parse(pause);
    once("pause-" + sha(pause), [
      "ask",
      "--from",
      worker,
      "--question",
      `ローカル確認評価は ${state} で停止しました。${details}。凍結内容を保ったまま再開するため、認証や通信を確認した結果と再開指示をください。`,
    ]);
    return;
  }
  if (completed) {
    const report = path.join(root, "confirm-final-summary.md");
    if (!fs.existsSync(report)) {
      if (fs.existsSync(path.join(root, "analysis.started.json"))) {
        once("analysis-interrupted", [
          "send",
          "--from",
          worker,
          "--type",
          "escalation",
          "--subject",
          "確認評価の一回限りの解析が中断",
          "--body",
          "全セルの確定後に解析を開始しましたが報告書がありません。開始の記録は保全し、再実行は指示を待ちます。",
          ...indices,
        ]);
        return;
      }
      verifyRelease();
      const release = path.join(root, "release");
      const python = path.join(release, "analysis-runtime/bin/python");
      assert.equal(
        sha(python),
        parse(path.join(root, "seal.json")).analysisPython
      );
      execFileSync(
        python,
        [path.join(__dirname, "qni_confirm_local_analyze.py"), root],
        {
          env: {
            PATH: "/usr/bin:/bin",
            LANG: "C.UTF-8",
            HOME: "/home/yasuhito",
            PYTHONDONTWRITEBYTECODE: "1",
            OPENBLAS_NUM_THREADS: "1",
            OMP_NUM_THREADS: "1",
          },
          stdio: "inherit",
        }
      );
    }
    const main = parse(
      path.join(root, "confirm-final-statistics.json")
    ).primary;
    once("worker-done", [
      "send",
      "--from",
      worker,
      "--type",
      "worker_done",
      "--subject",
      "ローカル確認評価と事前登録どおりの最終解析完了",
      "--body",
      `主8640件と副4608件の全予定を確定し、一度だけ事前登録の解析を実行しました。主判定は「${main.decision}」、有効課題は${main.estimate.tasks}件で、詳細は最終報告に記録しました。依頼された実行と解析は完了しました。`,
      ...indices,
      "--outcome",
      "succeeded",
      "--report-path",
      report,
    ]);
    return;
  }
  const started = path.join(root, "started.json");
  if (!fs.existsSync(started)) return;
  const day = Math.floor(
    (Date.now() - Date.parse(parse(started).at)) / 86400000
  );
  if (day < 1) return;
  once("day-" + day, [
    "send",
    "--from",
    worker,
    "--type",
    "status",
    "--subject",
    "ローカル確認評価の進捗",
    "--body",
    details,
    ...indices,
  ]);
}

module.exports = { monitor };
