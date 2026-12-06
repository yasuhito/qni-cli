---
id: confirmatory-authored/single-qubit-gates/007
title: アドレス 01 だけに作用する単一線ゲート
qubits: 4
available_gates:
- X(target)
- Toffoli(control1, control2, target)
- ControlledPhase(angle, control, target)
- CRy(angle, control, target)
- Phase(angle, target)
allowed_commands:
- qni add
grading_cases:
- id: input-0000
  setup_commands:
  - qni state set "1|0000>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|0000>'
        amplitude:
          real: 1.0
          imaginary: 0
- id: input-0010
  setup_commands:
  - qni state set "1|0010>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|0010>'
        amplitude:
          real: 1.0
          imaginary: 0
- id: input-0100
  setup_commands:
  - qni state set "1|0100>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|0100>'
        amplitude:
          real: 0.4854101966249684
          imaginary: 0.3526711513754839
      - basis: '|0110>'
        amplitude:
          real: 0.647213595499958
          imaginary: 0.4702282018339785
- id: input-0110
  setup_commands:
  - qni state set "1|0110>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|0100>'
        amplitude:
          real: -0.37909492997839894
          imaginary: -0.7044764254853905
      - basis: '|0110>'
        amplitude:
          real: 0.28432119748379925
          imaginary: 0.5283573191140428
- id: input-1000
  setup_commands:
  - qni state set "1|1000>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|1000>'
        amplitude:
          real: 1.0
          imaginary: 0
- id: input-1010
  setup_commands:
  - qni state set "1|1010>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|1010>'
        amplitude:
          real: 1.0
          imaginary: 0
- id: input-1100
  setup_commands:
  - qni state set "1|1100>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|1100>'
        amplitude:
          real: 1.0
          imaginary: 0
- id: input-1110
  setup_commands:
  - qni state set "1|1110>"
  checks:
    tolerance: 1e-9
    items:
    - type: run
      up_to_global_phase: false
      expected:
      - basis: '|1110>'
        amplitude:
          real: 1.0
          imaginary: 0
---

# アドレス 01 だけに作用する単一線ゲート

左から q0、q1、q2、q3 と並べます。アドレス q0q1 を保持し、値が 01 のブロックでだけ q2 に次の行列を作用させてください。行と列は |0>, |1> の順です。

```text
U = exp(iπ/5) × [ 3/5   −(4/5) exp(iπ/7) ]
                [ 4/5    (3/5) exp(iπ/7) ]
```

他のアドレスの作用は恒等です。q0〜q2 の任意の重ね合わせを入力でき、行列の前にある位相を含めて、すべてのブロックの位相を指定どおりに保ちます。q3 は |0> で開始する補助ビットで、終了時に入力から分離した |0> に返してください。

使用可能なゲートは X、Toffoli、ControlledPhase、CRy、Phase です。制御付きゲートは制御ビットが 1 のときに対象へ作用します。Ry(θ) = exp(−iθY/2)、Phase(φ) = diag(1, exp(iφ)) とします。`operations` の JSON で提出してください。
