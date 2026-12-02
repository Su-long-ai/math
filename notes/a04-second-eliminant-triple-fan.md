# A04: second elimination removes the inner root from the first-prime/resultant code

Status: **PROVED dichotomy.**

The one-row eliminant
[
mathcal H_{0i}(Y,D)
]
from the previous checkpoint still contains one actual inner root (Y=y).
A rich three-row fan removes that root completely.

The output is a fixed bounded-degree polynomial in two **achieved resultant
differences** which is divisible by the genuine first prime, unless the
outer triple belongs to an explicit bounded-degree algebraic degeneracy.

## 1. Two one-row eliminants sharing the same first prime

Fix three distinct ordered outer pairs
[
U_0,U_1,U_2.
]
For an inner pair (V=(y,z)), write
[
D_{0i}(V)=R(U_0,V)-R(U_i,V),
qquad i=1,2.
]

Assign the genuine first-prime mark (p(V)) from the edge ((U_0,V)).
For (i=1,2), define as before
[
mathcal H_{0i}(Y,D)
=
operatorname{Res}_Z
left(
A_0(Y)A_0(Z)-A_i(Y)A_i(Z)-D,,
P(Y)+P(Z)-T(U_0)
ight).
	ag{1}
]
Then every common marked neighbor satisfies
[
p(V)mid
mathcal H_{01}(y,D_{01}(V)),
	ag{2}
]
[
p(V)mid
mathcal H_{02}(y,D_{02}(V)).
	ag{3}
]

The two congruences use the **same** actual root (ymod p).

## 2. Eliminate the shared root

Define
[
oxed{
mathcal K_{012}(D_1,D_2)
=
operatorname{Res}_Y
left(
mathcal H_{01}(Y,D_1),,
mathcal H_{02}(Y,D_2)
ight).
}
	ag{4}
]

Since (ymod p) is a common root of the two polynomials in (2)--(3),
[
oxed{
p(V)mid
mathcal K_{012}
left(D_{01}(V),D_{02}(V)ight).
}
	ag{5}
]

Thus the genuine first prime has now been transferred to a polynomial tag
depending only on two actual resultant differences.  No inner root appears
in (5).

## 3. The second eliminant is a nonzero polynomial of bounded degree

From the first elimination,
[
deg_Dmathcal H_{0i}=3,qquad
deg_Ymathcal H_{0i}le12,
]
and the coefficient of (D^3) is a fixed nonzero constant depending only
on the leading coefficient of (P).

Therefore
[
oxed{
deg_{D_1}mathcal K_{012}le36,qquad
deg_{D_2}mathcal K_{012}le36.
}
	ag{6}
]

Moreover (mathcal K_{012}) is not the zero polynomial.

Indeed choose a specialization (D_1=d_1) for which
(mathcal H_{01}(Y,d_1)) is nonzero.  It has finitely many complex roots.
For every such root (Y_0),
[
mathcal H_{02}(Y_0,D_2)
]
is a nonzero cubic polynomial in (D_2), because its (D_2^3) coefficient
is the fixed nonzero leading coefficient just noted.  Avoiding the finitely
many resulting (D_2)-values makes the two specialized polynomials in
(Y) coprime.  Hence their resultant is nonzero.

All coefficients of (mathcal K_{012}) have polynomial height in the
outer roots.

## 4. Pull back to the actual inner-pair plane

Define the actual pullback
[
mathcal Q_{012}(Y,Z)
=
mathcal K_{012}
left(
D_{01}(Y,Z),D_{02}(Y,Z)
ight).
	ag{7}
]
Each row-resultant difference (D_{0i}(Y,Z)) has total degree at most three.
Hence
[
deg mathcal Q_{012}le216.
	ag{8}
]

There are now exactly two cases.

### Generic outer triple

If
[
mathcal Q_{012}
otequiv0,
	ag{9}
]
then the actual zero-tag branch
[
mathcal K_{012}(D_{01}(V),D_{02}(V))=0
]
contains only (O_P(n)) inner pairs (Vin A^2).

This is elementary: for all but (O_P(1)) values of (Y), the polynomial
(mathcal Q_{012}(Y,Z)) is a nonzero polynomial of bounded degree in
(Z), hence has (O_P(1)) roots.  The exceptional (Y)'s contribute
(O_P(n)) trivially.

Thus on a generic rich triple fan, after deleting (O(n)) neighbors,
[
oxed{
0
e
mathcal K_{012}(D_{01}(V),D_{02}(V)),
qquad
p(V)mid
mathcal K_{012}(D_{01}(V),D_{02}(V)).
}
	ag{10}
]

### Algebraically degenerate outer triple

If
[
mathcal Q_{012}equiv0,
	ag{11}
]
then the six outer roots satisfy the finite set of polynomial equations
obtained by setting every coefficient of the bounded-degree polynomial
(mathcal Q_{012}(Y,Z)) to zero.

This is a genuine algebraic restriction on the outer triple.  It is not a
formal identity of the pair-resultant kernel: an explicit integer fixture
(e.g. (P(X)=2X^3-3X^2+5X+7),
(U_0=(4,11),U_1=(7,15),U_2=(9,18))) gives nonzero values of the pullback,
so the degeneracy locus is a **proper** algebraic subvariety of the
six-root outer-pair parameter space.

No bound on the number of actual degenerate outer triples is asserted yet.

## 5. Rich three-row fans are forced

Let the marked root-pair graph have at most
[
N=n^2
]
vertices on each side and
[
E=N^{2-o(1)}
]
edges.

For an ordered outer triple
(mathbf U=(U_0,U_1,U_2)), let
[
c(mathbf U)
=
|N(U_0)cap N(U_1)cap N(U_2)|.
]
Then
[
sum_{mathbf U}c(mathbf U)
=
sum_V d(V)^3
ge
rac{E^3}{N^2}
=
N^{4-o(1)}.
	ag{12}
]
The average triple codegree is therefore
[
N^{1-o(1)}=n^{2-o(1)}.
]
Since every codegree is at most (N), a threshold argument yields
[
oxed{
N^{3-o(1)}=n^{6-o(1)}
}
	ag{13}
]
ordered outer triples with
[
c(mathbf U)=N^{1-o(1)}=n^{2-o(1)}.
	ag{14}
]
Repeated outer pairs and root-overlap triples are lower-order at this scale
and may be deleted after the usual role-color thinning.

Thus A04 has (n^{6-o(1)}) rich three-row fans on which the dichotomy
(9)/(11) can be applied.

## 6. Impact

This is a stronger A04--A09 interface than the one-row transfer.

* On a **generic** rich fan, the first prime divides a nonzero
  bounded-degree integer polynomial in two achieved resultant differences:
  [
  pmidmathcal K(D_{01},D_{02}).
  ]
  This is root-free and suitable for a polynomial-value sparse-moduli
  estimate.
* If too many rich fans are **degenerate**, the obstruction is no longer
  diffuse graph theory: the six outer roots must lie on one fixed
  bounded-degree algebraic degeneracy condition generated by (11).

The next A04 task is therefore sharply split:
1. bound the generic polynomial-modulus incidences; or
2. classify/pay the outer degeneracy locus (mathcal Qequiv0).

This avoids returning to false label-only DRC or a universal mixed-cycle
identity.


## 7. A03 saturation correction and current status

A03 proved that the pullback of this eliminant has the unavoidable factor
[
G(Y,Z)^2,qquad G(Y,Z)=P(Y)+P(Z)-T_0.
]
On a marked edge, (t=-G(y,z)) and (pmid t), so the raw
(pmidmathcal K(D_1,D_2)) is automatic.  The saturated quotient is not
automatically divisible by (p); A03 gives a generic exact fixture with
(v_p(mathcal K)=2v_p(t)) and (p
mid mathcal K/t^2).

The fixed-sum dominance classification in
`a04-second-eliminant-degeneracy-fixed-sum.md` remains valid: it proves
that the unsaturated pullback is not identically zero outside the
(O(n^4)) fixed-sum outer locus.  It does **not** create an independent
prime modulus.  Do not use this eliminant as a second sparse modulus.

The live successor is the exact A04/A01 switching identity:
`a04-switching-row-covariance-midpoint.md`.  It rewrites an off-diagonal
row-covariance atom as two opposite-residue transitions with zero-sum
quotient lifts and preserves the original row-normalized rank-one
coefficient product.
