---
id: harder-pilot5/bounded-decomposition/structured/A05/01
title: 符号で折り返す剰余写像
qubits: 6
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 6
        cols:
          - [1, "X", 1, "•", 1, 1]
          - [1, "X", "•", 1, "•", 1]
          - [1, 1, "X", 1, "•", 1]
          - [1, "X", "•", "•", 1, "•"]
          - [1, 1, "X", "•", 1, "•"]
          - [1, 1, 1, "X", 1, "•"]
          - [1, "X", "•", "•", "•", 1]
          - [1, 1, "X", "•", "•", 1]
          - [1, 1, 1, "X", "•", 1]
          - [1, 1, 1, 1, "X", 1]
          - [1, "X", "•", "•", "•", "•"]
          - [1, 1, "X", "•", "•", "•"]
          - [1, 1, 1, "X", "•", "•"]
          - [1, 1, 1, 1, "X", "•"]
          - [1, 1, 1, 1, 1, "X"]
          - ["•", "X", 1, 1, 1, 1]
          - ["•", 1, "X", 1, 1, 1]
          - ["•", 1, 1, "X", 1, 1]
          - ["•", 1, 1, 1, "X", 1]
          - ["•", 1, 1, 1, 1, "X"]
          - ["•", "X", "•", 1, 1, 1]
          - ["•", 1, "X", 1, 1, 1]
---

# 符号で折り返す剰余写像

6線を0から番号付けし、ket の左端を \(q_0\) とする。入力を \(|b\rangle|x\rangle\) と書く。\(b=q_0\) は1ビット、\(x=16q_1+8q_2+4q_3+2q_4+q_5\) は5ビットの非負整数である。出力にも同じ並びと重みを用いる。

すべての \(b\in\{0,1\}\) と \(0\le x<32\) について、出力を \(|b\rangle|y\rangle\) とせよ。\(y\) は次の剰余の \(0\) から \(31\) までの代表元である。

\[
y\equiv
\begin{cases}
5x+3 & (b=0),\\
4-5x & (b=1)
\end{cases}
\pmod {32}.
\]

この基底上の規則を任意の入力へ線形に拡張する。各列の非零振幅は \(+1\) とし、全行列の共通位相も固定する。補助線はなく、初期値を仮定する線はない。符号ビットは入力値のまま返す。

使用できるゲートは `X(target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。

提出 JSON の `operations` の総数は 40 以下とする。配列の各項目を1回と数え、恒等作用や位相だけの作用もすべて含める。内部分解後のゲートは数えない。
