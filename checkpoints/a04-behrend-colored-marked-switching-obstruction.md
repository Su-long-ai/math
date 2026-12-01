# A04 checkpoint: dense difference-colored graph need not close marked switching

**PROVED abstract obstruction.**

Take a 3AP-free
[
Tsubset[1,N/2],qquad |T|=N^{1-o(1)}
]
at Behrend scale, and the bipartite graph on
(mathcal U=mathcal V=[0,N-1]) with
[
(u,v)in Eiff u-vin T.
]

Then
[
|E|ge (N/2)|T|=N^{2-o(1)},
]
every occupied scalar color (t=u-v) has (N-tasymp N) marked edges,
and the color is exactly a row potential minus a column potential.

Nevertheless, if two distinct marked edges have the same color (t), their
switched cross colors are (t-Delta,t+Delta).  They cannot both be marked,
because that would make a nontrivial three-term progression in (T).

At (N=n^2), this matches/exceeds the present heavy graph scales:
(n^{4-o(1)}) edges, only (n^{2-o(1)}) occupied colors, and
(n^{2+o(1)}) edges per color.

**Impact.**  Near-complete marked pair density + heavy scalar colors +
difference-color structure do not force marked switching closure.  A04 must
use cubic pair-score provenance and/or the coupled (h,q,R,p) labels.

Proof: [note](../notes/a04-behrend-colored-marked-switching-obstruction.md).
Finite exact check:
[experiment](../experiments/a04_behrend_colored_switching.py).
