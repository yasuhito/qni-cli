---
id: confirmatory-authored/preparing-states/030
title: "二本の異なる局所基底でつくる相関"
qubits: 2
available_gates:
  - Ry(angle, target)
  - CNOT(control, target)
  - Phase(angle, target)
  - H(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.39793792738403416, imaginary: -0.17677669529663687}
        - basis: "|01>"
          amplitude: {real: 0.4654518298914498, imaginary: 0.30618621784789724}
        - basis: "|10>"
          amplitude: {real: 0.6020620726159658, imaginary: 0.17677669529663687}
        - basis: "|11>"
          amplitude: {real: 0.11189843929817594, imaginary: -0.30618621784789724}
---

# 二本の異なる局所基底でつくる相関

`|00>` から q0 と q1 の相関状態を準備します。基底 ket は左が q0、右が q1 で、次の一線 ket を使います。

```text
u0 = (|0> + |1>)/√2         u1 = (|0> − |1>)/√2
v0 = (√3|0> + |1>)/2        v1 = (−|0> + √3|1>)/2
```

出力は `√(2/3) u0⊗v0 + exp(iπ/3) u1⊗v1/√3` です。テンソル積の第一因子は q0 に置き、二項の相対位相を保ってください。全体位相は自由です。

許可ゲートは `Ry`、`CNOT`、`Phase`、`H` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
