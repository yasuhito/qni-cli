---
id: harder-pilot3/qft/coupled-branches/05
title: 巡回群と直積群を切り替える混合基数フーリエ変換
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CNOT(control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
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
          - ["•", 1, 1, "P(π/2)", 1]
          - ["•", 1, 1, 1, "P(π/4)"]
          - ["P(π/5)", 1, 1, 1, 1]
          - [1, "H", 1, 1, 1]
          - [1, "P(π/2)", "•", 1, 1]
          - [1, 1, "H", 1, 1]
          - [1, "Swap", "Swap", 1, 1]
          - [1, "•", 1, "P(π/2)", 1]
          - ["•", 1, 1, "P(3π/4)", 1]
          - [1, "•", 1, "P(3π/4)", 1]
          - ["•", "X", 1, 1, 1]
          - [1, "•", 1, "P(-3π/4)", 1]
          - ["•", "X", 1, 1, 1]
          - [1, "•", 1, 1, "P(π/4)"]
          - ["•", 1, 1, 1, "P(3π/8)"]
          - [1, "•", 1, 1, "P(3π/8)"]
          - ["•", "X", 1, 1, 1]
          - [1, "•", 1, 1, "P(-3π/8)"]
          - ["•", "X", 1, 1, 1]
          - [1, 1, "•", "P(π/4)", 1]
          - ["•", 1, 1, "P(3π/8)", 1]
          - [1, 1, "•", "P(3π/8)", 1]
          - ["•", 1, "X", 1, 1]
          - [1, 1, "•", "P(-3π/8)", 1]
          - ["•", 1, "X", 1, 1]
          - [1, 1, "•", 1, "P(π/8)"]
          - ["•", 1, 1, 1, "P(3π/16)"]
          - [1, 1, "•", 1, "P(3π/16)"]
          - ["•", 1, "X", 1, 1]
          - [1, 1, "•", 1, "P(-3π/16)"]
          - ["•", 1, "X", 1, 1]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "P(π/2)", "•"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "Swap", "Swap"]
          - ["•", 1, 1, "X", 1]
          - ["•", 1, 1, 1, "X"]
          - ["•", 1, 1, "X", "•"]
          - ["•", 1, 1, 1, "X"]
---

# 巡回群と直積群を切り替える混合基数フーリエ変換

5量子ビットのユニタリを構成してください。番号は0始まりで、ket の左端が $q_0$ です。入力 $\lvert s,a,b\rangle$ では $q_0=s$、$q_1,q_2$ が $a$、$q_3,q_4$ が $b$ です。出力 $\lvert s,p,t\rangle$ ではそれぞれの同じ線に $s,p,t$ を置きます。各2ビットレジスタの重みは左から $2,1$ で、$a,b,p,t$ は $0$ から $3$ までです。

$s=0$ の枝では入力を巡回群 $\mathbb Z_{16}$ の座標 $4a+b$、出力をその周波数 $4t+p$ として扱います。$s=1$ の枝では直積群 $\mathbb Z_4\times\mathbb Z_4$ の入力座標を $((a+b)\bmod4,b)$ とし、二つの周波数 $p,t$ に互いに逆向きの符号を使います。両枝を含む目標は
$$
\begin{aligned}
 U\lvert 0,a,b\rangle
 &=\frac14\sum_{p,t=0}^{3}
   e^{2\pi i(4a+b)(4t+p)/16}\lvert 0,p,t\rangle,\\
 U\lvert 1,a,b\rangle
 &=\frac{e^{i(\pi/5+\pi b/4)}}4\sum_{p,t=0}^{3}
   e^{2\pi i((a+b)p-bt)/4}\lvert 1,p,t\rangle .
\end{aligned}
$$

全体位相も含め、この作用を任意の入力に線形に拡張した行列を実現してください。5線はすべて入出力線です。補助線を使用せず、初期化や返却は不要です。

使用できるゲートは H、Phase、ControlledPhase、CNOT、MCX、SWAP です。制御は指定した制御線がすべて $1$ のときに有効です。Phase の角度 $\theta$ は $\lvert1\rangle$ に $e^{i\theta}$ を掛けます。ControlledPhase はその制御付きゲートです。
