---
id: harder-pilot/states/interference/01
title: 交差する二つの波束の和と差
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - X(target)
  - Toffoli(control1, control2, target)
  - Z(target)
  - CZ(control, target)
  - Phase(angle, target)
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
        - basis: "|0111>"
          amplitude: {real: 0, imaginary: 0.5}
        - basis: "|1000>"
          amplitude: {real: 0.25, imaginary: 0}
        - basis: "|1001>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|1010>"
          amplitude: {real: -0.25, imaginary: 0}
        - basis: "|1011>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|1100>"
          amplitude: {real: -0.25, imaginary: 0}
        - basis: "|1101>"
          amplitude: {real: 0, imaginary: -0.25}
        - basis: "|1110>"
          amplitude: {real: -0.25, imaginary: 0}
        - basis: "|1111>"
          amplitude: {real: 0, imaginary: 0.25}
---

三ビットのアドレスに、二つの複素波束 $A$ と $B$ が載っている。$\oplus$ は排他的論理和とする。各アドレス $(a,b,c)$ の包絡を、次の規則で定める。

- $c=a\oplus b$ では $A(a,b,c)=(-1)^a i^b$ とし、それ以外では $A(a,b,c)=0$ とする。
- $c=b$ では $B(a,b,c)=(-i)^b$ とし、それ以外では $B(a,b,c)=0$ とする。

同じアドレスに載った成分を合成し、出力ポート $s=0$ に和、$s=1$ に $A$ から $B$ を引いた差を載せよ。全てのポートとアドレスに共通する正の係数で規格化する。

量子ビット番号は0始まりで、ket の左端から $(q_0,q_1,q_2,q_3)=(a,s,c,b)$ と並ぶ。アドレスの整数値は $4a+2b+c$。ポート $s$ は重み1の単独の1ビットレジスタとする。

すべての量子ビットを $|0000\rangle$ から始める。使用できるゲートは `H`、`CNOT`、`X`、`Toffoli`、`Z`、`CZ`、`Phase`。追加の量子ビット、測定、リセットは使えない。全体に共通する位相因子は許容する。相対位相を含めて複素振幅を照合する。回路はトップレベルに `operations` を持つ中立回路 JSON で提出する。`Phase` は対象が $1$ の成分に $e^{i\theta}$ を掛ける。
