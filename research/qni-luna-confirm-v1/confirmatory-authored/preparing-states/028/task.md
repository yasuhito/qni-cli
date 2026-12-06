---
id: confirmatory-authored/preparing-states/028
title: "一致したラベルだけにかけるパルス"
qubits: 4
available_gates:
  - H(target)
  - Ry(angle, target)
  - S(target)
  - X(target)
  - CNOT(control, target)
  - CRx(angle, control, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|0000>"
          amplitude: {real: 0, imaginary: -0.30618621784789724}
        - basis: "|0010>"
          amplitude: {real: 0.5303300858899106, imaginary: 0}
        - basis: "|0110>"
          amplitude: {real: 0.35355339059327373, imaginary: 0}
        - basis: "|1010>"
          amplitude: {real: 0, imaginary: 0.6123724356957945}
        - basis: "|1100>"
          amplitude: {real: 0.17677669529663687, imaginary: 0}
        - basis: "|1110>"
          amplitude: {real: 0, imaginary: 0.30618621784789724}
---

# 一致したラベルだけにかけるパルス

四線を `|0000>` から始め、左から q0、q1、q2、q3 の順を使います。q0 と q1 がラベル a,b、q2 がパルスを受ける線、q3 が作業線です。

ラベル (a,b) の振幅を `i^a V[b]/√2` とし、`V[0]=√3/2`、`V[1]=1/2` とします。そのラベルに結びつく q2 の状態は、a=b なら `(√3|1> − i|0>)/2`、a≠b なら `|1>` です。この重ね合わせに q3 の `|0>` を付けた四線の純粋状態を作ってください。全体位相を許容し、ラベル間と各ラベル内の相対位相を保ちます。

許可ゲートは `H`、`Ry`、`S`、`X`、`CNOT`、`CRx` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
