---
id: confirmatory-public/quantum-katas-current/solving-sat/exactly-one-one-formula
title: 二つの exactly-one 節の標識
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/solving_sat/exactly_one_one_formula/index.md
qubits: 5
family: reversible-computation
difficulty: intermediate
available_gates:
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - Toffoli(control1, control2, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-00000
    setup_commands:
      - qni state set |00000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00001
    setup_commands:
      - qni state set |00001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00010
    setup_commands:
      - qni state set |00010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00011
    setup_commands:
      - qni state set |00011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00100
    setup_commands:
      - qni state set |00100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00101
    setup_commands:
      - qni state set |00101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00110
    setup_commands:
      - qni state set |00110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-00111
    setup_commands:
      - qni state set |00111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|00111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01000
    setup_commands:
      - qni state set |01000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01001
    setup_commands:
      - qni state set |01001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01010
    setup_commands:
      - qni state set |01010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01011
    setup_commands:
      - qni state set |01011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01100
    setup_commands:
      - qni state set |01100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01101
    setup_commands:
      - qni state set |01101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01110
    setup_commands:
      - qni state set |01110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-01111
    setup_commands:
      - qni state set |01111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|01111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10000
    setup_commands:
      - qni state set |10000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10001
    setup_commands:
      - qni state set |10001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10010
    setup_commands:
      - qni state set |10010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10011
    setup_commands:
      - qni state set |10011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10100
    setup_commands:
      - qni state set |10100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10101
    setup_commands:
      - qni state set |10101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10110
    setup_commands:
      - qni state set |10110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-10111
    setup_commands:
      - qni state set |10111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|10111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11000
    setup_commands:
      - qni state set |11000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11001
    setup_commands:
      - qni state set |11001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11010
    setup_commands:
      - qni state set |11010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11011
    setup_commands:
      - qni state set |11011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11100
    setup_commands:
      - qni state set |11100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11101
    setup_commands:
      - qni state set |11101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11110
    setup_commands:
      - qni state set |11110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-11111
    setup_commands:
      - qni state set |11111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|11111>"
              amplitude:
                real: 1
                imaginary: 0
---

# 二つの exactly-one 節の標識

任意の基底入力 `|x₀…x3 y>` に対し、三リテラルの節 `(x₀, ¬x₁, x₂)` と `(¬x₀, x₁, x₃)` のそれぞれで、真がちょうど一つである場合だけ標的 q4 を反転してください。検索線 q0〜q3 を保持し、重ね合わせでも同じ線形写像として作用させてください。

量子ビットは 5 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3、q4 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`MCX`、`SWAP`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 solving_sat__exactly_one_one_formula · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/solving_sat/exactly_one_one_formula/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 固定化した古典入力と幅は N=4、指定の二節。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
