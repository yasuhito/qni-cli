---
id: harder-pilot3/qft/coupled-branches/01
title: 分岐フーリエ変換の干渉と選択線の復元
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 4
        cols:
          - ["H", 1, 1, 1]
          - ["P(π/4)", 1, 1, 1]
          - ["•", "P(π/2)", 1, 1]
          - ["•", 1, "P(π/4)", 1]
          - ["•", 1, 1, "P(π/8)"]
          - ["•", "Swap", 1, "Swap"]
          - [1, "H", 1, 1]
          - [1, "P(π/2)", "•", 1]
          - [1, "P(π/4)", 1, "•"]
          - [1, 1, "H", 1]
          - [1, 1, "P(π/2)", "•"]
          - [1, 1, 1, "H"]
          - [1, "Swap", 1, "Swap"]
          - ["•", "X", 1, 1]
          - ["•", 1, "X", 1]
          - ["•", 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - ["•", 1, 1, "X"]
          - [1, 1, "•", "X"]
          - [1, "•", "X", 1]
          - ["H", 1, 1, 1]
---

# 分岐フーリエ変換の干渉と選択線の復元

4量子ビットのユニタリを構成してください。番号は0始まりで、入力・出力とも ket の左端が $q_0$ です。入力 $\lvert b,x\rangle$ では $q_0$ が選択ビット $b$、$q_1,q_2,q_3$ が重み $4,2,1$ の整数 $x$ です。出力 $\lvert c,g(y)\rangle$ では $q_0$ が選択ビット $c$、残りの3線が重み $4,2,1$ で整数 $g(y)$ を表します。

$r(x)$ を $x$ の3ビットを逆順にした整数とし、$x_0=x,\ x_1=r(x)$ と置きます。出力座標は $g(y)=y\mathbin{\mathrm{XOR}}\lfloor y/2\rfloor$ です。XOR はビットごとの排他的論理和です。$\omega=e^{2\pi i/8}$ とし、すべての $b\in\{0,1\}$、$0\le x<8$ について次の作用を実現してください。

$$
U\lvert b,x\rangle
=\frac{1}{2\sqrt{8}}
 \sum_{c=0}^{1}\sum_{y=0}^{7}
 \left[\sum_{s=0}^{1}
 (-1)^{s(b+c)}
 e^{is(\pi/4+\pi x/8)}
 \,\omega^{(-1)^s x_s y}\right]\lvert c,g(y)\rangle.
$$

枝 $s$ の寄与は振幅として合成します。枝の入力位相に現れる $x$ は入力量そのものです。任意の重ね合わせへの作用は線形に拡張し、行列全体に共通の全体位相を一つだけ許します。

4線すべてが任意入力を持つ入出力線です。補助線はなく、初期化や返却を求める線はありません。使用できるゲートは H、Phase、ControlledPhase、CNOT、MCX、SWAP、CSWAP です。ゲートの制御は指定した制御線がすべて $1$ のときに有効です。Phase の角度 $\theta$ は $\lvert1\rangle$ に $e^{i\theta}$ を掛けます。ControlledPhase はその制御付きゲートです。
