---
id: harder-pilot2/qft/branch-algebra/08
title: 境界位相付き3周期の固有モード
qubits: 4
available_gates:
  - X(target)
  - Phase(angle, target)
  - CNOT(control, target)
  - CH(control, target)
  - ControlledPhase(angle, control, target)
  - CRy(angle, control, target)
  - MCX(controls, target)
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
          - [1, 1, "•", "X"]
          - [1, 1, "H", "•"]
          - [1, 1, "•", "X"]
          - [1, 1, "X", 1]
          - [1, 1, "•", "P(pi)"]
          - [1, 1, "•", "Ry(2*acos(1/sqrt(3)))"]
          - [1, 1, "X", 1]
          - [1, 1, 1, "X"]
          - [1, 1, "•", "P(-pi/2)"]
          - [1, 1, 1, "P(pi/2)"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "P(-pi/2)"]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/2)", 1]
          - [1, 1, 1, "X"]
          - [1, 1, "•", "X"]
          - [1, 1, "H", "•"]
          - [1, 1, "•", "X"]
          - [1, 1, "P(-pi/3)", 1]
          - [1, 1, 1, "P(-pi/6)"]
          - ["•", 1, "P(-pi/6)", 1]
          - ["•", 1, 1, "P(11*pi/12)"]
          - [1, "•", "P(-pi/9)", 1]
          - [1, "•", 1, "P(17*pi/18)"]
          - [1, 1, "•", "P(pi)"]
          - [1, 1, "P(-pi/36)", 1]
          - ["•", "•", "X", 1]
          - [1, 1, "P(pi/36)", 1]
          - ["•", "•", "X", 1]
          - ["•", "P(-pi/36)", 1, 1]
          - [1, 1, 1, "P(-pi/72)"]
          - ["•", "•", 1, "X"]
          - [1, 1, 1, "P(pi/72)"]
          - ["•", "•", 1, "X"]
          - ["•", "P(-pi/72)", 1, 1]
          - [1, 1, 1, "P(pi/4)"]
          - ["•", 1, "•", "X"]
          - [1, 1, 1, "P(-pi/4)"]
          - ["•", 1, "•", "X"]
          - ["•", 1, "P(pi/4)", 1]
          - [1, 1, 1, "P(pi/6)"]
          - [1, "•", "•", "X"]
          - [1, 1, 1, "P(-pi/6)"]
          - [1, "•", "•", "X"]
          - [1, "•", "P(pi/6)", 1]
          - [1, 1, 1, "P(pi/12)"]
          - ["•", "•", "•", "X"]
          - [1, 1, 1, "P(-pi/12)"]
          - ["•", "•", "•", "X"]
          - [1, 1, "P(pi/24)", 1]
          - ["•", "•", "X", 1]
          - [1, 1, "P(-pi/24)", 1]
          - ["•", "•", "X", 1]
          - ["•", "P(pi/24)", 1, 1]
---

# 境界位相付き3周期の固有モード

4線を使う。番号は0始まりで ket の左端が \(q_0\)。\(q_0=b\) を選択線、\(q_1=t\) を境界条件のラベルとし、\(q_2,q_3\) は左から重み2、1とする。入力を \(\lvert b,t,x\rangle\)、出力を \(\lvert b,t,m\rangle\) と書く。両ラベル線の入力は任意で、出力でその値を保つ。補助線およびその初期化・返却の条件はない。

出力データの \(m=0,1,2\) を境界位相付き3周期の位置とする。位置を \(0\to1\to2\to0\) と移すとき、最後の移動だけに位相 \(e^{i\varphi_{b,t}}\) が付く。\(s_b=(-1)^b\) とし、入力の周波数原点 \(a_{b,t}\) と境界位相を表で定める。

| \(b\) | \(t\) | \(\varphi_{b,t}\) | \(a_{b,t}\) |
|---|---|---:|---:|
| 0 | 0 | \(\pi/2\) | 0 |
| 0 | 1 | \(-\pi/3\) | 1 |
| 1 | 0 | \(-\pi/4\) | 2 |
| 1 | 1 | \(\pi\) | 0 |

\(x=0,1,2\) は固有値 \(\exp(i[\varphi_{b,t}+2\pi s_b(x-a_{b,t})]/3)\) の周波数ラベルとする。対応する正規化固有ベクトルの \(m=0\) 成分を \(1/\sqrt3\) とし、作用を次の通り固定する。
\[
 U\lvert b,t,x\rangle=
 \frac1{\sqrt3}\sum_{m=0}^2
 \exp\!\left(-\frac{im}{3}[\varphi_{b,t}+2\pi s_b(x-a_{b,t})]\right)
 \lvert b,t,m\rangle
 \quad (x=0,1,2).
\]
4番目の入力には \(U\lvert b,t,3\rangle=e^{i\varphi_{b,t}}\lvert b,t,3\rangle\) を課す。任意の重ね合わせを線形に変換し、許す位相因子は全行列に共通する \(e^{i\gamma}\) 一つとする。

使用できるゲートは `X(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`CH(control, target)`、`ControlledPhase(angle, control, target)`、`CRy(angle, control, target)`、`MCX(controls, target)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
