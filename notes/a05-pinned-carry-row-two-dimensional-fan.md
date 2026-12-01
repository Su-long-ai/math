# A05 — the pinned cross-row load forces a two-dimensional carry-by-row fan

**Status.** This keeps the full pinned load rather than only the number of
distinct carries.  The unrestricted scalar eighth remains open.

Keep the fixed physical chord
[
c_astinmathcal R_{g_ast}
]
from `a05-cross-row-fixed-chord-multicarry-fan.md`.  For every other chord
(cinmathcal R_{g_ast}), put
[
t(c)=omega(c_ast)-omega(c).
]
Let
[
d(t)
=
#{h
e g_ast:
	ext{there is an endpoint-disjoint same-}t
	ext{ witness between rows }g_ast,h
	ext{ using }c_ast}.
	ag{1}
]

The pinned cross-row load theorem gives
[
oxed{
sum_t d(t)
ge
n^{1+delta/2-o(1)}.
}
	ag{2}
]

Because the full ((p_ast,g_ast)) chord graph is a physical matching,
[
N_{g_ast}le n/2.
]
A fixed exact score target has only (M^{o(1)}) physical chord lifts, so the
number of different carries (t(c)) arising from the central row is at most
[
n^{1+o(1)}.
	ag{3}
]

Also, in the pointwise-linear branch,
[
d(t)le R_{p_ast}(t)le n^{1+o(1)}.
	ag{4}
]

## 1. Delete low partner-row degree

Set
[
D_0=n^{delta/4}.
]
The carries with
[
d(t)<D_0
]
contribute at most, using (3),
[
n^{1+delta/4+o(1)}
=
o!left(n^{1+delta/2-o(1)}ight)
]
to (2).

Therefore the high-degree carries
[
mathcal T_ast
=
{t:d(t)ge n^{delta/4}}
]
still carry
[
n^{1+delta/2-o(1)}
]
total pinned load.

By the upper bound (4),
[
oxed{
|mathcal T_ast|
ge
n^{delta/2-o(1)}.
}
	ag{5}
]

Thus the fixed chord is not merely incident to polynomially many exact
carries.  Polynomially many of those carries each have polynomially many
different partner score rows:
[
oxed{
d(t)ge n^{delta/4}
qquad(tinmathcal T_ast).
}
	ag{6}
]

## 2. Physical interpretation

For every
[
tinmathcal T_ast
]
there is a central-row chord (c_t) with
[
omega(c_ast)-omega(c_t)=t,
]
and a set
[
mathcal H_t
]
of at least (n^{delta/4}) other score rows.

For every (hinmathcal H_t), choose one four-root record
[
s_{t,h}inmathcal R_h
]
of the same exact level (t), endpoint-disjoint from the fixed central
record
[
r_t=(c_ast,c_t).
]

The central chords
[
c_ast,quad c_t (tinmathcal T_ast)
]
are pairwise endpoint-disjoint because one full score row is a matching.
Thus the left side of the fan already contains
[
2|mathcal T_ast|+2
]
different physical roots.

The right-side witnesses need not be mutually disjoint across different
((t,h)); their possible reuse is part of the next structure.

## 3. Near-injective pair colors on every vertical fibre

Fix one carry
[
tinmathcal T_ast
]
and its central record (r_t).  Compare it with the
(s_{t,h}), (hinmathcal H_t).

A07/A02 provide several exact pair codes whose fixed fibres are subpower or
absolute:

* A07's centered two-frequency / compressed-shift codes;
* the exact pair code ((	au,W_square,alpha)) off the paid resonances;
* exact resultant / determinant / curved-norm comparison colors.

After deleting the already-paid zero or one-product resonances and greedily
removing only (M^{o(1)}) collisions, each vertical fibre retains
[
n^{delta/4-o(1)}
]
partner rows whose chosen witnesses are rainbow in any fixed finite list of
these exact pair colors.

Hence the pinned object can be taken as a genuinely two-dimensional array
of size at least
[
oxed{
n^{delta/2-o(1)}
	imes
n^{delta/4-o(1)}
}
	ag{7}
]
in
[
(	ext{exact carry }t, 	ext{partner row }h),
]
with one fixed physical chord anchoring every row of the array and with
near-injective arithmetic colors down every fixed-(t) vertical fibre.

## 4. What remains open

The exact pair colors are only guaranteed rainbow **within** each fixed
carry.  A color may repeat between different carries.

Likewise the right-side physical roots can repeat between different
vertical fibres.

Thus (7) is not yet a full Cartesian grid of distinct roots or labels.

The next useful step is a cross-carry reuse dichotomy:

1. extensive right-side root/color reuse across many carries should force a
   common physical/algebraic star, potentially payable by A05/A04; or
2. low reuse should permit a large two-dimensional subarray with globally
   distinct right-side roots/colors, suitable for a multilevel cycle/grid
   theorem.
