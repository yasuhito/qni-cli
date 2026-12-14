---
id: harder-pilot3/reversible/dependent-boundaries/05
title: Gray 符号の円環で向きと対蹠点を位相に写す
qubits: 6
available_gates:
  - X(target)
  - H(target)
  - S(target)
  - CNOT(control, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 6
        cols:
          - [1, "X", "•", 1, 1, 1]
          - ["X", "•", 1, 1, 1, 1]
          - [1, 1, 1, 1, "X", "•"]
          - [1, 1, 1, "X", "•", 1]
          - ["X", 1, 1, "•", 1, 1]
          - ["•", "X", 1, "•", 1, 1]
          - ["•", "•", "X", "•", 1, 1]
          - [1, "X", 1, 1, "•", 1]
          - [1, "•", "X", 1, "•", 1]
          - [1, 1, "X", 1, 1, "•"]
          - ["S", 1, 1, 1, 1, 1]
          - [1, "S", 1, 1, 1, 1]
          - ["•", "P(-pi/2)", 1, 1, 1, 1]
          - ["Z", 1, "•", 1, 1, 1]
          - [1, "Z", "•", 1, 1, 1]
          - ["H", 1, 1, 1, 1, 1]
          - ["X", "•", "•", 1, 1, 1]
          - ["H", 1, 1, 1, 1, 1]
          - ["X", 1, 1, 1, 1, 1]
          - [1, "X", 1, 1, 1, 1]
          - [1, "H", 1, 1, 1, 1]
          - ["•", "X", "•", 1, 1, "•"]
          - [1, "H", 1, 1, 1, 1]
          - [1, "X", 1, 1, 1, 1]
          - ["X", 1, 1, 1, 1, 1]
          - [1, 1, "X", 1, 1, "•"]
          - [1, "•", "X", 1, "•", 1]
          - [1, "X", 1, 1, "•", 1]
          - ["•", "•", "X", "•", 1, 1]
          - ["•", "X", 1, "•", 1, 1]
          - ["X", 1, 1, "•", 1, 1]
          - [1, 1, 1, "X", "•", 1]
          - [1, 1, 1, 1, "X", "•"]
          - ["X", "•", 1, 1, 1, 1]
          - [1, "X", "•", 1, 1, 1]
---

# Gray 符号の円環で向きと対蹠点を位相に写す

6量子ビットを使います。線番号は0始まりで、ket の左端が q0 です。q0、q1、q2 と q3、q4、q5 は反射 Gray 符号のレジスタです。それぞれに値 (x,yin{0,ldots,7}) を符号化します。整数 (z) の符号語は (G(z)=zopluslfloor z/2
floor) で、(oplus) は整数のビットごとの排他的論理和です。各レジスタでは (G(z)) の重み (1,2,4) のビットを線番号の昇順に置きます。

(d=(x-y)mod8) を (0) から (7) の範囲で求めます。出力の二つの Gray 符号語は入力と同じにして、各入力 ket の係数に次の位相因子を掛けてください。(i) は虚数単位です。

[
egin{array}{c|c}
	ext{条件} & 	ext{位相因子}\ hline
d=0 & +1\
1le dle3 & +i\
5le dle7 & -i\
d=4, x<y & -1\
d=4, x>y & +1
end{array}
]

対蹠点 (d=4) の大小比較には通常の整数順を使います。全64通りの計算基底入力を認め、補助線はありません。この作用を線形に拡張し、全体位相は固定します。許可ゲートは X、H、S、CNOT、CZ、Toffoli、MCX、ControlledPhase です。
