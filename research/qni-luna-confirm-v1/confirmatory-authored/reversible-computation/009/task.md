---
id: confirmatory-authored/reversible-computation/009
title: 1 の個数で向きが変わる巡回置換
qubits: 3
available_gates:
  - X(target)
  - SWAP(target1, target2)
  - CSWAP(control, target1, target2)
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
          - [1, "X", 1]
          - ["X", "•", "•"]
          - ["•", "•", "X"]
          - ["X", "•", "•"]
          - ["X", "X", 1]
          - ["•", "X", "•"]
          - ["•", "•", "X"]
          - ["•", "X", "•"]
          - ["X", 1, 1]
          - ["X", "•", "•"]
          - ["•", "•", "X"]
          - ["X", "•", "•"]
          - ["X", "•", "•"]
          - ["•", "X", "•"]
          - ["X", "•", "•"]
---

三つの量子ビットを左から `q0, q1, q2` とし、計算基底入力を `|abc>` と書く。入力に含まれる 1 の個数に応じて、次の可逆な更新を一回行う。

- 1 が一つなら、右へ一つ巡回して `|cab>` にする。
- 1 が二つなら、左へ一つ巡回して `|bca>` にする。
- 1 がゼロ個または三つなら、入力をそのまま返す。

三線とも初期値は任意で、補助量子ビットは使わない。全計算基底入力で出力係数は +1 とし、重ね合わせにはこの写像を線形に適用する。追加の全体位相は許さない。使用できるゲートは X、SWAP、CSWAP。
