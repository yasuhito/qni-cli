---
id: confirmatory-public/quantum-katas-current/teleportation/measurement-free-teleportation
title: 測定を使わずにメッセージ状態を転送する
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/teleportation/measurement_free_teleportation/index.md
qubits: 3
family: multi-qubit-gates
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
  - id: input-1
    setup_commands:
      - qni state set "0.7071067811865476|000> + 0.7071067811865476|011>"
    checks:
      tolerance: 1e-9
      items:
        - type: expect
          expected:
            - pauli: IIZ
              value: 1
  - id: input-2
    setup_commands:
      - qni state set "0.7071067811865476|100> + 0.7071067811865476|111>"
    checks:
      tolerance: 1e-9
      items:
        - type: expect
          expected:
            - pauli: IIZ
              value: -1
  - id: input-3
    setup_commands:
      - qni state set "0.5|000> + 0.5|011> + 0.5|100> + 0.5|111>"
    checks:
      tolerance: 1e-9
      items:
        - type: expect
          expected:
            - pauli: IIX
              value: 1
  - id: input-4
    setup_commands:
      - qni state set "0.5|000> + 0.5|011> + 0.5i|100> + 0.5i|111>"
    checks:
      tolerance: 1e-9
      items:
        - type: expect
          expected:
            - pauli: IIY
              value: 1
---

# 測定を使わずにメッセージ状態を転送する

q0 が未知のメッセージ状態です。q1 と q2 はベル対 Φ⁺ を共有しており、q2 が受信側です。q2 にメッセージ状態を移し、最後に q2 が q0・q1 ともつれていないことを保証してください。q0・q1 の最終状態は指定しません。

量子ビットは 3 本です。番号は 0 から始まり、ケットは左から q0、q1、q2 の順です。補助量子ビットは使いません。回路全体に共通する位相は問いません。相対位相は指定どおりに保ってください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 teleportation__measurement_free_teleportation · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/teleportation/measurement_free_teleportation/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 量子ビットの表示順は qni の q0 左端に統一。全体位相は同一視。
