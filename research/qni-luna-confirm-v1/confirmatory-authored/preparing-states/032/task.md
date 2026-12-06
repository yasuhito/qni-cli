---
id: confirmatory-authored/preparing-states/032
title: "二つの位相差を読み出し線の振幅に変える"
qubits: 3
available_gates:
  - H(target)
  - Ry(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|000>"
          amplitude: {real: 0.6324555320336758, imaginary: 0}
        - basis: "|001>"
          amplitude: {real: 0.23717082451262844, imaginary: -0.1369306393762915}
        - basis: "|010>"
          amplitude: {real: 0.3162277660168379, imaginary: 0.3162277660168379}
        - basis: "|011>"
          amplitude: {real: 0.29504452238471046, imaginary: 0.07905694150420947}
        - basis: "|101>"
          amplitude: {real: 0.07905694150420946, imaginary: 0.1369306393762915}
        - basis: "|110>"
          amplitude: {real: 0.3162277660168379, imaginary: -0.3162277660168379}
        - basis: "|111>"
          amplitude: {real: 0.021183243632127445, imaginary: -0.07905694150420947}
---

# 二つの位相差を読み出し線の振幅に変える

`|000>` から三線の状態を準備してください。ket は左から読み出し線 q0、ラベル線 q1、q2 です。q1、q2 の値を a,b とし、`w[0]=2/√5`、`w[1]=1/√5`、`θ=πa/2−πb/3` とします。

ラベルが a,b の成分では q0 の `|0>` の振幅を `w[b](1+exp(iθ))/(2√2)`、`|1>` の振幅を `w[b](1−exp(iθ))/(2√2)` にしてください。異なるラベルと読み出し値の間でも、指定の複素振幅を保ちます。共通の全体位相は許します。

許可ゲートは `H`、`Ry`、`ControlledPhase` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
