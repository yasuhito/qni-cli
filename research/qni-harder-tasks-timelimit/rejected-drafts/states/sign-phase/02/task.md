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

`i` は虚数単位です。多数決条件を満たさない ket の振幅は0とします。全体位相は任意です。採点では、目標振幅の絶対値が最大になる最初の計算基底成分で共通位相を揃え、全成分について実部と虚部の絶対差を個別に `1e-9` 以下とします。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`Toffoli(control1, control2, target)` です。位相ゲートの角度はラジアンです。`Phase` は対象が1の項に、`ControlledPhase` は制御と対象がともに1の項に `exp(i angle)` を掛けます。`Toffoli` は両制御が1のとき対象を反転します。操作を実行順に `operations` に並べ、その配列だけを持つ回路JSONを提出してください。
