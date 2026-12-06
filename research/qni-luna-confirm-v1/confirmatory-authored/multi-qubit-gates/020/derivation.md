$P^2=I$ なので、目標の指数関数は $\cos(\pi/10)I-i\sin(\pi/10)P$ に展開できます。`q0` に H を、`q2` に $HS^\dagger$ を作用させると、X と Y はそれぞれ Z に変わります。本文の $S=\operatorname{diag}(1,i)$ から $S^4=I$ なので、提出用回路の $S^3$ は採点回路の $S^\dagger$ と厳密に等しくなります。

この基底で `q0` と `q1` から `q2` へ CNOT を掛けると、`q2` に3ビットのパリティ $p$ が入ります。本文の $R_z(\theta)=e^{-i\theta Z/2}$ に従い、$R_z(\pi/5)$ は振幅に $e^{-i(\pi/10)(-1)^p}$ を掛けます。この位相は $Z\otimes Z\otimes Z$ の固有値に対応するため、パリティ計算と基底変換を逆順で戻せば、目標の $e^{-i\pi P/10}$ がそのまま得られます。

- `wrong/opposite-y-axis.json` は `q2` の基底変換に $HS$ を選んで $P$ を $-P$ に置き換えてしまうため、例の $|101\rangle$ 成分が負になります。
- `wrong/extra-turn-global-phase.json` は回転角に $2\pi$ を足します。この規約では $R_z(\theta+2\pi)=-R_z(\theta)$ なので、出力全体が $-1$ 倍になり、厳密な位相条件を破ります。
