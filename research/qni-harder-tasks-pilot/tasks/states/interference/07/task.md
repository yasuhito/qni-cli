---
id: harder-pilot/states/interference/07
title: 積分布を入れ替えた二枝の干渉
qubits: 4
available_gates:
  - H(target)
  - Ry(angle, target)
  - CSWAP(control, target1, target2)
  - Toffoli(control1, control2, target)
  - Phase(angle, target)
  - Z(target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.023249527748763855, imaginary: 0}
        - basis: "|0001>"
          amplitude: {real: -0.17437145811572891, imaginary: 0}
        - basis: "|0010>"
          amplitude: {real: 0, imaginary: 0.046499055497527711}
        - basis: "|0101>"
          amplitude: {real: 0.10462287486943735, imaginary: 0}
        - basis: "|0111>"
          amplitude: {real: 0, imaginary: -0.13949716649258312}
        - basis: "|1000>"
          amplitude: {real: 0.069748583246291559, imaginary: 0.03487429162314578}
        - basis: "|1001>"
          amplitude: {real: -0.20924574973887469, imaginary: -0.41849149947774938}
        - basis: "|1010>"
          amplitude: {real: -0.069748583246291559, imaginary: 0.13949716649258312}
        - basis: "|1011>"
          amplitude: {real: -0.20924574973887469, imaginary: -0.41849149947774938}
        - basis: "|1100>"
          amplitude: {real: 0.069748583246291559, imaginary: -0.03487429162314578}
        - basis: "|1101>"
          amplitude: {real: -0.20924574973887469, imaginary: 0.41849149947774938}
        - basis: "|1110>"
          amplitude: {real: 0.069748583246291559, imaginary: 0.13949716649258312}
        - basis: "|1111>"
          amplitude: {real: 0.20924574973887469, imaginary: -0.41849149947774938}
---

アドレス $(a,b,c)$ に対して正の包絡 $W(a,b,c)=2^a3^b6^c$ を定める。第0枝の包絡は $W(a,b,c)$ とする。第1枝では、同じ分布から来た包絡を別のアドレスに移す。出力側のアドレス $(a,b,c)$ に届く元のアドレスは $(a\oplus b,c,b)$ であり、到着した包絡には $(-1)^{ab}i^c$ を掛ける。$\oplus$ は排他的論理和とする。

二枝を同じ係数で混ぜ、ポート $s=0$ を両枝の和、$s=1$ を第0枝から第1枝を引いた差とする。両ポートの包絡にアドレス依存の位相 $i^a(-1)^b$ を付け、全体を規格化せよ。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3)=(c,s,a,b)$ と並ぶ。アドレス値は $4a+2b+c$。ポート $s$ は重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|0000\rangle$ から始める。使用できるゲートは `H`、`Ry`、`CSWAP`、`Toffoli`、`Phase`、`Z`、`ControlledPhase`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に、`ControlledPhase` は制御と対象がともに $1$ の成分に $e^{i\theta}$ を掛ける。`Ry` は $e^{-i\theta Y/2}$ とする。
