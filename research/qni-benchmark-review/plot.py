"""Render the category heatmap from the published task CSV."""
import csv
from pathlib import Path

import numpy as np

DIRECTORY = Path(__file__).resolve().parent
EFFORTS = ("off", "low", "medium", "high", "xhigh", "max")
CATEGORIES = {
    "basic-gates": "基本ゲート",
    "multi-qubit-gates": "複数量子ビットゲート",
    "preparing-states": "状態準備",
    "qft": "量子フーリエ変換",
    "reversible-computation": "可逆計算・オラクル",
    "single-qubit-gates": "単一量子ビットゲート",
    "superposition": "重ね合わせ",
}

def plot(labels, values):
    # Matplotlib is installed separately from the original analysis runtime.
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt

    plt.rcParams.update({"font.family": ["Noto Sans CJK JP", "DejaVu Sans"]})
    fig, ax = plt.subplots(figsize=(13.5, 5.2))
    fig.subplots_adjust(left=.205, right=.91, top=.77, bottom=.16)
    heat = ax.imshow(values, cmap="Blues", vmin=0, vmax=100, aspect="auto")
    ax.set_yticks(range(len(labels)), labels)
    ax.set_xticks(range(12), ["なし", "v2"] * len(EFFORTS))
    ax.tick_params(axis="both", length=0, pad=8)
    for col, effort in enumerate(EFFORTS):
        ax.text(col*2 + .5, 1.05, effort, ha="center", transform=ax.get_xaxis_transform(), weight="bold")
    for col in range(2, 12, 2):
        ax.axvline(col-.5, color="#fff", lw=2 if col == 6 else .75)
    for (row, col), value in np.ndenumerate(values):
        ax.text(col, row, f"{value:.0f}", va="center", ha="center",
                color="white" if value >= 63 else "#173048", size=11)
    ax.spines[:].set_visible(False)
    fig.colorbar(heat, ax=ax, fraction=.025, pad=.02, label="正解率（%）")
    fig.text(.045, .92, "Luna の種類別正解率", fontsize=21, weight="bold", color="#13283b")
    fig.text(.046, .86, "主360課題　各思考量の有効な対応組を使い、課題を等重みで平均", fontsize=11, color="#3f5870")
    fig.text(.046, .045, "なしはツールなし。off〜medium は確認評価で各4反復、high〜max は追加測定で各2反復。", fontsize=10)
    fig.savefig(DIRECTORY / "accuracy-by-category.png", dpi=170)
    plt.close(fig)



def main():
    with (DIRECTORY / "per-task.csv").open() as source:
        tasks = list(csv.DictReader(source))
    fields = [f"{effort}_{arm}_accuracy_pct" for effort in EFFORTS for arm in ("baseline", "v2")]
    labels, values = [], []
    for category, label in CATEGORIES.items():
        rows = [row for row in tasks if row["category"] == category]
        labels.append(f"{label}　{len(rows)}件")
        values.append([np.mean([float(row[field]) for row in rows if row[field]]) for field in fields])
    plot(labels, np.array(values))


if __name__ == "__main__":
    main()
