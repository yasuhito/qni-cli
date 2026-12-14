---
id: harder-pilot/states/interference/04
title: 複素比と規格化で決まる波束
qubits: 4
available_gates:
  - Ry(angle, target)
  - CRy(angle, control, target)
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - Z(target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: false
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.27735009811261457, imaginary: -0.13867504905630729}
        - basis: "|0011>"
          amplitude: {real: 0.27735009811261457, imaginary: 0.13867504905630729}
        - basis: "|0100>"
          amplitude: {real: 0, imaginary: 0.41602514716892186}
        - basis: "|0111>"
          amplitude: {real: 0, imaginary: 0.13867504905630729}
        - basis: "|1001>"
          amplitude: {real: -0.27735009811261457, imaginary: -0.27735009811261457}
        - basis: "|1010>"
          amplitude: {real: -0.27735009811261457, imaginary: 0.27735009811261457}
        - basis: "|1110>"
          amplitude: {real: 0, imaginary: -0.55470019622522915}
---

出力を、アドレス $(a,b)$ とポート $s$ で指定する。検査ビットは $t=a\oplus s$ とし、$\oplus$ は排他的論理和とする。検査値を満たす成分の振幅 $\alpha_s(a,b)$ は、全アドレスで共通の二つの定数 $A,B$ を使って次の形を取る。

$$
\alpha_s(a,b)=(-1)^a i^b\bigl(A+(-1)^s 2^a i^b B\bigr).
$$

検査値を満たさない成分の振幅は0とする。$A$ は正の実数、$B$ は複素数であり、$\alpha_0(0,0)\ne0$ と $\alpha_1(0,0)/\alpha_0(0,0)=(3+4i)/5$ を満たす。出力状態を規格化し、これらの条件を全て満たす回路を作れ。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3)=(a,b,t,s)$ と並ぶ。アドレス値は $2a+b$、ポート $s$ と検査ビット $t$ はそれぞれ重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|0000\rangle$ から始める。使用できるゲートは `Ry`、`CRy`、`H`、`Phase`、`ControlledPhase`、`Z`、`CNOT`。追加の量子ビット、測定、リセットは使えない。全体位相も含めて振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に、`ControlledPhase` は制御と対象がともに $1$ の成分に $e^{i\theta}$ を掛ける。`Ry` は $e^{-i\theta Y/2}$ とし、`CRy` は制御が $1$ のとき同じ回転を適用する。
