---
id: confirmatory-authored/reversible-computation/029
title: "含意に反する入力だけを位相標識"
qubits: 2
available_gates:
  - X(target)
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
          - [1, "X"]
          - ["•", "Z"]
          - [1, "X"]
---

# 含意に反する入力だけを位相標識

二つの真偽値 `a, b` に対し、「`a` が真なら `b` も真」に反する入力だけに係数 `−1` を付けよ。他の入力の係数は `+1` とし、どの入力でもビット値は変えない。

`|ab>` の左が `q0`、右が `q1`。任意の入力に作用する回路とし、補助ビットは使わない。全体位相を含めて指定された符号を再現する。使用できるゲートは X、CZ。
