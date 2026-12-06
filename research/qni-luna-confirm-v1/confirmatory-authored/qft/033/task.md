---
id: confirmatory-authored/qft/033
title: 二つの経路が干渉するフーリエ出力
qubits: 3
available_gates:
  - H(target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: coherent-paths
    setup_commands:
      - 'qni state set "0.7071067811865476|000>+0.7071067811865476i|101>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.25, imaginary: 0.25}
            - basis: "|010>"
              amplitude: {real: 0.25, imaginary: -0.25}
            - basis: "|011>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|100>"
              amplitude: {real: 0.25, imaginary: -0.25}
            - basis: "|101>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0.25, imaginary: 0.25}
---

# 二つの経路が干渉するフーリエ出力

左から `q0,q1,q2` と並べます。`q0` は経路ビット p で、`q1,q2` は上位桁から整数を表すデータレジスタです。入力は `(|000> + i|101>)/√2` に固定します。

データに正符号の四点フーリエ変換 `F|x> = Σ[k=0..3] i^(xk)|k>/2` を掛け、二つの経路をアダマール変換で干渉させてください。出力の `|p,k>` の振幅は `[1+(-1)^p i^(k+1)]/4` です。例えば周波数 k=1 の成分は p=1 側に、k=3 の成分は p=0 側にだけ現れます。

全体位相を含めて振幅を合わせてください。使えるゲートは `H`、`ControlledPhase`、`SWAP` です。補助ビットは使いません。
