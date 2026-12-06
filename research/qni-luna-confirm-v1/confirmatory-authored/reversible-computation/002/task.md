---
id: confirmatory-authored/reversible-computation/002
title: 循環差分と中点を可逆に記録する
qubits: 4
available_gates:
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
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
          - [1, "•", 1, X]
          - ["•", 1, X, 1]
          - [1, "•", X, "•"]
          - [X, "•", "•", 1]
          - [1, X, "•", 1]
---

# 循環差分と中点を可逆に記録する

左から `q0,q1,q2,q3` と並べ、最初の2本を整数 A、次の2本を整数 B とします。各レジスタの左側が上位桁です。4点の環を値が増える向きに A から B まで進むときの歩数を D とし、その半分を切り捨てた歩数だけ A から進んだ点を M とします。

`D = (B − A) mod 4` を 0 から 3 の整数として求め、`M = (A + floor(D/2)) mod 4` とします。例えば A=3、B=2 なら D=3、M=0 です。出力では最初の2本に M、次の2本に D を、どちらも上位桁から置いてください。

任意の基底入力 `|A,B>` を振幅 +1 で `|M,D>` に写し、重ね合わせにはこの写像を全体位相も含めて線形に適用してください。使えるゲートは `CNOT` と `Toffoli` です。補助ビットは使いません。
