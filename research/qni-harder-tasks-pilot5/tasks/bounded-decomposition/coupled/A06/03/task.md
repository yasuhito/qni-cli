---
id: harder-pilot5/bounded-decomposition/coupled/A06/03
title: 傾きの切り替わる四点平面間の変換
qubits: 7
available_gates:
  - S(target)
  - T(target)
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - [1, 1, 1, "X", 1, "•", 1]
          - ["•", 1, 1, "X", 1, 1, "•"]
          - [1, 1, 1, 1, "X", 1, "•"]
          - ["•", 1, 1, 1, "X", "•", 1]
          - [1, 1, 1, "•", 1, "X", 1]
          - [1, 1, 1, 1, 1, "T", 1]
          - [1, 1, 1, "•", 1, "X", 1]
          - [1, "•", 1, 1, 1, "X", "•"]
          - [1, 1, 1, 1, 1, "•", "X"]
          - [1, 1, 1, 1, 1, "X", "•"]
          - [1, 1, 1, 1, 1, "•", "X"]
          - ["•", 1, 1, "•", 1, "X", 1]
          - [1, 1, 1, 1, 1, "H", 1]
          - [1, 1, 1, 1, 1, 1, "H"]
          - [1, 1, 1, 1, "•", 1, "X"]
          - [1, 1, 1, 1, 1, 1, "S"]
          - [1, 1, 1, 1, "•", 1, "X"]
          - [1, "•", 1, "X", 1, 1, 1]
          - [1, 1, "•", 1, "X", 1, 1]
          - ["•", "•", 1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1, "•", 1]
          - ["•", 1, 1, "X", 1, 1, "•"]
          - [1, 1, 1, 1, "X", 1, "•"]
          - ["•", 1, 1, 1, "X", "•", 1]
---

# 傾きの切り替わる四点平面間の変換

0始まりの7量子ビットを左端の $q_0$ から $|m,u,v,x_0,x_1,x_2,x_3\rangle$ と読む。$m,u,v$ は各1ビット、$x$ は $\mathbb F_2^4$ の座標順のベクトルであり、各成分の係数は0または1である。すべて入力線で、初期化済みの補助線も借用線もない。

$\oplus$ を排他的論理和とし、任意の4成分 $z$ に
$$
P_m(z)=(z_0\oplus z_2\oplus m z_3,\quad z_1\oplus z_3\oplus m z_2)
$$
を対応させる。$s=(s_0,s_1)=P_m(x)$ とする。$\omega=e^{i\pi/4}$ とし、全入力上で次の線形変換を求める。
$$
|m,u,v,x\rangle\longmapsto
\frac12\!\sum_{\substack{y\in\mathbb F_2^4\\
P_m(y)=s\oplus(u,\,v\oplus mu)}}
\omega^{(s_0\oplus x_2)+2(s_1\oplus y_3)}\,
(-1)^{(x_3\oplus m s_0)y_2+(x_2\oplus u x_3)y_3}
|m,u,v,y\rangle .
$$
ベクトルの $\oplus$ は成分ごとに取る。位相指数中のビット値は整数として読む。出力の4成分は入力と同じ座標順とする。全基底入力の列を持つ全行列で照合し、全行列に共通する位相を一つだけ許す。

許可ゲートは `S(target)`、`T(target)`、`H(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。角度引数は使えない。提出 JSON の `operations` の各項目を1回と数え、合計は27回以内とする。恒等作用や位相を与える操作もすべて数え、各項目を内部分解した後のゲートは数えない。上限以内で目標を実現するすべての回路を正解とする。
