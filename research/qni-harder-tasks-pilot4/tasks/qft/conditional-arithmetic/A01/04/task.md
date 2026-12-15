---
id: harder-pilot4/qft/conditional-arithmetic/A01/04
title: 加減算の桁とフーリエ変換先の切替
qubits: 7
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - Ry(angle, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CSWAP(control, target1, target2)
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
          - ["•", 1, "Swap", 1, "Swap", 1, 1]
          - ["•", 1, 1, "Swap", 1, "Swap", 1]
          - [1, "X", 1, 1, 1, 1, 1]
          - [1, "•", "•", "•", 1, "•", "X"]
          - [1, "•", "X", "•", 1, "•", 1]
          - [1, "•", 1, "X", 1, "•", 1]
          - [1, "•", "•", 1, "•", 1, "X"]
          - [1, "•", "X", 1, "•", 1, 1]
          - [1, "X", 1, 1, 1, 1, 1]
          - [1, "•", "X", 1, "•", 1, 1]
          - [1, "•", "•", 1, "•", 1, "X"]
          - [1, "•", 1, "X", 1, "•", 1]
          - [1, "•", "X", "•", 1, "•", 1]
          - [1, "•", "•", "•", 1, "•", "X"]
          - [1, 1, 1, 1, 1, 1, "X"]
          - [1, 1, "H", 1, 1, "•", "•"]
          - [1, 1, "P(pi/2)", "•", 1, "•", "•"]
          - [1, 1, 1, "H", 1, "•", "•"]
          - [1, 1, "Swap", "Swap", 1, "•", "•"]
          - [1, 1, 1, 1, 1, 1, "X"]
          - [1, 1, 1, "•", "H", 1, "•"]
          - [1, 1, 1, "•", "P(-pi/2)", "•", "•"]
          - [1, 1, 1, "•", 1, "H", "•"]
          - [1, 1, 1, "•", "Swap", "Swap", "•"]
---

# 加減算の桁とフーリエ変換先の切替

7量子ビットで、2座標と桁ビットを持つ次のユニタリを作ってください。量子ビットは0から番号を付け、ket の左から $q_0,q_1,\ldots,q_6$ と並べます。選択線 $s=q_0,\ t=q_1$、座標 $a=2q_2+q_3,\ b=2q_4+q_5$、桁ビット $c=q_6$ を使います。$c$ は任意の入力ビットです。

まず、$s=0$ なら $(A,B)=(a,b)$、$s=1$ なら $(A,B)=(b,a)$ として、整数 $D=A+(-1)^t B$ を定めます。$D=4h+u$ かつ $0\le u<4$ となる $h,u$ を使います。したがって負の $D$ では $h=-1$ となります。$q_2,q_3$ を $u$、$q_4,q_5$ を $v=B$、$q_6$ を $d=c\oplus(h\bmod 2)$ に更新します。ここで $\oplus$ は排他的論理和で、$h\bmod2$ は0か1です。

条件判定には全て更新後のビットを使います。

| 条件 | フーリエ変換を施す座標 |
| --- | --- |
| $d=0$ かつ $v$ が奇数 | $q_2,q_3$ の $u$ に $F_4^{(+)}$ |
| $d=1$ かつ $u$ が奇数 | $q_4,q_5$ の $v$ に $F_4^{(-)}$ |
| 上のどちらでもない | 両座標を保つ |

ここで $F_4^{(\sigma)}|j\rangle=\frac12\sum_{k=0}^3 e^{2\pi i\sigma jk/4}|k\rangle$ で、$+$ は $\sigma=1$、$-$ は $\sigma=-1$ です。変換した座標の各項 $k$ は、表に記した線順で重み $2,1$ を持ちます。選択線と桁ビットの出力は $s,t,d$ です。

7線全ての初期値は任意で、補助線はありません。計算基底上の作用を線形拡張します。行列全体で一つの共通位相因子だけを許し、枝ごとの位相を含む全ての相対位相を固定します。

使用できるゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`Ry(angle, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CSWAP(control, target1, target2)` です。「P」は「Phase」、「CCNOT」は「Toffoli」の別名です。全制御線が1の部分空間で制御付きゲートが作用し、制御線と標的は相異なるものとします。提出は中立回路JSON形式です。
