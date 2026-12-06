---
id: confirmatory-authored/basic-gates/036
title: "ゼロで選ぶ虚数付き反転"
qubits: 2
available_gates:
  - X(target)
  - S(target)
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
          - ["X", 1]
          - ["•", "Y"]
          - ["X", 1]
---

# ゼロで選ぶ虚数付き反転

先頭ビットが0のときだけ、末尾ビットを反転する。同時に、反転前の末尾ビットが0なら係数 `i`、1なら係数 `−i` を掛ける。先頭ビットが1の成分はそのまま返す。

すなわち `|00⟩→i|01⟩`、`|01⟩→−i|00⟩`、`|10⟩→|10⟩`、`|11⟩→|11⟩` とし、任意の入力へ線形に拡張する。

量子ビットは `q0`、`q1` の順で、ket の左端が `q0`。 補助ビットは使わない。全体位相も含めて振幅を一致させること。

使用できるゲートは `X`、`S`、`CNOT`。
