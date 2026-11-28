---
id: confirmatory-public/quantum-katas-current/grovers-search/conditional-phase-flip
title: ゼロ状態を軸とする厳密な位相反転
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/grovers_search/conditional_phase_flip/index.md
qubits: 3
family: basic-gates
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
  - id: basis-000
    setup_commands:
      - qni state set |000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001
    setup_commands:
      - qni state set |001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-010
    setup_commands:
      - qni state set |010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-011
    setup_commands:
      - qni state set |011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-100
    setup_commands:
      - qni state set |100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-101
    setup_commands:
      - qni state set |101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-110
    setup_commands:
      - qni state set |110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110>"
              amplitude:
                real: -1
                imaginary: 0
  - id: basis-111
    setup_commands:
      - qni state set |111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111>"
              amplitude:
                real: -1
                imaginary: 0
---

# ゼロ状態を軸とする厳密な位相反転

任意の入力の各計算基底成分について、少なくとも 1 本が 1 である場合だけ係数に −1 を掛けてください。基底ラベルは保持します。

量子ビットは 3 本です。番号は 0 から始まり、ケットは左から q0、q1、q2 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 grovers_search__conditional_phase_flip · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/grovers_search/conditional_phase_flip/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 固定化した古典入力と幅は N=3。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
