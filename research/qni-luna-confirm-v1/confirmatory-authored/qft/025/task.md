---
id: confirmatory-authored/qft/025
title: フーリエ成分を二つの経路に振り分ける
qubits: 3
available_gates:
  - H(target)
  - S(target)
  - SWAP(target1, target2)
  - CNOT(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: route-spectrum-of-one
    setup_commands:
      - 'qni state set "1|010>"'
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|011>"
              amplitude: {real: 0, imaginary: 0.5}
            - basis: "|101>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0, imaginary: -0.5}
---

# フーリエ成分を二つの経路に振り分ける

基底の線順は左から q0、q1、q2 とする。q0、q1 は q0 を最上位桁とする信号レジスタで、q2 は経路を表す出力線である。初期状態は `|010⟩`（信号番号 1、経路 0）。

信号レジスタを、行列要素が `F[k,x] = exp(2π i kx/4)/2` の4点 QFT で周波数領域に移す。その複素振幅を保ったまま、周波数番号 k が 0 または 3 の成分には経路 0 を、1 または 2 の成分には経路 1 を割り当てる。周波数番号は引き続き q0、q1 に通常の二進数で置き、経路は q2 に残す。ほかに補助ビットは使わない。

使えるゲートは `H`、`S`、`SWAP`、`CNOT`。全体位相も含めて複素振幅を一致させること。中立回路 JSON で提出する。
