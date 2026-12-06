---
id: confirmatory-authored/multi-qubit-gates/027
title: 四線のパウリ伝播から回路を復元する
qubits: 4
available_gates:
- H(target)
- S(target)
- CZ(control, target)
- CNOT(control, target)
allowed_commands:
- qni add
checks:
  tolerance: 1.0e-09
  items:
  - type: unitary
    up_to_global_phase: true
    reference_circuit:
      qubits: 4
      cols:
      - [H, 1, 1, 1]
      - [1, 1, S, 1]
      - [•, Z, 1, 1]
      - [1, •, X, 1]
      - [1, 1, 1, H]
      - [1, 1, •, X]
      - [•, 1, 1, Z]
      - [1, S, 1, 1]
      - [X, 1, 1, •]
      - [1, 1, H, 1]
      - [1, •, Z, 1]
---

任意の4量子ビット入力に対し、下表の共役を実現するユニタリ $U$ を作ってください。線の順は左から `q0`、`q1`、`q2`、`q3` です。たとえば `X0` は `q0` 上の X で残りは恒等です。右欄の4文字は左から各線のパウリ演算子を示します。`I` は恒等、`Y` は $Y|0\rangle=i|1\rangle$ の規約です。

| 入力演算子 $P$ | 出力演算子 $UPU^\dagger$ |
| --- | --- |
| `X0` | `+ZIIZ` |
| `X1` | `+XYIX` |
| `X2` | `+YIYY` |
| `X3` | `+IZXZ` |
| `Z0` | `+XZIZ` |
| `Z1` | `+IZII` |
| `Z2` | `+IIXI` |
| `Z3` | `-YIIY` |

補助量子ビットは使いません。使えるゲートは `H`、`S`、`CZ`、`CNOT` です。回路全体に共通の位相一つを許容し、入力や出力成分ごとの位相差は指定どおりとします。
