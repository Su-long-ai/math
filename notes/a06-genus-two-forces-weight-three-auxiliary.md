# A06 — genus-two low-pole curves force an independent weight-three auxiliary

Status: **PROVED structural reduction.**  This removes the genus-two branch from the genuinely primitive weight-16 curve obstruction.  It does not by itself certify the last anisotropic staircase in the remaining genus-one branch.

Continue from `a06-short-coordinate-degree-six-projection.md` and
`a06-low-pole-hyperelliptic-reduction.md`.

Let (C/mathbf Q) be the normalization of a surviving weight-16 subsidiary curve.  Assume

[
g(C)=2,qquad [mathbf Q(C):mathbf Q(x)]=2,
]

and let (D_x=(x)_infty), so (deg D_x=2).  The coefficient hyperplane divisor on this branch is (3D_x).  Hence every affine coefficient function (k_i) belongs to

[
L(3D_x).
]

The true carrier equation is

[
P(x)=B+d_1k_1+d_2k_2+d_3k_3. 	ag{1}
]

## 1. Hyperelliptic involution leaves only one anti-invariant coefficient direction

Let (iota) be the hyperelliptic involution.  It fixes (x).  Since
(deg(3D_x)=6>2g-2),

[
dim L(3D_x)=6-2+1=5.
]

The (iota)-invariant subspace is exactly

[
L(3D_x)^+
=
langle 1,x,x^2,x^3angle,
]

of dimension four: an invariant function lies in (mathbf Q(x)), and the pole bound permits degree at most three.

Therefore the anti-invariant subspace (L(3D_x)^-) is one-dimensional.  Choose a nonzero (psiin L(3D_x)^-).  There are rational constants (c_i) and polynomials (A_iinmathbf Q[x]), (deg A_ile3), such that

[
oxed{k_i=A_i(x)+c_ipsi,qquad i=1,2,3.} 	ag{2}
]

The vector (c=(c_1,c_2,c_3)) is nonzero.  Otherwise all coefficient functions would be invariant under (iota), so the coefficient map would factor through (x:C	omathbf P^1) and could not be birational on the degree-six coefficient image.

## 2. The stride vector annihilates the anti-invariant line

Equation (1) is invariant under (iota).  Subtracting its conjugate and using (2) gives

[
oxed{dcdot c=0.} 	ag{3}
]

Thus (c^perpsubsetmathbf Q^3) is a two-dimensional space containing the stride vector (d).

Choose
[
ellin c^perpcapmathbf Q^3,qquad ell
otinmathbf Qd.
]
Then
[
Q(x):=ellcdot k=ellcdot A(x)
]
is an invariant polynomial of degree at most three.

Write
[
P(x)=a x^3+cdots,qquad Q(x)=q_3x^3+cdots ,
]
with (a
e0), allowing (q_3=0).  Put
[
m=aell-q_3d.
]
Because (ell
otinmathbf Qd),
[
m
e0,qquad m
otinmathbf Qd.
]
Moreover (mcdot c=0), and the cubic terms cancel:

[
oxed{
mcdot k
=
aQ(x)-q_3(P(x)-B)
=
R_2(x),
qquad deg R_2le2.
} 	ag{4}
]

After clearing bounded-degree rational denominators, (4) is an integral polynomial equation of polynomial height.

## 3. Canonical weight is at most three

In the rank-three carrier grading,
[
operatorname{wt}(x)=1,qquad
operatorname{wt}(k_i)=3.
]
Hence
[
G(x,k):=mcdot k-R_2(x)
]
has
[
oxed{operatorname{wt}Gle3.} 	ag{5}
]

It is independent of the carrier graph equation (1), since their coefficient normals (m) and (d) are linearly independent.

Therefore every genus-two curve in the alleged primitive weight-16 residual actually lies on an **additional independent auxiliary of weight at most three**.

This conclusion is stronger than the Möbius reduction of the degree-two short-coordinate case:

- it covers (r=2) affine as well as non-affine;
- it covers the genus-two (r=3) short-coordinate branch;
- it does not depend on which coefficient coordinate is shortest.

## 4. Consequence for the A06 frontier

A genuinely primitive weight-16 subsidiary curve — meaning a curve for which no lower-weight independent auxiliary has already triggered a terminal/lower-weight branch of the determinant staircase — **cannot have genus two**.

Thus the common weight-16 generic obstruction reduces to

[
oxed{g(C)=1}
]

plus the bookkeeping task of routing the newly exposed weight-(le3) genus-two sector through the existing anisotropic lower-weight staircase in the sole short-physical-primary endpoint regime.

No claim is made here that every weight-three auxiliary is already numerically paid in that endpoint without this final staircase audit.

## 5. Height remark

All linear relations above are defined over (mathbf Q).  The hyperelliptic involution is the unique deck involution of the degree-two map (x), hence is defined over (mathbf Q).  The spaces (L(3D_x)^pm) and the relations among the bounded-degree coordinate functions are therefore obtained by bounded-dimensional linear algebra over the coefficient field.  Since the subsidiary curve and carrier have polynomial height, bounded minors clear denominators with polynomial height.  This is sufficient for every fixed-weight determinant and divisor argument used in A06.
