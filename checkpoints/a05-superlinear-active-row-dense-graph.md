# A05 checkpoint — superlinear active rows and dense endpoint-disjoint row graph

Combining A01's normalized colored-energy lower with the paid single-row,
large-row, and A05 shared-root sectors gives
[
sum_{p,t}E^{m disj}_{p,t}
ge n^{1+delta/2-o(1)}.
]

Since
[
sum_{p,t}W_p(t)le n^{2+o(1)},
qquad
E^{m disj}_{p,t}le W_p(t)^2,
]
there is one exact cell ((p_0,t_0)) with
[
W_{p_0}(t_0)ge n^{-1+delta/2-o(1)}
]
and
[
E^{m disj}_{p_0,t_0}ge n^{-2+delta-o(1)}.
]

A01's row bound
[
C_g(t)/N_gle M^{o(1)}
]
then forces
[
oxed{R_{p_0}(t_0)ge n^{1+delta/2-o(1)}}
]
different active score rows.

Moreover the graph on those rows, joining (g,h) when they admit an
endpoint-disjoint same-(t_0) witness pair, has
[
oxed{ege n^{2+delta-o(1)}}.
]
After pruning it has minimum degree (n^{delta-o(1)}).

## IMPACT

The final A01/A05 obstruction is a **dense many-row graph**, not a local
row, rooted star, or sparse family of exceptional row pairs.

## NEXT

Combine this dense row graph with main's mutual-Sidon/translation-rigidity
of derivative-potential curves and A07's endpoint-disjoint exact pair codes.
