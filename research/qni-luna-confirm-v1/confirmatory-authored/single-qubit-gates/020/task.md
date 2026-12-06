---
id: "confirmatory-authored/single-qubit-gates/020"
title: "直交する二つのパルスの再合成"
qubits: 2
available_gates: ["Ry(angle, target)", "Rz(angle, target)"]
allowed_commands: ["qni add"]
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 2
        cols:
          - ["Rx(pi/3)", 1]
          - ["Ry(pi/3)", 1]
---

# 直交する二つのパルスの再合成

任意の二量子ビット入力に対して、q0 にまず Rx(π/3)、次に Ry(π/3) をかけ、q1 には恒等作用を施した場合と同じ変換を合成する。演算子の積では目標は (Ry(π/3) Rx(π/3)) ⊗ I で、右側の演算子から順に作用する。二量子ビットの変換全体に共通する位相因子一つを許す。各入力成分間の相対位相は指定の変換と一致させる。

基底 ket の順序は左から q0, q1。使えるゲートは Ry と Rz で、回転角 θ の規約は Ry(θ)=exp(−iθY/2)、Rz(θ)=exp(−iθZ/2) とする。目標を指定する Rx も同じ規約で定義する。補助ビットは使わない。

提出する JSON が表す回路の幅は2線とする。この形式では、操作が参照する最大の線番号から回路幅が決まる。q1 の恒等作用を表す記述例として、q1 に角度 `"0*pi"` の Rz を置ける。
