---
id: confirmatory-authored/qft/037
title: 間隔4の二点から生じる干渉
qubits: 3
available_gates:
  - X(target)
  - Z(target)
  - H(target)
  - Phase(angle, target)
allowed_commands:
  - qni add
grading_cases:
  - id: input-000
    setup_commands:
      - "qni state set \"0.7071067811865476|001>+0.7071067811865476|101>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000>"
              amplitude: {real: 0.5, imaginary: 0}
            - basis: "|010>"
              amplitude: {real: 0, imaginary: -0.5}
            - basis: "|100>"
              amplitude: {real: -0.5, imaginary: 0}
            - basis: "|110>"
              amplitude: {real: 0, imaginary: 0.5}
---

# 間隔4の二点から生じる干渉

左端を `q0`、右端を `q2` とします。固定入力は `(|001> + |101>)/√2` です。この二点の重ね合わせを、指数の符号が負の八点フーリエ変換で位置 y の振幅へ変換してください。奇数 y の振幅は 0 です。偶数 y の振幅を `exp(-2πiy/8)/2` とし、y を `q0,q1,q2` の順に上位桁から格納してください。固定入力での干渉を利用し、一線ゲートだけで変換後の状態を得てください。

補助ビットは使いません。出力は全体位相も含めて指定の振幅に合わせてください。使用できるゲートは `X`、`Z`、`H`、`Phase` です。
