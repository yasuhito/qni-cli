---
id: harder-pilot4/qft/conditional-arithmetic/A01/02
title: グレイ変換後の二座標加算とパリティ
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - CH(control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 7
        cols:
          - ["X", 1, 1, 1, 1, 1, 1]
          - ["•", 1, "•", "X", 1, 1, 1]
          - ["•", 1, 1, "•", "X", 1, 1]
          - ["X", 1, 1, 1, 1, 1, 1]
          - ["•", 1, 1, "•", "X", 1, 1]
          - ["•", 1, "•", "X", 1, 1, 1]
          - [1, "•", 1, "•", 1, "X", 1]
          - [1, "•", 1, 1, "•", "X", "•"]
          - [1, "•", 1, 1, "•", 1, "X"]
          - [1, 1, "•", 1, "X", 1, 1]
          - [1, "•", 1, 1, "X", 1, 1]
          - [1, 1, 1, 1, "X", 1, 1]
          - [1, 1, 1, 1, "•", "H", 1]
          - [1, 1, 1, 1, "•", "P(pi/2)", "•"]
          - [1, 1, 1, 1, "•", 1, "H"]
          - [1, 1, 1, 1, "•", "Swap", "Swap"]
          - ["•", 1, 1, 1, "•", "X", "•"]
          - [1, 1, 1, 1, "X", 1, 1]
          - [1, "•", 1, 1, "X", 1, 1]
          - [1, 1, "•", 1, "X", 1, 1]
---

# グレイ変換後の二座標加算とパリティ

7線の任意の入力に作用する回路を作ってください。量子ビット番号は0始まりで、ket の左から $q_0,q_1,\ldots,q_6$ と並べます。$s=q_0,\ t=q_1$ が選択ビットです。$x=4q_2+2q_3+q_4$、$y=2q_5+q_6$ をデータとします。

3ビットの反射グレイ符号化を $G(x)=x\oplus\lfloor x/2\rfloor$ と定義します。整数の $\oplus$ はビットごとの排他的論理和です。$s=0$ の枝では $u=G^{-1}(x)$、$s=1$ の枝では $u=G(x)$ とします。$u=4u_2+2u_1+u_0$ を $q_2,q_3,q_4$ に置き、次いで $q_5,q_6$ の値を

$$
v=\bigl(y+t(2u_1+u_0)\bigr)\bmod 4
$$

に更新します。剰余は $0,1,2,3$ のいずれかです。

両方の更新が済んだ時点で $u_2\oplus u_0=t$ なら、$q_5,q_6$ に

$$
|v\rangle\longmapsto\frac12\sum_{k=0}^{3}
e^{\,2\pi i(-1)^s vk/4}|k\rangle
$$

を施します。$k$ の重みは $q_5,q_6$ の順に $2,1$ です。条件を満たさないときは $v$ を出力します。$s,t,u$ はこの変換段階で値を保ちます。

補助線および初期化条件はありません。全ての計算基底に対する指定を線形拡張し、行列全体に一つの共通位相因子を掛ける自由だけを認めます。枝の間や出力成分の間の相対位相は式で定まります。

許可ゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`CH(control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)` です。「Phase」は「P」、「Toffoli」は「CCNOT」と書くこともできます。制御付きゲートは全制御線の値が1のときに作用し、制御線と標的には相異なる線を指定してください。提出は中立回路JSON形式です。
