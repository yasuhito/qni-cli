---
id: harder-pilot3/qft/coupled-branches/02
title: 二つの巡回加算の順序を選ぶフーリエ変換
qubits: 5
available_gates:
  - H(target)
  - X(target)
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
          - ["X", 1, 1, 1, 1]
          - ["•", "X", "•", 1, "•"]
          - ["•", "X", 1, "•", 1]
          - ["•", 1, "X", 1, "•"]
          - ["•", 1, "•", "X", "•"]
          - ["•", "•", 1, "X", 1]
          - ["•", 1, "•", 1, "X"]
          - ["X", 1, 1, 1, 1]
          - ["•", 1, "•", "X", "•"]
          - ["•", "•", 1, "X", 1]
          - ["•", 1, "•", 1, "X"]
          - ["•", "X", "•", 1, "•"]
          - ["•", "X", 1, "•", 1]
          - ["•", 1, "X", 1, "•"]
          - ["P(π/3)", 1, 1, 1, 1]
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
          - [1, 1, "Swap", "Swap", 1]
---

# 二つの巡回加算の順序を選ぶフーリエ変換

5量子ビットのユニタリを構成してください。番号は0始まりで、ket の左端が $q_0$ です。入力 $\lvert s,u,v\rangle$ は $q_0=s$ と、$q_1,q_2$ および $q_3,q_4$ の二つのレジスタからなります。どちらのレジスタも左から重み $2,1$ で、$u,v$ は $0,1,2,3$ のいずれかです。

二つの可逆写像を
$$
A(u,v)=((u+v)\bmod4,v),\qquad B(u,v)=(u,(v+u)\bmod4)
$$
とします。$s=0$ では $A$ の後に $B$、$s=1$ では $B$ の後に $A$ を適用した組を $(u_s,v_s)$ とし、$m_s=4u_s+v_s$ と置きます。$y=8y_3+4y_2+2y_1+y_0$ の出力は、$q_1,q_2,q_3,q_4$ に順に $y_3,y_1,y_2,y_0$ を格納します。すべての入力基底に対して次の作用を実現してください。

$$
U\lvert s,u,v\rangle
=\frac{e^{is\pi/3}}{4}
 \sum_{y=0}^{15}
 e^{2\pi i(-1)^s m_s y/16}\,
 \lvert s,y_3,y_1,y_2,y_0\rangle .
$$

任意の入力に対し、この式を線形に拡張した行列に全体位相も含めて一致させてください。5線はすべて入出力線で、補助線の初期化や返却はありません。

使用できるゲートは X、H、Phase、ControlledPhase、CNOT、MCX、SWAP です。制御は指定した制御線がすべて $1$ のときに有効です。Phase の角度 $\theta$ は $\lvert1\rangle$ に $e^{i\theta}$ を掛けます。ControlledPhase はその制御付きゲートです。
