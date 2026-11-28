---
id: confirmatory-public/quantum-katas-current/multi-qubit-systems/prepare-with-complex
title: 異なる位相を持つ二量子ビット積状態
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/multi_qubit_systems/prepare_with_complex/index.md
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
          up_to_global_phase: true
          expected:
            - basis: "|00>"
              amplitude:
                real: 0.5
                imaginary: 0
            - basis: "|01>"
              amplitude:
                real: 0.3535533905932738
                imaginary: 0.3535533905932738
            - basis: "|10>"
              amplitude:
                real: 0
                imaginary: 0.5
            - basis: "|11>"
              amplitude:
                real: -0.3535533905932738
                imaginary: 0.3535533905932738
---

# 異なる位相を持つ二量子ビット積状態

ゼロ状態から `(|00> + exp(iπ/4)|01> + i|10> + exp(3iπ/4)|11>)/2` を準備してください。

量子ビットは 2 本です。番号は 0 から始まり、ケットは左から q0、q1 の順です。補助量子ビットは使いません。回路全体に共通する位相は問いません。相対位相は指定どおりに保ってください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 multi_qubit_systems__prepare_with_complex · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/multi_qubit_systems/prepare_with_complex/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 量子ビットの表示順は qni の q0 左端に統一。全体位相は同一視。
