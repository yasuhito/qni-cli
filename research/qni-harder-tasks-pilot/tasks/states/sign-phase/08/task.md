---
id: harder-pilot/states/sign-phase/08
title: 巡回ずれした重みを干渉で合成する状態
qubits: 4
available_gates:
  - H(target)
  - X(target)
  - S(target)
  - Ry(angle, target)
  - CRy(angle, control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0001>"
          amplitude: {real: 0.09128709291752768, imaginary: 0.3651483716701107}
        - basis: "|0010>"
          amplitude: {real: 0.27386127875258304, imaginary: 0.18257418583505536}
        - basis: "|0101>"
          amplitude: {real: 0.18257418583505536, imaginary: 0.09128709291752768}
        - basis: "|0110>"
          amplitude: {real: 0.3651483716701107, imaginary: 0.27386127875258304}
        - basis: "|1000>"
          amplitude: {real: 0.09128709291752768, imaginary: -0.3651483716701107}
        - basis: "|1011>"
          amplitude: {real: 0.27386127875258304, imaginary: -0.18257418583505536}
        - basis: "|1100>"
          amplitude: {real: 0.18257418583505536, imaginary: -0.09128709291752768}
        - basis: "|1111>"
          amplitude: {real: 0.3651483716701107, imaginary: -0.27386127875258304}
---

# 巡回ずれした重みを干渉で合成する状態

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

整数レジスタを $x=2q_2+q_1$、分岐ビットを $b=q_0$ とする。$q_3=1\oplus b\oplus q_2$ を満たすすべての ket を台とする。記号 $\oplus$ は排他的論理和を表す。

$u(x)=x+1$ とし、$r(x)$ を $x-1$ を4で割ったときの $0,1,2,3$ のいずれかの余りとする。対応する ket の振幅を

$$
\frac{u(x)+i(-1)^b u(r(x))}{\sqrt{120}}
$$

とする状態を準備せよ。`S` は標的のビットが1の成分へ $i$ を掛ける。$R_y(\theta)|0\rangle=\cos(\theta/2)|0\rangle+\sin(\theta/2)|1\rangle$ とし、`CRy` は制御ビットが1のとき標的に同じ回転を行う。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。

数値照合では、採点仕様に記載された目標振幅の数値から絶対値を計算し、最大の成分を位相基準とする。計算上の最大値が複数ある場合は、採点仕様の記載順（ket の整数値の昇順）で最初の成分を選ぶ。この課題の位相基準は `|0110>` となる。基準成分の偏角が出力の同じ成分の偏角と一致するように、すべての目標振幅に同じ単位複素数を掛けてから照合する。出力の基準成分が0の場合は、位相係数を1とする。

台集合外を含む全成分について、出力振幅と照合に用いる目標振幅の実部同士の絶対差と虚部同士の絶対差が、それぞれ `1e-9` 以下であることを求める。

使用できるゲートは `H`、`X`、`S`、`Ry`、`CRy`、`CNOT`、`Toffoli`。測定やリセットは使わず、中立回路 JSON で提出する。
