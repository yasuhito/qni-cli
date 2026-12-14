---
id: harder-pilot2/qft/branch-algebra/06
title: 半整数軸で反射する周波数対の混合
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - Ry(angle, target)
  - CNOT(control, target)
  - ControlledPhase(angle, control, target)
  - CRy(angle, control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 4
        cols:
          - [1, "H", 1, 1]
          - [1, "•", "P(pi/2)", 1]
          - [1, "•", 1, "P(pi/4)"]
          - [1, 1, "H", 1]
          - [1, 1, "•", "P(pi/2)"]
          - [1, 1, 1, "H"]
          - [1, "Swap", 1, "Swap"]
          - ["•", "X", 1, 1]
          - ["•", 1, "X", 1]
          - ["•", 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - ["•", 1, 1, "X"]
          - [1, "X", 1, "•"]
          - [1, 1, "X", "•"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - [1, 1, 1, "P(pi)"]
          - ["•", 1, 1, "P(-3*pi/4)"]
          - [1, "•", 1, "P(pi)"]
          - [1, 1, "•", "P(-pi/2)"]
          - [1, 1, 1, "P(pi/2)"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "P(-pi/2)"]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/2)", 1]
          - [1, 1, 1, "Ry(pi/4)"]
          - ["•", 1, 1, "Ry(pi/4)"]
          - [1, "•", 1, "Ry(pi/2)"]
          - [1, 1, "•", "Ry(pi/4)"]
          - [1, 1, 1, "P(pi)"]
          - ["•", 1, 1, "P(3*pi/4)"]
          - [1, "•", 1, "P(pi)"]
          - [1, 1, "•", "P(pi/2)"]
          - [1, 1, 1, "P(pi/2)"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "P(-pi/2)"]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/2)", 1]
          - ["P(-3*pi/8)", 1, 1, 1]
          - ["•", "P(pi/2)", 1, 1]
          - [1, 1, "P(pi)", 1]
          - ["•", 1, "P(-3*pi/4)", 1]
---

# 半整数軸で反射する周波数対の混合

4線を使い、量子ビット番号は0始まり、ket の左端は \(q_0\) とする。\(q_0\) を選択線 \(b\) とし、入力 \(\lvert b,x\rangle\) の \(x\) は \(q_1,q_2,q_3\) に左から重み4、2、1で置く。出力レジスタの重みも同じとする。補助線はなく、初期化・返却の条件はない。

\(\omega=e^{2\pi i/8}\)、\(s_b=(-1)^b\) とし、枝ごとの反射軸を決める整数を \(a_0=3,a_1=0\) とする。対ラベル \(r=0,1,2,3\) に対し、二つの周波数を
\[
 k_{b,r,0}=2r,\qquad k_{b,r,1}=(2a_b+1-2r)\bmod8
\]
と定める。これらは全周波数を偶数と奇数の対に分ける。各対について
\[
 \theta_{b,r}=\frac{\pi(1+r+b)}8,\quad
 \phi_{b,r}=\frac{\pi s_b(2r+a_b+1)}4,\quad
 \lambda_{b,r}=\frac{\pi(a_b+1)(2r+1)}8
\]
と置く。行と列をともに \(0,1\) の順とした行列を
\[
 M_{b,r}=e^{i\lambda_{b,r}}
 \begin{pmatrix}
 \cos\theta_{b,r} & -e^{-i\phi_{b,r}}\sin\theta_{b,r}\\
 e^{i\phi_{b,r}}\sin\theta_{b,r} & \cos\theta_{b,r}
 \end{pmatrix}
\]
と定める。

符号 \(s_b\) で変換した二周波数の振幅を \(M_{b,r}\) で混合し、出力ポート \(t=0,1\) を最下位ビットに置く。すなわち任意の \(x\) に対し
\[
 U\lvert b,x\rangle
 =\frac1{\sqrt8}\sum_{r=0}^3\sum_{t=0}^1
 \left(\sum_{j=0}^1 (M_{b,r})_{t,j}\,\omega^{s_b xk_{b,r,j}}\right)
 \lvert b,2r+t\rangle .
\]
重ね合わせは線形に扱う。対ごとの位相 \(\lambda_{b,r}\) を含め、全行列に共通する位相因子 \(e^{i\gamma}\) を一つだけ許す。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`Ry(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`、`CRy(angle, control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。 \(R_y(\theta)=\exp(-i\theta Y/2)\) である。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
