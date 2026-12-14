---
id: harder-pilot/states/interference/02
title: 直交位相を持つ二枝の合成
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - Z(target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.25, imaginary: 0.25}
        - basis: "|0001>"
          amplitude: {real: 0.25, imaginary: -0.25}
        - basis: "|0010>"
          amplitude: {real: -0.25, imaginary: 0.25}
        - basis: "|0011>"
          amplitude: {real: 0.25, imaginary: 0.25}
        - basis: "|0100>"
          amplitude: {real: -0.5, imaginary: 0}
        - basis: "|1111>"
          amplitude: {real: 0, imaginary: -0.5}
---

アドレス $(a,b)$ ごとに、同じ強度の二枝をコヒーレントに合成する。枝の位相を表す指数 $k$ は4を法とし、位相因子は $i^k$ とする。第0枝の指数は $a+2b$。第1枝の指数は $1+a+b+2ab$ である。

全アドレスを等重みとし、ポート $s$ では第1枝の位相因子に $(-1)^s$ を掛けて第0枝と加える。出力には各アドレスの積 $t=ab$ も格納し、全体を規格化せよ。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3)=(t,b,a,s)$ と並ぶ。アドレス値は $2a+b$。ポート $s$ と積 $t$ はそれぞれ重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|0000\rangle$ から始める。使用できるゲートは `H`、`Phase`、`Z`、`ControlledPhase`、`Toffoli`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に、`ControlledPhase` は制御と対象がともに $1$ の成分に $e^{i\theta}$ を掛ける。
