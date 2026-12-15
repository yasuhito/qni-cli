---
id: harder-pilot5/bounded-decomposition/coupled/A06/02
title: 移動した極を持つ八元体の逆数写像
qubits: 7
available_gates:
  - X(target)
  - S(target)
  - T(target)
  - H(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - CZ(control, target)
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
          - ["•", 1, 1, 1, "X", 1, 1]
          - [1, "•", 1, 1, 1, "X", 1]
          - [1, 1, "•", 1, 1, 1, "X"]
          - [1, 1, 1, 1, 1, 1, "T"]
          - [1, 1, 1, 1, "X", 1, 1]
          - [1, 1, 1, 1, 1, "X", 1]
          - [1, 1, 1, 1, 1, 1, "X"]
          - [1, 1, 1, 1, 1, 1, "H"]
          - [1, 1, 1, 1, "•", "•", "X"]
          - [1, 1, 1, 1, 1, 1, "H"]
          - [1, 1, 1, 1, "X", 1, 1]
          - [1, 1, 1, 1, 1, "X", 1]
          - [1, 1, 1, 1, 1, 1, "X"]
          - [1, 1, 1, 1, 1, "X", "•"]
          - [1, 1, 1, 1, "X", 1, "•"]
          - [1, 1, 1, 1, "X", 1, 1]
          - [1, 1, 1, 1, "•", "•", "X"]
          - [1, 1, 1, 1, "X", 1, 1]
          - [1, 1, 1, 1, "X", 1, "•"]
          - [1, 1, 1, 1, 1, "X", "•"]
          - [1, 1, 1, 1, "X", 1, "•"]
          - [1, 1, 1, 1, "•", "•", "X"]
          - [1, 1, 1, 1, "X", 1, "•"]
          - [1, 1, 1, 1, 1, "X", "•"]
          - [1, 1, 1, 1, 1, "X", 1]
          - [1, 1, 1, 1, "•", "•", "X"]
          - [1, 1, 1, 1, 1, "X", 1]
          - [1, 1, 1, 1, 1, "X", "•"]
          - ["•", 1, 1, 1, "X", 1, 1]
          - [1, "•", 1, 1, 1, "X", 1]
          - [1, 1, "•", 1, 1, 1, "X"]
          - [1, 1, 1, 1, "S", 1, 1]
          - [1, 1, "Z", 1, 1, 1, "•"]
          - ["Z", 1, 1, 1, 1, "•", 1]
          - [1, "Z", 1, 1, "•", 1, 1]
---

# 移動した極を持つ八元体の逆数写像

7量子ビットの番号は0始まりで、ket の左端が $q_0$ である。体 $K=\mathbb F_2[\alpha]/(\alpha^3+\alpha+1)$ を使う。基底入力 $|a_2,a_1,a_0,b,x_2,x_1,x_0\rangle$ の各3ビットは $z=z_2\alpha^2+z_1\alpha+z_0$ の係数であり、以下ではこの ket を $|a,b,x\rangle$ と書く。借用線 $q_3$ の1ビット $b$ には初期値の指定がなく、0と1のどちらでも元に戻す。追加の補助線はない。

$a,x\in K$ に対して、出力の第3レジスタ $y$ は、$x=a$ なら $a$、それ以外なら $(x+a)(y+a)=1$ を満たす唯一の体要素とする。$\operatorname{Tr}(z)=z+z^2+z^4\in\mathbb F_2$ を位相指数に使うときは整数0または1として読む。$[x=a]$ も等しいとき1、それ以外で0とする。$\omega=e^{i\pi/4}$ として求める作用は
$$
|a,b,x\rangle\longmapsto
\omega^{\operatorname{Tr}(x+a)+2\operatorname{Tr}(\alpha y)+4(\operatorname{Tr}(ay)+[x=a])}
|a,b,y\rangle .
$$
出力も同じ係数順とする。比較対象は全計算基底への作用を並べた全行列であり、全行列に共通の位相因子を一つだけ許す。

許可ゲートは `X(target)`、`S(target)`、`T(target)`、`H(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`CZ(control, target)`。角度引数は使えない。提出 JSON の `operations` の各項目を1回と数え、合計は38回以内とする。恒等作用や位相を与える操作もすべて数え、各項目を内部分解した後のゲートは数えない。上限以内で目標を実現するすべての回路を正解とする。
