---
id: harder-pilot/states/interference/05
title: 消光ポートの反転条件
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - CNOT(control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|00101>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|00110>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|01011>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|10011>"
          amplitude: {real: 0, imaginary: -0.35355339059327373}
        - basis: "|10101>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|11000>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|11110>"
          amplitude: {real: -0.35355339059327373, imaginary: 0}
---

各アドレス $(a,b,c)$ で、等しい絶対値を持つ二枝を合成する。ポート $s=0$ に二枝の和を、$s=1$ に第0枝から第1枝を引いた差を載せる。二枝の位相差は $0$ または $\pi$ であり、振幅が0になるポートを $d(a,b,c)$ とする。$\oplus$ は排他的論理和とし、$\Delta_a d=d(0,b,c)\oplus d(1,b,c)$ と定める。$\Delta_b d$ と $\Delta_c d$ も対応する一変数だけについて同様に定める。

消光ポートは $d(0,0,0)=1$ を満たし、アドレスの変化に対して次のように反転する。

$$
\Delta_a d=1\oplus c\oplus bc,\qquad
\Delta_b d=1\oplus ac,\qquad
\Delta_c d=a\oplus ab.
$$

もう一方のポートには、全アドレスで同じ正の絶対値と、位相因子 $i^{b+c}(-1)^{ab}$ を持つ振幅を残せ。検査ビットを $t=a\oplus c$ とし、この検査値を満たす成分だけを使って出力を規格化せよ。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3,q_4)=(b,s,c,t,a)$ と並ぶ。アドレス値は $4a+2b+c$。ポート $s$ と検査ビット $t$ はそれぞれ重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|00000\rangle$ から始める。使用できるゲートは `H`、`Phase`、`CZ`、`Toffoli`、`MCX`、`CNOT`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に $e^{i\theta}$ を掛ける。
