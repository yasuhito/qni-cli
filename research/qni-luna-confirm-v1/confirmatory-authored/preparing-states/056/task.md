---
id: confirmatory-authored/preparing-states/056
title: 境界位置に複素振幅を割り当てる
qubits: 4
available_gates:
  - Ry(angle, target)
  - CRy(angle, control, target)
  - S(target)
  - Phase(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - qni state set "1|1000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|1000>"
              amplitude: {real: 0.3779644730092272, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: 0.3779644730092272}
            - basis: "|1110>"
              amplitude: {real: -0.3779644730092272, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: 0, imaginary: 0.7559289460184544}
---

# 境界位置に複素振幅を割り当てる

与えられる入力は `|1000>`。左から連続する 1 の個数を境界位置とし、次の 4 成分を持つ状態を準備する。

\[
\frac{|1000\rangle+i|1100\rangle-|1110\rangle+2i|1111\rangle}{\sqrt7}.
\]

式にないビット列の振幅は 0 とする。

ケットのビット順は左から `q0` 〜 `q3`。補助ビットは使わない。全体位相は任意で、各成分の相対位相は指定どおりにする。使用できるゲートは `Ry`、`CRy`、`S`、`Phase`。
