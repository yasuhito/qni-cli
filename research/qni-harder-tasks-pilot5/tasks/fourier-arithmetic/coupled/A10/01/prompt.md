# 巡回路の巻き数とフーリエ位相

8量子ビットの基底を $|a,x\rangle=|q_0q_1\cdots q_7\rangle$ と書きます。番号は0始まりで、ket の左端は $q_0$ です。枝のラベルは符号付き整数 $a=-4q_0+2q_1+q_2$、位置は $x=16q_3+8q_4+4q_5+2q_6+q_7$ です。出力の枝と位置にも同じ重みを用います。

整数 $x+3a$ の巻き数を $m=\lfloor(x+3a)/32\rfloor$、剰余を $r=x+3a-32m$ とします。負方向に境界を越えた枝では $m=-1$ です。任意の計算基底入力に対して、次の作用を持つ回路を提出してください。

$$
|a,x\rangle\longmapsto
\frac{i^{m}}{\sqrt{32}}\sum_{y=0}^{31}
   \exp\!\left(\frac{2\pi i\,r y}{32}\right)|a,y\rangle .
$$

全8線が入出力です。補助線はなく、初期化や返却を指定する線もありません。任意の重ね合わせには上式を線形に適用します。許す自由度は全行列に共通な一つの位相因子だけで、異なる入力列の相対位相も指定の一部です。

許可ゲートは `H(target)`、`Phase(angle, target)`、`ControlledPhase(angle, control, target)`、`CNOT(control, target)`、`Toffoli(control1, control2, target)`、`MCX(controls, target)`、`SWAP(target1, target2)` です。提出 JSON の `operations` の各要素を1操作と数えます。
