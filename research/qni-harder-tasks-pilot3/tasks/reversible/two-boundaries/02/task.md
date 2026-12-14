---
id: harder-pilot3/reversible/two-boundaries/02
title: 保存した加数から求める桁あふれ
qubits: 6
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - 'qni state set "|000000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: false
          reference_circuit:
            qubits: 6
            cols:
              - [1, "X", 1, 1, 1, 1]
              - ["•", "•", "•", "•", "•", "X"]
              - [1, "X", 1, 1, 1, 1]
              - [1, 1, "X", 1, 1, 1]
              - [1, 1, 1, 1, "X", 1]
              - ["•", "•", "•", "•", "•", "X"]
              - [1, 1, 1, 1, "X", 1]
              - ["•", "•", "•", "•", "•", "X"]
              - [1, 1, "X", 1, 1, 1]
              - [1, 1, 1, "X", 1, 1]
              - ["•", "•", "•", "•", "•", "X"]
              - [1, 1, 1, "X", 1, 1]
              - [1, 1, 1, 1, "X", 1]
              - ["•", "•", "•", "•", "•", "X"]
              - [1, 1, 1, 1, "X", 1]
              - ["•", "•", "•", "•", "•", "X"]
---

# 保存した加数から求める桁あふれ

量子ビットは 0 始まりの 6 線で、ket の左端を \(q_0\)、右端を \(q_5\) とする。\(q_j\) を基底入力の各ビットとし、\(A=4q_0+2q_1+q_2\)、\(B=2q_3+q_4\)、\(f=q_5\) と読む。

\(0\le A\le 7\)、\(0\le B\le 3\)、\(f\in\{0,1\}\) の全入力に対して、\(A+B\) を 3 ビットで加えたときの桁あふれを \(f\) に排他的論理和で書き込め。

\[
 |A,B,f\rangle\longmapsto
 |A,B,f\oplus \lfloor(A+B)/8\rfloor\rangle .
\]

最初の 5 線は両方の加数を元の重みと値のまま保持する。フラグは任意の入力を取るデータ線であり、補助線の初期化や返却はない。
各入力基底 ket は対応する出力基底 ket に係数 \( +1 \) で写す。重ね合わせには線形に作用し、全体位相も固定する。

許可ゲートは X、CNOT、Toffoli、Z。制御ゲートは、すべての制御線が 1 のときに作用する。
