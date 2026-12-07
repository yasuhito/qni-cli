const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const { writeNewJson } = require("./qni_durable_json");

function monitor(root, registration, progress, send) {
  const file = (name) => path.join(root, name + ".json");
  const read = (name) => JSON.parse(fs.readFileSync(file(name), "utf8"));
  const exists = (name) => fs.existsSync(file(name));
  fs.mkdirSync(path.join(root, "notifications"), {
    recursive: true,
    mode: 0o700,
  });

  function due(key) {
    return !exists("notifications/" + key + ".attempt");
  }

  function once(key, args) {
    if (!due(key)) return;
    const id = "notifications/" + key;
    writeNewJson(file(id + ".attempt"), { at: new Date().toISOString() });
    const receipt = send(args);
    writeNewJson(file(id + ".receipt"), { receipt });
  }

  if (exists("completed")) {
    const { done, remaining } = read("completed");
    assert.equal(done, 4320);
    assert.equal(remaining, 0);
    once("analysis-handoff", [
      "send",
      "--to",
      "dispatch:" + registration.dispatch,
      "--subject",
      "グラフを作って",
      "--body",
      "Luna の high・xhigh・max の全4,320件が確定しました。記録済み runner の plot-data を実行し、グラフと集計を作成・公開して監視タイマーを停止してから、この担当の worker_done を送ってください。証跡の保存先は " +
        root +
        " です。",
    ]);
    return;
  }

  if (!exists("started")) return;
  const day = Math.floor(
    (Date.now() - Date.parse(read("started").at)) / 86400000
  );
  const daily = "bot-day-" + day;
  const pause = exists("paused") ? fs.readFileSync(file("paused")) : null;
  const pauseKey =
    pause && "pause-" + createHash("sha256").update(pause).digest("hex");
  if (!(day >= 1 && due(daily)) && !(pauseKey && due(pauseKey))) return;

  const status = progress();
  const failures =
    Object.entries(status.infrastructure)
      .map(([kind, count]) => kind + " " + count + "件")
      .join("、") || "0件";
  const eta = status.eta
    ? new Intl.DateTimeFormat("ja-JP", {
        timeZone: "Asia/Tokyo",
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(status.eta)) + " JST"
    : "未算出";
  const details = `進捗 ${status.done}/4,320件。残り ${status.remaining}件。インフラ障害 ${failures}。見込み ${eta}。`;
  if (day >= 1)
    once(daily, [
      "send",
      "--to",
      "bot:ちさすみ",
      "--type",
      "status",
      "--subject",
      "Luna の高思考量確認評価の進捗",
      "--body",
      details,
      "--task-id",
      registration.task,
      "--dispatch-id",
      registration.dispatch,
    ]);
  if (pauseKey)
    once(pauseKey, [
      "ask",
      "--question",
      `Luna の高思考量確認評価は ${JSON.parse(pause).state} で停止しました。${details} 障害の確認結果と再開指示をください。`,
    ]);
}

module.exports = { monitor };
