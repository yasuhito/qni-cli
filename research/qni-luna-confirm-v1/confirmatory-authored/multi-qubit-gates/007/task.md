---
id: confirmatory-authored/multi-qubit-gates/007
title: "選択した組だけに適用する二線演算"
qubits: 5
available_gates:
  - CSWAP(control, target1, target2)
  - H(target)
  - CZ(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 5
        cols:
          - ["X", 1, 1, 1, 1]
          - ["•", "H", 1, 1, 1]
          - ["•", "•", "Z", 1, 1]
          - ["X", 1, 1, 1, 1]
          - ["•", 1, 1, "H", 1]
          - ["•", 1, 1, "•", "Z"]
---

# 選択した組だけに適用する二線演算

五線を左から `q0,q1,q2,q3,q4` と読む。`q0` は組を選ぶ量子ビットで、`q0=0` なら `(q1,q2)` に、`q0=1` なら `(q3,q4)` に次の順の演算を施す。

1. 組の先頭に H を掛ける。
2. 組の先頭と末尾に CZ を掛ける。

選ばれなかった組には恒等変換を施す。選択線を保ち、両組の出力は入力と同じ線の位置に返す。五線の任意の重ね合わせやエンタングルした入力に対し、演算の絶対位相まで一致させる。補助線は使わない。

使用できるゲートは `CSWAP`、`H`、`CZ`。提出は中立回路 JSON とし、操作は最大 256 個。
