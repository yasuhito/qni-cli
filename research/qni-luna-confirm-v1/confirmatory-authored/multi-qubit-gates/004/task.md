---
id: confirmatory-authored/multi-qubit-gates/004
title: "交換する成分にだけ付く虚位相"
qubits: 2
available_gates:
  - SWAP(target1, target2)
  - S(target)
  - CZ(control, target)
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
          - ["•", "X"]
          - [1, "P(pi/2)"]
          - ["•", "X"]
          - ["Swap", "Swap"]
---

# 交換する成分にだけ付く虚位相

二線の励起を交換する。励起がちょうど一つなら交換した成分を `i` 倍し、励起がゼロまたは二つなら元の成分を係数 1 で返す。すなわち `|01⟩ → i|10⟩`、`|10⟩ → i|01⟩` とし、`|00⟩` と `|11⟩` を固定する。

左の桁が `q0`、右の桁が `q1`。任意の重ね合わせを入力できる回路とし、補助線は使わない。全体位相も含めて上の係数を守る。

使用できるゲートは `SWAP`、`S`、`CZ`。提出は中立回路 JSON とし、操作は最大 256 個。
