---
id: harder-pilot/states/interference/08
title: 二次位相スペクトルの台集合と複素位相
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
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
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|00011>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|00101>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|00110>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|01001>"
          amplitude: {real: -0.25, imaginary: 0}
        - basis: "|01010>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|01101>"
          amplitude: {real: -0.25, imaginary: 0}
        - basis: "|01110>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|10000>"
          amplitude: {real: 0, imaginary: 0.25}
        - basis: "|10011>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|10101>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|10110>"
          amplitude: {real: 0, imaginary: 0.25}
        - basis: "|11001>"
          amplitude: {real: 0, imaginary: 0.25}
        - basis: "|11010>"
          amplitude: {real: 0, imaginary: 0.25}
        - basis: "|11101>"
          amplitude: {real: 0, imaginary: 0.25}
        - basis: "|11110>"
          amplitude: {real: 0, imaginary: 0.25}
---

二ビットのラベル $(a,b)$ ごとに、三ビットの内部アドレス $(x,y,z)$ の位相関数を次で定める。$\oplus$ は排他的論理和とする。

$$
F_{a,b}(x,y,z)=i^{a+(x\oplus z)}(-1)^{xy+yz+ax+ay+(b\oplus ab)z}.
$$

出力アドレス $(u,v,w)$ の振幅は、この関数のウォルシュ・アダマール変換の係数とする。具体的には、各内部アドレスの寄与を $(-1)^{ux+vy+wz}F_{a,b}(x,y,z)$ とし、全内部アドレスにわたって加える。得られる複素係数に全ラベルで共通の正の係数を掛け、出力全体を規格化せよ。和が消える出力成分も条件に含む。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3,q_4)=(v,a,b,w,u)$ と並ぶ。ラベル値は $2a+b$。内部アドレス値は $4x+2y+z$、出力アドレス値は $4u+2v+w$ とする。

すべての量子ビットを $|00000\rangle$ から始める。使用できるゲートは `H`、`Phase`、`CZ`、`Toffoli`、`CNOT`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に $e^{i\theta}$ を掛ける。
