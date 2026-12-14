# 周波数で巡回移動を結合する二レジスタ変換

6量子ビットの回路を構成してください。番号は0始まりで、ket の左端は $q_0$ です。入力は $\lvert s,a,b\rangle$ と書き、$q_0=s$ は枝ラベルです。$a\in\{0,1,2,3\}$ は $q_1,q_2$ に重み $2,1$、$b\in\{0,\ldots,7\}$ は $q_3,q_4,q_5$ に重み $4,2,1$ で入ります。同じ重みで、出力の前半レジスタは $g(c)=c\mathbin{\mathrm{XOR}}\lfloor c/2\rfloor$、後半レジスタは $d$ を表します。XOR はビットごとの排他的論理和です。

$\sigma_s=(-1)^s,\ j_s=1+2s$ と置きます。次の式における $k$ は前半レジスタの中間周波数です。各 $k$ が後半レジスタに与える巡回移動は $j_s k$ です。すべての $s\in\{0,1\}$ および $a,b$ に対して
$$
U\lvert s,a,b\rangle
=\frac{e^{is\pi/5}}{4\sqrt{8}}\!
 \sum_{c=0}^{3}\sum_{d=0}^{7}
 \left[
   \sum_{k=0}^{3}
    \exp\!\left(2\pi i\left[\frac{\sigma_s k(a-c)}4+
                              \frac{(b+j_s k)d}8\right]
                +\frac{i\pi}{4}(k^2+2sk)\right)
 \right]\lvert s,g(c),d\rangle
$$
を実現してください。

行列全体に共通する全体位相一つを許し、任意の入力でこの線形作用を求めます。補助線はありません。6線は任意の入力を取り、専用の初期化や返却条件もありません。

使用できるゲートは H、Phase、ControlledPhase、CNOT、MCX、SWAP です。制御は指定した制御線がすべて $1$ のときに有効です。Phase の角度 $\theta$ は $\lvert1\rangle$ に $e^{i\theta}$ を掛けます。ControlledPhase はその制御付きゲートです。
