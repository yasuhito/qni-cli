---
id: confirmatory-authored/qft/009
title: 正負の周波数を分けて二点信号を四点に拡張する
qubits: 2
available_gates:
  - H(target)
  - CNOT(control, target)
  - CH(control, target)
  - Z(target)
  - SWAP(target1, target2)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: sample-0
    setup_commands:
      - "qni state set '1|00>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00>"
              amplitude: {real: 0.8535533905932737, imaginary: 0}
            - basis: "|01>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10>"
              amplitude: {real: -0.14644660940672627, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
  - id: sample-1
    setup_commands:
      - "qni state set '1|10>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00>"
              amplitude: {real: -0.14644660940672627, imaginary: 0}
            - basis: "|01>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|10>"
              amplitude: {real: 0.8535533905932737, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
---

2点の信号を、周波数を補って4点に拡張する回路を作る。2線は左から `q0,q1` とし、入力は `(a|0> + b|1>)⊗|0>` とする。`a,b` は任意の複素振幅で、`|a|²+|b|²=1`。右端の `q1` は拡張後の信号の一部になる。

まず、左線の信号の正符号の2点フーリエ係数を `u=(a+b)/√2`、`v=(a−b)/√2` とする。4点スペクトルでは、ビン0に `u` を置き、2点系で同じビンに入っていた正負の最高周波数をビン1と3に分けて、それぞれに `v/√2` を置く。ビン2の振幅は0とする。

このスペクトルを逆4点量子フーリエ変換した状態を出力する。逆変換の行列要素は `exp(−2πi t k/4)/2` とし、周波数ビン `k` と出力位置 `t` はどちらも `q0` を上位とする二進順で読む。全体位相までこの定義に合わせる。ほかの補助ビットは使わない。

使用できるゲートは `H(target)`、`CNOT(control, target)`、`CH(control, target)`、`Z(target)`、`SWAP(target1, target2)`、`ControlledPhase(angle, control, target)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とする。各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `-pi/2` のようなラジアンの固定実数式を文字列で指定する。
