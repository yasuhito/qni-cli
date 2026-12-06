---
id: confirmatory-authored/single-qubit-gates/005
title: 傾いた基底で一方の成分だけに位相を付ける
qubits: 1
available_gates:
  - Ry(angle, target)
  - Phase(angle, target)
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
          - ["Ry(-2*atan(12/5))"]
          - ["Rz(-2*pi/9)"]
          - ["GlobalPhase(2*pi/9)"]
          - ["Ry(2*atan(12/5))"]
---

# 傾いた基底で一方の成分だけに位相を付ける

q0 上の直交基底を |u> = (5|0> + 12|1>)/13、|v> = (−12|0> + 5|1>)/13 とします。任意の正規化された入力 a|u> + b|v> を a|u> + exp(−2πi/9)b|v> に変換してください。|u> の係数を保つ条件で全体位相も固定します。

線は q0 のみです。計算基底の順は |0>、|1> で、補助ビットはありません。使えるゲートは Ry(θ) = exp(−iθY/2) と Phase(φ) = diag(1, exp(iφ)) です。回路を `operations` の JSON で提出してください。
