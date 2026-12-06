---
id: confirmatory-authored/preparing-states/027
title: "交互配置の二レジスタにシュミット成分を埋め込む"
qubits: 4
available_gates:
  - Ry(angle, target)
  - S(target)
  - CZ(control, target)
  - CNOT(control, target)
  - H(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0001>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|0010>"
          amplitude: {real: 0, imaginary: -0.14433756729740646}
        - basis: "|0011>"
          amplitude: {real: -0.14433756729740646, imaginary: 0}
        - basis: "|0100>"
          amplitude: {real: 0, imaginary: 0.2041241452319315}
        - basis: "|0101>"
          amplitude: {real: -0.2041241452319315, imaginary: 0}
        - basis: "|0110>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|0111>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|1000>"
          amplitude: {real: 0, imaginary: 0.14433756729740646}
        - basis: "|1001>"
          amplitude: {real: 0.14433756729740646, imaginary: 0}
        - basis: "|1010>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1011>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|1100>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|1101>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|1110>"
          amplitude: {real: 0, imaginary: -0.2041241452319315}
        - basis: "|1111>"
          amplitude: {real: 0.2041241452319315, imaginary: 0}
---

# 交互配置の二レジスタにシュミット成分を埋め込む

入力は `|0000>` です。グローバルな ket の桁は左から q0、q1、q2、q3 です。二線レジスタ A は (q0, q2)、B は (q1, q3) の順で読みます。各レジスタの二桁 ket は、その組の内側での表記です。

a,b ∈ {0,1} について次の組を使います。⊕ は排他的論理和です。

```text
A[a,b] = (|0,b> + (−1)^a |1,1⊕b>)/√2
B[a,b] = |a⊕b> ⊗ (|0> + i(−1)^b |1>)/√2
U = (√3/2, 1/2)
V = (√(2/3), 1/√3)
```

目標は、四つの `A[a,b] ⊗ B[a,b]` を `U[a] V[b] i^a (−1)^(ab)` の重みで重ねた状態です。テンソル積を四線に埋めるときは上記の交互配置にしてください。全体位相は自由ですが、四成分間の位相を保ってください。

許可ゲートは `Ry`、`S`、`CZ`、`CNOT`、`H` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
