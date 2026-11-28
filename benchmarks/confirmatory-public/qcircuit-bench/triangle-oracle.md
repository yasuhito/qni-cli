---
id: confirmatory-public/qcircuit-bench/triangle-oracle
title: 三頂点が三角形を成す場合の標識
source: https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Problem_Encoding/grover_triangle/triangle_description.txt
qubits: 7
family: reversible-computation
difficulty: advanced
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - X(target)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0011100
    setup_commands:
      - qni state set |0011100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0011110
    setup_commands:
      - qni state set |0011110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0011100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101100
    setup_commands:
      - qni state set |0101100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0101110
    setup_commands:
      - qni state set |0101110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0101110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110100
    setup_commands:
      - qni state set |0110100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0110110
    setup_commands:
      - qni state set |0110110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0110110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111000
    setup_commands:
      - qni state set |0111000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-0111010
    setup_commands:
      - qni state set |0111010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|0111010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001100
    setup_commands:
      - qni state set |1001100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1001110
    setup_commands:
      - qni state set |1001110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1001110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010100
    setup_commands:
      - qni state set |1010100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1010110
    setup_commands:
      - qni state set |1010110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1010100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011000
    setup_commands:
      - qni state set |1011000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1011010
    setup_commands:
      - qni state set |1011010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1011010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100100
    setup_commands:
      - qni state set |1100100>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1100110
    setup_commands:
      - qni state set |1100110>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1100110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101000
    setup_commands:
      - qni state set |1101000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1101010
    setup_commands:
      - qni state set |1101010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1101010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110000
    setup_commands:
      - qni state set |1110000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-1110010
    setup_commands:
      - qni state set |1110010>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|1110010>"
              amplitude:
                real: 1
                imaginary: 0
---

# 三頂点が三角形を成す場合の標識

q0〜q4 のうち、計算基底ごとにちょうど三線が 1 です。1 は頂点の選択を表します。固定グラフの辺は (0,2)、(0,4)、(1,3)、(2,3)、(2,4)、(3,4) です。選んだ三頂点の三つの組がすべて辺なら q5 を反転してください。q6 をゼロで始めてゼロへ戻し、q0〜q4 は保持します。

量子ビットは 7 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3、q4、q5、q6 の順です。補助量子ビットは問題で指定したものだけ使用でき、最後に初期値へ戻してください。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 triangle-oracle · [原文](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Problem_Encoding/grover_triangle/triangle_description.txt) · [MIT](../../confirmatory-public-metadata/licenses/qcircuit-bench.txt) · Rui Yang and Ziruo Wang

改変版。 GitHub の試行 1 のグラフを採用。原題で任意に使える専用 MCX は、固定語彙で三制御だけに限定できないため許可集合に加えず、原題が許可する標準のビット反転ゲートだけで実装した。出力と入力の約束は保持した。 固定化した古典入力と幅は GitHub にある 5 頂点の試行 1。補助線を 1 本に固定。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
