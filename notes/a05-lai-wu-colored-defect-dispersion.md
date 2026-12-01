# A05 — Lai--Wu fixed-power defect dispersion survives first-prime coloring

**Status.** This transfers A09's new Lai--Wu (L^8) saving into the actual
first-prime colored cells used by A01/A05.  The unrestricted scalar eighth
remains open.

Let every retained four-distinct record be assigned **one** genuine first
prime (p) from the power-scale band.  Write
[
m_{p,t,h}
]
for the resulting colored multiplicities and
[
m_{p,t}=sum_hm_{p,t,h}.
]

A09 proves for the uncolored marked family, at (Masymp n^2),
[
sum_{t,h}m_{t,h}^2
ll
n^{5-ho+o(1)},
qquad
ho=rac1{23750}.
	ag{1}
]

## 1. Coloring costs nothing in the collision budget

For every fixed ((t,h)), the assigned-prime classes partition the marked
records:
[
sum_pm_{p,t,h}=m_{t,h}.
]
Therefore
[
sum_pm_{p,t,h}^2
le
left(sum_pm_{p,t,h}ight)^2
=
m_{t,h}^2.
]
Summing and using (1),
[
oxed{
sum_{p,t,h}m_{p,t,h}^2
ll
n^{5-ho+o(1)}.
}
	ag{2}
]

Thus the Lai--Wu saving survives arbitrary deterministic assignment of one
real first-prime color to every record.  There is no factor equal to the
number of primes.

For a nonempty colored cell define its effective ordinary-defect support
[
mathsf H(p,t)
=
rac{m_{p,t}^2}{sum_hm_{p,t,h}^2}.
	ag{3}
]
Equation (2) is exactly
[
oxed{
sum_{p,t}rac{m_{p,t}^2}{mathsf H(p,t)}
ll
n^{5-ho+o(1)}.
}
	ag{4}
]

## 2. Low-defect-support colored cells cannot carry the normalized excess

A01's row-normalized positive carry is
[
W_p(t)
=
rac1{n^2}sum_grac{C_{p,g}(t)}{N_{p,g}}.
]
Every underlying record atom has weight at most (n^{-2}), hence
[
oxed{
W_p(t)le rac{m_{p,t}}{n^2}.
}
	ag{5}
]

Fix
[
K=n^{ho+delta/2-arepsilon}
]
for one fixed (arepsilon>0).  On cells with
(mathsf H(p,t)le K),
[
egin{aligned}
sum_{mathsf Hle K}W_p(t)^2
&le
n^{-4}
sum_{mathsf Hle K}m_{p,t}^2\
&le
n^{-4}K
sum_{p,t}rac{m_{p,t}^2}{mathsf H(p,t)}\
&ll
K n^{1-ho+o(1)}\
&=
n^{1+delta/2-arepsilon+o(1)}.
end{aligned}
	ag{6}
]

But the genuine fixed-ratio counterexample forces
[
sum_{p,t}W_p(t)^2
ge
n^{1+delta/2-o(1)}.
	ag{7}
]
Thus the low-(mathsf H) cells in (6) are power-negligible.

The same subtraction may be performed simultaneously with A01's
same-row/large-row pruning and A05's shared-root pruning, since all those
sectors are only (n^{1+o(1)}).

## 3. Strengthened canonical colored cell

Repeat the A05 energy-over-mass pigeonhole **after** deleting the low
ordinary-defect-support cells.

There is one exact first-prime / exact-level cell ((p_0,t_0)) such that

[
W_{p_0}(t_0)
ge n^{-1+delta/2-o(1)},
	ag{8}
]
[
E^{m disj}_{p_0,t_0}
ge n^{-2+delta-o(1)},
	ag{9}
]
[
R_{p_0}(t_0)
ge n^{1+delta/2-o(1)},
	ag{10}
]
and now, in the **same cell**,
[
oxed{
mathsf H(p_0,t_0)
ge
n^{ho+delta/2-arepsilon}
=
n^{1/23750+delta/2-arepsilon}.
}
	ag{11}
]

Since effective support is at most cardinality support, this also gives
[
oxed{
#{h:m_{p_0,t_0,h}>0}
ge
n^{1/23750+delta/2-o(1)}.
}
	ag{12}
]

The exponent gain (1/23750) survives even as (delta	o0^+).

## 4. Consequences for A05's closed objects

All later A05 reductions may be made inside a canonical colored cell having
(8)--(12).

In particular:

* the dense endpoint-disjoint active-row graph still has
  (n^{2+delta-o(1)}) edges;
* the primitive-conductor reduction still leaves
  (n^{1+delta/2-o(1)}) distinct primitive determinant values;
* the cell additionally has a fixed-power ordinary-defect dimension
  (n^{1/23750+delta/2-o(1)}).

This is stronger than the previous A05 canonical cell, where only the
counterexample-dependent (delta/2) ordinary-defect broadness was
available.

## 5. What is not yet justified

Equation (11) is an **effective-support** statement for colored records.
It does not say every active score row sees all those defects, nor does it
make the row-normalized weights factor into one coefficient sequence.

Therefore one may not simply insert Lai--Wu's full weighted theorem into
A01's reciprocal row projection.

The valid new interface is the colored collision budget (2) and the
same-cell broadness (11).

## 6. Next

Use the fixed-power (h)-dispersion together with the dense active-row graph.

The immediate combinatorial question is whether the bipartite incidence
between active score rows (g) and ordinary defects (h) can concentrate
on a small family of row-stars while maintaining both:

[
R_gge n^{1+delta/2-o(1)}
]
and
[
mathsf H_hge n^{1/23750+delta/2-o(1)}.
]

Any failure of concentration should create a two-dimensional
row--defect cycle/grid to which A01's light-cone factorization applies.
