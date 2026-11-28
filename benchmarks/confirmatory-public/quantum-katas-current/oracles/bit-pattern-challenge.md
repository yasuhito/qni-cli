---
id: confirmatory-public/quantum-katas-current/oracles/bit-pattern-challenge
title: 補助なしの完全一致位相オラクル
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/oracles/bit_pattern_challenge/index.md
qubits: 4
family: reversible-computation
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
  - id: basis-0000
    setup_commands:
      - qni state set |0000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0001
    setup_commands:
      - qni state set |0001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0010
    setup_commands:
      - qni state set |0010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011
    setup_commands:
      - qni state set |0011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0100
    setup_commands:
      - qni state set |0100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101
    setup_commands:
      - qni state set |0101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110
    setup_commands:
      - qni state set |0110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-0111
    setup_commands:
      - qni state set |0111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1000
    setup_commands:
      - qni state set |1000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001
    setup_commands:
      - qni state set |1001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010
    setup_commands:
      - qni state set |1010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011
    setup_commands:
      - qni state set |1011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100
    setup_commands:
      - qni state set |1100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101
    setup_commands:
      - qni state set |1101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110
    setup_commands:
      - qni state set |1110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1111
    setup_commands:
      - qni state set |1111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1111>"
              amplitude:
                real: 1
                imaginary: 0
---

# 補助なしの完全一致位相オラクル

任意の入力の各計算基底成分について、4 本がパターン 0110 と完全に一致する場合だけ係数に −1 を掛けてください。基底ラベルは保持します。

量子ビットは 4 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 oracles__bit_pattern_challenge · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/oracles/bit_pattern_challenge/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 固定化した古典入力と幅は N=4、パターン 0110。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
