---
id: harder-pilot2/states/coherent-interference/06
title: 非線形ラベルの衝突と干渉
qubits: 5
available_gates:
  - CZ(control, target)
  - ControlledPhase(angle, control, target)
  - H(target)
  - MCX(controls, target)
  - Phase(angle, target)
  - Ry(angle, target)
  - S(target)
  - Toffoli(control1, control2, target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '|00000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00000>"
              amplitude: {real: 0.38729833462074165, imaginary: 0}
            - basis: "|00001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01010>"
              amplitude: {real: 0, imaginary: 0.11180339887498948}
            - basis: "|01011>"
              amplitude: {real: -0.11180339887498948, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.15811388300841897, imaginary: 0.15811388300841894}
            - basis: "|01101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01111>"
              amplitude: {real: -0.15811388300841894, imaginary: 0.15811388300841897}
            - basis: "|10000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10101>"
              amplitude: {real: 0.5477225575051662, imaginary: 0.5477225575051661}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: 0.11180339887498948}
            - basis: "|11011>"
              amplitude: {real: 0.11180339887498948, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: -0.15811388300841897, imaginary: -0.15811388300841894}
            - basis: "|11101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11111>"
              amplitude: {real: -0.15811388300841894, imaginary: 0.15811388300841897}
---

# 非線形ラベルの衝突と干渉

5量子ビットを \(|00000\rangle\) から始める。番号は0始まりで、ket の左から \(q_0,q_1,q_2,q_3,q_4\) とする。出力は \(|t\rangle|x\rangle|r\rangle\) の順とし、\(t\) は1ビット、\(x=2x_1+x_0\) と \(r=2r_1+r_0\) は2ビットずつで、各レジスタ内は左から重み \(2,1\) とする。補助線はない。

\(\oplus\) を排他的論理和、ビットの積を論理積とする。写像の値も上位ビット、下位ビットの順で書く。

\[
F_0(x)=(x_1,x_0),\qquad F_1(x)=(x_1\oplus x_1x_0,\ x_0\oplus x_1).
\]
\[
i^2=-1,\qquad \omega=e^{i\pi/4},\qquad
u=(\sqrt3,i)/2,\quad v=(1,2\omega)/\sqrt5,\quad w_x=u_{x_1}v_{x_0}.
\]

二ビット列の内積 \(s\cdot b\) は対応するビット積の和を2で割った余りとする。\(s\) は二ビット列4通り、枝 \(c\) は0と1を取る。出力の \(|t\rangle|x\rangle|r\rangle\) に次の振幅を持たせよ。

\[
A(t,x,r)=\frac{w_x}{8}
\sum_{c=0}^{1}\sum_{s\in\{0,1\}^2}
   i^{c(x_1+2x_0)}(-1)^{ct+s\cdot(r\oplus F_c(x))}.
\]

零になる成分もこの式に従う。全体位相を一つ許容する。

許可ゲートは H、S、Z、Ry、Phase、CZ、ControlledPhase、Toffoli、MCX。\(S=\operatorname{diag}(1,i)\)、\(R_y(\theta)=e^{-i\theta Y/2}\) とする。Phase は \(|1\rangle\) に \(e^{i\theta}\) を掛け、ControlledPhase は制御と対象がともに1の成分に同じ位相を掛ける。制御付きゲートは全制御ビットが1で作用する。測定やリセットを使わず、中立回路 JSON で提出する。
