---
id: harder-pilot2/reversible/conditional-uncompute/03
title: パリティの交差に符号を付けてからデータを更新する
qubits: 6
available_gates:
  - H(target)
  - CNOT(control, target)
  - CZ(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
grading_cases:
  - id: full-unitary
    setup_commands:
      - "qni state set \"1|000000>\""
    checks:
      tolerance: 1e-9
      items:
        - type: unitary
          up_to_global_phase: false
          reference_circuit:
            qubits: 6
            cols:
              - [1, 1, 1, 1, "H", 1]
              - ["•", 1, "•", 1, "X", 1]
              - [1, "•", "•", 1, "X", 1]
              - [1, "•", 1, "•", "X", 1]
              - [1, 1, 1, 1, "H", 1]
              - [1, "•", 1, "X", "•", 1]
  - id: coherent-1
    setup_commands:
      - "qni state set \"0.5|000000> + 0.5|000011> + 0.5|010010> + 0.5|011010>\""
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: false
          expected:
            - basis: "|000000>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|000011>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|010110>"
              amplitude: {real: 0.5, imaginary: 0.0}
            - basis: "|011110>"
              amplitude: {real: -0.5, imaginary: 0.0}
---

# パリティの交差に符号を付けてからデータを更新する

6線で、入力の二組のパリティから位相を決め、同じ入力の一部を使ってデータも更新してください。番号は0始まりです。ket \(|abcdmw\rangle\) の文字は左から順に \(q_0,\ldots,q_5\) に対応し、各文字は重み1のビットです。\(m\) は制御ビット、\(w\) は初期値を任意とする借用線です。

入力の値を使って次の二つのビットを定めます。\(\oplus\) は排他的論理和、積は論理積です。

\[
p=m\bigl((a\oplus b)(c\oplus d)\oplus ad\bigr),\qquad
d'=d\oplus mb .
\]

6線の全計算基底上で
\[
|abcdmw\rangle\longmapsto (-1)^p|abcd'mw\rangle
\]
を実現してください。位相の式に現れる \(d\) は入力値です。借用線は \(w=0,1\) のどちらでも元の値に返し、重ね合わせ上でも式の符号を再現してください。ユニタリの行列全体に共通する位相も固定します。

使用できるゲートは H、CNOT、CZ、Toffoli です。回路を中立回路 JSON で提出してください。
