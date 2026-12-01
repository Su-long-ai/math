# A05 checkpoint — Lai--Wu gain survives first-prime coloring

A09 gives
[
sum_{t,h}m_{t,h}^2ll n^{5-ho+o(1)},
qquad
ho=1/23750.
]

After assigning one first prime to each record,
[
sum_{p,t,h}m_{p,t,h}^2
le
sum_{t,h}m_{t,h}^2,
]
so the same fixed-power saving holds for the colored family.

Define
[
mathsf H(p,t)
=
m_{p,t}^2/sum_hm_{p,t,h}^2.
]
Since
[
W_p(t)le m_{p,t}/n^2,
]
cells with
[
mathsf H(p,t)le n^{ho+delta/2-arepsilon}
]
contribute at most
[
n^{1+delta/2-arepsilon+o(1)}
]
to the normalized colored energy and are negligible.

Therefore A05's canonical cell may be chosen to satisfy simultaneously
[
W_{p_0}(t_0)ge n^{-1+delta/2-o(1)},
]
[
E^{m disj}_{p_0,t_0}ge n^{-2+delta-o(1)},
]
[
R_{p_0}(t_0)ge n^{1+delta/2-o(1)},
]
and
[
oxed{
mathsf H(p_0,t_0)
ge n^{1/23750+delta/2-o(1)}.
}
]

This is the first fixed-power ordinary-defect gain inside the **same**
first-prime zero-mode cell.

## NEXT

Exploit the simultaneous superlinear row support and fixed-power
ordinary-defect support, rather than either projection separately.
