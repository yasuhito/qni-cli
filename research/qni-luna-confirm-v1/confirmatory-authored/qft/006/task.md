---
id: confirmatory-authored/qft/006
title: X の二つの固有状態に位相推定ラベルを付ける
qubits: 4
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: target-0
    setup_commands:
      - "qni state set \"1|0000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: -0.5, imaginary: 0}
  - id: target-1
    setup_commands:
      - "qni state set \"1|0001>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|0111>"
              amplitude: {real: 0.5, imaginary: 0}
  - id: target-plus
    setup_commands:
      - "qni state set '0.7071067811865476|0000> + 0.7071067811865476|0001>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.7071067811865476, imaginary: 0}
            - basis: "|0001>"
              amplitude: {real: 0.7071067811865476, imaginary: 0}
---

`q0q1q2` は `|000>` で始まる位相レジスタで、`q0` が最上位桁。右端 `q3` の入力は任意の1量子ビット状態とする。`|+>=(|0>+|1>)/√2` と `|−>=(|0>−|1>)/√2` を、固有値がそれぞれ `1` と `exp(2πi·3/8)` の演算の固有状態とみなす。

`|000>|+> → |000>|+>`、`|000>|−> → |011>|−>` を同一回路で実現する。一般の入力はこの対応を線形に拡張した出力とし、すべての入力に共通する一つの全体位相を許す。入力成分間の相対位相は式に従って保つ。補助ビットは使わない。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
