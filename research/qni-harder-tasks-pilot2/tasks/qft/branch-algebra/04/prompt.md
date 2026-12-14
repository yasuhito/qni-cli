# 重なりを持つ二つの周波数帯のフィルタ

4線を使う。0始まりの量子ビット番号で ket の左端を \(q_0\) とする。\(q_0=b\) を枝の選択線とし、データの \(q_1,q_2,q_3\) は左から重み4、2、1とする。入力も出力も \(\lvert b,x\rangle\) の規約を使い、\(x=0,\ldots,7\) とする。補助線と、その初期化・返却の条件はない。

\(\omega=e^{2\pi i/8}\)、\(s_b=(-1)^b\) とし、枝 \(b\) の周波数モードを
\[
 \lvert w_{b,k}\rangle=\frac{1}{\sqrt8}\sum_{x=0}^7\omega^{s_b kx}\lvert x\rangle
\]
と定める。\(j=(k-c_b)\bmod8\) を \(0,\ldots,7\) で表す。\(E(j)\) は \(j\) が偶数なら1、そうでなければ0とする。\(B(j)\) は \(j\in\{0,1\}\) なら1、そうでなければ0とする。

| \(b\) | 周波数原点 \(c_b\) | \(\alpha_b\) | \(\beta_b\) | \(\gamma_b\) |
|---|---:|---:|---:|---:|
| 0 | 1 | \(\pi/2\) | \(\pi/4\) | \(\pi/3\) |
| 1 | 4 | \(-\pi/2\) | \(\pi/3\) | \(-\pi/4\) |

指定の作用は、選択線を保ったまま各モードへ次の複素因子を掛けるものである。
\[
 U\big(\lvert b\rangle\lvert w_{b,k}\rangle\big)=
 e^{i[\alpha_b(E(j)-1)+\beta_b(B(j)-1)+\gamma_b(E(j)B(j)-1)]}
 \lvert b\rangle\lvert w_{b,k}\rangle .
\]
両方の帯に属する \(j=0\) のモードは、各枝の位相基準として固有値1を持つ。これらの式は全入力を張る基底上の作用を定める。行列全体に共通する位相因子 \(e^{i\vartheta}\) を一つだけ許す。

使用できるゲートは `X(target)`、`H(target)`、`Phase(angle, target)`、`CNOT(control, target)`、`ControlledPhase(angle, control, target)`、`MCX(controls, target)`、`SWAP(target1, target2)`。角度はラジアンとし、制御は指定された制御線がすべて1のときに作用する。 \(\mathrm{Phase}(\theta)=\operatorname{diag}(1,e^{i\theta})\) とする。
測定やリセットを使わず、回路を中立回路 JSON の `operations` として提出する。
