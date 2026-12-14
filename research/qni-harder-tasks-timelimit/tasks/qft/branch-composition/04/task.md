---
id: timelimit-pilot/qft/branch-composition/04
title: 二つのレジスタを交差させる QFT の符号
qubits: 5
available_gates:
  - H(target)
  - CNOT(control, target)
  - Phase(angle, target)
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
        qubits: 5
        cols:
          - [1, 1, "P(5*pi/12)", 1, 1]
          - [1, "H", 1, 1, 1]
          - [1, "•", 1, 1, "P(-pi/2)"]
          - [1, 1, "•", 1, "P(pi/2)"]
          - [1, "•", 1, 1, "P(pi/2)"]
          - [1, "X", "•", 1, 1]
          - [1, "•", 1, 1, "P(-pi/2)"]
          - [1, "X", "•", 1, 1]
          - [1, 1, 1, 1, "H"]
          - ["H", 1, 1, 1, 1]
          - ["•", 1, 1, "P(pi/2)", 1]
          - [1, 1, "•", "P(-pi/2)", 1]
          - ["•", 1, 1, "P(-pi/2)", 1]
          - ["X", 1, "•", 1, 1]
          - ["•", 1, 1, "P(pi/2)", 1]
          - ["X", 1, "•", 1, 1]
          - [1, 1, 1, "H", 1]
          - ["Swap", "Swap", 1, 1, 1]
          - [1, 1, 1, "Swap", "Swap"]
---

## 二つのレジスタを交差させる QFT の符号

5量子ビットを、左から $q_0,q_1,q_2,q_3,q_4$ の順に書く。番号は0始まり。制御は中央の $q_2$、データレジスタ $A$ は $(q_0,q_3)$、$B$ は $(q_1,q_4)$ とする。各組の重みは入力では $(2,1)$、出力では $(1,2)$ とする。入力の $A,B$ が表す整数を $x,y$、出力の $A,B$ が表す整数を $u,v$ と書く。

交差した対 $(x,v)$ と $(y,u)$ に互いに逆符号の4点フーリエ核を使う。$c=0$ では前者を正符号、後者を負符号とし、$c=1$ では両方の符号を反転させる。同じ制御値を持つ出力の振幅を

$$
\frac14\exp\!\left(i\frac{5\pi c}{12}+i\frac{\pi}{2}(-1)^c(xv-yu)\right)
$$

とせよ。制御値が変わる出力への振幅は0とする。$x,y,u,v$ はそれぞれ0から3までを取り、$c$ の両値を含む全32基底入力上で作用を定める。補助量子ビットは使わない。$c=1$ の枝に付く $e^{5\pi i/12}$ を含めて、全ユニタリに共通する一つの位相まで照合する。

使用できるゲートは `H`、`CNOT`、`Phase`、`ControlledPhase`、`SWAP`。`Phase(θ)` は対象が1の成分に、`ControlledPhase(θ)` は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。`SWAP` は指定した2線を交換する。答えは `operations` だけを持つ中立回路 JSON とする。
