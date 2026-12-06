---
id: confirmatory-authored/basic-gates/008
title: "反対称成分だけの条件付き符号"
qubits: 3
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 3
        cols:
          - ["•", "Swap", "Swap"]
---

末尾2線の基底を `|00>`、`|11>`、`(|01>+|10>)/√2`、`(|01>−|10>)/√2` とします。先頭線が `|1>` で、かつ末尾2線がこの基底の最後の状態にある成分だけに `−1` を掛けてください。そのほかの基底成分には係数1を与えます。これら8成分の任意の重ね合わせが入力です。

ket は `q0, q1, q2` の順で、末尾2線の ket は `q1, q2` の順です。CNOT と Toffoli だけを使用し、補助ビットは使いません。全体位相も含めて一致させてください。
