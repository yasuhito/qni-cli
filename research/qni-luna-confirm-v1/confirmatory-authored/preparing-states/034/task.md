---
id: confirmatory-authored/preparing-states/034
title: "順序の効く二つのパウリ積回転"
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
  - Rz(angle, target)
  - Phase(angle, target)
  - S(target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - "qni state set 1|010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|010>"
              amplitude: {real: 0.6123724356957945, imaginary: 0}
            - basis: "|101>"
              amplitude: {real: -0.6123724356957945, imaginary: 0}
            - basis: "|111>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
---

# 順序の効く二つのパウリ積回転

三線の入力は振幅 1 の `|010>` で、ket は q0、q1、q2 の順です。三線にまたがる二つのパウリ積回転で得られる次の状態を、許可ゲートだけで準備してください。

```text
(−i|000> + √3|010> − √3|101> + i|111>)/(2√2)
```

表示した複素振幅が目標です。全体位相を含めて照合し、他の成分はゼロとします。

許可ゲートは `H`、`CNOT`、`Rz`、`Phase`、`S` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
