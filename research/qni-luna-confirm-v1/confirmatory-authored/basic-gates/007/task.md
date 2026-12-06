---
id: confirmatory-authored/basic-gates/007
title: "三線のラベルで選ぶ二つのパウリ作用"
qubits: 5
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - MCX(controls, target)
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
          - [1, 1, "X", 1, 1]
          - ["•", "•", "•", "Z", 1]
          - [1, 1, "X", 1, 1]
          - ["X", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1]
          - ["•", "•", "•", 1, "Y"]
          - [1, "X", 1, 1, 1]
---

先頭3線のビット列をラベル、残る2線をデータとする変換を作ってください。ラベルは保存し、同じ回路をラベルやデータの任意の重ね合わせに作用させます。

| 入力ラベル | データへの作用 |
| --- | --- |
| `010` | `q3` に Z を作用させ、`q4` を保存する |
| `101` | `q4` に Y を作用させ、`q3` を保存する |
| 残り六つ | 両方のデータを保存する |

Z の作用は `|0>→|0>, |1>→−|1>`、Y の作用は `|0>→i|1>, |1>→−i|0>` です。表にある係数を使い、ラベルごとに追加の位相を付けないでください。

ket は左から `q0, q1, q2, q3, q4` です。使えるのは X、H、S、MCX（すべての制御が1のときに X）です。補助ビットは使わず、全体位相も固定します。
