---
id: confirmatory-public/qcircuit-bench/angle-encoding
title: 三つの特徴量を回転角で符号化する
source: https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Algorithm_Design/Variational_Circuits/data_encoding/enc_description_ang
qubits: 3
family: preparing-states
difficulty: intermediate
available_gates:
  - CH(control, target)
  - CNOT(control, target)
  - CRx(angle, control, target)
  - CRy(angle, control, target)
  - CRz(angle, control, target)
  - CSWAP(control, target1, target2)
  - CZ(control, target)
  - ControlledGlobalPhase(angle, control, target)
  - ControlledPhase(angle, control, target)
  - GlobalPhase(angle, target)
  - H(target)
  - MCX(controls, target)
  - Phase(angle, target)
  - Rx(angle, target)
  - Ry(angle, target)
  - Rz(angle, target)
  - S(target)
  - SWAP(target1, target2)
  - T(target)
  - Toffoli(control1, control2, target)
  - X(target)
  - Y(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: all-basis-inputs
    setup_commands:
      - qni state set |000>
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          reference_circuit:
            qubits: 3
            cols:
              - - Ry(0*pi)
                - 1
                - 1
              - - 1
                - Ry(pi/2)
                - 1
              - - 1
                - 1
                - Ry(pi)
---

# 三つの特徴量を回転角で符号化する

特徴量 `(0, π/4, π/2)` を、q0、q1、q2 の順に角度で符号化してください。特徴量 v は対応する線の Ry(2v) です。このユニタリは任意入力に作用し、ゼロ入力からは積状態を作ります。

量子ビットは 3 本です。番号は 0 から始まり、ケットは左から q0、q1、q2 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 angle-encoding · [原文](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Algorithm_Design/Variational_Circuits/data_encoding/enc_description_ang) · [MIT](../../confirmatory-public-metadata/licenses/qcircuit-bench.txt) · Rui Yang and Ziruo Wang

改変版。 原題の OpenQASM 3.0 による回路提出を、規定の中立 JSON に変更した。特徴量 (0, π/4, π/2) と、各線に Ry(2v) を適用する符号化の規則を保った。ケットは q0、q1、q2 の順に表記し、全体位相は厳密に比較する。
