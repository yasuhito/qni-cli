#!/usr/bin/env python3
"""Render report sections from the structured Sol sweep summary."""

from pathlib import Path
import json
import sys

from run import ARMS, EFFORTS, SOURCES
from summarize import power

FAMILIES = {
    "qft": "QFT",
    "reversible": "可逆計算",
    "unitary-pattern": "ユニタリの配置と位相",
    "borrowed-functions": "借用線つき可逆関数",
    "bounded-decomposition": "資源制約つき分解",
    "stabilizer-state": "符号状態準備",
    "fourier-arithmetic": "フーリエ変換と算術",
    "sparse-state": "疎な状態準備",
    "mixed-state": "複素振幅の状態準備",
    "block-unitary": "ブロックユニタリ",
    "conditional-action": "入力部分空間の作用",
    "fourier-action": "フーリエ・ウォルシュの作用",
}


def table(cols, rows):
    print("| " + " | ".join(cols) + " |")
    print("|" + "---|" * len(cols))
    for row in rows:
        print("| " + " | ".join(map(str, row)) + " |")
    print()


def pct(n, d):
    return f"{n}/{d}（{n / d:.1%}）" if d else "-"


def score(group):
    n = group["pairs"]
    a, b = (group["arms"][arm]["correct"] for arm in ARMS)
    gain = f"{100*(b-a)/n:+.1f}" if n else "-"
    return [pct(a, n), pct(b, n), gain]


def render(data):
    efforts = data["efforts"]
    ordered = [level for level in (*EFFORTS, "max") if level in efforts]
    rows = []
    for level in ordered:
        group = efforts[level]["groups"]["all"]
        b2 = group["arms"]["qni-assisted"]
        rows.append([level, *score(group), f"{group['only_v2']} / {group['only_no_tools']}",
                     ("<0.0001" if group["p"] < .0001 else f"{group['p']:.4f}") if group["p"] is not None else "-",
                     b2["checked"], b2["checked_final_candidate"], f"{b2['improved']} / {b2['regressed']}",
                     b2["verified_correct"]])
    table(["思考量", "ツールなし", "v2", "差（ポイント）", "v2のみ / なしのみ",
           "McNemar p", "検算完了", "最終回路の検算", "誤→正 / 正→誤", "v2 手順込みの正解"], rows)
    print("「最終回路の検算」は、最終提出と同じ回路への `qni check state` の結果をモデルが受け取った枠。"
          "凍結した検証器の手順判定は、最終回路を `qni run` や `qni expect` で別途確認することも求める。"
          "数学上の正解と手順込みの正解を併記した。\n")
    reasons = [("verified", "手順適合"), ("no-real-native-output", "run・expect の出力なし"),
               ("different-candidate", "run・expect と最終回路が不一致")]
    table(["思考量", *[title for _, title in reasons], "その他"],
          [[level, *[status.get(key, 0) for key, _ in reasons],
            "、".join(f"{key} {n}" for key, n in status.items()
                      if key not in {known for known, _ in reasons}) or "0"]
           for level in ordered
           if (status := efforts[level]["groups"]["all"]["arms"]["qni-assisted"]["verification"])])
    print("## 試作・型ごとの内訳\n")
    for i, pilot in enumerate(SOURCES, 3):
        titles = [pilot, *[key for key in efforts["max"]["groups"] if key.startswith(pilot + "/")]]
        rows = []
        for label in titles:
            title = "計" if label == pilot else FAMILIES.get(label.split("/")[1], label.split("/")[1])
            values = []
            for level in ordered:
                a, b, delta = score(efforts[level]["groups"][label])
                values.append(f"{a} / {b}（{delta} pt）")
            rows.append([title, *values])
        print(f"### 第{i}回試作\n")
        table(["型", *ordered], rows)
    print("## 所要時間と上限\n")
    timings = []
    for level in ordered:
        group = efforts[level]["groups"]["all"]
        for arm, label in zip(ARMS, ("ツールなし", "v2")):
            row = group["arms"][arm]
            periods = [(label, "time")]
            if arm == "qni-assisted":
                periods += [("v2・第1段", "first_time"), ("v2・第2段", "second_time")]
            for period, field in periods:
                timing = row[field]
                if timing:
                    totals = [f"{timing['slot_hours']:.1f}", row["requests"], row["tools"]]
                    timings.append([level, period, timing["n"],
                                    *[f"{timing[k]:.1f}" for k in ("mean", "median", "p99", "max")],
                                    *(totals if field == "time" else ["-", "-", "-"])])
    table(["思考量", "条件", "n", "平均秒", "中央値", "P99", "最長", "占有枠時間（時間）",
           "最大要求", "最大呼び出し"], timings)
    rows = []
    for level in ordered:
        for arm, label in zip(ARMS, ("ツールなし", "v2")):
            row = efforts[level]["groups"]["all"]["arms"][arm]
            rows.append([level, label, row["initial_transport"], row["retried"],
                         "、".join(f"{key} {n}" for key, n in row["stops"].items()) or "0"])
    table(["思考量", "条件", "初回の通信中断", "再試行した枠", "最終の停止・障害（段）"], rows)
    print("## 本番の件数と検出力\n")
    print("1課題あたり両条件を1回ずつ測る独立な対応組を仮定した。表の不一致率は片方だけ正解する確率の合計、改善幅はその二方向の確率差。両側の正確 McNemar 検定（有意水準5%）で、不一致数の二項分布を平均した検出力を示す。必要件数は20件刻みで求めた。\n")
    table(["不一致率", "真の改善幅", "162件", "240件", "80%に必要な件数", "90%に必要な件数"],
          [[f"{r['discordance']:.0%}", f"{100*r['difference']:g} pt", f"{r['power_162']:.1%}",
            f"{r['power_240']:.1%}", r["n80"], r["n90"]] for r in data["power"]])



def rates(group):
    n = group["pairs"]
    baseline, v2 = [group["arms"][arm]["correct"] / n for arm in ARMS]
    return baseline, v2 - baseline


def recommendation(measured):
    eligible = []
    for level, group in measured.items():
        if group["pairs"] != group["planned"]:
            continue
        baseline, gain = rates(group)
        if .80 - 1e-10 <= baseline <= .90 + 1e-10 and .05 - 1e-10 <= gain <= .10 + 1e-10:
            eligible.append((level, group))
    if eligible:
        labels = "、".join(f"`{level}`" for level, _ in eligible)
        print(f"**目標の範囲に入った思考量は {labels}。** 同じ範囲が新しい課題でも再現するか、本番用の独立した課題で確かめる。")
        for level, group in eligible:
            discordant = (group["only_v2"] + group["only_no_tools"]) / group["pairs"]
            precision = max(.05, discordant)
            n80 = next(n for n in range(20, 3001, 20) if power(n, .05, precision) >= .80)
            n90 = next(n for n in range(20, 3001, 20) if power(n, .05, precision) >= .90)
            print(f"`{level}` の不一致率は {discordant:.1%}。この不一致率で真の改善幅が5ポイントの場合、"
                  f"240件の検出力は {power(240, .05, precision):.1%}。"
                  f"80%に約{n80}件、90%に約{n90}件の新しい課題が必要になる。")
    else:
        print("**今回の実測のうち、両方の目標範囲に入った思考量はなかった。** 本番の思考量は保留する。")
        print("設計の目安として、不一致率15%で5ポイントを検出するなら、"
              "80%の検出力に約500件、90%に約660件の独立な新作が必要。"
              "7.5ポイントが検出対象なら、同じ不一致率で240件の検出力は83.1%。")
    print()


def report(root, data):
    measured = {level: data["efforts"][level]["groups"]["all"] for level in EFFORTS
                if level in data["efforts"] and data["efforts"][level]["groups"]["all"]["pairs"]}
    labels = []
    for level, group in measured.items():
        a, b, gain = score(group)
        labels.append(f"`{level}` はツールなし {a}、v2 {b}、差 {gain}ポイント")
    print("# Sol の思考量別に v2 の改善幅を確かめる\n")
    print("第3〜6回の試作162件を用い、ツールなし80〜90%、v2で5〜10ポイント改善する思考量を探した。")
    print("。".join(labels) + "。過去の `max` は両アーム162/162（100.0%）。\n")
    print("![Sol の思考量別の正解率と v2 による差](../../research/qni-sol-effort-sweep/accuracy.svg)\n")
    print("## 正解率と検算による変化\n")
    render(data)
    recommendation(measured)
    campaign = data["campaign"]
    print(f"新規評価では再試行を含む{campaign['attempts']}回の起動に、最初の開始から最後の終了まで"
          f"{campaign['elapsed_hours']:.1f}時間、占有枠時間は合計{campaign['slot_hours']:.1f}時間かかった。\n")
    decision = (root / "scope-decision").read_text().strip()
    if decision == "medium_below_80":
        print("`medium` のツールなしが80%未満だったため `low` を省いた。\n")
    else:
        print("`medium` の結果を確認して、対応範囲の最下段である `low` も測った。\n")
    print((root / "methods.md").read_text(), end="")


if __name__ == "__main__":
    source = Path(sys.argv[1])
    data = json.loads(source.read_text())
    if "--report" in sys.argv[2:]:
        report(source.parent, data)
    else:
        render(data)
