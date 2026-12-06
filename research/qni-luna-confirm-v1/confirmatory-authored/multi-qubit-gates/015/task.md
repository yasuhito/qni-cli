---
id: confirmatory-authored/multi-qubit-gates/015
title: "三線反復符号の訂正とシンドロームの保持"
qubits: 5
available_gates:
  - X(target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: "data-000"
    setup_commands:
      - "qni state set \"|00000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00000>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-001"
    setup_commands:
      - "qni state set \"|00100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00001>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-010"
    setup_commands:
      - "qni state set \"|01000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00011>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-011"
    setup_commands:
      - "qni state set \"|01100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11110>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-100"
    setup_commands:
      - "qni state set \"|10000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|00010>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-101"
    setup_commands:
      - "qni state set \"|10100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11111>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-110"
    setup_commands:
      - "qni state set \"|11000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11101>"
              amplitude: {"real": 1, "imaginary": 0}
  - id: "data-111"
    setup_commands:
      - "qni state set \"|11100>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|11100>"
              amplitude: {"real": 1, "imaginary": 0}
---

# 三線反復符号の訂正とシンドロームの保持

ket の左から `q0,q1,q2` をデータ線、`q3,q4` を記録線とする。入力では記録線を `|00⟩` に初期化し、データ三線には任意の状態を入れる。

入力成分が `|abc00⟩` のとき、`m` を `a,b,c` の多数決とし、`|mmm(a⊕b)(b⊕c)⟩` を出力する。`⊕` は排他的論理和。出力の記録線には**訂正前**の二組の不一致を残す。各入力成分の係数をそのまま移し、余分な位相を加えないこと。重ね合わせに対しても同じ回路を用いる。追加の補助線は使わない。

使用できるゲートは `X`、`CNOT`、`Toffoli`。提出は中立回路 JSON とし、操作は最大 256 個。
