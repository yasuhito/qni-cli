---
id: timelimit-pilot/qft/branch-composition/01
title: 枝ごとに出力桁順を選ぶ QFT
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - X(target)
  - CSWAP(control, target1, target2)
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
          - ["H", 1, 1, 1]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "•", "P(-pi/2)", 1]
          - ["•", 1, "P(-pi/2)", 1]
          - ["X", "•", 1, 1]
          - ["•", 1, "P(pi/2)", 1]
          - ["X", "•", 1, 1]
          - ["•", 1, 1, "P(pi/4)"]
          - [1, "•", 1, "P(-pi/4)"]
          - ["•", 1, 1, "P(-pi/4)"]
          - ["X", "•", 1, 1]
          - ["•", 1, 1, "P(pi/4)"]
          - ["X", "•", 1, 1]
          - [1, 1, "H", 1]
          - [1, 1, "•", "P(pi/2)"]
          - [1, "•", 1, "P(-pi/2)"]
          - [1, 1, "•", "P(-pi/2)"]
          - [1, "•", "X", 1]
          - [1, 1, "•", "P(pi/2)"]
          - [1, "•", "X", 1]
          - [1, 1, 1, "H"]
          - [1, "X", 1, 1]
          - ["Swap", "•", 1, "Swap"]
          - [1, "X", 1, 1]
          - [1, "P(pi/3)", 1, 1]
---

## 枝ごとに出力桁順を選ぶ QFT

4量子ビットのユニタリを合成せよ。番号は0始まりで、ket の左から $q_0,q_1,q_2,q_3$ とする。制御線は $q_1$。入力 $|a\,c\,b\,d\rangle$ のデータを $x=4a+2b+d$ と読む。出力も制御値 $c$ を保存し、データの ket は $|u\,c\,v\,w\rangle$ と書く。出力整数 $y$ は $c=0$ では $4u+2v+w$、$c=1$ では $u+2v+4w$ とする。

$\omega=\exp(2\pi i/8)$ とする。同じ制御値を持つ各出力への振幅は

$$
\langle u\,c\,v\,w|U|a\,c\,b\,d\rangle
=\frac{e^{i\pi c/3}}{\sqrt{8}}\,\omega^{(-1)^cxy}
$$

とする。異なる制御値への振幅は0。正符号の QFT は $c=0$、負符号の逆 QFT は $c=1$ で用いる。

すべてのビットが独立に $0,1$ を取る16個の基底入力で定義し、任意の重ね合わせへ線形に拡張する。補助量子ビットは使わない。行列全体に共通する位相一つを許容し、枝間の相対位相 $e^{i\pi/3}$ を保つ。

許可ゲートは `H`、`X`、`CNOT`、`Phase`、`ControlledPhase`、`CSWAP`。`Phase(θ)` は対象が1のとき $e^{i\theta}$ を掛ける。制御ゲートは制御が1のとき作用し、`CSWAP` の対象は2本。提出は `operations` だけを持つ中立回路 JSON とし、操作は配列順に適用する。
