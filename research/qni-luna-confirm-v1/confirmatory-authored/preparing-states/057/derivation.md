# 解答の導出

最初の H は左を \((|0\rangle-|1\rangle)/\sqrt2\) にする。右への Ry は 0 と 1 の係数を \(3/\sqrt{10}\) と \(1/\sqrt{10}\) にする。ControlledPhase で \(|11\rangle\) に \(z\) を掛けると、左の状態は右が 0 の枝で \((|0\rangle-|1\rangle)/\sqrt2\)、右が 1 の枝で \((|0\rangle-z|1\rangle)/\sqrt2\) になる。最後の H により、右が 0 の枝では左の 0 が打ち消し合い、右が 1 の枝では左の 0 と 1 に \((1-z)/2\) と \((1+z)/2\) が生じる。

`no-relative-phase.json` は右が 1 の枝でも左の 0 を完全に打ち消す。`phase-after-readout.json` は二つの H の後で位相を付けるため、\(|01\rangle\) に振幅が移らない。
