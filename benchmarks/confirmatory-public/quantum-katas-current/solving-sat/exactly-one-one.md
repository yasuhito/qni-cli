---
id: confirmatory-public/quantum-katas-current/solving-sat/exactly-one-one
title: 1 が一つのときの標識
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/solving_sat/exactly_one_one/index.md
qubits: 4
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
            - basis: "|0011>"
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
            - basis: "|0010>"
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
            - basis: "|0101>"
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
            - basis: "|0100>"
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
                real: 1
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
            - basis: "|1001>"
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
            - basis: "|1000>"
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

# 1 が一つのときの標識

検索線 q0、q1、q2 と標的 q3 に任意の状態を入力します。各計算基底成分で、検索線のうち 1 がちょうど一つあるときだけ q3 を反転してください。検索線を保持し、重ね合わせにも同じ線形写像を適用してください。

量子ビットは 4 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`MCX`、`SWAP`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 solving_sat__exactly_one_one · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/solving_sat/exactly_one_one/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 原題は検索線 3 本と標的 1 本を指定する。移植版をこの固定幅に合わせ、q0〜q2 を検索線、q3 を標的とした。原題の判定を全 16 計算基底に適用し、全体位相まで比較する。提出は中立 JSON に置き換え、ケットの表示は q0 を左端とした。
