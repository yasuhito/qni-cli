---
id: harder-pilot3/reversible/dependent-boundaries/06
title: 容量制約のある二つの容器の循環移送
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
grading_cases:
  - id: basis-0000000
    setup_commands:
      - qni state set "|0000000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000100
    setup_commands:
      - qni state set "|0000100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000010
    setup_commands:
      - qni state set "|0000010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000110
    setup_commands:
      - qni state set "|0000110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000001
    setup_commands:
      - qni state set "|0000001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000101
    setup_commands:
      - qni state set "|0000101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000011
    setup_commands:
      - qni state set "|0000011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0000111
    setup_commands:
      - qni state set "|0000111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111000>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100000
    setup_commands:
      - qni state set "|0100000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100100
    setup_commands:
      - qni state set "|0100100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100010
    setup_commands:
      - qni state set "|0100010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100110
    setup_commands:
      - qni state set "|0100110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100001
    setup_commands:
      - qni state set "|0100001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100101
    setup_commands:
      - qni state set "|0100101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100011
    setup_commands:
      - qni state set "|0100011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0000111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0100111
    setup_commands:
      - qni state set "|0100111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010000
    setup_commands:
      - qni state set "|0010000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010100
    setup_commands:
      - qni state set "|0010100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010010
    setup_commands:
      - qni state set "|0010010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010110
    setup_commands:
      - qni state set "|0010110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010001
    setup_commands:
      - qni state set "|0010001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010101
    setup_commands:
      - qni state set "|0010101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010011
    setup_commands:
      - qni state set "|0010011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0100111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0010111
    setup_commands:
      - qni state set "|0010111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110000
    setup_commands:
      - qni state set "|0110000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110100
    setup_commands:
      - qni state set "|0110100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110010
    setup_commands:
      - qni state set "|0110010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110110
    setup_commands:
      - qni state set "|0110110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110001
    setup_commands:
      - qni state set "|0110001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110101
    setup_commands:
      - qni state set "|0110101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110011
    setup_commands:
      - qni state set "|0110011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0010111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0110111
    setup_commands:
      - qni state set "|0110111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001000
    setup_commands:
      - qni state set "|0001000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001100
    setup_commands:
      - qni state set "|0001100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001010
    setup_commands:
      - qni state set "|0001010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001110
    setup_commands:
      - qni state set "|0001110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001001
    setup_commands:
      - qni state set "|0001001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001101
    setup_commands:
      - qni state set "|0001101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001011
    setup_commands:
      - qni state set "|0001011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0110111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0001111
    setup_commands:
      - qni state set "|0001111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101000
    setup_commands:
      - qni state set "|0101000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101100
    setup_commands:
      - qni state set "|0101100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101010
    setup_commands:
      - qni state set "|0101010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101110
    setup_commands:
      - qni state set "|0101110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101001
    setup_commands:
      - qni state set "|0101001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101101
    setup_commands:
      - qni state set "|0101101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101011
    setup_commands:
      - qni state set "|0101011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0001111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0101111
    setup_commands:
      - qni state set "|0101111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011000
    setup_commands:
      - qni state set "|0011000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011100
    setup_commands:
      - qni state set "|0011100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011010
    setup_commands:
      - qni state set "|0011010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011110
    setup_commands:
      - qni state set "|0011110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011001
    setup_commands:
      - qni state set "|0011001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011101
    setup_commands:
      - qni state set "|0011101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011011
    setup_commands:
      - qni state set "|0011011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0101111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0011111
    setup_commands:
      - qni state set "|0011111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111000
    setup_commands:
      - qni state set "|0111000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011100>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111100
    setup_commands:
      - qni state set "|0111100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011010>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111010
    setup_commands:
      - qni state set "|0111010>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011110>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111110
    setup_commands:
      - qni state set "|0111110>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011001>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111001
    setup_commands:
      - qni state set "|0111001>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011101>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111101
    setup_commands:
      - qni state set "|0111101>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011011>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111011
    setup_commands:
      - qni state set "|0111011>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0011111>"
              amplitude: {real: 1, imaginary: 0}
  - id: basis-0111111
    setup_commands:
      - qni state set "|0111111>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|0111111>"
              amplitude: {real: 1, imaginary: 0}
---

# 容量制約のある二つの容器の循環移送

7量子ビットを使います。線番号は0始まりで、ket の左端が q0 です。q0 は (lvert0
angle) で初期化し、出力でも (lvert0
angle) に返す補助線です。q1、q2、q3 はそれぞれ重み (1,2,4) で容器 A の量 (x)、q4、q5、q6 は同じ重みで容器 B の量 (y) を表します。(x,y) は (0) から (7) まで任意で、両容器の容量は各7です。

総量を (S=x+y) とすると、総量 (S) を持つ配置のうち A の量は整数区間 ([L,U]=[max(0,S-7),min(7,S)]) を動けます。次の作用を一回行ってください。

[
x'=egin{cases}x-1,&x>L,\ U,&x=L,end{cases}
qquad y'=S-x'.
]

つまり、可能なら A から B へ単位量を移し、その移送ができない端では、総量を保ったまま反対の端に移ります。出力では元の容器の線にそれぞれ (x',y') を置きます。対象の全計算基底入力に対して出力係数は (+1) で、重ね合わせには線形に作用します。全体位相は固定します。補助線が1の入力への作用は任意です。許可ゲートは X、CNOT、Toffoli、MCX、CSWAP です。
