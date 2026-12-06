---
id: "confirmatory-authored/qft/026"
title: "上側の周波数帯に限ったビン交換"
qubits: 3
available_gates:
  - "H(target)"
  - "ControlledPhase(angle, control, target)"
  - "SWAP(target1, target2)"
  - "CSWAP(control, target1, target2)"
allowed_commands:
  - "qni add"
checks:
  tolerance: 1e-09
  items:
    - type: "unitary"
      up_to_global_phase: false
      reference_circuit:
        qubits: 3
        cols:
          - ["H", 1, 1]
          - ["P(pi/2)", "•", 1]
          - ["P(pi/4)", 1, "•"]
          - [1, "H", 1]
          - [1, "P(pi/2)", "•"]
          - [1, 1, "H"]
          - ["Swap", 1, "Swap"]
          - ["•", "Swap", "Swap"]
          - ["Swap", 1, "Swap"]
          - [1, 1, "H"]
          - [1, "P(-(pi/2))", "•"]
          - [1, "H", 1]
          - ["P(-(pi/4))", 1, "•"]
          - ["P(-(pi/2))", "•", 1]
          - ["H", 1, 1]
---

# 上側の周波数帯に限ったビン交換

三量子ビットの任意の時系列信号を、正符号の8点 QFT
`F[k,x] = exp(2π i kx/8)/√8` で周波数領域に移す。周波数 k = 4、5、6、7 の範囲に限り、
周波数番号の下位2桁を入れ替える。移動させる各成分の複素振幅を保ち、逆 QFT で時系列に戻す。

時系列と周波数の整数はいずれも左から q0、q1、q2 に上位桁から配置する。
補助ビットは使わない。

使用できるゲートは `H`、`ControlledPhase`、`SWAP`、`CSWAP`。全体位相も含めて振幅を一致させること。中立回路 JSON で提出する。
