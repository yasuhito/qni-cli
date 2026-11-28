---
id: confirmatory-public/qcircuit-bench/simon-oracle
title: 指定した秘密と鍵から Simon オラクルを作る
source: https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Quantum_Logic_Synthesis/simon/simon_description.txt
qubits: 6
family: reversible-computation
difficulty: advanced
available_gates:
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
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
            - basis: "|000110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000001
    setup_commands:
      - qni state set |000001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000111>"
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
            - basis: "|000100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000011
    setup_commands:
      - qni state set |000011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000101>"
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
            - basis: "|000010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000101
    setup_commands:
      - qni state set |000101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000011>"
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
            - basis: "|000000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-000111
    setup_commands:
      - qni state set |000111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000001>"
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
            - basis: "|001111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001001
    setup_commands:
      - qni state set |001001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001110>"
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
            - basis: "|001101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001011
    setup_commands:
      - qni state set |001011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001100>"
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
            - basis: "|001011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001101
    setup_commands:
      - qni state set |001101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001010>"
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
            - basis: "|001001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-001111
    setup_commands:
      - qni state set |001111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|001000>"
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
            - basis: "|010100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010001
    setup_commands:
      - qni state set |010001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010101>"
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
            - basis: "|010110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010011
    setup_commands:
      - qni state set |010011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010111>"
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
            - basis: "|010000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010101
    setup_commands:
      - qni state set |010101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010001>"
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
            - basis: "|010010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-010111
    setup_commands:
      - qni state set |010111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|010011>"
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
            - basis: "|011101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011001
    setup_commands:
      - qni state set |011001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011100>"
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
            - basis: "|011111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011011
    setup_commands:
      - qni state set |011011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011110>"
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
            - basis: "|011001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011101
    setup_commands:
      - qni state set |011101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011000>"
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
            - basis: "|011011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-011111
    setup_commands:
      - qni state set |011111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|011010>"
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
            - basis: "|100111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100001
    setup_commands:
      - qni state set |100001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100110>"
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
            - basis: "|100101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100011
    setup_commands:
      - qni state set |100011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100100>"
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
            - basis: "|100011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100101
    setup_commands:
      - qni state set |100101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100010>"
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
            - basis: "|100001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-100111
    setup_commands:
      - qni state set |100111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|100000>"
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
            - basis: "|101110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101001
    setup_commands:
      - qni state set |101001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101111>"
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
            - basis: "|101100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101011
    setup_commands:
      - qni state set |101011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101101>"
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
            - basis: "|101010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101101
    setup_commands:
      - qni state set |101101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101011>"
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
            - basis: "|101000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-101111
    setup_commands:
      - qni state set |101111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|101001>"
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
            - basis: "|110101>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110001
    setup_commands:
      - qni state set |110001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110100>"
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
            - basis: "|110111>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110011
    setup_commands:
      - qni state set |110011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110110>"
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
            - basis: "|110001>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110101
    setup_commands:
      - qni state set |110101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110000>"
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
            - basis: "|110011>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-110111
    setup_commands:
      - qni state set |110111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|110010>"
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
            - basis: "|111100>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111001
    setup_commands:
      - qni state set |111001>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111101>"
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
            - basis: "|111110>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111011
    setup_commands:
      - qni state set |111011>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111111>"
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
            - basis: "|111000>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111101
    setup_commands:
      - qni state set |111101>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111001>"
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
            - basis: "|111010>"
              amplitude:
                real: 1
                imaginary: 0
  - id: basis-111111
    setup_commands:
      - qni state set |111111>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|111011>"
              amplitude:
                real: 1
                imaginary: 0
---

# 指定した秘密と鍵から Simon オラクルを作る

q0〜q2 に x、q3〜q5 に y を入力します。秘密 s は q0、q1、q2 の順に 101 です。標的に加える鍵マスク b は q3、q4、q5 の順に 110 です。添字は 0 から数え、x0 は q0 にある x の最初のビットを指します。x0=0 なら c=x、x0=1 なら c=x XOR s とし、x を保持して y を `y XOR c XOR b` に更新してください。

量子ビットは 6 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3、q4、q5 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CNOT`、`MCX`、`SWAP`、`Toffoli`、`X` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 simon-oracle · [原文](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Quantum_Logic_Synthesis/simon/simon_description.txt) · [MIT](../../confirmatory-public-metadata/licenses/qcircuit-bench.txt) · Rui Yang and Ziruo Wang

改変版。 固定コミットの [公開 QASM 例](https://github.com/EstelYang/QCircuitBench/blob/bdeb8c4e7e64935e684cff604d6739415eec8329/Oracle_Construction/Quantum_Logic_Synthesis/simon/simon_n3/s101/simon_n3_s101_k011.qasm#L3-L13) は引数を q[0] から q[5] の順に渡す。q0 から q3 への CNOT は 2 回で相殺し、q0 から q5 への CNOT が残るため、c の成分は q3 側から (0, x1, x2 XOR x0) となる。原文中の i は、秘密で最初に 1 が現れる添字 0 を指すと判断した。例のファイル名にある k011 は、回路では q3・q4 の X となるため、qni の q3、q4、q5 の順で鍵マスクを 110 に修正した。たとえば |000000> は |000110> に移る。公開 QASM と移植版の本文・採点は全 64 計算基底で、位相も含めて同じ作用になる。
