---
id: harder-pilot/states/interference/03
title: 中間ポートが位相を決める二段干渉
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - CZ(control, target)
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
        - basis: "|00000>"
          amplitude: {real: 0.5, imaginary: 0}
        - basis: "|00010>"
          amplitude: {real: 0.125, imaginary: 0.125}
        - basis: "|00111>"
          amplitude: {real: -0.125, imaginary: 0.375}
        - basis: "|01011>"
          amplitude: {real: -0.125, imaginary: 0.125}
        - basis: "|01110>"
          amplitude: {real: 0.125, imaginary: -0.125}
        - basis: "|10010>"
          amplitude: {real: -0.125, imaginary: -0.125}
        - basis: "|10111>"
          amplitude: {real: 0.125, imaginary: 0.125}
        - basis: "|11011>"
          amplitude: {real: 0.125, imaginary: 0.375}
        - basis: "|11100>"
          amplitude: {real: 0.25, imaginary: -0.25}
        - basis: "|11101>"
          amplitude: {real: 0.25, imaginary: 0.25}
        - basis: "|11110>"
          amplitude: {real: -0.125, imaginary: 0.125}
---

アドレス $(a,b)$ ごとに、内部経路 $(x,y)$ から出力ポート $(u,v)$ への複素包絡を二段の合成で定める。各内部経路の初期包絡は $i^{a+axy}(-1)^{bx+ay}$ とする。

第一段では、$y$ を固定し、二つの $x$ の包絡を係数 $(-1)^{ux}$ で足し合わせて中間ポート $u$ を得る。接続部では各 $(u,y)$ の包絡に $i^{uy}(-1)^{buy}$ を掛ける。第二段では、各 $u$ について二つの $y$ の包絡を係数 $(-1)^{vy}$ で足し合わせる。出力に $t=u\oplus(av)$ も格納し、全アドレスと全ポートに共通の正の係数で規格化せよ。$\oplus$ は排他的論理和とする。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3,q_4)=(b,u,t,a,v)$ と並ぶ。アドレス値は $2a+b$、ポート対の値は $2u+v$。$t$ は重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|00000\rangle$ から始める。使用できるゲートは `H`、`Phase`、`CZ`、`Toffoli`、`ControlledPhase`、`CNOT`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に、`ControlledPhase` は制御と対象がともに $1$ の成分に $e^{i\theta}$ を掛ける。
