---
id: harder-pilot5/unitary-pattern/structured/A01/01
title: 曲がった四点区画の位相核
qubits: 5
available_gates:
  - H(target)
  - Phase(angle, target)
  - CNOT(control, target)
  - Toffoli(control1, control2, target)
allowed_commands:
  - qni add
checks:
  tolerance: 1e-9
  items:
    - type: unitary
      up_to_global_phase: true
      reference_circuit:
        qubits: 5
        cols:
          - ["X", 1, 1, "•", "•"]
          - [1, "X", 1, 1, "•"]
          - [1, 1, "X", "•", 1]
          - ["•", 1, "X", 1, "•"]
          - ["•", 1, 1, "P(0.78539816339744828)", 1]
          - [1, "•", 1, 1, "P(1.57079632679489656)"]
          - [1, 1, 1, "H", 1]
          - [1, 1, 1, "•", "P(0.78539816339744828)"]
          - [1, 1, "•", "•", "P(1.57079632679489656)"]
          - [1, 1, 1, 1, "H"]
          - [1, "•", 1, 1, "P(2.35619449019234484)"]
          - ["•", 1, 1, "•", "P(1.57079632679489656)"]
          - ["•", 1, "X", 1, "•"]
          - [1, 1, "X", "•", 1]
          - [1, "X", 1, 1, "•"]
          - ["X", 1, 1, "•", "•"]
---

# 曲がった四点区画の位相核

5量子ビットのユニタリを求めよ。入出力とも ket の左端から順に $q_0,\ldots,q_4$ とし、基底番号の重みは順に $16,8,4,2,1$ とする。5本ともデータ線で、入力は任意、補助線の初期化・返却はない。

各添字 $a,b,c,u,v$ はビットであり、次の5桁が物理線上のビット列を表す。
$$
L_{abc}(u,v)=(a\oplus uv,\ b\oplus v,\ c\oplus u\oplus av,\ u,\ v).
$$
$\oplus$ は排他的論理和、隣接する文字の積は通常の積である。列を入力、行を出力とする。列 $L_{abc}(u,v)$ が非零成分を持つ行は、同じ $a,b,c$ を持つ4行 $L_{abc}(r,s)$ に限る。$\omega=e^{i\pi/4}$ として、各成分を
$$
U_{L_{abc}(r,s),L_{abc}(u,v)}
=\tfrac12(-1)^{ur+vs}\,
 \omega^{au+2bv+(1+2c)rv+3bs+2ars}
$$
と定める。指数内の和は整数の和である。全32列でこの作用を実現すること。行列全体に共通する位相因子を一つだけ許す。

許可ゲートは `H(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`。提出は中立回路 JSON とし、`operations` の各項目を1操作と数える。
