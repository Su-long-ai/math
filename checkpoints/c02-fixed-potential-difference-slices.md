# C02 checkpoint 02 — every fixed potential-difference slice has the Lai--Wu saving

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED. The scalar eighth remains open.

This strengthens the earlier zero-(J) resonance cleanup on main.  The
zero-(J) branch is not special from the energy point of view: **every
fixed value of (J)** has a fixed-degree defect graph and therefore inherits
the full Lai--Wu saving from the 2D diagonal moment.

Throughout use the depressed cubic
[
P_kappa(x)=x^3+kappa x
]
after the standard fixed affine change.

## 1. Same-score block coordinates

For an ordered four-root signed block
[
q=(x_1,x_2;y_1,y_2)
]
put
[
D(q)=P_kappa(x_1)+P_kappa(x_2)
     -P_kappa(y_1)-P_kappa(y_2),
]
[
h(q)=x_1+x_2-y_1-y_2,
qquad
k(q)=x_1^2+x_2^2-y_1^2-y_2^2,
]
and
[
R(q)=
(x_1-y_1)(x_1-y_2)(x_2-y_1)(x_2-y_2).
]

For fixed (D,h), let
[
c_D(h)
=
#{q:D(q)=D, h(q)=h, q	ext{ in the retained block class}}.
]
Endpoint-distinctness and any other C02 deletions may be imposed; they only
decrease all positive counts below.

The exact four-point identity is
[
12R=h^4+4kappa h^2+3k^2-4Dh.
	ag{1}
]

Define the single-block potential
[
Psi(q):=4R(q)-k(q)^2.
]
Then (1) gives the crucial collapse
[
oxed{
Psi(q)=psi_D(h)
:=rac{h^4+4kappa h^2-4Dh}{3}.
}
	ag{2}
]
Thus, once the scalar score (D) is fixed, the resultant-square
combination (Psi) depends **only** on the ordinary defect (h).

For a same-(D) pair (q,q'), write
[
J(q,q'):=Psi(q)-Psi(q').
	ag{3}
]
The earlier main note treated (J=0).  We now keep an arbitrary prescribed
integer (J_0).

## 2. The diagonal ((D,h)) energy is exactly a 2D cubic eighth subcount

Put
[
mathcal D_2:=sum_{D,h}c_D(h)^2.
	ag{4}
]

A pair of signed blocks counted by one term (c_D(h)^2) satisfies
[
x_1+x_2-y_1-y_2=x'_1+x'_2-y'_1-y'_2
]
and the same equality for (P_kappa).  Rearranging gives a genuine
four-versus-four equality of first moments and cubic moments:
[
x_1+x_2+y'_1+y'_2
=
x'_1+x'_2+y_1+y_2,
]
and, after subtracting the common linear (kappa)-term,
[
x_1^3+x_2^3+(y'_1)^3+(y'_2)^3
=
(x'_1)^3+(x'_2)^3+y_1^3+y_2^3.
]

Hence (mathcal D_2) is a subcount of the 2D cubic (L^8) moment.
At the critical scale (Masymp n^2), Lai--Wu therefore gives
[
oxed{
mathcal D_2
ll
n^{5-sigma+o(1)},
qquad
sigma=rac1{23750}.
}
	ag{5}
]

This uses no pointwise bound on (c_D(h)).

## 3. Fixed (J) gives a degree-four defect graph

Fix (D), (h), and (J_0).  By (2)--(3), a partner defect (h')
must satisfy
[
h'^4+4kappa h'^2-4Dh'
=
h^4+4kappa h^2-4Dh-3J_0.
	ag{6}
]
This is a genuine quartic polynomial equation in (h').  Therefore there
are at most four integer values of (h').

Equivalently, for every (D,J_0), let (G_{D,J_0}) be the directed graph
on integer defects with
[
h	o h'
iff
h
e h',
quad
psi_D(h)-psi_D(h')=J_0.
]
Then
[
Delta^+(G_{D,J_0})le4,
qquad
Delta^-(G_{D,J_0})le4.
	ag{7}
]
For (J_0=0), after removing the diagonal (h'=h), the difference
factors by (h-h'), so the off-diagonal degree is at most three.  Thus the
argument below also reproves the old zero-(J) cut without a separate
exceptional ((D,h)=(0,0)) analysis.

## 4. Every prescribed (J)-slice inherits the full diagonal saving

Let
[
A(J_0)
=
sum_D
sum_{h	o h'	ext{ in }G_{D,J_0}}
c_D(h)c_D(h').
	ag{8}
]
Using (2able a^2+b^2),
[
egin{aligned}
A(J_0)
&le
rac12
sum_Dsum_{h	o h'}
igl(c_D(h)^2+c_D(h')^2igr)\
&le
4sum_{D,h}c_D(h)^2.
end{aligned}
]
Together with (5),
[
oxed{
A(J_0)
ll
n^{5-sigma+o(1)}
qquad
	ext{for every fixed integer }J_0.
}
	ag{9}
]

For (J_0=0), the constant (4) may be replaced by (3), but the
exponent is what matters.

This is stronger than the previous target-scale (J=0) payment:
the entire fixed-potential-difference slice has the same fixed-power saving
as the 2D diagonal theorem.

## 5. Any small menu of (J)-values is paid

For an arbitrary finite set (mathcal Jsubsetmathbb Z),
positivity and (9) give
[
oxed{
sum_{Jinmathcal J}A(J)
ll
|mathcal J|,
n^{5-sigma+o(1)}.
}
	ag{10}
]

Consequently any menu
[
|mathcal J|le n^{sigma-o(1)}
]
is already at the scalar fifth scale (n^{5+o(1)}).

In particular, if for some fixed (delta>0)
[
E_8^{m proj,off}ge n^{5+delta},
]
then after the already-paid diagonal/degenerate pieces are removed, the
surviving endpoint-disjoint residual must realize at least
[
oxed{
n^{sigma+delta-o(1)}
}
	ag{11}
]
distinct nonzero (J)-values.

This matches the effective-transverse-support inverse from C02 checkpoint
01: a power excess must be broad both in the root-sum/ordinary-defect
coordinate and in the exact potential-difference coordinate.

## 6. Local breadth consequence

For one fixed (D) and one anchor defect (h), the map
[
h'longmapsto J=psi_D(h)-psi_D(h')
]
has fibres of size at most four.  Hence any set (H) of (K) partner
defects produces at least
[
oxed{K/4}
	ag{12}
]
distinct exact (J)-values from that one anchor.

Thus a broad projected fiber cannot hide its transverse support inside a
short exact potential-difference menu.  This is compatible with the B08
linear matching controls: a linear matching may simply realize linearly
many different (J)'s.

## 7. Relation to A02 natural-coordinate dispersion

A02 independently proves
[
N(DeltaSigma,DeltaTau)ll n^{4+o(1)}
]
for every prescribed natural-coordinate shift, so any menu of at most
(n) such shifts is fifth-scale.  The present (J)-theorem is different:
it uses only the scalar score (D), ordinary defect (h), and the
resultant identity, and it imports the **power-saving** 2D diagonal bound
instead of the three-moment fourth-scale bound.

A genuine power counterexample must therefore be simultaneously broad in:
1. effective ordinary-defect support;
2. exact (J)-difference;
3. A02 natural-coordinate shifts, unless that branch has already been paid.

This is the correct regime for a many-label/cycle theorem; no fixed-label
or fixed-direction pointwise bound can close it.

## 8. Successor

The next target is an aggregate theorem on the broad-(J) tail.

A useful sufficient statement is that, after retaining the exact first-prime
and A02/B03 labels, the total diagonal mass attached to (J)-support size
(ge K) gains (K^{-1}) (or any fixed power strong enough to sum from
(K=n^sigma)).  Equivalently, show that superlinear reuse across many
different (J)'s forces a bounded-degree A02/B03 code collision or a
root-private cycle with near-injective exact turn vector.

Do **not** return to the already-closed (J=0) resonance.
