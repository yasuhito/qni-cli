---
id: timelimit-pilot/states/sign-phase/02
title: 多数決で符号化した二乗位相
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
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
            - basis: "|0010>"
              amplitude: {real: 0.32664074121909414, imaginary: 0.13529902503654925}
            - basis: "|0100>"
              amplitude: {real: 0.32664074121909414, imaginary: 0.13529902503654925}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0.3535533905932738}
            - basis: "|1000>"
              amplitude: {real: 0.32664074121909414, imaginary: 0.13529902503654925}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0.3535533905932738}
            - basis: "|1101>"
              amplitude: {real: 0, imaginary: 0.3535533905932738}
            - basis: "|1111>"
              amplitude: {real: -0.32664074121909414, imaginary: -0.13529902503654925}
---

# 多数決で符号化した二乗位相

固定入力 `|0000>` から、4線の等確率の重ね合わせを合成してください。使用する量子ビットは `q0` から `q3` までです。ket `|abcd>` は左端が `q0` で、整数として読む場合は `8a + 4b + 2c + d` です。補助線は使えません。

`a,b,c` は `{0,1}³` 全体を走り、`s = a + b + c` は各ビットを重み1で足した整数とします。各3ビット列に、少なくとも2ビットが1なら `d = 1`、それ以外なら `d = 0` を付けます。この多数決条件で選ばれる各 ket に、次の複素振幅を与えてください。

$$
\langle abcd|\psi\rangle = \frac{\exp(i\pi s^2/8)}{\sqrt{8}}
$$

`i` は虚数単位です。多数決条件を満たさない ket の振幅は0とします。

数学的な正解は、ある実数 `θ` に対して出力状態が `exp(iθ)|ψ>` に等しいことです。すべての振幅に共通の位相因子を許し、非零成分間の相対位相は上の式で指定したとおりに保ちます。

固定採点器は、近似した出力を次の手順で判定します。

1. 採点表の記載順に目標振幅を調べ、数値計算した絶対値が最大となる最初の成分を基準にします。この課題の基準は `|0000>` です。
2. 目標ベクトル全体を一つの位相因子で回転し、目標の基準成分の偏角を提出ベクトルの同じ成分の偏角に揃えます。提出側の基準成分が0なら、回転角を0とします。
3. 採点表にない目標振幅を0として、全16成分について提出振幅と回転後の目標振幅を比較します。各成分で実部同士の絶対差と虚部同士の絶対差を別々に求め、すべての差が `1e-9` 以下なら合格です。

提出の共通位相を変えると、回転後の差の実部と虚部への現れ方が変わります。そのため、絶対差が閾値に近い近似状態では、提出の共通位相によって合否が変わることがあります。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)` です。位相ゲートの角度はラジアンです。`Phase` は対象が1の項に、`ControlledPhase` は制御と対象がともに1の項に `exp(i angle)` を掛けます。`Toffoli` は両制御が1のとき対象を反転します。操作を実行順に `operations` に並べ、その配列だけを持つ回路JSONを提出してください。
