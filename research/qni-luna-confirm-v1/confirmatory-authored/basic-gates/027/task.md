---
id: confirmatory-authored/basic-gates/027
title: "二つの反復符号を混ぜて補助線を戻す"
qubits: 5
available_gates:
  - CNOT(control, target)
  - H(target)
  - CZ(control, target)
  - S(target)
allowed_commands:
  - qni add
grading_cases:
  - id: "input-00000"
    setup_commands:
      - "qni state set \"1|00000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|00110>"
              amplitude: {real: 0.0, imaginary: 0.5}
            - basis: "|11000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|11110>"
              amplitude: {real: 0.0, imaginary: 0.5}
  - id: "input-00110"
    setup_commands:
      - "qni state set \"1|00110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|00110>"
              amplitude: {real: 0.0, imaginary: -0.5}
            - basis: "|11000>"
              amplitude: {real: -0.5, imaginary: 0.0}
            - basis: "|11110>"
              amplitude: {real: 0.0, imaginary: 0.5}
  - id: "input-11000"
    setup_commands:
      - "qni state set \"1|11000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|00110>"
              amplitude: {real: 0.0, imaginary: 0.5}
            - basis: "|11000>"
              amplitude: {real: -0.5, imaginary: 0.0}
            - basis: "|11110>"
              amplitude: {real: 0.0, imaginary: -0.5}
  - id: "input-11110"
    setup_commands:
      - "qni state set \"1|11110>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|00110>"
              amplitude: {real: 0.0, imaginary: -0.5}
            - basis: "|11000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|11110>"
              amplitude: {real: 0.0, imaginary: -0.5}
---

# 二つの反復符号を混ぜて補助線を戻す

最初の二線と次の二線は、それぞれ `|00>` と `|11>` を論理基底に使います。
入力は `a,b ∈ {0,1}` に対する `|a,a,b,b,0>` の任意の重ね合わせです。
各基底入力に対して、次式の出力を作ってください。和は `u,v ∈ {0,1}` の四通りです。

```text
|a,a,b,b,0>  →  (1/2) Σ[u,v] (−1)^(a·u+b·v+u·b) i^v |u,u,v,v,0>
```

同じ回路をすべての入力に使います。

ket の量子ビット順は左から `q0`、`q1`、`q2`、`q3`、`q4` です。`q4` を唯一の補助ビットとし、`|0>` から始めて `|0>` に返します。係数は全体位相も含めて一致させてください。使えるゲートは `CNOT`、`H`、`CZ`、`S` です。
