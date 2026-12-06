---
id: confirmatory-authored/superposition/005
title: 一つの例外を含む五つのビット列
qubits: 3
available_gates:
  - Ry(angle, target)
  - CH(control, target)
  - X(target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|011>"
          amplitude: {real: 0.4472135954999579, imaginary: 0}
        - basis: "|100>"
          amplitude: {real: 0.4472135954999579, imaginary: 0}
        - basis: "|101>"
          amplitude: {real: 0.4472135954999579, imaginary: 0}
        - basis: "|110>"
          amplitude: {real: 0.4472135954999579, imaginary: 0}
        - basis: "|111>"
          amplitude: {real: 0.4472135954999579, imaginary: 0}
---

# 一つの例外を含む五つのビット列

三つの量子ビットを |000> から始める。先頭の桁が 1 のビット列はすべて含め、先頭の桁が 0 のビット列は残りの二桁がともに 1 のときだけ含める。この条件を満たす五つの基底状態を等しい正の振幅で含む正規化状態を作る。他の基底状態の振幅は 0 とする。

ket は左から q0, q1, q2。使用できるゲートは Ry、CH、X。補助ビットは使わない。全体位相を許し、五つの成分の相対位相はそろえる。
