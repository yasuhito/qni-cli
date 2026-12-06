---
id: confirmatory-authored/basic-gates/049
title: "二つの虚数位相を持つ基底へ"
qubits: 1
available_gates:
  - H(target)
  - S(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["H"]
          - ["S"]
---

# 二つの虚数位相を持つ基底へ

`|0⟩` を `(|0⟩+i|1⟩)/√2` に、`|1⟩` を `(|0⟩−i|1⟩)/√2` に写す。一量子ビットの任意の入力にもこの二列が定める線形変換を適用する。

量子ビットは `q0` の1本。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `H`、`S`。
