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

全体位相を許容します。採点では目標振幅の絶対値が最大になる最初の計算基底成分を基準に共通位相を揃えます。その後、各振幅の実部・虚部それぞれの絶対差が `1e-9` 以下であることを確認します。
