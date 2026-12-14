---
id: timelimit-pilot/states/interference/05
title: 重なりのある二軌道の反対称化
qubits: 5
available_gates:
  - H(target)
  - X(target)
  - CNOT(control, target)
  - Z(target)
  - CRy(angle, control, target)
  - S(target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set 1|00000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00100>"
              amplitude: {real: -0.4472135954999579, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0, imaginary: 0.22360679774997896}
            - basis: "|01100>"
              amplitude: {real: 0, imaginary: -0.4472135954999579}
            - basis: "|01110>"
              amplitude: {real: -0.22360679774997896, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: 0.4472135954999579, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: 0.4472135954999579}
            - basis: "|11000>"
              amplitude: {real: 0, imaginary: -0.22360679774997896}
            - basis: "|11010>"
              amplitude: {real: 0.22360679774997896, imaginary: 0}
---

5 線の初期状態は `|00000>`。線の番号は 0 始まりで、ket の左から `q0, q1, q2, q3, q4`。基底を $ |r\rangle|s\rangle|a\rangle $ と書く。$r=2q_0+q_1$ と $s=2q_2+q_3$ はそれぞれ $0,1,2,3$ を取る。$a=q_4$ は重み 1 の補助線で、終端で $|0\rangle$ に戻す。

同じ 4 個の位置に対する二つの複素列を
$$
u=(1,i,2,-i),\qquad v=(1,i,0,0)
$$
とする。位置 $r,s$ をこの順に観測する振幅について、二つの割り当ての寄与 $u_r v_s$ と $v_r u_s$ を交換に対して反対称に合成する。各 $ |r\rangle|s\rangle|0\rangle $ の振幅が
$$
A(r,s)=\frac{u_r v_s-v_r u_s}{N}
$$
となる状態を準備せよ。$N>0$ は状態を規格化する共通の定数とする。補助線が 1 の成分はすべて 0 とする。

全体位相を一つだけ許容する。振幅の比較では、採点値の絶対値が最大になる最初の成分を基準に、提出状態の共通位相を揃える。成分順は ket のビット列の辞書順とする。許容誤差は振幅の実部・虚部それぞれの絶対差で $10^{-9}$ とする。

使用できるゲートは `H`、`X`、`CNOT`、`Z`、`CRy`、`S`、`CZ`。制御は制御線がすべて 1 のときに作用する。測定とリセットは使わない。提出形式は `operations` のみを持つ中立回路 JSON とする。
