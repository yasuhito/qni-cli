---
id: confirmatory-authored/preparing-states/035
title: "全ビット反転で対になる符号語に位相を載せる"
qubits: 7
available_gates:
  - H(target)
  - Ry(angle, target)
  - Phase(angle, target)
  - CZ(control, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000000>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|0001110>"
          amplitude: {real: 0.0790569415042095, imaginary: -0.1369306393762915}
        - basis: "|0010111>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|0011001>"
          amplitude: {real: -0.0790569415042095, imaginary: 0.1369306393762915}
        - basis: "|0100101>"
          amplitude: {real: -0.0790569415042095, imaginary: 0.1369306393762915}
        - basis: "|0101011>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|0110010>"
          amplitude: {real: 0.0790569415042095, imaginary: -0.1369306393762915}
        - basis: "|0111100>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|1000011>"
          amplitude: {real: -0.0790569415042095, imaginary: 0.1369306393762915}
        - basis: "|1001101>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|1010100>"
          amplitude: {real: -0.0790569415042095, imaginary: 0.1369306393762915}
        - basis: "|1011010>"
          amplitude: {real: -0.3162277660168379, imaginary: 0}
        - basis: "|1100110>"
          amplitude: {real: 0.3162277660168379, imaginary: 0}
        - basis: "|1101000>"
          amplitude: {real: 0.0790569415042095, imaginary: -0.1369306393762915}
        - basis: "|1110001>"
          amplitude: {real: -0.3162277660168379, imaginary: 0}
        - basis: "|1111111>"
          amplitude: {real: 0.0790569415042095, imaginary: -0.1369306393762915}
---

# 全ビット反転で対になる符号語に位相を載せる

`|0000000>` から、七線すべてを使う符号化状態を準備してください。ket は左から q0〜q6 です。⊕ は排他的論理和で、次の七桁をビット列 G(a,b,c) とします。

```text
G(a,b,c) = (a, b, c, a⊕b, a⊕c, b⊕c, a⊕b⊕c)
```

a,b,c,l は独立に 0 または 1 を取ります。l=0 なら G をそのまま使い、l=1 なら G の全桁を反転した列を使います。その ket の振幅は

```text
W[l] (−1)^(ac+lb) / √8
W[0] = 2/√5
W[1] = exp(−iπ/3)/√5
```

です。指数 ac+lb は整数演算です。指定した16成分以外の振幅はゼロです。全体位相を許容し、反転の有無をまたいでも相対位相を保ちます。

許可ゲートは `H`、`Ry`、`Phase`、`CZ`、`CNOT` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
