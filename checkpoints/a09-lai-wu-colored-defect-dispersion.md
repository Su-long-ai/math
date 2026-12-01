# A09 checkpoint — the Lai--Wu power survives first-prime coloring

**Status: PROVED direct colored residual reduction.**

Let (m_{p,t,h}) be the retained genuine first-prime colored record counts.
Since the color classes partition the records,
[
sum_p m_{p,t,h}^2
le
left(sum_p m_{p,t,h}ight)^2.
]
Combining this with A09 checkpoint 21 gives
[
oxed{
sum_{p,t,h}m_{p,t,h}^2
ll
n^{5-1/23750+o(1)}.
}
]

Define
[
{mathsf H}_p(t)
=
rac{m_{p,t}^2}{sum_hm_{p,t,h}^2}.
]
A02 already forces
[
sum_{p,t}m_{p,t}^2
ge
n^{5+delta/2-o(1)}.
]
Therefore the contribution of cells with
[
{mathsf H}_p(t)
<
n^{1/23750+delta/2-eta}
]
is only
[
n^{5+delta/2-eta+o(1)},
]
power-negligible compared with the same-color pair reservoir.

Hence the live colored heavy reservoir may be trimmed so that
[
oxed{
{mathsf H}_p(t)
ge
n^{1/23750+delta/2-o(1)}.
}
]

Globally,
[
oxed{
#{(p,t,h):m_{p,t,h}>0}
ge
n^{3+1/23750-o(1)}.
}
]

This is stronger than the uncolored checkpoint: the fixed (n^{1/23750})
margin survives *inside genuine first-prime cells*.  The next task is to
translate this ordinary-defect spread into A01's tiny-row quadratic-chirp
coordinates.
