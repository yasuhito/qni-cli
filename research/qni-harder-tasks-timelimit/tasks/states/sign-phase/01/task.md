---
id: timelimit-pilot/states/sign-phase/01
title: 偶数パリティ上の交差位相
qubits: 4
available_gates:
  - H(target)
  - CNOT(control, target)
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '1|0000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.3535533905932738, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0.3535533905932738, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0.3535533905932738, imaginary: 0}
            - basis: "|0110>"
              amplitude: {real: 0, imaginary: 0.3535533905932738}
            - basis: "|1001>"
              amplitude: {real: 0.3535533905932738, imaginary: 0}
            - basis: "|1010>"
              amplitude: {real: 0, imaginary: 0.3535533905932738}
            - basis: "|1100>"
              amplitude: {real: -0.3535533905932738, imaginary: 0}
            - basis: "|1111>"
              amplitude: {real: -0.3535533905932738, imaginary: 0}
---

# 偶数パリティ上の交差位相

4量子ビットを入力 `|0000>` から始め、次の状態を準備してください。入力の定義域はこの1状態です。量子ビット番号は0から始まり、ket `|abcd>` の左端から `q0, q1, q2, q3` に対応します。計算基底を整数順に並べるときの重みは左から `8, 4, 2, 1` です。4線すべてが出力に含まれ、補助量子ビットは使えません。

ビット `a,b,c` はそれぞれ独立に `{0,1}` を取り、`d = a ⊕ b ⊕ c` とします。`⊕` は排他的論理和です。この関係を満たす8項の振幅を

$$
\langle abcd|\psi\rangle = \frac{(-1)^{ab}\,i^{(a\oplus b)c}}{\sqrt{8}}
$$

としてください。ここで `i² = -1` で、指数にある積は通常の整数の積です。ほかの8項の振幅は0です。

許可ゲートは `H(target)`、`CNOT(control, target)`、`CZ(control, target)`、`ControlledPhase(angle, control, target)` です。`ControlledPhase` は制御と対象がともに1の項に `exp(i angle)` を掛けます。角度はラジアンで、たとえば `"pi/2"` と書けます。提出は `operations` 配列だけを持つ回路JSONで、操作は配列順に実行します。

数学的な正解は、ある実数 `θ` に対して出力状態が `exp(iθ)|ψ>` に等しいことです。すべての振幅に共通の位相因子を許し、非零成分間の相対位相は上の式で指定したとおりに保ちます。

固定採点器は、近似した出力を次の手順で判定します。

1. 採点表の記載順に目標振幅を調べ、数値計算した絶対値が最大となる最初の成分を基準にします。この課題の基準は `|0000>` です。
2. 目標ベクトル全体を一つの位相因子で回転し、目標の基準成分の偏角を提出ベクトルの同じ成分の偏角に揃えます。提出側の基準成分が0なら、回転角を0とします。
3. 採点表にない目標振幅を0として、全16成分について提出振幅と回転後の目標振幅を比較します。各成分で実部同士の絶対差と虚部同士の絶対差を別々に求め、すべての差が `1e-9` 以下なら合格です。

提出の共通位相を変えると、回転後の差の実部と虚部への現れ方が変わります。そのため、絶対差が閾値に近い近似状態では、提出の共通位相によって合否が変わることがあります。
