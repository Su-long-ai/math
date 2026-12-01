# A01 — one bad cell consists of superlinearly many tiny mutual-Sidon score rows

Status: **PROVED structural endpoint; main theorem OPEN.**

This combines:

1. the normalized colored-energy lower;
2. the global-eighth row self-bootstrap;
3. latest main's mutual-Sidon theorem for derivative-potential score rows.

The result is a single genuine first-prime / exact-carry cell containing
superlinearly many **tiny** score rows whose total potential geometry is
already near-Sidon.

## 1. A bad dyadic row scale contains one bad exact cell

On a maximal excess band write
[
E_8(P,A)=n^{5+delta+o(1)},
qquad delta>0.
]
The fixed-ratio inverse gives
[
sum_{p,t}W_p(t)^2
ge
n^{1+delta/2-o(1)}.
	ag{1}
]

Decompose
[
W_p(t)=sum_R W_{p,R}(t)
]
over (O(log n)) dyadic row sizes.  Cauchy gives a scale (R) with
[
oxed{
mathcal E_R
:=
sum_{p,t}W_{p,R}(t)^2
ge
n^{1+delta/2-o(1)}.
}
	ag{2}
]

The preceding self-bootstrap proves on this same scale
[
oxed{
Rle n^{delta/4+o(1)}.
}
	ag{3}
]

For every prime and scale,
[
sum_tW_{p,R}(t)
le
mu_{p,R}
le1.
]
There are (n^{2+o(1)}) usable first primes, hence
[
sum_{p,t}W_{p,R}(t)le n^{2+o(1)}.
	ag{4}
]

Since all masses are nonnegative,
[
mathcal E_R
le
left(max_{p,t}W_{p,R}(t)ight)
sum_{p,t}W_{p,R}(t).
]
Combining (2)--(4), there exists one genuine cell
[
(p,t),qquad t
e0,quad pmid t,
]
such that
[
oxed{
W_{p,R}(t)
ge
n^{-1+delta/2-o(1)}.
}
	ag{5}
]

## 2. The bad cell uses superlinearly many rows, all of size (R)

Let
[
G=G_{p,t,R}
=
{g:
Rle N_g<2R, C_g(t)>0}.
]
Exact nonzero binary-score multiplicity gives
[
C_g(t)le D N_g,
qquad D=n^{o(1)}.
]
Therefore
[
W_{p,R}(t)
=
rac1{n^2}
sum_{gin G}rac{C_g(t)}{N_g}
le
rac{D|G|}{n^2}.
]
Using (5),
[
oxed{
|G|
ge
n^{1+delta/2-o(1)}.
}
	ag{6}
]

Thus the same cell simultaneously satisfies
[
oxed{
|G|ge p^{1/2+delta/4-o(1)},
qquad
N_gle n^{delta/4+o(1)}
=p^{delta/8+o(1)}.
}
	ag{7}
]

This is stronger than the older single-cell square-root barrier: not only
are there super-square-root many row colors, but the energy can be
localized to rows of very small population.

The total number of physical (t)-transitions contributed by these rows is
also large.  Since (N_g<2R),
[
sum_{gin G}C_g(t)
ge
R
sum_{gin G}rac{C_g(t)}{N_g}
gg
R,n^{1+delta/2-o(1)}.
	ag{8}
]

## 3. Latest main makes the whole active potential cloud near-Sidon

For a chord (c=(x,y)) define
[
z(c)
=
(phi(x),phi(y))
inmathbf F_p^2,
qquad
phi(u)=3au^2+2bu.
]

For one score row (g), let
[
Z_g={z(c):cinmathcal R_g},
]
with row-labelled multiplicity retained.

Latest main
`notes/integrator-mutual-row-potential-translation-rigidity.md`
proves for **every** pair of nonzero rows (g,h)
[
oxed{
sum_d r_{g,h}(d)^2
ll_P N_gN_h,
}
	ag{9}
]
where
[
r_{g,h}(d)
=
#{(c,c')inmathcal R_g	imesmathcal R_h:
z(c')-z(c)=d}.
]

Form the row-labelled union
[
Z_G
=
igsqcup_{gin G} Z_g.
]
Its additive energy is exactly
[
E_+(Z_G)
=
sum_{g,hin G}
sum_d r_{g,h}(d)^2.
]
Using (9),
[
oxed{
E_+(Z_G)
ll_P
left(sum_{gin G}N_gight)^2.
}
	ag{10}
]

Thus the entire union of all superlinearly many active tiny rows is a
near-diagonal / Sidon-scale point cloud in derivative-potential space.

No pair of rows, and no collective union of rows, hides a large additive
energy reservoir in the potential coordinates.

## 4. The fixed carry lives inside this near-Sidon cloud

Each record counted by (C_g(t)) is an ordered pair of chord points
[
c,c'inmathcal R_g
]
with exact score carry
[
omega(c)-omega(c')=t.
]
Hence the bad cell gives at least
[
R,n^{1+delta/2-o(1)}
]
row-internal directed edges inside the near-Sidon cloud (Z_G).

The endpoint is therefore:

> one exact nonzero cubic carry (t), one real first prime (pasymp n^2),
> and (p^{1/2+delta/4-o(1)}) different score rows, each containing at most
> (p^{delta/8+o(1)}) chord points, support a supercritical family of
> row-internal carry edges, while the union of all their derivative-potential
> points has additive energy only (O(|Z_G|^2)).

This rules out the possibility that the final cross-row covariance is caused
by additive concentration of the potential images.

## 5. What remains

Near-Sidon energy by itself does not forbid many edges with **distinct**
potential displacements.  Therefore (10) is not yet a contradiction.

The remaining structure must use one of:

1. the common exact carry (t) on all row-internal edges;
2. the signed physical phases before absolute values;
3. the cofactor-chirp orthogonality across endpoint gaps;
4. A02/A03's switching-centered product on these same edges.

The important narrowing is that any successful theorem may now assume
simultaneously:

- super-square-root many row colors;
- each row has population (p^{o(1)+delta/8});
- the whole potential point cloud is already near-Sidon.

A generic additive-energy or pairwise row-incidence theorem cannot be the
missing input.
