制御線に H を置くと $|+\rangle$ と $|-\rangle$ が $|0\rangle$ と $|1\rangle$ になります。その基底で CNOT を適用してから制御線に再び H を置くと、枝を元に戻しつつ指定どおりに標的が変わります。枝ごとの係数を変える位相は生じません。

`wrong/control-in-z-basis.json` は計算基底のまま制御するので、たとえば $|+\rangle|0\rangle$ を保持せず、ベル状態に変えます。
