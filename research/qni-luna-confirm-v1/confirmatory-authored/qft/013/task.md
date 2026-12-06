---
id: confirmatory-authored/qft/013
title: 複素振幅が打ち消し合う四点スペクトル
qubits: 2
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed
    setup_commands:
      - "qni state set \"0.5|00> + 0.5|01> + 0.5i|10> + 0.5i|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00>"
              amplitude: {real: 0.5, imaginary: 0.5}
            - basis: "|01>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|11>"
              amplitude: {real: 0, imaginary: -0.4999999999999999}
---

左から `q0,q1` とする2線に、`(|0>+i|1>)⊗(|0>+|1>)/2` が与えられる。正符号の4点量子フーリエ変換をこの入力に適用した状態を出力する。行列要素は `F[y,x]=exp(2πi xy/4)/2` で、添字は `q0` を上位とする整数である。

消える成分にも注意して、出力の複素振幅をそろえる。補助ビットは使わない。`|00>` の振幅は `(1+i)/2` となる位相規約を採用する。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
