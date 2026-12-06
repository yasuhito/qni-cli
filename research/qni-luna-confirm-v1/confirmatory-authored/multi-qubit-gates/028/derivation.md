Toffoli の標的を補助線にすると、データが $|11\rangle$ の枝でだけ $X|-\rangle=-|-\rangle$ が起こります。補助線を因数に分けるとデータ側の作用は CZ です。第2データ線に H を前後に挟むと $HZH=X$ により CNOT になります。4つのデータ基底を厳密な位相で採点するため、任意の重ね合わせも定まります。

- `wrong/skip-target-basis.json` はデータに CZ を掛けるため、$|10\rangle$ の第2データ線を反転しません。
- `wrong/wrong-scratch-basis.json` では Toffoli の前後で補助線に H を入れてしまい、Toffoli の標的が X の固有状態でなくなります。データが $|10\rangle$ のとき、出力に補助線の $|+\rangle$ 成分が残ります。
