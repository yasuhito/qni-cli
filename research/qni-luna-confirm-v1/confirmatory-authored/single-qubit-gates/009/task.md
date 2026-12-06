---
id: confirmatory-authored/single-qubit-gates/009
title: 第一列と行列式から回転を決める
qubits: 1
available_gates:
  - Ry(angle, target)
  - Rz(angle, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: false
      reference_circuit:
        qubits: 1
        cols:
          - ["P(3*pi/88)"]
          - ["Ry(2*atan(sqrt(5/2)))"]
          - ["P(19*pi/88)"]
          - ["GlobalPhase(pi/4)"]
---

# 第一列と行列式から回転を決める

q0 に作用するユニタリ U を作ってください。計算基底の順を |0>、|1> とし、第1列に当たる出力と行列式を次のように指定します。

```text
U|0> = exp(−iπ/8) √(2/7)|0> + exp(iπ/11) √(5/7)|1>
det U = 1
```

これらの条件を両方満たす U を任意の入力に作用させます。第1列の位相は表示どおりに合わせてください。補助ビットはありません。使用できるゲートは Ry と Rz で、Rα(θ) = exp(−iθσα/2) とします。回路を `operations` の JSON で提出してください。

ヒント。Ry で二つの振幅の大きさを合わせ、Ry の前後の Rz で位相を調整できます。
