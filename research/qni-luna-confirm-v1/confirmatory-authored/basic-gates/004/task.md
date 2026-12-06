---
id: confirmatory-authored/basic-gates/004
title: "H 基底へ移したビットの符号"
qubits: 2
available_gates:
  - H(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 2
        cols:
          - ["•", "Z"]
          - [1, "H"]
---

入力 `|ab>` の右ビットを、`b=0` なら `|+> = (|0>+|1>)/√2`、`b=1` なら `|−> = (|0>−|1>)/√2` に移します。左ビット `a` はそのまま出力し、`a=b=1` の成分だけに追加の負符号を付けてください。入力は四つの `|ab>` の任意の重ね合わせです。

左から `q0, q1` の順です。使用できるゲートを H と CNOT に限り、補助ビットは使いません。負符号は入力成分の振幅に掛かるため、変換は全体位相も含めて一致させてください。
