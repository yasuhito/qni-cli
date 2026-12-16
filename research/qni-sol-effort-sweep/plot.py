#!/usr/bin/env python3
"""Plot paired Sol accuracy and the measured gain from the summary JSON."""

import json
from pathlib import Path
import sys

import matplotlib
matplotlib.use("svg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
from matplotlib.ticker import PercentFormatter


def main(source, target):
    data = json.loads(Path(source).read_text())["efforts"]
    levels = ["off", "low", "medium", "high", "max"]
    points = {level: data[level]["groups"]["all"] for level in levels
              if level in data and data[level]["groups"]["all"]["pairs"]}
    values = {arm: [100 * points[level]["arms"][arm]["correct"] / points[level]["pairs"]
                    if level in points else float("nan") for level in levels]
              for arm in ("no-tools", "qni-assisted")}
    gaps = [y-x for x, y in zip(values["no-tools"], values["qni-assisted"])]
    preferred = "Noto Sans CJK JP"
    japanese = preferred in {font.name for font in font_manager.fontManager.ttflist}
    plt.rcParams.update({"svg.hashsalt": "qni-sol-effort-sweep-v1", "font.size": 10,
                         "axes.spines.top": False, "axes.spines.right": False})
    if japanese:
        plt.rcParams["font.family"] = preferred
    fig, (score, gain) = plt.subplots(2, sharex=True, figsize=(8.2, 5.2),
                                      gridspec_kw={"height_ratios": [2, 1]}, layout="constrained")
    ticks = list(range(len(levels)))
    score.axhspan(80, 90, color="#f9db89", alpha=.48, label="ツールなしの目標" if japanese else "Baseline target")
    colors = {"no-tools": "#17689d", "qni-assisted": "#b14728"}
    for arm, label, marker, style in (("no-tools", "ツールなし" if japanese else "No tools", "o", "-"),
                                      ("qni-assisted", "v2", "D", "--")):
        score.plot(ticks, values[arm], label=label, color=colors[arm], marker=marker,
                   linestyle=style, markersize=6, markerfacecolor="white")
    score.set_ylabel("正解率" if japanese else "Accuracy")
    score.yaxis.set_major_formatter(PercentFormatter(xmax=100))
    estimate_min = min((p for rates in values.values() for p in rates if p == p), default=40)
    score.set_ylim(min(75, max(0, estimate_min - 6)), 103)
    score.legend(loc="lower right", frameon=False, ncols=3)
    score.grid(axis="y", alpha=.18)
    gain.axhspan(5, 10, color="#f9db89", alpha=.48)
    gain.axhline(0, color="#9aa7b0", linewidth=.8)
    for i, delta in enumerate(gaps):
        if delta == delta:
            gain.plot([i, i], [0, delta], color="#b14728", linewidth=1.5)
            gain.scatter(i, delta, color="#b14728", s=24)
    finite = [delta for delta in gaps if delta == delta]
    gain.set_ylim(min(-3, min(finite, default=0) - 2), max(12, max(finite, default=0) + 2))
    gain.set_ylabel("v2 の差（ポイント）" if japanese else "v2 gain (pp)")
    labels = []
    for level in levels:
        if level in points:
            detail = f"n={points[level]['pairs']}"
        elif level == "off":
            detail = "非対応" if japanese else "unsupported"
        else:
            detail = "未実行" if japanese else "not run"
        labels.append(f"{level}\n{detail}")
    gain.set_xticks(ticks, labels)
    gain.set_xlabel("Sol の思考量" if japanese else "Sol reasoning effort")
    fig.savefig(target, format="svg", metadata={"Date": None, "Title": "Sol accuracy by reasoning effort"})
    svg = Path(target)
    svg.write_text("\n".join(line.rstrip() for line in svg.read_text().splitlines()) + "\n")


if __name__ == "__main__":
    main(*sys.argv[1:])
