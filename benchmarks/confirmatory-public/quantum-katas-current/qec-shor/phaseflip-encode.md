---
id: confirmatory-public/quantum-katas-current/qec-shor/phaseflip-encode
title: 位相反転符号への符号化
source: https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/qec_shor/phaseflip_encode/index.md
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
      - qni state set "|000>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|001>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|010>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|011>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|100>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|101>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|110>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|111>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
  - id: input-2
    setup_commands:
      - qni state set "|100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|001>"
              amplitude:
                real: -0.35355339059327373
                imaginary: 0
            - basis: "|010>"
              amplitude:
                real: -0.35355339059327373
                imaginary: 0
            - basis: "|011>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|100>"
              amplitude:
                real: -0.35355339059327373
                imaginary: 0
            - basis: "|101>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|110>"
              amplitude:
                real: 0.35355339059327373
                imaginary: 0
            - basis: "|111>"
              amplitude:
                real: -0.35355339059327373
                imaginary: 0
  - id: input-3
    setup_commands:
      - qni state set "0.7071067811865476|000> + 0.7071067811865476|100>"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          expected:
            - basis: "|000>"
              amplitude:
                real: 0.5
                imaginary: 0
            - basis: "|011>"
              amplitude:
                real: 0.5
                imaginary: 0
            - basis: "|101>"
              amplitude:
                real: 0.5
                imaginary: 0
            - basis: "|110>"
              amplitude:
                real: 0.5
                imaginary: 0
---

# 位相反転符号への符号化

q0 に `α|0> + β|1>`、q1 と q2 にゼロを入力します。出力を `α|+++> + β|--->` にしてください。α、β は任意の正規化された複素振幅です。

量子ビットは 3 本です。番号は 0 から始まり、ケットは左から q0、q1、q2 の順です。補助量子ビットは使いません。全体位相も含め、指定された写像または状態に一致させてください。 測定を使わないでください。

使用できるゲートは `CH`、`CNOT`、`CRx`、`CRy`、`CRz`、`CSWAP`、`CZ`、`ControlledGlobalPhase`、`ControlledPhase`、`GlobalPhase`、`H`、`MCX`、`Phase`、`Rx`、`Ry`、`Rz`、`S`、`SWAP`、`T`、`Toffoli`、`X`、`Y`、`Z` です。回路をトップレベルに `operations` を持つ中立 JSON で提出してください。

---

出典 qec_shor__phaseflip_encode · [原文](https://github.com/microsoft/qsharp/blob/0e58afc2fbb3fb8db806412b045acc0c675f8ce3/katas/content/qec_shor/phaseflip_encode/index.md) · [MIT](../../../confirmatory-public-metadata/licenses/quantum-katas-current.txt) · Microsoft Corporation

改変版。 入出力の仕様を日本語で書き直し、SDK の関数と回路 API を規定の中立 JSON に移した。 量子ビットの表示順は qni の q0 左端に統一。全体位相は厳密比較。
