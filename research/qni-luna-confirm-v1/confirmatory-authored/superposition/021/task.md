---
id: confirmatory-authored/superposition/021
title: 空き区画を残す枝と移す枝
qubits: 3
available_gates:
  - H(target)
  - CNOT(control, target)
  - CH(control, target)
  - Toffoli(control1, control2, target)
  - ControlledPhase(angle, control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: fixed-input
    setup_commands:
      - "qni state set '|011>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|011>"
              amplitude: {real: 0.7071067811865476, imaginary: 0.0}
            - basis: "|101>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|110>"
              amplitude: {real: 0.0, imaginary: 0.5}
---

# 空き区画を残す枝と移す枝

3区画のうち二つが占有されている。占有を 1、空きを 0 とし、左端だけが空いている `|011>` を入力とする。

空きを左端に残す枝と、残り二つの区画のどちらかに移す枝を重ね合わせよ。空きを残す確率は `1/2`、中央または右端に移す確率はそれぞれ `1/4` とする。左端が空いている `|011>` と中央が空いている `|101>` の振幅を正の実数とし、右端が空いている `|110>` の振幅を `i/2` とする。ここで `i² = -1`。空きが一つの三状態以外の振幅は 0 とする。

基底 ket のビットは左から `q0`、`q1`、`q2` の順。補助量子ビットは使わない。出力全体に共通する位相を許容する。
使用できるゲートは `H`、`CNOT`、`CH`、`Toffoli`、`ControlledPhase`。
回路は、配列順で適用する操作を `operations` に並べた JSON で提出する。
