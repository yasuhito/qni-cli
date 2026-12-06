---
id: confirmatory-authored/preparing-states/011
title: 二組の Bell 基底で指定する共同振幅
qubits: 4
available_gates:
  - Ry(angle, target)
  - CRy(angle, control, target)
  - ControlledPhase(angle, control, target)
  - H(target)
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
          amplitude: {real: 0.4675104460629539, imaginary: 0}
        - basis: "|0001>"
          amplitude: {real: 0.15811388300841897, imaginary: 0.33541019662496846}
        - basis: "|0010>"
          amplitude: {real: 0.15811388300841897, imaginary: 0.33541019662496846}
        - basis: "|0011>"
          amplitude: {real: 0.4675104460629539, imaginary: 0}
        - basis: "|1100>"
          amplitude: {real: 0.08021211144221219, imaginary: 0}
        - basis: "|1101>"
          amplitude: {real: 0.15811388300841897, imaginary: -0.33541019662496846}
        - basis: "|1110>"
          amplitude: {real: 0.15811388300841897, imaginary: -0.33541019662496846}
        - basis: "|1111>"
          amplitude: {real: 0.08021211144221219, imaginary: 0}
---

# 二組の Bell 基底で指定する共同振幅

二線の状態 `|Φ+> = (|00> + |11>)/√2`、`|Φ−> = (|00> − |11>)/√2`、
`|Ψ+> = (|01> + |10>)/√2` を定義する。
q0,q1 の組を A、q2,q3 の組を B とし、次の四つのテンソル積に表の係数を掛けて足した状態を準備する。

| A | B | 係数 |
|---|---|---|
| Φ+ | Φ+ | √6/(2√5) |
| Φ+ | Ψ+ | √2/(2√5) |
| Φ− | Φ+ | √3/(2√5) |
| Φ− | Ψ+ | 3i/(2√5) |

入力は `|0000>`。計算基底 ket の量子ビット順は左から q0、q1、q2、q3。補助量子ビットは使用しない。
使用できるゲートは `Ry`、`CRy`、`ControlledPhase`、`H`、`CNOT`。一つの共通の全体位相は任意とし、各項の相対位相を保つ。
