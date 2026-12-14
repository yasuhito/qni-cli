---
id: harder-pilot2/qft/branch-algebra/07
title: 右側に原点を取る二面体群のフーリエ変換
qubits: 5
available_gates:
  - X(target)
  - H(target)
  - Phase(angle, target)
  - Ry(angle, target)
  - CNOT(control, target)
  - ControlledPhase(angle, control, target)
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
        qubits: 5
        cols:
          - ["•", 1, 1, 1, "X"]
          - [1, "H", 1, 1, 1]
          - [1, "•", "P(pi/2)", 1, 1]
          - [1, "•", 1, "P(pi/4)", 1]
          - [1, 1, "H", 1, 1]
          - [1, 1, "•", "P(pi/2)", 1]
          - [1, 1, 1, "H", 1]
          - [1, "Swap", 1, "Swap", 1]
          - ["•", "X", 1, 1, 1]
          - ["•", 1, "X", 1, 1]
          - ["•", 1, 1, "X", 1]
          - ["•", "X", "•", "•", 1]
          - ["•", 1, "X", "•", 1]
          - ["•", 1, 1, "X", 1]
          - [1, "P(pi)", 1, 1, 1]
          - [1, 1, "P(-pi/2)", 1, 1]
          - [1, 1, "•", 1, "P(pi)"]
          - [1, 1, 1, "P(-pi/4)", 1]
          - ["•", 1, 1, "P(pi)", 1]
          - [1, 1, 1, "•", "P(pi/2)"]
          - [1, "•", 1, 1, "X"]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1]
          - [1, "•", "•", "•", "X"]
          - [1, 1, 1, 1, "Ry(pi/4)"]
          - [1, 1, "•", "•", "X"]
          - [1, 1, 1, 1, "Ry(-pi/4)"]
          - [1, 1, "X", 1, 1]
          - [1, 1, 1, "X", 1]
---

# 右側に原点を取る二面体群のフーリエ変換

5線を使う。量子ビット番号は0始まり、ket の左端が \(q_0\) である。入力は \(\lvert b,x,c\rangle\) とし、\(q_0=b\) は選択線、\(q_1,q_2,q_3\) は重み4、2、1で整数 \(x\)、\(q_4\) は反射ビット \(c\) を持つ。出力は \(\lvert b,z,w\rangle\) とし、\(z\) を同じ3線、\(w\) を \(q_4\) に置く。補助線およびその初期化・返却の条件はない。

\(x,c\) は位数16の二面体群の元 \(r^x t^c\) を表す。\(r^8=t^2=1\)、\(trt=r^{-1}\) とする。枝 \(b\) の原点を \(h_b=r^{a_b}t^b\) とし、\(a_0=1,a_1=3\) とする。原点からの座標 \(u,v\) は \((r^x t^c)h_b^{-1}=r^u t^v\) で定義する。すなわち \(v=c\oplus b\)、\(u=(x-(-1)^v a_b)\bmod8\) である。\(\oplus\) はビットの排他的論理和を表す。

\(\omega=e^{2\pi i/8}\)、\(s_b=(-1)^b\) とする。枝 \(b\) のフーリエ出力を次の二種類の成分で定める。

- 一次元表現のラベルは \(z\in\{0,4\}\)、\(w\in\{0,1\}\)。\(\lvert b,z,w\rangle\) の振幅は \(\frac14\omega^{s_b z u}(-1)^{wv}\)。
- 二次元表現のラベルは \(j\in\{1,2,3\}\)、行 \(p\in\{0,1\}\)、列 \(w\in\{0,1\}\)。\(z=((-1)^p j)\bmod8\) と書き、\(\lvert b,z,w\rangle\) の振幅は \(w=p\oplus v\) のとき \(\frac1{\sqrt8}\omega^{s_b z u}\)、それ以外は0。

これが全計算基底入力の出力を定める。どちらの枝も式に示す複素位相を用い、重ね合わせに線形に作用させる。全行列に共通する位相因子 \(e^{i\gamma}\) を一つだけ許す。

使用できるゲートは `X(target)`、`H(target)`、`Phase(angle, target)`、`Ry(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。 \(R_y(\theta)=\exp(-i\theta Y/2)\) である。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
