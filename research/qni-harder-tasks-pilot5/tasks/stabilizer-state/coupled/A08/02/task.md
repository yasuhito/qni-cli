---
id: harder-pilot5/stabilizer-state/coupled/A08/02
title: 二つの頂点区画にまたがる論理相関
qubits: 8
available_gates:
  - X(target)
  - Z(target)
  - H(target)
  - S(target)
  - CNOT(control, target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - qni state set 1|00000000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00000000>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00000001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00000010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00000011>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00000100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00000101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00000110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00000111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00001000>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00001001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00001010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00001011>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00001100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00001101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00001110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00001111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00010000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00010001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00010010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00010011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00010100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00010101>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00010110>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00010111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00011000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00011001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00011010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00011011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00011100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00011101>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00011110>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00011111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00100000>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00100001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00100010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00100011>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00100100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00100101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00100110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00100111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00101000>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00101001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00101010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00101011>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00101100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00101101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00101110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00101111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00110000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00110001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00110010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00110011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00110100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00110101>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00110110>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00110111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00111000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00111001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00111010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00111011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|00111100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|00111101>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|00111110>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|00111111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01000000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01000001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01000010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01000011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01000100>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01000101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01000110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01000111>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01001000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01001001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01001010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01001011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01001100>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01001101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01001110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01001111>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01010000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01010001>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01010010>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01010011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01010100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01010101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01010110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01010111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01011000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01011001>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01011010>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01011011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01011100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01011101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01011110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01011111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01100000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01100001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01100010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01100011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01100100>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01100101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01100110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01100111>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01101000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01101001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01101010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01101011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01101100>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01101101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01101110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01101111>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01110000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01110001>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01110010>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01110011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01110100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01110101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01110110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01110111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|01111000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|01111001>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01111010>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01111011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01111100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01111101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|01111110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|01111111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10000000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10000001>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10000010>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10000011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10000100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10000101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10000110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10000111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10001000>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10001001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10001010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10001011>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10001100>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10001101>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10001110>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10001111>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10010000>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10010001>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10010010>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10010011>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10010100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10010101>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10010110>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10010111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10011000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10011001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10011010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10011011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10011100>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10011101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10011110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10011111>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10100000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10100001>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10100010>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10100011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10100100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10100101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10100110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10100111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10101000>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10101001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10101010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10101011>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10101100>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10101101>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10101110>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10101111>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10110000>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10110001>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10110010>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10110011>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10110100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10110101>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10110110>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|10110111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10111000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|10111001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10111010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10111011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10111100>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10111101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|10111110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|10111111>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11000000>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11000001>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11000010>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11000011>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11000100>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11000101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11000110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11000111>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11001000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11001001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11001010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11001011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11001100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11001101>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11001110>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11001111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11010000>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11010001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11010010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11010011>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11010100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11010101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11010110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11010111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11011000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11011001>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11011010>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11011011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11011100>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11011101>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11011110>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11011111>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11100000>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11100001>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11100010>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11100011>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11100100>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11100101>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11100110>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11100111>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11101000>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11101001>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11101010>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11101011>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11101100>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11101101>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11101110>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11101111>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11110000>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11110001>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11110010>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11110011>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11110100>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11110101>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11110110>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11110111>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11111000>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11111001>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11111010>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11111011>"
              amplitude: {real: 0, imaginary: -0.0625}
            - basis: "|11111100>"
              amplitude: {real: -0.0625, imaginary: 0}
            - basis: "|11111101>"
              amplitude: {real: 0.0625, imaginary: 0}
            - basis: "|11111110>"
              amplitude: {real: 0, imaginary: 0.0625}
            - basis: "|11111111>"
              amplitude: {real: 0, imaginary: 0.0625}
---

# 二つの頂点区画にまたがる論理相関

8頂点を $A=(0,2,3,6)$ と $B=(1,4,5,7)$ に区画する。無向グラフの辺集合を次で定める。

$$
E=\{01,05,06,12,17,24,26,34,35,37,46,57\}.
$$

$ij$ は頂点 $i,j$ を結ぶ辺を表す。頂点 $i$ の演算子を $K_i=X_i\prod_{ij\in E}Z_j$ とする。積は $i$ の全隣接頂点 $j$ を走る。添字は量子ビット番号で、パウリ行列の規約は $Y=iXZ$ とする。

符号空間では、次の各頂点対 $(i,j)$ に対する $K_i K_j$ の固有値を固定する。

| 頂点対 | $(0,2)$ | $(2,3)$ | $(3,6)$ | $(1,4)$ | $(4,5)$ | $(5,7)$ |
| --- | --- | --- | --- | --- | --- | --- |
| 固有値 | $-1$ | $-1$ | $-1$ | $-1$ | $+1$ | $-1$ |

論理演算子は $\bar Z_A=K_0,\ \bar Z_B=K_1$、および $J=A,B$ に対して $\bar X_J=\prod_{j\in J} Z_j,\ \bar Y_J=i\bar X_J\bar Z_J$ とする。符号空間の中で $\bar X_A\bar Z_B$ の固有値が $-1$、$\bar Z_A\bar Y_B$ の固有値が $+1$ の状態を準備せよ。

入力は8線がすべて0の計算基底 ket。出力は全8線の正規化状態で、共通の全体位相を許す。補助線は使わない。ket は左から q0, q1, …, q7 で、q$j$ の桁の重みは $2^{7-j}$ とする。

許可ゲートは`X(target)`、`Z(target)`、`H(target)`、`S(target)`、`CNOT(control, target)`、`CZ(control, target)`。提出はトップレベルに `operations` 配列だけを持つ中立回路 JSON とし、配列の各項目を1操作と数える。
