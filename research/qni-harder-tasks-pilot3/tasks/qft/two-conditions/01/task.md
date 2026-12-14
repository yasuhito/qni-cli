---
id: harder-pilot3/qft/two-conditions/01
title: 枝の位相差を指定した正逆フーリエ変換
qubits: 4
available_gates:
  - H(target)
  - Phase(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
  - MCX(controls, target)
  - ControlledPhase(angle, control, target)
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
          - [1, "P(pi/2)", "•", 1]
          - [1, "P(pi/4)", 1, "•"]
          - [1, 1, "H", 1]
          - [1, 1, "P(pi/2)", "•"]
          - [1, 1, 1, "H"]
          - [1, "Swap", 1, "Swap"]
          - ["•", "X", "•", 1]
          - ["•", "X", 1, "•"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - ["P(pi/4)", 1, 1, 1]
---

# 枝の位相差を指定した正逆フーリエ変換

4本の量子ビットを左から `q0,q1,q2,q3` とし、番号は0から始める。`q0` を枝 $b$ とする。残る3本はこの順に重み $4,2,1$ を持ち、入力整数 $x$ と出力整数 $y$ の両方に同じ表記を使う。

$\omega=e^{2\pi i/8}$ とおく。任意の $b\in\{0,1\}$ と $0\le x<8$ に対して、次の作用を持つ回路を構成せよ。枝0は正方向、枝1は逆方向で、枝1にはさらに $e^{i\pi/4}$ が掛かる。

$$
|b,x\rangle \longmapsto
\frac{e^{i\pi b/4}}{\sqrt 8}\sum_{y=0}^7 \omega^{(-1)^bxy}|b,y\rangle.
$$

枝を重ね合わせた入力にも線形に作用する。4本すべてが入出力で、補助線の初期化や返却はない。全行列を照合し、両枝を含む行列に共通の全体位相を一つ許す。

使用できるゲートは H、Phase、CNOT、Toffoli、MCX、ControlledPhase、SWAP。Phase の角度 $\theta$ は対象の値が1のとき $e^{i\theta}$ を掛ける。ControlledPhase は制御と対象がともに1のときこの位相を掛け、制御付き X はすべての制御が1のとき対象を反転する。
