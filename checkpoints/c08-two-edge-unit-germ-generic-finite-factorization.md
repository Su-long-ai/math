# C08 checkpoint — generic two-edge canonical unit germ has finite shape-factorization fibre

**Status: PROVED generic finite common-unit-branch fibre for the alternating two-edge B04 composite. Scalar eighth remains OPEN only on the bounded-degree rank-drop locus / its physical placement.**

C04 checkpoints 57--58 isolate the remaining full-series obstruction:

[
	ext{full exact correspondence}
longmapsto
	ext{selected canonical all-unity branch germ}.
]

A priori many different full correspondences could share the same selected
unit branch.

For the shortest alternating two-edge composite, this checkpoint proves
that this cannot happen generically.

Fix one ambient cubic and one nonzero exact level parameter (K).
Let the two live edge shapes be
[
(B_1,L_1),qquad(B_2,L_2),
]
with alternating oriented levels
[
(+K,-K).
]

For the canonical unit composite germ, use the first four normalized path
coordinates
[
oxed{
(C,E,Z,Y).
}
	ag{1}
]

Then the rational map
[
oxed{
Psi_K:
(B_1,L_1,B_2,L_2)
longmapsto
(C,E,Z,Y)
}
	ag{2}
]
has nonzero Jacobian on the live chart.

In particular, at the exact live witness
[
oxed{
(B_1,L_1,B_2,L_2)=(1,1,2,1),
}
	ag{3}
]
one has
[
oxed{
det DPsi_K
=
-rac{4419345}{128}K^{10}
e0.
}
	ag{4}
]

The value (4) is independent of the ambient parameter
[
D_c=3ac-b^2.
]

Therefore:

[
oxed{
Psi_K
	ext{ is generically finite on the four-dimensional live shape chart.}
}
	ag{5}
]

Consequently one prescribed canonical unit composite germ has only
(O_P(1)) ordered two-edge shape factorizations away from one proper
bounded-degree algebraic rank-drop locus.

After restoring fixed nonzero exact-level physical provenance:

[
oxed{
	ext{one prescribed two-edge unit germ}
Longrightarrow
M^{o(1)}
	ext{ physical shortest-theta arms}
}
	ag{6}
]

outside that rank-drop locus.

Thus the shortest-theta common-unit-branch obstruction is now localized
precisely to a bounded-degree exceptional shape hypersurface; it is not a
generic full-series multiplicity.

---

## 1. One-edge normalized coordinates

For one all-unity edge, write
[
B=alpha-1
e0,
qquad
L,
qquad
K
e0,
qquad
D=D_c.
]

The exact Laurent recursion gives
[
C=rac{K}{B},
	ag{7}
]
[
E
=
-rac{K^2(B+1)(B+2L)}{B^3},
	ag{8}
]
and
[
oxed{
Z
=
rac{
K^3(B+1)
}{
6B^5
}
left(
10B^3+42B^2L+11B^2
+42BL^2+48BL+48L^2
ight).
}
	ag{9}
]

In particular (C,E,Z) are independent of (D).

The normalized order-11 coordinate is
[
oxed{
egin{aligned}
Y
={}&
rac{
5K^2(B+1)(B+2L)
}{
6B^7
}\
&	imes
Big(
12B^4D^3
-4B^4K^2
-18B^3K^2L
-9B^3K^2\
&qquad
-18B^2K^2L^2
-42B^2K^2L
-3B^2K^2\
&qquad
-42BK^2L^2
-24BK^2L
-24K^2L^2
Big).
end{aligned}
}
	ag{10}
]

So (Y) is affine in (D^3).

---

## 2. Two-edge group law

For the alternating two-edge word, let
[
(C_i,E_i,Z_i,Y_i)
]
be the normalized coordinates of edge (i), with
[
K_1=K,qquad K_2=-K.
]

The composite coordinates are
[
C_{12}=C_1+C_2,
	ag{11}
]
[
E_{12}=E_1+E_2,
	ag{12}
]
[
Z_{12}
=
Z_1+Z_2
-rac32(C_1E_2-C_2E_1),
	ag{13}
]
and
[
Y_{12}
=
Y_1+Y_2
+3C_2Z_1-3C_1Z_2
-rac92C_1C_2(E_1+E_2).
	ag{14}
]

Equations (7)--(14) define the rational map (2) explicitly.

Because only (Y_i) depends on (D), and that dependence is affine in
(D^3), the Jacobian determinant of (2) is affine in (D^3).

---

## 3. Exact live Jacobian witness

Differentiate (11)--(14) with respect to
[
(B_1,L_1,B_2,L_2)
]
and evaluate at
[
(B_1,L_1,B_2,L_2)=(1,1,2,1).
]

Direct exact rational arithmetic gives
[
det DPsi_K
=
-rac{4419345}{128}K^{10}
]
at (D=0) and at (D=1).

Since the determinant is affine in (D^3), equality at two distinct
(D^3)-values proves the (D)-coefficient vanishes identically.

Hence (4) holds for every ambient (D).

The witness is live:
[
B_1B_2(B_1+1)(B_2+1)
=
1cdot2cdot2cdot3

e0.
]

---

## 4. Generic finiteness

The shape domain
[
(B_1,L_1,B_2,L_2)
]
has dimension four.

The target
[
(C,E,Z,Y)
]
also has dimension four.

A nonzero Jacobian at one point implies the rational map (2) is dominant
and generically étale onto its image; in particular its generic fibre is
zero-dimensional.

All coordinate formulas have bounded absolute algebraic degree for a fixed
cubic.  Bézout therefore gives an absolute bound on the size of every
zero-dimensional fibre:
[
oxed{
#Psi_K^{-1}(s)=O_P(1)
}
	ag{15}
]
away from the exceptional critical/fibre-jump locus.

A prescribed **full** canonical unit germ fixes, in particular, its four
coordinates (1), so (15) also bounds the generic fibre of the full unit-germ
map.

---

## 5. The exceptional locus is a proper bounded-degree hypersurface

Let
[
mathcal J(B_1,L_1,B_2,L_2;D,K)
=
det DPsi_K.
]

After clearing the live powers of (B_1B_2), (mathcal J) is a fixed
bounded-degree polynomial.

The exact witness (4) proves
[
mathcal J
otequiv0.
]

Therefore
[
oxed{
mathcal X_{m rank}
=
{mathcal J=0}
}
	ag{16}
]
is a proper bounded-degree algebraic hypersurface in the live shape chart.

Any positive-dimensional common-unit-germ fibre must lie in
[
mathcal X_{m rank}
]
(or in the already-deleted boundary denominators).

So CP57's shortest-theta common-unit-branch problem has been reduced to
one explicit type of exceptional geometry:
[
oxed{
	ext{physical two-edge shape carrier contained in / concentrated on }
mathcal X_{m rank}.
}
	ag{17}
]

---

## 6. Physical consequence off the rank-drop locus

For one fixed shape and one fixed nonzero exact level, the existing exact
edge divisor theorem gives only
[
M^{o(1)}
]
physical edge realizations.

Equation (15) leaves only (O_P(1)) ordered shape pairs for one unit germ.

Hence off (16),
[
oxed{
#{
	ext{physical alternating two-edge paths with one prescribed
canonical unit germ}
}
le M^{o(1)}.
}
	ag{18}
]

On a root-private shortest theta this makes the selected canonical unit
branch automatically rainbow up to subpower multiplicity, provided the
retained physical shape carrier is not trapped in (16).

---

## 7. What is not yet proved

The nonzero ambient Jacobian does **not** by itself show that the specific
physical common-boundary / exact-selector component used by a hard theta is
not contained in (mathcal X_{m rank}).

So the following stronger statement is not claimed yet:

[
	ext{every physical shortest-theta component has finite unit-germ fibre}.
]

The exact next task is now sharply algebraic:

1. pull (mathcal J) back to the genuine B03/A05 two-edge turn-code
   component; and
2. prove the pullback is nonzero, or classify the components on which it
   vanishes identically.

This is a bounded-degree exceptional-locus problem, not a generic
full-series factorization problem.

---

## 8. Relation to long edge-disjoint returns

C04 CP58 proves that long edge-disjoint return packings are already
full-correspondence rainbow.

The present theorem does not yet extend the unit-germ fibre bound to an
arbitrary fixed length (2k).

It supplies the base case and the correct geometric mechanism:

[
oxed{
	ext{unit-germ multiplicity}
Longrightarrow
	ext{rank drop of a finite coefficient map}.
}
]

For longer words one should seek the analogous full-rank coefficient map,
not reopen last-edge full-correspondence multiplicity.

No global `STATUS.md` or `HANDOFF.md` edit is made.
