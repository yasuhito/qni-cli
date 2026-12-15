---
id: harder-pilot4/qft/conditional-arithmetic/A01/03
title: 符号付き反射と負の半区間のフーリエ変換
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - CH(control, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CSWAP(control, target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 7
        cols:
          - [1, "X", 1, "•", 1, 1, 1]
          - [1, "•", "X", 1, 1, 1, 1]
          - [1, "•", 1, 1, "X", 1, 1]
          - [1, "•", 1, 1, 1, "X", 1]
          - [1, "•", 1, 1, 1, 1, "X"]
          - ["X", 1, 1, 1, 1, 1, 1]
          - ["•", "•", "X", 1, "•", "•", "•"]
          - ["•", "•", 1, 1, "X", "•", "•"]
          - ["•", "•", 1, 1, 1, "X", "•"]
          - ["•", "•", 1, 1, 1, 1, "X"]
          - ["X", 1, 1, 1, 1, 1, 1]
          - [1, "X", 1, "•", 1, 1, 1]
          - [1, 1, "•", 1, "H", 1, 1]
          - [1, 1, "•", 1, "P(pi/2)", "•", 1]
          - [1, 1, "•", 1, "P(pi/4)", 1, "•"]
          - [1, 1, "•", 1, 1, "H", 1]
          - [1, 1, "•", 1, 1, "P(pi/2)", "•"]
          - [1, 1, "•", 1, 1, 1, "H"]
          - [1, 1, "•", 1, "Swap", 1, "Swap"]
          - [1, 1, "•", "•", "X", 1, 1]
          - [1, 1, "•", "•", 1, "X", 1]
          - [1, 1, "•", "•", 1, 1, "X"]
          - [1, 1, "•", "•", "X", "•", "•"]
          - [1, 1, "•", "•", 1, "X", "•"]
          - [1, 1, "•", "•", 1, 1, "X"]
---

# 符号付き反射と負の半区間のフーリエ変換

番号を0始まりとする7量子ビットの回路を作ってください。ket の左端から $q_0,q_1,\ldots,q_6$ と並べます。$s=q_0,\ t=q_1$ は選択線、$r=q_3$ は保存線です。データは2の補数による符号付き整数

$$
x=-8q_2+4q_4+2q_5+q_6\qquad(-8\le x\le7)
$$

です。保存線は入力として0と1のどちらも取り、両方で元の値に戻ります。$\oplus$ はビットの排他的論理和です。

$t\oplus r=1$ なら、$x$ を $-x-s$ と合同な区間 $[-8,7]$ の唯一の整数 $u$ に置き換えます。合同は法16です。$t\oplus r=0$ なら $u=x$ です。例えば、更新が有効なときに $x=-8$ を入力すると、$s=0$ では $u=-8$、$s=1$ では $u=7$ です。

更新後の $u<0$ のときだけ、下位3線 $q_4,q_5,q_6$ に

$$
|u+8\rangle \longmapsto \frac{1}{\sqrt8}\sum_{k=0}^{7}
e^{\,2\pi i(-1)^r(u+8)k/8}|k\rangle
$$

を施します。各項の $k$ は $q_4,q_5,q_6$ の順に重み $4,2,1$ で、$q_2$ は1を保つので、符号付き出力は $k-8$ です。$u\ge0$ ではデータを $u$ のまま出力します。$s,t,r$ の出力は入力と同じです。

7線の初期値は任意で、別の補助線はありません。基底作用は全入力へ線形に拡張します。位相は式で固定し、行列全体への追加の共通位相を許しません。

使用できるゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`CH(control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CSWAP(control, target1, target2)` です。「Phase」と「P」、「Toffoli」と「CCNOT」はそれぞれ同じゲート名として扱います。制御条件は全制御線の値が1であることとし、制御線と標的はすべて相異なるものとします。提出は中立回路JSON形式です。
