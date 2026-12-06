---
id: confirmatory-authored/preparing-states/031
title: "行ごとにずらした振幅を二経路で干渉させる"
qubits: 5
available_gates:
  - H(target)
  - Ry(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.6123724356957945, imaginary: 0}
        - basis: "|00110>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|01010>"
          amplitude: {real: 0.30618621784789724, imaginary: 0.17677669529663687}
        - basis: "|01100>"
          amplitude: {real: 0.17677669529663687, imaginary: 0.30618621784789724}
        - basis: "|11010>"
          amplitude: {real: 0.30618621784789724, imaginary: -0.17677669529663687}
        - basis: "|11100>"
          amplitude: {real: 0.17677669529663687, imaginary: -0.30618621784789724}
---

# 行ごとにずらした振幅を二経路で干渉させる

入力は `|00000>` です。出力の ket の桁は q0 から q4 の順に `|r a b p w>` と読みます。r は干渉の出力ポート、p はデータ a,b のパリティ、w は作業線です。⊕ を排他的論理和とします。

`v[0]=√3/2`、`v[1]=1/2` と置き、r,a,b ∈ {0,1} に対して次の振幅を準備してください。

```text
|r a b (a⊕b) 0> の振幅 = (v[b] + (−1)^r i^a v[b⊕a])/(2√2)
```

これは元の行と、a=1 の行だけ列をずらしたデータとの干渉を表します。上の式で指定した成分以外はゼロです。特に作業線 q4 は `|0>` に戻します。各ポートとデータ値にわたる相対位相を保ち、全体位相は自由とします。

許可ゲートは `H`、`Ry`、`CNOT`、`Toffoli`、`ControlledPhase` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
