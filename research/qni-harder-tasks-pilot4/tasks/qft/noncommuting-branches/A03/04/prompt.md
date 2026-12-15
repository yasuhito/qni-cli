# 二次位相の前進差分と後退差分

計算基底 ket の左端を q0 とし、右に向かって q7 まで番号を付ける。q0 の選択値を $s$、3ビットレジスタ $X$ の値を $x=4q_1+2q_2+q_3$、2ビットレジスタ $Y,Z$ の値をそれぞれ $y=2q_4+q_5,\ z=2q_6+q_7$ とする。出力も同じ配置と重みで読む。8線すべてが入力で、補助線はない。

$\omega=e^{2\pi i/8}$、$a=y+1$ とし、$F_8|x\rangle=8^{-1/2}\sum_{k=0}^{7}\omega^{xk}|k\rangle$ とする。以下で $X$ の数の更新は法8で行い、位相の指数にはその時点の $X$ の値を用いる。$s,y,z$ の値は入出力で同じとする。

- $s=0$ の枝では、まず $X$ に $a$ を足し、その時点の値 $u$ について振幅に $\omega^{zu^2}$ を掛ける。次に $X$ から $a$ を引き、戻った値 $u$ について振幅に $\omega^{-zu^2}$ を掛ける。
- $s=1$ の枝では、まず $X$ に $F_8$ を作用させる。各成分の値 $u$ について振幅に $\omega^{zu^2}$ を掛け、続いて $X$ から $a$ を引く。更新後の値 $u$ について振幅に $\omega^{-zu^2}$ を掛け、$X$ に $a$ を足してから $F_8^\dagger$ を作用させる。

この作用を全入力に対して実現せよ。位相の式は絶対的な規約とし、全行列に共通する位相因子も含めて指定のユニタリと一致させる。

許可ゲートは `X(target)`、`CH(control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`ControlledPhase(angle, control, target)`、`CSWAP(control, target1, target2)`、`GlobalPhase(angle, target)`。制御線と標的線は重複させない。
