"""Render the descriptive plot and its numbers using only the aggregate JSON."""
import json
from pathlib import Path
import sys

import matplotlib

matplotlib.use("Agg")
matplotlib.rcParams.update({"font.family": ["Noto Sans CJK JP", "DejaVu Sans"], "svg.fonttype": "path"})
import matplotlib.pyplot as plt
import numpy as np

LABELS = {"baseline": "ツールなし", "v2": "qni あり（v2）"}
COLORS = {"baseline": "#17689d", "v2": "#b14728"}


def formatted(value):
    return "未算出" if value is None else f"{value:.1f}%"


def table_rows(rows):
    return [[r["effort"], str(r["repetitions"]), formatted(r["baseline"]["accuracy_pct"]),
             formatted(r["v2"]["accuracy_pct"]),
             "未算出" if r["difference"]["pp"] is None else f"{r['difference']['pp']:+.1f} pt",
             str(r["tasks"])] for r in rows]


def render(data, output):
    rows = data["rows"]
    x = np.arange(len(rows))
    columns = ["思考量", "反復", "ツールなし", "qni あり", "差（v2 − 対照）", "有効課題"]
    matrix = table_rows(rows)
    fig, (ax, tab) = plt.subplots(2, 1, figsize=(10.8, 7.8),
                                  gridspec_kw={"height_ratios": [3.5, 1.5]})
    fig.subplots_adjust(left=.09, right=.95, top=.83, bottom=.13, hspace=.47)
    fig.text(.09, .945, "Luna の量子回路課題の正解率", fontsize=23, weight="bold", color="#18242c")
    best = "、".join(f"{r['effort']} × {LABELS[r['condition']]}（{formatted(r['accuracy_pct'])}）"
                    for r in data["highest"]) or "算出不能"
    fig.text(.09, .89, "最高値　" + best, fontsize=13, color="#344a58")
    for arm, marker, shift in [("baseline", "o", -.035), ("v2", "D", .035)]:
        color = COLORS[arm]
        means = np.array([r[arm]["accuracy_pct"] for r in rows], dtype=float)
        ci = np.array([r[arm]["ci95"] or [np.nan, np.nan] for r in rows])
        ax.errorbar(x + shift, means, yerr=np.maximum(0, [means-ci[:, 0], ci[:, 1]-means]),
                    color=color, marker=marker, linewidth=2, markersize=6, capsize=4,
                    label=LABELS[arm])
    ax.axvline(2.5, color="#adb9bf", linestyle=":", linewidth=1.2)
    ax.set(xticks=x, xticklabels=[r["effort"] for r in rows], ylim=(0, 100), ylabel="正解率 (%)")
    ax.grid(axis="y", color="#e2e8eb")
    ax.set_axisbelow(True)
    ax.spines[["top", "right"]].set_visible(False)
    ax.legend(loc="lower right", frameon=False)
    tab.axis("off")
    table = tab.table(cellText=matrix, colLabels=columns, cellLoc="center", bbox=[0, 0, 1, 1])
    table.auto_set_font_size(False)
    table.set_fontsize(10)
    for (row, col), cell in table.get_celld().items():
        cell.set_edgecolor("#e2e8eb")
        cell.set_facecolor("#e9f0f4" if row == 0 else ("#f7f9fa" if row % 2 else "white"))
        if row == 0:
            cell.set_text_props(weight="bold")
    for highest in data["highest"]:
        row = next(i for i, r in enumerate(rows, 1) if r["effort"] == highest["effort"])
        cell = table[row, 2 if highest["condition"] == "baseline" else 3]
        cell.set_facecolor("#fff0d0")
        cell.set_text_props(weight="bold")
    fig.text(.09, .068, "主360課題を使用。off〜medium は各4反復、high〜max は各2反復。", fontsize=10, color="#344a58")
    fig.text(.09, .041, "同じ課題・反復の有効な対応組を使い、課題を等重みで集計。誤差棒は課題ブートストラップの95%区間。", fontsize=9, color="#344a58")
    fig.savefig(output / "luna-qni-effort-accuracy.png", dpi=200)
    fig.savefig(output / "luna-qni-effort-accuracy.svg")
    plt.close(fig)

    report = ["# Luna の思考量別の正解率", "", "最高値は " + best + "。", "",
              "| " + " | ".join(columns) + " |", "| " + " | ".join(["---"] * len(columns)) + " |"]
    report += ["| " + " | ".join(row) + " |" for row in matrix]
    report += ["", "## 欠測と時間切れ", "",
               "| 思考量 | 対照の欠測 | v2 の欠測 | 対照の時間切れ | v2 の時間切れ |",
               "| --- | ---: | ---: | ---: | ---: |"]
    for r in rows:
        missing = [sum(r[a]["missing"].values()) for a in LABELS]
        timeouts = [r[a]["recorded_wall_timeouts"] for a in LABELS]
        report.append(f"| {r['effort']} | {missing[0]} | {missing[1]} | {timeouts[0]} | {timeouts[1]} |")
    report += ["", "時間切れは結果に記録された件数。未回収の評価は欠測に含めた。"
               "有効な第1段の提出が残る場合には従来どおりその提出を採点した。"
               "別時期の測定を並べた記述集計で、思考量を変えた効果の確認判定には用いない。", ""]
    (output / "luna-qni-effort-accuracy.md").write_text("\n".join(report), encoding="utf-8")


if __name__ == "__main__":
    source, output = map(Path, sys.argv[1:])
    render(json.loads(source.read_text()), output)
