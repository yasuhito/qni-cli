---
id: harder-pilot3/qft/two-conditions/07
title: 二つのパリティ類の中で行うフーリエ変換
qubits: 4
available_gates:
  - H(target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 4
        cols:
          - [1, "•", "X", 1]
          - ["•", 1, "•", "X"]
          - [1, "•", "X", 1]
          - [1, "H", 1, 1]
          - [1, "P(pi/2)", "•", 1]
          - [1, 1, "H", 1]
          - [1, "Swap", "Swap", 1]
          - [1, "•", "X", 1]
          - ["•", 1, "•", "X"]
          - [1, "•", "X", 1]
---

# 二つのパリティ類の中で行うフーリエ変換

左端の $q_0$ から番号を振り、4線の ket を $|b,d_1d_2d_3\rangle$ と書く。$b$ は枝の値であり、$d_1,d_2,d_3$ は $q_1,q_2,q_3$ 上のビットである。データ整数の重みは左から $4,2,1$ とする。

各枝でデータを二つの類に分け、その類の内部で長さ4のフーリエ変換を行う。枝0の類は最下位ビット、枝1の類は3ビットの排他的論理和で定める。$\oplus$ を排他的論理和とし、入力の類ラベルを $r=d_3\oplus b(d_1\oplus d_2)$、類の内部座標を $j=2d_1+d_2$ とする。

出力の内部座標 $k=2k_1+k_2$ は $q_1,q_2$ にこの順で置く。出力データが入力と同じ類に入るように $q_3$ の値も決める。任意の基底入力で次の写像を実現せよ。

$$
|b,d_1d_2d_3\rangle\longmapsto
\frac12\sum_{k=0}^{3}
e^{2\pi i jk/4}\,|b,k_1 k_2\,[r\oplus b(k_1\oplus k_2)]\rangle .
$$

入力は4線の任意の状態。補助線は使わず、初期化・返却を求める線はない。両枝の指数は正符号とし、全行列の照合で許す位相は全成分に共通の因子一つである。

許可ゲートは H、Toffoli、ControlledPhase、SWAP。Toffoli は二つの制御が1のとき反転を行う。ControlledPhase$(\theta)$ は制御と対象が1のとき $e^{i\theta}$ を掛ける。
