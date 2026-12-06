---
id: confirmatory-authored/qft/041
title: フーリエ表現の循環シフト
qubits: 2
available_gates:
  - Phase(angle, target)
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
          - ["P(-3.1415926535897931)", 1]
          - [1, "P(-1.5707963267948966)"]
---

# フーリエ表現の循環シフト

左から `q0,q1` と並べ、4点の位置空間から周波数空間への変換を `F|x> = Σ[k=0..3] exp(2πixk/4) |k>/2` とします。入力はすでに周波数空間にある任意の状態です。元の位置空間で x を 1 だけ減らす循環シフトを行った場合と同じ周波数空間の出力を作ってください。つまり任意の x について `F|x>` を `F|(x−1) mod 4>` に写す回路を作ります。周波数 k の上位桁は `q0` です。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `Phase` です。
