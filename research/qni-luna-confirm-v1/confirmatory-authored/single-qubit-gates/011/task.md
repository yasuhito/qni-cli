---
id: confirmatory-authored/single-qubit-gates/011
title: 符号付きパウリ写像から四つの局所ゲートを組む
qubits: 4
available_gates:
- H(target)
- S(target)
- GlobalPhase(angle, target)
allowed_commands:
- qni add
checks:
  tolerance: 1e-9
  items:
  - type: unitary
    up_to_global_phase: false
    reference_circuit:
      qubits: 4
      cols:
      - - H
        - S
        - Rx(pi/2)
        - Rx(-pi/2)
      - - S
        - H
        - 1
        - 1
---

# 符号付きパウリ写像から四つの局所ゲートを組む

4線の回路 U を作ってください。各行の X、Y、Z はその線に作用し、ほかの線には恒等作用するパウリ演算子です。U A U† による共役で、列見出しの A を行内に示す演算子へ移してください。出力の演算子は入力と同じ線に作用します。

| 線 | X の像 | Y の像 | Z の像 |
| --- | --- | --- | --- |
| q0 | Z | X | Y |
| q1 | −Y | −Z | X |
| q2 | X | Z | −Y |
| q3 | X | −Z | Y |

行列要素 ⟨0000|U|0000⟩ は実数の +1/4 とします。この条件で全体位相も固定します。作用は任意の4線入力について要求し、ket は q0、q1、q2、q3 の順です。補助ビットはありません。使えるのは H、S = diag(1, i)、および全回路を exp(−iθ/2) 倍する GlobalPhase(θ) です。回路を `operations` の JSON で提出してください。
