---
id: confirmatory-public/qcircuit-bench/amplitude-encoding
title: 正負を含む四成分の振幅符号化
source: https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Algorithm_Design/Variational_Circuits/data_encoding/enc_description_amp
qubits: 2
family: preparing-states
difficulty: beginner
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
  - id: zero
    setup_commands:
      - qni state set |00>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00>"
              amplitude:
                real: 0.3841106397986879
                imaginary: 0
            - basis: "|10>"
              amplitude:
                real: -0.5121475197315839
                imaginary: 0
            - basis: "|11>"
              amplitude:
                real: 0.7682212795973759
                imaginary: 0
---

# 正負を含む四成分の振幅符号化

ゼロ入力を、計算基底 `|00>, |01>, |10>, |11>` の振幅が順に `(1.5, 0, −2, 3)/sqrt(15.25)` となる状態へ写してください。

量子ビットは 2 本です。番号は 0 から始まり、ケットは左から q0、q1 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 amplitude-encoding · [原文](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Algorithm_Design/Variational_Circuits/data_encoding/enc_description_amp) · [MIT](../../confirmatory-public-metadata/licenses/qcircuit-bench.txt) · Rui Yang and Ziruo Wang

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
