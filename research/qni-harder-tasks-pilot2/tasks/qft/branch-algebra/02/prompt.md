# 巡回移動を生む二つの周波数勾配

5線を使う。番号は0始まりで、ket の左端が \(q_0\) である。\(q_0\) は選択線 \(b\) とし、残りの \(q_1,q_2,q_3,q_4\) は左から重み8、4、2、1とする。入力は任意の \(\lvert b,x\rangle\) とその重ね合わせで、整数は \(\mathbb Z_{16}\) 上で扱う。補助線と、その初期化・返却の条件はない。

\(\omega=e^{2\pi i/16}\)、\(s_b=(-1)^b\) とし、枝 \(b\) の周波数変換 \(F_b\) と位相勾配 \(D_h\) を次で定める。
\[
 F_b\lvert x\rangle=\frac14\sum_{k=0}^{15}\omega^{s_b xk}\lvert k\rangle,
 \qquad
 D_h\lvert k\rangle=\omega^{hk}\lvert k\rangle.
\]
空間座標での勾配 \(D_h\lvert x\rangle=\omega^{hx}\lvert x\rangle\) も同じ重みを使う。周波数勾配を空間に引き戻した作用を \(W_b(h)=F_b^\dagger D_h F_b\) とする。

次の枝別作用を実装せよ。演算子積は右から作用し、\(T_c\lvert k\rangle=\lvert k+c\bmod16\rangle\) は出力座標での原点の指定である。
\[
 U\lvert b,x\rangle
 =
 \lvert b\rangle\otimes
 T_{c_b}F_b W_b(3) D_{\ell_b} W_b(n_b)\lvert x\rangle .
\]

| \(b\) | 先行する周波数勾配 \(n_b\) | 空間勾配 \(\ell_b\) | 出力原点 \(c_b\) |
|---|---:|---:|---:|
| 0 | 2 | 3 | 1 |
| 1 | 5 | 7 | 6 |

出力は同じ5線の \(\lvert b,y\rangle\) の基底で表す。空間勾配は先行勾配による移動後の座標で評価されるため、その順序が作る位相も保存する。行列全体に共通する位相因子 \(e^{i\gamma}\) を一つだけ許す。

使用できるゲートは `X(target)`、`H(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
