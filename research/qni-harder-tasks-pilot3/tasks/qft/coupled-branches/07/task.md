---
id: harder-pilot3/qft/coupled-branches/07
title: 反射座標からの二面体群フーリエ変換
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - Ry(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 5
        cols:
          - [1, "H", 1, 1, 1]
          - [1, "P(π/2)", "•", 1, 1]
          - [1, "P(π/4)", 1, "•", 1]
          - [1, "P(π/8)", 1, 1, "•"]
          - [1, 1, "H", 1, 1]
          - [1, 1, "P(π/2)", "•", 1]
          - [1, 1, "P(π/4)", 1, "•"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(π/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, "Swap", 1, 1, "Swap"]
          - [1, 1, "Swap", "Swap", 1]
          - ["•", "X", 1, 1, 1]
          - ["•", 1, "X", 1, 1]
          - ["•", 1, 1, "X", 1]
          - ["•", 1, 1, 1, "X"]
          - ["•", "X", "•", "•", "•"]
          - ["•", 1, "X", "•", "•"]
          - ["•", 1, 1, "X", "•"]
          - ["•", 1, 1, 1, "X"]
          - ["•", 1, "P(π)", 1, 1]
          - ["•", 1, 1, "P(π/2)", 1]
          - ["•", 1, 1, 1, "P(π/4)"]
          - ["X", "•", 1, 1, 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1]
          - [1, 1, 1, 1, "X"]
          - ["X", "•", "•", "•", "•"]
          - ["Ry(π/4)", 1, 1, 1, 1]
          - ["X", 1, "•", "•", "•"]
          - ["Ry(-π/4)", 1, 1, 1, 1]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1]
          - [1, 1, 1, 1, "X"]
---

# 反射座標からの二面体群フーリエ変換

5量子ビットで、位数32の二面体群に対する次のフーリエ変換を構成してください。番号は0始まりで、ket の左端が $q_0$ です。入力 $\lvert b,x\rangle$ の $b$ は $q_0$ に、$x$ は $q_1,q_2,q_3,q_4$ に重み $8,4,2,1$ で入ります。$b\in\{0,1\}$、$0\le x<16$ です。回転生成元 $r$ と反射生成元 $t$ は $r^{16}=t^2=1,\ trt=r^{-1}$ を満たし、入力は群の元 $r^{2b}t^br^x=r^ut^b$ を表します。したがって $u=(2b+(-1)^b x)\bmod16$ です。

出力は $\lvert c,\ell\rangle$ とし、$c$ を $q_0$、$\ell$ を残り4線に左から重み $8,4,2,1$ で格納します。$\ell=0,8$ では、それぞれ二つの一次元表現の符号を $c$ が区別します。$k=1,\ldots,7$ に対応する二次元表現では、$\ell=k$ が行 $a=0$、$\ell=16-k$ が行 $a=1$ を示し、$c$ が列です。

$\omega=e^{2\pi i/16}$ とします。すべての $b,x$ に対し、出力振幅 $U_{(c,\ell),(b,x)}$ を次の式で定めます。$\mathbf1[\cdot]$ は条件が真なら $1$、偽なら $0$ で、XOR は排他的論理和です。

$$
U_{(c,\ell),(b,x)}
=\begin{cases}
 \omega^{\ell u}(-1)^{cb}/\sqrt{32}, & \ell\in\{0,8\},\\[2mm]
 \omega^{\ell u}\,\mathbf1[c=a\mathbin{\mathrm{XOR}}b]/4,
 & \ell\notin\{0,8\},\quad a=\mathbf1[\ell>8].
\end{cases}
$$

任意入力に作用する行列として、全体位相も含めて一致させてください。5線はすべて入出力線です。補助線を使わず、線の初期化や返却を求めません。

使用できるゲートは X、H、ControlledPhase、CNOT、MCX、SWAP、Ry です。制御は指定した制御線がすべて $1$ のときに有効です。ControlledPhase は制御線と対象線がともに $1$ の成分に対して $e^{i\theta}$ を掛けます。Ry の規約は $R_y(\theta)=\exp(-i\theta Y/2)$ です。
