---
id: confirmatory-authored/qft/005
title: 負向きの位相勾配を四点で読み出す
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
      - "qni state set \"0.5|00> - 0.5i|01> - 0.5|10> + 0.5i|11>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|11>"
              amplitude: {real: 1.0, imaginary: 0}
---

左から `q0,q1` を上位、下位の順に読む。入力は `(|00> − i|01> − |10> + i|11>)/2` に固定されている。この状態に、行列要素 `exp(−2πi x y/4)/2` の逆量子フーリエ変換を作用させた結果を得る。

測定せずに2線の出力状態を作り、補助ビットは使わない。共通の全体位相は許す。

使用できるゲートは `H(target)`、`ControlledPhase(angle, control, target)`、`SWAP(target1, target2)`。上限は256操作。提出はトップレベルに `operations` 配列だけを持つ JSON とし、各操作に `gate`、`targets`、必要に応じて `controls` と `angle` を指定する。角度は `pi/4` のようなラジアンの固定実数式を文字列で指定する。
