---
id: timelimit-pilot/qft/branch-composition/02
title: 逆 QFT の出力に付く二次位相
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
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
          - [1, "H", 1, 1]
          - [1, "•", "P(pi/2)", 1]
          - ["•", 1, "P(-pi/2)", 1]
          - [1, "•", "P(-pi/2)", 1]
          - ["•", "X", 1, 1]
          - [1, "•", "P(pi/2)", 1]
          - ["•", "X", 1, 1]
          - [1, "•", 1, "P(pi/4)"]
          - ["•", 1, 1, "P(-pi/4)"]
          - [1, "•", 1, "P(-pi/4)"]
          - ["•", "X", 1, 1]
          - [1, "•", 1, "P(pi/4)"]
          - ["•", "X", 1, 1]
          - [1, 1, "H", 1]
          - [1, 1, "•", "P(pi/2)"]
          - ["•", 1, 1, "P(-pi/2)"]
          - [1, 1, "•", "P(-pi/2)"]
          - ["•", 1, "X", 1]
          - [1, 1, "•", "P(pi/2)"]
          - ["•", 1, "X", 1]
          - [1, 1, 1, "H"]
          - ["P(pi/4)", 1, 1, 1]
          - ["•", "P(3*pi/4)", 1, 1]
          - ["•", 1, "P(3*pi/2)", 1]
          - [1, "•", "X", 1]
          - ["•", 1, "P(-pi/2)", 1]
          - [1, "•", "X", 1]
---

## 逆 QFT の出力に付く二次位相

4量子ビットで、$q_0$ を枝の制御線にする。番号は0始まりで ket の左端は $q_0$。基底入力 $|c\,a\,b\,d\rangle$ のデータは $x=4a+2b+d$、基底出力 $|c'\,u\,v\,w\rangle$ のデータは $y=u+2v+4w$ と読む。この出力の重みは両枝で共通である。

目標は $c=0$ で正符号の QFT、$c=1$ で負符号の逆 QFT を行い、逆 QFT の枝だけ出力番号 $y$ に応じて $\exp(i\pi y^2/4)$ を掛けることである。さらに逆 QFT の枝には定数位相 $\exp(i\pi/4)$ が付く。具体的に、$\omega=\exp(2\pi i/8)$ とおくと

$$
\langle c'\,u\,v\,w|U|c\,a\,b\,d\rangle
=\frac{\delta_{c',c}}{\sqrt{8}}\,\omega^{(-1)^cxy+c(1+y^2)}
$$

である。各枝で $x,y\in\{0,\ldots,7\}$。定義域は16個の基底入力が張る全空間とし、補助量子ビットは使わない。共通の全体位相を一つ許し、定数位相と二次位相の両方を含めて照合する。

使用できるゲートは `H`、`CNOT`、`Phase`、`ControlledPhase`。`Phase(θ)` は $\operatorname{diag}(1,e^{i\theta})$、`ControlledPhase(θ)` は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。中立回路 JSON の `operations` に回路を記述せよ。
