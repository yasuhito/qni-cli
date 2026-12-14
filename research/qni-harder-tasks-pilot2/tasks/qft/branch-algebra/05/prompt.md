# 剰余類の長さが切り替わるずれ付きフーリエ変換

5線を使う。量子ビット番号は0始まり、ket の左端は \(q_0\) とする。\(q_0=b\) を選択線とし、残りを左から重み8、4、2、1のレジスタとする。入力は任意の \(\lvert b,x\rangle\)、出力は同じ重みの \(\lvert b,y\rangle\) で表す。補助線はなく、初期化や返却を要求する線もない。

枝0では \(L_0=4\)、枝1では \(L_1=8\) とし、\(d_b=16/L_b\) とする。入力整数を \(x=r+d_bj\)、\(0\le r<d_b\)、\(0\le j<L_b\) と分解する。剰余類 \(r\) の内部で周波数変換を行い、周波数 \(k\) と剰余類を \(y=L_br+k\) として出力する。

剰余類ごとの周波数のずれを \(\zeta(r)=(2r+1)/4\)、空間座標のずれを \(\delta_b=(-1)^b/2\)、変換の符号を \(s_b=(-1)^b\) とする。要求する作用は
\[
 U\lvert b,x\rangle
 =
 \frac1{\sqrt{L_b}}\sum_{k=0}^{L_b-1}
 \exp\!\left(\frac{2\pi i\,s_b}{L_b}(j+\delta_b)(k+\zeta(r))\right)
 \lvert b,L_b r+k\rangle .
\]
積に含まれる \(\delta_b\zeta(r)\) の位相も保持する。この式を全入力に線形に拡張し、全行列に共通する位相因子 \(e^{i\gamma}\) を一つだけ許す。

使用できるゲートは `X(target)`、`Phase(angle, target)`、`CH(control, target)`、`ControlledPhase(angle, control, target)`、`MCX(controls, target)`、`CSWAP(control, target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
