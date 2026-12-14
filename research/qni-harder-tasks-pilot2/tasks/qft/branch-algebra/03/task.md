---
id: harder-pilot2/qft/branch-algebra/03
title: 周波数ラベルが交差する積群フーリエ変換
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - CNOT(control, target)
  - ControlledPhase(angle, control, target)
  - MCX(controls, target)
  - SWAP(target1, target2)
  - CSWAP(control, target1, target2)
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
          - ["•", "•", "X", 1, 1]
          - [1, 1, "•", 1, "P(pi/2)"]
          - [1, 1, "•", "P(pi)", 1]
          - [1, "•", 1, 1, "P(pi)"]
          - ["•", 1, "P(pi/2)", 1, 1]
          - ["•", "P(pi)", 1, 1, 1]
          - [1, 1, 1, 1, "P(pi/2)"]
          - ["•", 1, 1, 1, "P(pi)"]
          - [1, 1, 1, "P(pi)", 1]
          - ["P(pi/2)", 1, 1, 1, 1]
          - ["•", "X", "•", 1, 1]
          - [1, 1, 1, "X", "•"]
          - ["•", 1, 1, "X", "•"]
          - [1, 1, "•", "X", 1]
          - [1, "H", 1, 1, 1]
          - [1, "•", "P(pi/2)", 1, 1]
          - [1, 1, "H", 1, 1]
          - [1, "Swap", "Swap", 1, 1]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "•", "P(pi/2)"]
          - [1, 1, 1, 1, "H"]
          - [1, 1, 1, "Swap", "Swap"]
          - ["•", 1, "Swap", "Swap", 1]
---

# 周波数ラベルが交差する積群フーリエ変換

5線を使い、番号は0始まり、ket の左端は \(q_0\) とする。選択線を \(q_0=b\) とし、入力 \(\lvert b,x,z\rangle\) の \(x\) は \(q_1,q_2\)、\(z\) は \(q_3,q_4\) に格納する。各2線の重みは左から2、1とする。全入力を対象とし、補助線およびその初期化・返却の条件はない。

\(\mathbb Z_4\times\mathbb Z_4\) の指標を使う次の変換を実装せよ。\(x=2x_{\rm H}+x_{\rm L}\) と書き、枝0では \(u=x\)、枝1では \(u=2x_{\rm H}+(x_{\rm H}\oplus x_{\rm L})\) とする。両枝で \(v=z\)、\(s_b=(-1)^b\) とする。ここで \(\oplus\) はビットの排他的論理和を表す。

| \(b\) | \(\rho_b\) | \(\tau_b\) | 第1周波数の原点 \(a_b\) | 第2周波数の原点 \(c_b\) |
|---|---:|---:|---:|---:|
| 0 | 1 | 1 | 1 | 0 |
| 1 | 2 | 1 | 2 | 3 |

周波数ラベル \(k,\ell\in\{0,1,2,3\}\) をそれぞれ上位・下位ビットに分ける。出力 ket \(\lvert b;\pi_b(k,\ell)\rangle\) は、\(q_1,\ldots,q_4\) に枝0で \((k_{\rm H},k_{\rm L},\ell_{\rm H},\ell_{\rm L})\)、枝1で \((k_{\rm H},\ell_{\rm H},k_{\rm L},\ell_{\rm L})\) を置いたものとする。

\[
 U\lvert b,x,z\rangle=
 \frac14\sum_{k,\ell=0}^3
 i^{(u+\rho_b)(v+\tau_b)+s_bu(k-a_b)+(-s_bv+2u)(\ell-c_b)}
 \lvert b;\pi_b(k,\ell)\rangle .
\]
指数は4を法として扱う。入力位相の積は定数項 \(\rho_b\tau_b\) を含めて定義する。任意の重ね合わせに線形に作用させ、許す位相因子は全行列に共通する \(e^{i\gamma}\) 一つとする。

使用できるゲートは `H(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`、`CSWAP(control, target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
