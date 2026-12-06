---
id: confirmatory-authored/multi-qubit-gates/020
title: 三線の混合パウリ軸回転
qubits: 3
available_gates:
- H(target)
- S(target)
- CNOT(control, target)
- Rz(angle, target)
allowed_commands:
- qni add
checks:
  tolerance: 1.0e-09
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 3
      cols:
      - [H, 1, 1]
      - [1, 1, S†]
      - [1, 1, H]
      - [•, 1, X]
      - [1, •, X]
      - [1, 1, Rz(pi/5)]
      - [1, •, X]
      - [•, 1, X]
      - [1, 1, H]
      - [1, 1, S]
      - [H, 1, 1]
---

左から `q0`、`q1`、`q2` の順です。任意の3量子ビット入力に対し、$P=X\otimes Z\otimes Y$ として $e^{-i\pi P/10}$ を適用してください。ここで $X|b\rangle=|b\oplus 1\rangle$、$Z|b\rangle=(-1)^b|b\rangle$（$b\in\{0,1\}$）とします。Y の規約は $Y|0\rangle=i|1\rangle$、$Y|1\rangle=-i|0\rangle$ です。たとえば $|000\rangle$ は $\cos(\pi/10)|000\rangle+\sin(\pi/10)|101\rangle$ に写ります。

補助量子ビットは使いません。使えるゲートは `H`、`S`、`CNOT`、`Rz` です。1線ゲートの行列は、計算基底 $|0\rangle,|1\rangle$ の順で次のとおりです。

$$
H=\frac{1}{\sqrt{2}}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad
S=\begin{pmatrix}1&0\\0&i\end{pmatrix},\qquad
R_z(\theta)=e^{-i\theta Z/2}
=\begin{pmatrix}e^{-i\theta/2}&0\\0&e^{i\theta/2}\end{pmatrix}.
$$

角度 $\theta$ の単位はラジアンです。CNOT は制御値 $c$ を保ち、標的値 $t$ を $t\oplus c$ に写します。$\oplus$ は排他的論理和です。位相は厳密に指定どおりとし、回路全体に共通の位相も含めて比較します。
