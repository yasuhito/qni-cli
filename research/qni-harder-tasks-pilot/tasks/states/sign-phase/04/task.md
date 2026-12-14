---
id: harder-pilot/states/sign-phase/04
title: 偶数パリティ上の線形項と平方項
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - Phase(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|0011>"
          amplitude: {real: -0.13529902503654923, imaginary: 0.3266407412190941}
        - basis: "|0101>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|0110>"
          amplitude: {real: 0.3266407412190941, imaginary: -0.13529902503654923}
        - basis: "|1001>"
          amplitude: {real: 0, imaginary: 0.35355339059327373}
        - basis: "|1010>"
          amplitude: {real: 0.3266407412190941, imaginary: -0.13529902503654923}
        - basis: "|1100>"
          amplitude: {real: -0.25000000000000006, imaginary: -0.24999999999999994}
        - basis: "|1111>"
          amplitude: {real: 0.13529902503654925, imaginary: 0.3266407412190941}
---

# 偶数パリティ上の線形項と平方項

初期状態は `|0000>` とする。量子ビットは0始まりで、ket は左から `q0, q1, q2, q3` の順とする。4ビット全体を整数として読む場合の重みは左から `8, 4, 2, 1`。使用する量子ビットはこの4個とする。

4ビット列 `q0 q1 q2 q3` のハミング重みが偶数である ket だけを使う。各ビット値を $q_j\in\{0,1\}$ とし、次の二つの整数を定める。

$$
L=q_0-2q_2+3q_3,\qquad M=q_0+2q_1-q_2-q_3.
$$

この台に属する各 ket の振幅を $e^{i\pi(L+M^2)/8}/\sqrt{8}$ とする状態を準備せよ。指数の $M^2$ は整数の平方とする。`Phase` は標的のビットが1の成分へ $e^{i\theta}$ を掛ける。

指定した台集合の外の振幅は0とする。全成分に共通する全体位相を一つだけ許容する。

数値照合では、採点仕様に記載された目標振幅の数値から絶対値を計算し、最大の成分を位相基準とする。計算上の最大値が複数ある場合は、採点仕様の記載順（ket の整数値の昇順）で最初の成分を選ぶ。この課題の位相基準は `|0000>` となる。基準成分の偏角が出力の同じ成分の偏角と一致するように、すべての目標振幅に同じ単位複素数を掛けてから照合する。出力の基準成分が0の場合は、位相係数を1とする。

台集合外を含む全成分について、出力振幅と照合に用いる目標振幅の実部同士の絶対差と虚部同士の絶対差が、それぞれ `1e-9` 以下であることを求める。

使用できるゲートは `H`、`CNOT`、`Phase`。測定やリセットは使わず、中立回路 JSON で提出する。
