# 四元体の例外点をもつ半線形写像

$K=\mathbb F_2[\alpha]/(\alpha^2+\alpha+1)$ とし、$\operatorname{Tr}(u)=u+u^2\in\{0,1\}$ とする。5線の ket の左端を $q_0$ とし、番号順のビット列を $(a_1,a_0,d,y_1,y_0)$ と読む。二つの体レジスタはいずれも左の重みが $\alpha$、右の重みが $1$ で、$a=a_1\alpha+a_0$、$y=y_1\alpha+y_0$ を表す。

係数 $m(a)$ は $a=\alpha$ で $1$、それ以外で $a+\alpha$ と定める。全ての $a,y\in K$ と $d\in\{0,1\}$ 上で、次の変換を実装せよ。

$$
|a,d,y\rangle\longmapsto
 i^{[a=\alpha]}(-1)^{\operatorname{Tr}((a+\alpha)y)}
 |a,d,m(a)y^2+a\rangle .
$$

角括弧は条件が真なら1、偽なら0を表す。出力の体要素も同じ重みで符号化する。借用線 $q_2$ は初期値0と1のどちらでも同じ値に返す。追加の補助線は使えない。全行列を式の位相で固定し、各基底入力とそれらの重ね合わせに同じ回路を用いる。

許可ゲートは`X(target)`、`H(target)`、`CNOT(control, target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`。提出形式は `operations` 配列を持つ回路 JSON とする。配列の各要素を1操作と数える。
