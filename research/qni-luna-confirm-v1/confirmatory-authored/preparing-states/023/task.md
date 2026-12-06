---
id: confirmatory-authored/preparing-states/023
title: "偏りのある四ビット分布に三体位相を刻む"
qubits: 5
available_gates:
  - H(target)
  - Ry(angle, target)
  - ControlledPhase(angle, control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: run
      up_to_global_phase: true
      expected:
        - basis: "|00000>"
          amplitude: {real: 0.38729833462074165, imaginary: 0}
        - basis: "|00010>"
          amplitude: {real: 0.38729833462074165, imaginary: 0}
        - basis: "|00100>"
          amplitude: {real: 0.19364916731037082, imaginary: 0}
        - basis: "|00110>"
          amplitude: {real: 0.19364916731037082, imaginary: 0}
        - basis: "|01000>"
          amplitude: {real: 0.22360679774997896, imaginary: 0}
        - basis: "|01010>"
          amplitude: {real: 0.22360679774997896, imaginary: 0}
        - basis: "|01100>"
          amplitude: {real: 0.07905694150420949, imaginary: -0.07905694150420947}
        - basis: "|01110>"
          amplitude: {real: 0.07905694150420949, imaginary: -0.07905694150420947}
        - basis: "|10000>"
          amplitude: {real: 0.38729833462074165, imaginary: 0}
        - basis: "|10010>"
          amplitude: {real: 0, imaginary: 0.38729833462074165}
        - basis: "|10100>"
          amplitude: {real: 0.19364916731037082, imaginary: 0}
        - basis: "|10110>"
          amplitude: {real: 0.19364916731037082, imaginary: 0}
        - basis: "|11000>"
          amplitude: {real: 0.22360679774997896, imaginary: 0}
        - basis: "|11010>"
          amplitude: {real: 0, imaginary: 0.22360679774997896}
        - basis: "|11100>"
          amplitude: {real: 0, imaginary: 0.11180339887498948}
        - basis: "|11110>"
          amplitude: {real: 0, imaginary: 0.11180339887498948}
---

# 偏りのある四ビット分布に三体位相を刻む

五線を `|00000>` から始めます。計算基底は左から `|a b c d w>` と読み、順に q0、q1、q2、q3、補助線 q4 に対応します。

`|a b c d 0>` の振幅を次の積にしてください。a、b、c、d はそれぞれ 0 または 1 です。

```text
B[b] C[c] exp(iπ(2ad − bc + 3abc − 2acd)/4) / 2
B = (√3/2, 1/2)
C = (2/√5, 1/√5)
```

位相式の積と差は通常の整数演算です。補助線は最後に `|0>` に戻し、w=1 の成分を残さないでください。異なるビット列間の相対位相を評価し、全体位相は自由とします。

許可ゲートは `H`、`Ry`、`ControlledPhase`、`Toffoli` です。 JSON の `operations` に実行順に記述してください。測定、リセット、追加の量子ビットは使えません。
