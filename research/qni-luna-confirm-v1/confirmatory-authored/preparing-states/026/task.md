---
id: confirmatory-authored/preparing-states/026
title: "四つのベル成分の干渉"
qubits: 2
available_gates:
  - Ry(angle, target)
  - Rx(angle, target)
  - CZ(control, target)
  - H(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00>"
          amplitude: {real: 0.8365163037378077, imaginary: 0}
        - basis: "|01>"
          amplitude: {real: 0, imaginary: -0.12940952255126037}
        - basis: "|10>"
          amplitude: {real: 0, imaginary: -0.4829629131445341}
        - basis: "|11>"
          amplitude: {real: 0.22414386804201325, imaginary: 0}
---

# 四つのベル成分の干渉

二線の入力を `|00>` とし、左を q0、右を q1 とします。ベル状態を次の規約で定義します。

```text
Φ+ = (|00> + |11>)/√2     Φ− = (|00> − |11>)/√2
Ψ+ = (|01> + |10>)/√2     Ψ− = (|01> − |10>)/√2
```

出力は `(3 Φ+ + √3 Φ− − i√3 Ψ+ + i Ψ−)/4` です。ベル成分は振幅として足し合わせ、全体に共通する位相だけを任意とします。

許可ゲートは `Ry`、`Rx`、`CZ`、`H`、`CNOT` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
