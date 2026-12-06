---
id: confirmatory-authored/preparing-states/043
title: 中央二線にベル分析の記録を残す
qubits: 4
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - H(target)
  - S(target)
  - CZ(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.4330127018922193, imaginary: 0}
        - basis: "|0011>"
          amplitude: {real: 0, imaginary: 0.4330127018922193}
        - basis: "|0100>"
          amplitude: {real: 0.4330127018922193, imaginary: 0}
        - basis: "|0111>"
          amplitude: {real: 0, imaginary: -0.4330127018922193}
        - basis: "|1001>"
          amplitude: {real: 0, imaginary: 0.25}
        - basis: "|1010>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|1101>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|1110>"
          amplitude: {real: 0.25, imaginary: 0}
---

# 中央二線にベル分析の記録を残す

入力は `|0000>`。`q0,q3` を離れた一組、`q1,q2` を分析結果の記録とする。記録 \((a,b)\) ごとに、離れた一組の振幅を以下のように準備する。

\[
|\psi\rangle=\frac14\sum_{a,b\in\{0,1\}}(-1)^{ab}
\left(\sqrt3\,i^b |0,a,b,b\rangle
+(-1)^a i^{1-b}|1,a,b,1-b\rangle\right).
\]

コンマ付きケットの各項目は一つのビットを表す。4 通りの分析結果を重ね合わせのまま保持する。

ケットのビット順は左から `q0` 〜 `q3`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`CNOT`、`H`、`S`、`CZ`。
