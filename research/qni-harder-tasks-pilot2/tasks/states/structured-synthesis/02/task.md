---
id: harder-pilot2/states/structured-synthesis/02
title: ベル基底で指定された干渉振幅
qubits: 4
available_gates:
  - H(target)
  - Ry(angle, target)
  - Phase(angle, target)
  - ControlledPhase(angle, control, target)
  - CZ(control, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - 'qni state set "1|0000>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|0000>"
              amplitude: {real: 0.282842712474619, imaginary: 0.18856180831641267}
            - basis: "|0001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|0011>"
              amplitude: {real: 0.18856180831641267, imaginary: 0.09428090415820634}
            - basis: "|0100>"
              amplitude: {real: 0.37712361663282534, imaginary: 0}
            - basis: "|0101>"
              amplitude: {real: 0.18856180831641267, imaginary: 0.37712361663282534}
            - basis: "|0110>"
              amplitude: {real: 0.37712361663282534, imaginary: -0.18856180831641267}
            - basis: "|0111>"
              amplitude: {real: 0, imaginary: 0.37712361663282534}
            - basis: "|1000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1001>"
              amplitude: {real: 0.09999999999999999, imaginary: -0.03333333333333334}
            - basis: "|1010>"
              amplitude: {real: -0.16666666666666666, imaginary: 0.03333333333333334}
            - basis: "|1011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|1100>"
              amplitude: {real: 0.19999999999999998, imaginary: 0.0666666666666666}
            - basis: "|1101>"
              amplitude: {real: -0.13333333333333328, imaginary: 0.13333333333333336}
            - basis: "|1110>"
              amplitude: {real: -0.13333333333333336, imaginary: -0.13333333333333328}
            - basis: "|1111>"
              amplitude: {real: 0.0666666666666666, imaginary: -0.19999999999999998}
---

# ベル基底で指定された干渉振幅

入力は $|0000\rangle$。量子ビット番号は0から始め、計算基底 ket を左から $q_0,q_1,q_2,q_3$ の順に書く。先頭2線のラベルは $(x,y)$、末尾2線の計算基底ラベルは $(u,v)$ とする。いずれも左のビットの重みが2、右が1である。4線とも出力の一部で、補助線はない。

計算基底振幅を $a_{xyuv}$ とする。$s,t\in\{0,1\}$ に対して、末尾2線のベル基底での振幅は

$$
b_{xy;st}=\frac{a_{xy\,0\,t}-i(-1)^s a_{xy\,1\,(t\oplus1)}}{\sqrt2}
$$

である。$\omega=e^{i\pi/4}$、$L_{xy}=(2-x)(1+y)\omega^{x+2xy}$ とおく。すべての $x,y$ に対して、同一の複素数 $\kappa\ne0$ を用いて次を満たす状態を準備せよ。

$$
b_{xy;0,x}=\kappa L_{xy},\qquad
b_{xy;1,\,x\oplus y}=\kappa L_{xy}(-1)^x\frac{1+2i}{2}.
$$

この2式で指定した成分以外の $b_{xy;st}$ は0である。出力のノルムを1とし、全体位相は自由とする。干渉振幅の複素比は指定どおりに保つこと。

使用できるゲートは $H$、$Ry(\theta)$、Phase$(\theta)$、ControlledPhase$(\theta)$、CZ、CNOT、Toffoli。$Ry(\theta)=e^{-i\theta Y/2}$ とする。Phase は対象が1のときに $e^{i\theta}$ を掛け、制御付きゲートはすべての制御が1のときに作用する。中立回路 JSON を提出せよ。
