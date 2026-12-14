---
id: harder-pilot/states/interference/06
title: 解析器の読出しから入力振幅を復元する
qubits: 4
available_gates:
  - H(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - Phase(angle, target)
  - Z(target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.5, imaginary: 0}
        - basis: "|0011>"
          amplitude: {real: 0, imaginary: 0.39999999999999997}
        - basis: "|0110>"
          amplitude: {real: -0.39999999999999997, imaginary: 0.099999999999999992}
        - basis: "|1011>"
          amplitude: {real: 0, imaginary: 0.29999999999999999}
        - basis: "|1110>"
          amplitude: {real: 0.19999999999999998, imaginary: 0.19999999999999998}
        - basis: "|1111>"
          amplitude: {real: 0, imaginary: 0.5}
---

アドレス $(a,b)$ と検査ビット $t=a\lor b$ に対して、二つのポートの複素振幅を列ベクトル $\alpha(a,b)$ に並べる。$\lor$ は論理和とする。このベクトルを次の仮想的な解析器で読んだ値を $\beta(a,b)$ と定義する。解析器は目標を記述するための線形変換である。

$$
\beta(a,b)=
\begin{pmatrix}1&0\\0&i^{1+b}\end{pmatrix}
\frac{1}{\sqrt5}\begin{pmatrix}2&-1\\1&2\end{pmatrix}\alpha(a,b).
$$

全アドレスで共通の正の係数 $K$ を使い、読出し値が次の関係を満たすように解析器の入力状態を用意せよ。

$$
\beta_0(a,b)=K i^a(-1)^b(2-a),\qquad
\frac{\beta_1(a,b)}{\beta_0(a,b)}=\frac{1+a}{2-a}(-1)^{ab} i^{1+ab}.
$$

出力するのは解析器に通す前の状態とする。検査値を満たさない成分は振幅0とし、全体を規格化する。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3)=(s,b,t,a)$ と並ぶ。アドレス値は $2a+b$。解析器の列ベクトルは上から $s=0,1$ で、ポート $s$ と検査ビット $t$ はそれぞれ重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|0000\rangle$ から始める。使用できるゲートは `H`、`Ry`、`CRy`、`Phase`、`Z`、`Toffoli`、`ControlledPhase`、`CNOT`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に、`ControlledPhase` は制御と対象がともに $1$ の成分に $e^{i\theta}$ を掛ける。`Ry` は $e^{-i\theta Y/2}$ とし、`CRy` は制御が $1$ のとき同じ回転を適用する。
