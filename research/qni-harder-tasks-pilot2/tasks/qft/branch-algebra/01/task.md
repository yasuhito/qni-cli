---
id: harder-pilot2/qft/branch-algebra/01
title: 二つの原点を持つ離散フレネル核
qubits: 4
available_gates:
  - X(target)
  - H(target)
  - Phase(angle, target)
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
        qubits: 4
        cols:
          - [1, "X", 1, 1]
          - [1, "X", "•", 1]
          - [1, 1, "X", 1]
          - [1, "X", "•", "•"]
          - [1, 1, "X", "•"]
          - [1, 1, 1, "X"]
          - ["•", "X", 1, 1]
          - ["•", "X", "•", 1]
          - ["•", 1, "X", 1]
          - [1, 1, 1, "P(pi/8)"]
          - ["•", 1, 1, "P(-pi/4)"]
          - [1, 1, "P(pi/2)", 1]
          - ["•", 1, "P(pi)", 1]
          - [1, 1, "•", "P(pi/2)"]
          - [1, 1, 1, "P(pi/2)"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "P(-pi/2)"]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "•", 1, "P(pi)"]
          - [1, 1, 1, "P(pi/4)"]
          - ["•", 1, 1, "P(pi/4)"]
          - [1, 1, "P(pi/2)", 1]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "P(pi)", 1, 1]
          - ["•", "P(pi)", 1, 1]
          - [1, "H", 1, 1]
          - [1, "•", "P(-pi/2)", 1]
          - [1, "•", 1, "P(-pi/4)"]
          - [1, 1, "H", 1]
          - [1, 1, "•", "P(-pi/2)"]
          - [1, 1, 1, "H"]
          - [1, "Swap", 1, "Swap"]
          - ["•", "X", 1, 1]
          - ["•", 1, "X", 1]
          - ["•", 1, 1, "X"]
          - ["•", "X", "•", "•"]
          - ["•", 1, "X", "•"]
          - ["•", 1, 1, "X"]
          - [1, 1, 1, "P(pi/8)"]
          - ["•", 1, 1, "P(-pi/4)"]
          - [1, 1, "P(pi/2)", 1]
          - ["•", 1, "P(pi)", 1]
          - [1, 1, "•", "P(pi/2)"]
          - [1, 1, 1, "P(pi/2)"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "P(-pi/2)"]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "•", 1, "P(pi)"]
          - [1, 1, 1, "P(pi/4)"]
          - ["•", 1, 1, "P(pi/4)"]
          - [1, 1, "P(pi/2)", 1]
          - ["•", 1, "P(pi/2)", 1]
          - [1, "P(pi)", 1, 1]
          - ["•", "P(pi)", 1, 1]
          - [1, "X", "•", 1]
          - [1, 1, "X", 1]
          - ["•", "X", 1, 1]
          - ["P(pi)", 1, 1, 1]
---

# 二つの原点を持つ離散フレネル核

4線を使う。量子ビット番号は0始まりで、ket の左端を \(q_0\) とする。選択線 \(q_0\) の値を \(b\) とし、入力 \(\lvert b,x\rangle\) と出力 \(\lvert b,y\rangle\) のデータレジスタ \(q_1,q_2,q_3\) は左から重み4、2、1とする。すべての \(\lvert b,x\rangle\) を入力とし、出力で \(b\) を保つ。補助線はなく、初期化や返却を要求する線もない。

入力と出力で別の原点を用いる離散フレネル核を実装せよ。\(s_b=(-1)^b\)、\(\eta=e^{i\pi/8}\) とし、枝ごとのパラメータを次のように定める。

| \(b\) | 入力原点 \(a_b\) | 出力原点 \(c_b\) | 線形位相係数 \(r_b\) |
|---|---:|---:|---:|
| 0 | 1 | 2 | 1 |
| 1 | 3 | 6 | 2 |

各 \(x,y\in\{0,\ldots,7\}\) に対して \(u=(x-a_b)\bmod 8\)、\(v=(y-c_b)\bmod 8\) を \(0,\dots,7\) の代表元として取り、次の作用を課す。

\[
U\lvert b,x\rangle=
\frac1{\sqrt8}\sum_{y=0}^{7}
\eta^{s_b[(v-u)^2-(a_b-c_b)^2]+2r_b(u+v+a_b+c_b)}
\lvert b,y\rangle .
\]

核の二次項がフーリエ変換の符号を枝ごとに切り替える。位相の基準は物理座標 \(x=y=0\) に置き、両枝でその行列要素を \(1/\sqrt8\) とする。重ね合わせへの作用は線形に定め、全行列に共通する位相因子 \(e^{i\gamma}\) を一つだけ許す。

使用できるゲートは `X(target)`、`H(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
