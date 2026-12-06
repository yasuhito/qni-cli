---
id: confirmatory-authored/qft/012
title: フーリエ補助状態から位相をキックバックする
qubits: 4
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: x0
    setup_commands:
      - "qni state set \"0.5|0000> - 0.5i|0001> - 0.5|0010> + 0.5i|0011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: -0.5}
            - basis: "|0010>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0, imaginary: 0.5}
  - id: x1
    setup_commands:
      - "qni state set \"0.5|0100> - 0.5i|0101> - 0.5|0110> + 0.5i|0111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|0101>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: -0.5}
            - basis: "|0111>"
              amplitude: {real: -0.5, imaginary: 0}
  - id: x2
    setup_commands:
      - "qni state set \"0.5|1000> - 0.5i|1001> - 0.5|1010> + 0.5i|1011>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1000>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|1010>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: -0.5}
  - id: x3
    setup_commands:
      - "qni state set \"0.5|1100> - 0.5i|1101> - 0.5|1110> + 0.5i|1111>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|1100>"
              amplitude: {real: 0, imaginary: -0.5}
            - basis: "|1101>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|1110>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|1111>"
              amplitude: {real: 0.5, imaginary: 0}
---

4線を左から `q0,q1,q2,q3` とする。データ `q0q1` は左端を上位桁とする2線の任意の状態。補助レジスタ `q2q3` は左端を上位とし、正符号の4点 QFT で整数3を変換した状態 `|G>=(|00>−i|01>−|10>+i|11>)/2` に初期化されている。

データの各基底成分 `|x>` に対し `|x>|G> → i^x|x>|G>` を実装する。重ね合わせに線形に作用させ、補助を同じ `|G>` に返す。式にある相対位相と共通の全体位相をともに保つ。ほかの作業ビットは使わない。

使用できるゲートは `CNOT(control, target)`、`Toffoli(control1, control2, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。
