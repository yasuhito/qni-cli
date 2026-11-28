---
id: confirmatory-public/qcircuit-bench/sudoku-oracle
title: 2×2 数独の盤面を標識する
source: https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Problem_Encoding/grover_sudoku/sudoku_description.txt
qubits: 6
family: reversible-computation
difficulty: advanced
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-000000
    setup_commands:
      - qni state set |000000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000010
    setup_commands:
      - qni state set |000010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000100
    setup_commands:
      - qni state set |000100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000110
    setup_commands:
      - qni state set |000110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001000
    setup_commands:
      - qni state set |001000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001010
    setup_commands:
      - qni state set |001010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001100
    setup_commands:
      - qni state set |001100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001110
    setup_commands:
      - qni state set |001110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010000
    setup_commands:
      - qni state set |010000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010010
    setup_commands:
      - qni state set |010010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010100
    setup_commands:
      - qni state set |010100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010110
    setup_commands:
      - qni state set |010110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011000
    setup_commands:
      - qni state set |011000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011010
    setup_commands:
      - qni state set |011010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011100
    setup_commands:
      - qni state set |011100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011110
    setup_commands:
      - qni state set |011110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100000
    setup_commands:
      - qni state set |100000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100010
    setup_commands:
      - qni state set |100010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100100
    setup_commands:
      - qni state set |100100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100110
    setup_commands:
      - qni state set |100110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101000
    setup_commands:
      - qni state set |101000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101010
    setup_commands:
      - qni state set |101010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101100
    setup_commands:
      - qni state set |101100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101110
    setup_commands:
      - qni state set |101110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110000
    setup_commands:
      - qni state set |110000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110010
    setup_commands:
      - qni state set |110010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110100
    setup_commands:
      - qni state set |110100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110110
    setup_commands:
      - qni state set |110110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111000
    setup_commands:
      - qni state set |111000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111010
    setup_commands:
      - qni state set |111010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111100
    setup_commands:
      - qni state set |111100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111110
    setup_commands:
      - qni state set |111110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111110>"
              amplitude:
                real: 1
                imaginary: 0
---

# 2×2 数独の盤面を標識する

盤面の四マスを左上、右上、左下、右下の順に q0、q1、q2、q3 に置きます。各行と各列の二マスが異なるときだけ q4 を反転してください。盤面は保持し、ゼロで始まる補助 q5 を元のゼロに戻します。

量子ビットは 6 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3、q4、q5 の順です。補助量子ビットは問題で指定したものだけ使用でき、最後に初期値へ戻してください。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 sudoku-oracle · [原文](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Problem_Encoding/grover_sudoku/sudoku_description.txt) · [MIT](../../confirmatory-public-metadata/licenses/qcircuit-bench.txt) · Rui Yang and Ziruo Wang

改変版。 原題で許されている補助線の本数を 1 に固定。専用の四制御 MCX は固定語彙で制御数を限定できないため許可集合に加えず、原題が許可する標準のビット反転ゲートだけで実装した。 固定化した古典入力と幅は 盤面線 4、標的線 1、補助線 1。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
