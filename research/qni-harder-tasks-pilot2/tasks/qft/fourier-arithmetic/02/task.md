---
id: harder-pilot2/qft/fourier-arithmetic/02
title: "加算枝と減算枝のフーリエ共役"
qubits: 6
available_gates:
  - CNOT(control, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 6
        cols:
          - [1, 1, 1, "Swap", 1, "Swap"]
          - [1, 1, 1, 1, 1, "H"]
          - [1, 1, 1, 1, "P(-pi/2)", "•"]
          - [1, 1, 1, 1, "H", 1]
          - [1, 1, 1, "P(-pi/4)", 1, "•"]
          - [1, 1, 1, "P(-pi/2)", "•", 1]
          - [1, 1, 1, "H", 1, 1]
          - ["X", 1, 1, 1, 1, 1]
          - ["•", "•", 1, "X", "•", 1]
          - ["•", "•", 1, 1, "X", 1]
          - ["•", 1, "•", "X", "•", "•"]
          - ["•", 1, "•", 1, "X", "•"]
          - ["•", 1, "•", 1, 1, "X"]
          - ["X", 1, 1, 1, 1, 1]
          - ["•", 1, "•", 1, 1, "X"]
          - ["•", 1, "•", 1, "X", "•"]
          - ["•", 1, "•", "X", "•", "•"]
          - ["•", "•", 1, 1, "X", 1]
          - ["•", "•", 1, "X", "•", 1]
          - [1, 1, 1, "H", 1, 1]
          - [1, 1, 1, "P(pi/2)", "•", 1]
          - [1, 1, 1, "P(pi/4)", 1, "•"]
          - [1, 1, 1, 1, "H", 1]
          - [1, 1, 1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, 1, 1, "H"]
          - [1, 1, 1, "Swap", 1, "Swap"]
---

# 加算枝と減算枝のフーリエ共役

6本の量子ビットを左から $q0,\ldots,q5$ とする。番号は0始まりで、ket の左端が $q0$。$\lvert c,a,z\rangle$ では $q0$ が重み1の枝ビット $c$、$(q1,q2)$ が重み $2,1$ の整数 $a$、$(q3,q4,q5)$ が重み $4,2,1$ の整数 $z$ を表す。

3ビット整数上のフーリエ変換を $F_8\lvert x\rangle=8^{-1/2}\sum_{k=0}^{7}e^{2\pi i xk/8}\lvert k\rangle$ とする。$S$ は、$c=0$ の枝で第3レジスタに $a$ を加え、$c=1$ の枝で $a$ を引く可逆演算である。演算は剰余8で行い、$c,a$ は保つ。

右から順に作用する次のユニタリを、すべての $c\in\{0,1\}$、$0\le a<4$、$0\le z<8$ を含む全入力空間で実装せよ。

$$
 U=(I\otimes F_8)S(I\otimes F_8^\dagger),\qquad
 S\lvert c,a,x\rangle=\lvert c,a,(x+(-1)^c a)\bmod 8\rangle .
$$

出力も $\lvert c,a,z\rangle$ と同じ配置で解釈する。枝間を含む相対位相を保ち、行列全体に共通する位相因子 $e^{i\phi}$ だけを許す。6本はすべて入出力用で、固定初期値や返却条件を持つ補助線はない。

使用できるゲートは `CNOT` と `ControlledPhase`。後者は制御線と対象線がともに1のときに $e^{i\theta}$ を掛ける。
