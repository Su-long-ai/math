# C4 critical no-go: repaired divisor coordinates remain rank two on the genuine double-principal tangent

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** EXACT COUNTERMODEL to the shortcut “double-principal dominance must compress the repaired curved divisor coordinate.” On the genuine (p=41) twelve-root double-principal hollow fixture, the two exact repaired-divisor coordinates and the two corresponding edge-color differences both retain tangent rank two after imposing the three incidence equations and both literal B09 principal equations.

This continues
`c4-transition-repaired-curved-coordinate.md`
and
`successor-c4-double-principal-source-mu-dominance.md`.

The positive theorem
[
(D,Psi)Longrightarrow M^{o(1)}
]
for one transition remains valid.  What fails is the hoped-for extra
**joint compression** of the two (Psi)-coordinates on the dominating
double-principal carrier.

---

## 1. Genuine double-principal fixture

Use
[
P(X)=X^3-X,
qquad
p=41,
]
and the matching-0 source roots
[
(a_0,a_1,a_2,a_3)=(-8,-6,9,1).
]

The four target physical chords are
[
e_{02}=(15,18),
qquad
e_{13}=(-11,5),
]
[
e_{03}=(-18,-16),
qquad
e_{12}=(-13,-3).
]

The source connectors are
[
c_{02}=(a_0,a_2),quad
c_{13}=(a_1,a_3),quad
c_{03}=(a_0,a_3),quad
c_{12}=(a_1,a_2).
]

All four transitions have exact increment
[
D=1230,
qquad
41mid D.
]

The integrated fixture checks all twelve hollow holes and has both literal
root-disjoint B09 holonomies principal:
[
H_1=H_2=1pmod{41}.
]

---

## 2. Repaired divisor coordinate on one transition

For a transition
[
E=(c,e),
qquad
c=(a_0,a_1), e=(x_0,x_1),
]
put
[
C(E)=L(e)-L(c),
]
[
widetilde C(E)
=
L(a_1,x_1)-L(a_0,x_0),
]
with
[
L(u,v)=(u-v)(u+v)^2.
]

Define
[
oxed{
Psi(E)=widetilde C(E)-C(E).
}
]

The exact factorization is
[
Psi(E)
=
-A(E)(a_0-x_1)(a_1-x_0),
]
where
[
A(E)=(x_0-x_1)-(a_0-a_1).
]

For fixed nonzero (D), every nonzero exact (Psi)-value has only
(M^{o(1)}) physical transition lifts.

---

## 3. The four exact values on the fixture

Direct evaluation gives
[
Psi_{02}=-2184,
qquad
Psi_{13}=-1188,
]
[
Psi_{03}=-1064,
qquad
Psi_{12}=330.
]

Modulo (41),
[
(Psi_{02},Psi_{13},Psi_{03},Psi_{12})
equiv
(30,1,2,2).
]

The two opposite-pair edge colors are
[
Xi_1=Psi_{13}-Psi_{02}=996,
]
[
Xi_2=Psi_{12}-Psi_{03}=1394.
]

Thus
[
(Xi_1,Xi_2)equiv(12,0)pmod{41}.
]

The accidental vanishing of the second color modulo (41) is **not** a
tangent-rank collapse, as the next calculation shows.

---

## 4. Tangent rank after both principal equations

Let
[
F_1,F_2,F_3
]
be the three common-increment incidence equations from the integrated
double-principal fixture.

The exact dual-number calculation over (mathbf F_{41}) gives
[
oxed{
ank d(F_1,F_2,F_3)=3,
}
]
and
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2)=5.
}
]

Adjoining one repaired divisor coordinate raises the rank:
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2,Psi_{02})=6.
}
]

Adjoining the second coordinate raises it again:
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2,Psi_{02},Psi_{03})=7.
}
]

Therefore the differential of
[
(Psi_{02},Psi_{03})
]
restricted to the genuine double-principal tangent space has rank
[
oxed{2.}
]

The same is true for the two edge-color differences:
[
oxed{
ank d(F_1,F_2,F_3,H_1,H_2,Xi_1,Xi_2)=7.
}
]

Hence
[
(Xi_1,Xi_2)
]
also has tangent rank two on the double-principal tangent.

---

## 5. Consequence

The following shortcuts are false:

[
H_1=H_2=1
Longrightarrow
(Psi_{02},Psi_{03})
	ext{ lies on a universal curve},
]
and
[
H_1=H_2=1
Longrightarrow
(Xi_1,Xi_2)
	ext{ lies on a universal curve}.
]

So the new exact divisor coordinate does **not** by itself classify the
dominating principal component.

This is fully compatible with the positive one-transition theorem:
each fixed (Psi) is thin, but the critical family can vary broadly and
independently in two such thin coordinates.

---

## 6. What survives positively

The result still sharpens the live residual.

A power-rich dominating principal component must now be simultaneously broad
in

- the source-(mu) pair;
- the repaired divisor coordinates (Psi);
- the corresponding exact proper colors (Xi);
- the D-free curved labels.

Thus any future bounded-degree component classification may assume all of
these one-coordinate compression exits have already failed.

The remaining gain must use a **coupling** between source and
target-horizontal connector data, not another marginal coordinate.

This points back to the mixed identity
[
mu
=
rac{4Aq}{q^2-A^2}
-
rac{Delta V}{(w-y)Q_kappa(z,x)}
]
and the native re-pairing reciprocity for the literal antisymmetric kernel.

**Main scalar theorem remains OPEN.**
