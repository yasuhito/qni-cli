---
id: confirmatory-authored/qft/001
title: 一つずつ進む四点フーリエ位相
qubits: 2
available_gates:
  - H(target)
  - S(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed
    setup_commands:
      - "qni state set \"1|01>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|01>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|10>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: 0, imaginary: -0.5}
---

2量子ビットの入力は `|01>` に固定する。左から `q0,q1` とし、整数を `x=2q0+q1` で表す。正符号の4点量子フーリエ変換でこの入力を変換した状態を作る。出力の `|y>` の振幅は `exp(2πiy/4)/2`（`y=0,1,2,3`）とする。

補助ビットは使わない。全体位相は一つだけ許し、4成分の相対位相を保つ。

使用できるゲートは `H(target)`、`S(target)`、`Z(target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。
