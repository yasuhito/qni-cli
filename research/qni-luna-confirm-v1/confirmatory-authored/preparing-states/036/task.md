---
id: confirmatory-authored/preparing-states/036
title: "二つの量子ビット対を交差パルスで結ぶ"
qubits: 4
available_gates:
  - Ry(angle, target)
  - S(target)
  - CNOT(control, target)
  - H(target)
  - Phase(angle, target)
  - CRx(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.6123724356957945, imaginary: 0}
        - basis: "|0011>"
          amplitude: {real: 0.3061862178478973, imaginary: 0.5303300858899105}
        - basis: "|1100>"
          amplitude: {real: 0, imaginary: 0.24999999999999997}
        - basis: "|1101>"
          amplitude: {real: 0.24999999999999997, imaginary: 0}
        - basis: "|1110>"
          amplitude: {real: 0.12500000000000003, imaginary: 0.21650635094610962}
        - basis: "|1111>"
          amplitude: {real: -0.21650635094610962, imaginary: 0.12500000000000003}
---

# 二つの量子ビット対を交差パルスで結ぶ

四線を `|0000>` から始め、ket は q0、q1、q2、q3 の順とします。a,b ∈ {0,1} とし、次の重みを使います。

```text
A[0]=√3/2, A[1]=i/2
B[0]=1/√2, B[1]=exp(iπ/3)/√2
```

第一対 (q0,q1) の `|a a>` と結びつく第二対 (q2,q3) の状態を、a=0 なら `|b b>`、a=1 なら `(|b b>−i|b (1−b)>)/√2` とします。各 (a,b) について両対の状態をテンソル積にして A[a] B[b] を掛け、その四項を足し合わせてください。共通の全体位相は自由です。

許可ゲートは `Ry`、`S`、`CNOT`、`H`、`Phase`、`CRx` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
