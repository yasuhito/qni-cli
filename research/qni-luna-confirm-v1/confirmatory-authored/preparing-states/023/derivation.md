# 導出と誤答

q0 と q3 に H をかけて係数 1/2 を作る。q1 には Ry(π/3)、q2 には sin(θ/2)=1/√5 の Ry を使う。振幅の絶対値は以後の操作で変わらない。q0 と q3 の ControlledPhase は 2ad、q1 と q2 の ControlledPhase は −bc を位相式に加える。

q4 に ab を Toffoli で書き込み、q4 と q2 の位相操作で 3abc の寄与を加えて、同じ Toffoli で q4 を戻す。続いて ac を q4 に書き、q3 と組にして −2acd を加え、最後に ac を消す。二回とも位相を保ったまま q4 だけをゼロ化できる。

`dirty-work.json` は ac=1 の枝で q4 に 1 が残る。`missing-cubic-phase.json` は q4 を返すが、a=b=c=1 の枝の 3π/4 が抜ける。
