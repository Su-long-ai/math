# A05 — a superlinear active-row cell with a dense endpoint-disjoint row graph

**Status.** This is a quantitative consequence of A01's normalized colored-energy
lower bound, A01's row pruning, and A05's target-scale shared-root covariance
bound.  The unrestricted scalar eighth remains open.

Work at fixed Fourier ratio.  For every good first prime (p), use A01's
row-normalized carry mass
[
W_p(t)
=
rac1{n^2}
sum_grac{C_{p,g}(t)}{N_{p,g}},
qquad t
e0.
	ag{1}
]
Write
[
a_{p,g}(t)=rac{C_{p,g}(t)}{N_{p,g}}.
]
A01 gives the uniform row bound
[
0le a_{p,g}(t)le D,qquad D=M^{o(1)}.
	ag{2}
]

The fixed-ratio counterexample forces
[
oxed{
sum_{p,t}W_p(t)^2
ge n^{1+delta/2-o(1)}.
}
	ag{3}
]

## 1. All already-paid sectors total only the linear scale

A01's exact row-projection theorem pays, after summing over the
(n^{2+o(1)}) first-range primes,

* all same-row self-energy;
* all near-linear / large score rows;

at total normalized scale
[
n^{1+o(1)}.
]

A05's row-normalized shared-root theorem gives, for each (p),
[
E_{p,m sh}ll n^{-1+o(1)}.
]
Hence after summing over the same first-prime family,
[
sum_pE_{p,m sh}ll n^{1+o(1)}.
]

Since (delta>0), all these sectors are negligible relative to (3).
Therefore the surviving **endpoint-disjoint, cross-row, medium/small-row**
energy satisfies
[
oxed{
sum_{p,t}E^{m disj}_{p,t}
ge n^{1+delta/2-o(1)}.
}
	ag{4}
]
Here (E^{m disj}_{p,t}) is normalized by the genuine (n^{-4}) factor
and by (1/(N_gN_h)), exactly as in A01.

## 2. The total positive mass is only (n^{2+o(1)})

For one prime,
[
sum_t C_{p,g}(t)le N_{p,g}^2,
]
so
[
sum_t W_p(t)
le
rac1{n^2}sum_gN_{p,g}
le n^{o(1)}.
	ag{5}
]
There are at most (n^{2+o(1)}) first-range primes.  Thus
[
oxed{
sum_{p,t}W_p(t)le n^{2+o(1)}.
}
	ag{6}
]

Also
[
E^{m disj}_{p,t}le W_p(t)^2.
	ag{7}
]

By (4)--(7), some exact cell ((p_0,t_0)) satisfies
[
rac{E^{m disj}_{p_0,t_0}}{W_{p_0}(t_0)}
ge
n^{-1+delta/2-o(1)}.
	ag{8}
]
Since (E^{m disj}le W^2),
[
oxed{
W_{p_0}(t_0)
ge n^{-1+delta/2-o(1)}.
}
	ag{9}
]
Substituting back into (8),
[
oxed{
E^{m disj}_{p_0,t_0}
ge n^{-2+delta-o(1)}.
}
	ag{10}
]

This is a stronger canonical cell than the earlier unweighted
(max m_{p,t}) argument: the same cell carries a quantitatively large
**endpoint-disjoint normalized cross-row energy**.

## 3. Superlinear active-row support

Let
[
mathcal G
=
{g:C_{p_0,g}(t_0)>0},
qquad
R=|mathcal G|.
]
From (1), (2), and (9),
[
n^2W_{p_0}(t_0)
=
sum_{ginmathcal G}a_g(t_0)
le
DR.
]
Therefore
[
oxed{
R
ge
D^{-1}n^2W_{p_0}(t_0)
ge
n^{1+delta/2-o(1)}.
}
	ag{11}
]

So a genuine counterexample forces one first prime and one exact scalar
level carrying a **superlinear number of different active score rows**.

This is one full factor (n) stronger than the row-rainbow
endpoint-disjoint matching extracted earlier from the same cell.

## 4. Dense graph of endpoint-disjoint active row pairs

Build a graph (Gamma) on the active rows (mathcal G).  Put an ordered
edge ((g,h)), (g
e h), when there exists an endpoint-disjoint pair of
same-(t_0) records, one from row (g) and one from row (h).

For one row pair define
[
Q_{g,h}
=
rac{
#{	ext{endpoint-disjoint same-}t_0
	ext{ record pairs from }g,h}
}{N_gN_h}.
	ag{12}
]
Then
[
n^4E^{m disj}_{p_0,t_0}
=
sum_{g
e h}Q_{g,h}.
	ag{13}
]
By the row bound (2),
[
Q_{g,h}
le
rac{C_g(t_0)C_h(t_0)}{N_gN_h}
=
a_g(t_0)a_h(t_0)
le D^2.
	ag{14}
]
Hence (10), (13), and (14) give
[
oxed{
e(Gamma)
ge
D^{-2}n^4E^{m disj}_{p_0,t_0}
ge
n^{2+delta-o(1)}.
}
	ag{15}
]

Since (Rle p_0le n^{2+o(1)}), a standard degree pruning gives a
nonempty subgraph (Gamma') with
[
oxed{
delta_{min}(Gamma')
ge
n^{delta-o(1)}.
}
	ag{16}
]
At the minimal row-support scale
(R=n^{1+delta/2+o(1)}), (15) is essentially (R^2): the active-row graph
is then almost dense.

Thus the residual is not a cloud of isolated active rows.  It contains a
polynomially dense graph of row pairs, every edge backed by two records with
eight distinct physical endpoints at the same exact carry.

## 5. Interface with the current main/A01 geometry

Main's mutual-Sidon theorem says every fixed row pair satisfies
[
sum_d r_{g,h}(d)^2ll N_gN_h.
]
So no single edge of (Gamma) has abnormal pairwise potential energy.
The obstruction is now necessarily **many-row coherence on a dense row-pair
graph**.

This is the correct input for:

1. main's mutual translation-rigidity of the derivative-potential curves
   (D_g);
2. A01's cofactor-chirp orthogonality;
3. A07's endpoint-disjoint exact moment-shift / two-frequency near-Sidon
   codes.

A08's strongest local constructions still produce only linear active-row
support at critical ambitions; the superlinear lower (11) is therefore the
sharp current height-sensitive discriminator.

## 6. Next

Attack the dense active-row graph (Gamma'), not individual rows.

The first falsifiable target is a cycle/trace statement:

> a graph of (n^{1+delta/2-o(1)}) or more genuine score rows and
> (n^{2+delta-o(1)}) endpoint-disjoint same-carry row-pair witnesses
> cannot keep all derivative-potential displacements mutually generic at
> critical height (pasymp Masymp n^2).

Any proof should retain the row weights (1/N_g) and the exact integer carry
until the final signed step.
