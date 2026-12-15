# 斜格子の中心化した指標表

入力と出力をそれぞれ $|b,x,t\rangle$、$|b,u,v\rangle$ と表します。線は0から7までで、ket の左端が $q_0$ です。枝 $b=q_0$ に続く3線の重みは $4,2,1$、最後の4線の重みは $8,4,2,1$ です。同じ位置にある入出力の座標には同じ重みを用います。

$h_b=2+2b$ とし、$r(x)$ を $x$ と法8で合同な整数のうち $-5\le r(x)\le2$ を満たすものとします。この代表元では $x=2$ と $x=3$ の間に境界があります。すべての計算基底上で次の指標を振幅とする回路を求めてください。

$$
|b,x,t\rangle\longmapsto
\frac1{\sqrt{128}}\sum_{u=0}^{7}\sum_{v=0}^{15}
\exp\!\left(2\pi i\left[
\frac{xu}{8}+\frac{tv}{16}+\frac{h_b\,r(x)v}{128}
\right]\right)|b,u,v\rangle .
$$

入力の8線には任意の重ね合わせを与えられます。補助線は使わず、初期値や返却値の指定はありません。目標は上式の線形拡張です。全行列を通じて一つの共通位相因子を許し、入力列ごと、あるいは枝ごとに異なる位相は許しません。

許可ゲートは `X(target)`、`H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`SWAP(target1, target2)` です。提出 JSON の `operations` の各要素を1操作と数えます。
