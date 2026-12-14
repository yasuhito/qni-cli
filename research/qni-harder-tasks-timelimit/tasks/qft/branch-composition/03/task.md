---
id: timelimit-pilot/qft/branch-composition/03
title: 制御線のパリティで反転する QFT
qubits: 5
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
        qubits: 5
        cols:
          - ["P(3*pi/4)", 1, 1, 1, 1]
          - [1, 1, 1, 1, "P(3*pi/8)"]
          - ["•", 1, 1, 1, "X"]
          - [1, 1, 1, 1, "P(-pi/4)"]
          - [1, 1, 1, "H", 1]
          - [1, "P(pi/2)", 1, "•", 1]
          - [1, "P(-pi/2)", 1, 1, "•"]
          - [1, "P(-pi/2)", 1, "•", 1]
          - [1, 1, 1, "X", "•"]
          - [1, "P(pi/2)", 1, "•", 1]
          - [1, 1, 1, "X", "•"]
          - [1, 1, "P(pi/4)", "•", 1]
          - [1, 1, "P(-pi/4)", 1, "•"]
          - [1, 1, "P(-pi/4)", "•", 1]
          - [1, 1, 1, "X", "•"]
          - [1, 1, "P(pi/4)", "•", 1]
          - [1, 1, 1, "X", "•"]
          - [1, "H", 1, 1, 1]
          - [1, "•", "P(pi/2)", 1, 1]
          - [1, 1, "P(-pi/2)", 1, "•"]
          - [1, "•", "P(-pi/2)", 1, 1]
          - [1, "X", 1, 1, "•"]
          - [1, "•", "P(pi/2)", 1, 1]
          - [1, "X", 1, 1, "•"]
          - [1, 1, "H", 1, 1]
          - ["•", 1, 1, 1, "X"]
---

## 制御線のパリティで反転する QFT

5量子ビットを使う。番号は0始まりとし、$|a\,d_1\,d_2\,d_3\,b\rangle$ は左から $q_0,q_1,q_2,q_3,q_4$ の順とする。左右端の制御値 $a,b$ を維持せよ。データ整数は物理的な線順と異なる重みで読み、入力では $x=2d_1+d_2+4d_3$、出力 $|a\,e_1\,e_2\,e_3\,b\rangle$ では $y=2e_1+4e_2+e_3$ とする。

制御値が等しい枝では正符号の QFT、異なる枝では負符号の逆 QFT を作用させる。枝の定数位相は、$a$ を重み2、$b$ を重み1として読んだ整数 $t=2a+b$ の二乗で決める。保存された制御値に対する行列要素は

$$
\langle a\,e_1\,e_2\,e_3\,b|U|a\,d_1\,d_2\,d_3\,b\rangle
=\frac{1}{\sqrt{8}}\exp\!\left(i\frac{\pi t^2}{8}+\frac{2\pi i}{8}(-1)^{a\oplus b}xy\right)
$$

とし、制御値が変わる要素は0とする。$\oplus$ は排他的論理和。全32基底入力とその重ね合わせを扱い、補助量子ビットは設けない。全行列に一つの位相を掛けたものを同等とし、4枝の相対位相を保つ。

許可ゲートは `H`、`CNOT`、`Phase`、`ControlledPhase`。`Phase(θ)` は対象ビットが1の成分に、`ControlledPhase(θ)` は制御と対象がともに1の成分に $e^{i\theta}$ を掛ける。回路は中立回路 JSON の `operations` で提出する。
