---
id: confirmatory-public/quantum-katas-current/key-distribution/prepare-qubits
title: 四つの符号化状態を準備する
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/key_distribution/prepare_qubits/index.md
qubits: 4
family: preparing-states
difficulty: intermediate
available_gates:
  - CH(control, target)
  - CNOT(control, target)
  - CRx(angle, control, target)
  - CRy(angle, control, target)
  - CRz(angle, control, target)
  - CSWAP(control, target1, target2)
  - CZ(control, target)
  - ControlledGlobalPhase(angle, control, target)
  - ControlledPhase(angle, control, target)
  - GlobalPhase(angle, target)
  - H(target)
  - MCX(controls, target)
  - Phase(angle, target)
  - Rx(angle, target)
  - Ry(angle, target)
  - Rz(angle, target)
  - S(target)
  - SWAP(target1, target2)
  - T(target)
  - Toffoli(control1, control2, target)
  - X(target)
  - Y(target)
  - Z(target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero
    setup_commands:
      - qni state set |0000>
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|1000>"
              amplitude:
                real: 0.5
                imaginary: 0
            - basis: "|1001>"
              amplitude:
                real: -0.5
                imaginary: 0
            - basis: "|1010>"
              amplitude:
                real: 0.5
                imaginary: 0
            - basis: "|1011>"
              amplitude:
                real: -0.5
                imaginary: 0
---

# 四つの符号化状態を準備する

ゼロ状態から、q0 は計算基底の 1、q1 は計算基底の 0、q2 は X 基底のプラス状態、q3 は X 基底のマイナス状態としてください。

量子ビットは 4 本です。番号は 0 から始まり、ケットは左から q0、q1、q2、q3 の順です。補助量子ビットは使いません。回路全体に共通する位相は問いません。相対位相は指定どおりに保ってください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 key_distribution__prepare_qubits · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/key_distribution/prepare_qubits/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 固定化した古典入力と幅は 基底列 (Z,Z,X,X)、ビット列 1001。 量子ビットの表示順は qni の q0 左端に統一。全体位相は同一視。
