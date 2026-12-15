---
id: harder-pilot5/stabilizer-state/structured/A07/01
title: 二つの検査式をもつ符号の論理 Y 固有状態
qubits: 5
available_gates:
  - H(target)
  - S(target)
  - CZ(control, target)
allowed_commands:
  - qni add
grading_cases:
  - id: zero-input
    setup_commands:
      - "qni state set '1|00000>'"
    checks:
      tolerance: 1e-9
      items:
        - type: run
          up_to_global_phase: true
          expected:
            - basis: "|00000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00010>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|00011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|00111>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|01000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01001>"
              amplitude: {real: 0, imaginary: -0.35355339059327373}
            - basis: "|01010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01100>"
              amplitude: {real: 0.35355339059327373, imaginary: 0}
            - basis: "|01101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|01111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10000>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|10001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10011>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10101>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|10110>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|10111>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11000>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11001>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11010>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11011>"
              amplitude: {real: -0.35355339059327373, imaginary: 0}
            - basis: "|11100>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11101>"
              amplitude: {real: 0, imaginary: 0}
            - basis: "|11110>"
              amplitude: {real: 0, imaginary: 0.35355339059327373}
            - basis: "|11111>"
              amplitude: {real: 0, imaginary: 0}
---

# 二つの検査式をもつ符号の論理 Y 固有状態

5量子ビットを $|00000\rangle$ から出発させる。ket は左から $q_0,q_1,q_2,q_3,q_4$ の順で、基底番号での重みは順に $16,8,4,2,1$ とする。出力はこの5線すべてに載せる。補助線は使わない。

次の各行は符号を含むパウリ生成元である。文字を左から各線に対応させてテンソル積を取り、先頭の符号を掛ける。$I$ は恒等、$Y=iXZ$ とする。符号空間を、4行すべての固有値が $+1$ となる空間と定義する。

| 生成元 | 符号付きパウリ列 |
|---|---|
| $S_1$ | `−ZZIZI` |
| $S_2$ | `+IZZIZ` |
| $S_3$ | `−XXIIX` |
| $S_4$ | `+IXXXI` |

この符号の論理演算子を $\bar X=$ `+IIXIX`、$\bar Z=$ `+ZZZII`、$\bar Y=i\bar X\bar Z$ と定める。符号空間内で $\bar Y$ の固有値が $-1$ となる規格化状態を準備せよ。出力全体に共通の位相を一つ許す。

許可ゲートは `H(target)`、`S(target)`、`CZ(control, target)`。

提出はトップレベルのキーを `operations` だけとする JSON とし、配列の各項目に1操作を実行順に記す。
