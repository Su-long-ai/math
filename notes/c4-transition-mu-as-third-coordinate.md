# C4 / transition code: the B09 symmetric factor (mu) is a genuine third local coordinate

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED. On the generic fixed-((D,A,C)) transition conic, the B09 symmetric factor (mu) is a nonconstant rational function. Hence fixing ((D,A,C,mu)) gives only (O_P(1)) physical transition states. Equivalently, away from the equal-gap lane, (mu) can replace the raw quadratic defect (B) as the third local coordinate completing the curved Kummer code.

This strengthens
`c4-transition-abc-curved-finite-code.md`
and
`c4-l2-b09-lambda-mu-crossratio.md`.

---

## 1. Fix the Kummer part of one transition

Use the notation of the transition code.

The two chord gaps are
[
u=x_0-y_0,qquad
v=x_1-y_1,
]
and their centers are
[
S=x_0+y_0,qquad
T=x_1+y_1.
]

Fix
[
D,qquad A=v-u,qquad C=vT^2-uS^2.
]

On
[
A
e0,
]
the Kummer identity
[
3A(u+v)^2
=
16D-12C-A^3-16kappa A
]
leaves only (O(1)) possibilities for
[
(u,v).
]

Fix one such gap pair.

The remaining centers lie on the conic
[
oxed{
vT^2-uS^2=C.
}
	ag{1}
]

This is one-dimensional on the live nonzero-gap chart.

---

## 2. The B09 switched factor on this conic

For chord states
[
c=(x_0,y_0),qquad
d=(x_1,y_1),
]
the exact B09 symmetric factor is
[
mu(c,d)
=
rac{
(z-x)Q(w,y)-(w-y)Q(z,x)
}{
(z-x)Q(z,x)
},
]
with
[
(x,y)=left(rac{S+u}{2},rac{S-u}{2}ight),
qquad
(z,w)=left(rac{T+v}{2},rac{T-v}{2}ight).
]

After substitution, (mu) is a bounded-degree rational function in
[
S,T
]
with coefficients depending only on
[
u,v,kappa.
]

We show that its restriction to (1) is not constant whenever
[
u
e v.
]

---

## 3. Two different values at the two points at infinity

Homogenize the conic (1).  Its two points at infinity satisfy
[
vT^2-uS^2=0.
]

Write
[
T=ho S,
qquad
vho^2=u.
]

The degree-two homogeneous parts of the numerator and denominator of
(mu) give the limit
[
oxed{
mu_infty(ho)
=
rac{
4(v-u)
}{
u+v+2vho
}.
}
	ag{2}
]

The two branches are
[
ho_pm=pmsqrt{u/v}.
]

Hence
[
mu_infty(ho_+)

e
mu_infty(ho_-)
]
whenever
[
u
e v
]
and the live denominators are nonzero.

Indeed equality would force
[
4vsqrt{u/v}=0,
]
excluded by the nonzero-gap chart.

Therefore
[
oxed{
mu|_{,vT^2-uS^2=C}
	ext{ is nonconstant for }A=v-u
e0.
}
	ag{3}
]

The only generic failure is the equal-gap lane
[
A=0,
]
already isolated in the derivative-boundary ledger.

---

## 4. Fixed (mu) cuts the center conic to (O(1))

Since (mu) is a nonconstant rational function of bounded degree on the
conic (1), for every prescribed value
[
mu=mu_0
]
away from its finitely many poles, the intersection
[
{vT^2-uS^2=C}
cap
{mu=mu_0}
]
has
[
O_P(1)
]
points over the algebraic closure.

Thus
[
oxed{
(D,A,C,mu)
Longrightarrow
O_P(1)
	ext{ center pairs }(S,T).
}
	ag{4}
]

Together with the already bounded gap choices,
[
oxed{
(D,A,C,mu)
Longrightarrow
O_P(1)
	ext{ full four-root transition states.}
}
	ag{5}
]

This is an algebraic finite-fibre statement, stronger than a divisor-scale
integer bound.

---

## 5. (mu) and (B) are interchangeable completion coordinates

The previous transition-code theorem proved
[
(D,A,B,C)
Longrightarrow
O_P(1)
	ext{ transition states}.
]

The present theorem gives
[
(D,A,C,mu)
Longrightarrow
O_P(1)
	ext{ transition states}.
]

Therefore, on the live generic chart,
[
oxed{
B
quad	ext{and}quad
mu
}
]
are two bounded-degree choices for the **same final local degree of
freedom** after the Kummer data ((D,A,C)) are fixed.

More precisely, eliminating the roots yields a nonzero bounded-degree
polynomial relation
[
oxed{
mathcal M_kappa(D,A,B,C,mu)=0
}
	ag{6}
]
whose fibres in either (B) or (mu) are uniformly bounded outside the
standard exceptional charts.

No explicit closed form for (mathcal M_kappa) is required for the fibre
statement.

---

## 6. Consequence for the B09 principal escape

The B09 antisymmetric kernel factors as
[
arphi(c,d)
=
rac{
j_cj_d(lambda(d)-lambda(c))
}{
mu(c,d)
}.
]

The Kummer bridge already shows that
[
(D,A,C)
]
determines the native lambda ratio up to inversion.

The present theorem shows that the remaining symmetric factor
[
mu
]
is exactly the final absolute-center coordinate.

Thus the B09 principal equation is no longer an opaque relation on root
pairs.  On the generic lane it is a bounded-degree relation among four
transition codes
[
(D,A,C,mu).
]

All decomposable gap/lambda information lives in ((A,C));
all remaining nonseparable information is one scalar (mu) per side.

---

## 7. A sharper interpretation of the dimension-two modular escape

A fixed-(D) transition is three-dimensional algebraically.

The coordinates
[
(A,C,mu)
]
are generically finite by (5), so they give genuine local coordinates on the
transition variety.

Therefore a dimension-two B09 rank-one escape surface
[
Sigma_p
]
cannot hide in an unresolved root fibre: in the generic chart it is a
bounded-degree surface
[
oxed{
F_p(A,C,mu)=0
}
	ag{7}
]
in these true transition coordinates.

The remaining arithmetic problem is precisely to control physical integer
points on such modular surfaces while

- (A) is broad by the strong ordinary-defect theorem;
- (C) is broad through the curved-curl refinement;
- (mu) participates in the principal cross-ratio relation.

This is now a three-coordinate modular/incidence problem with no missing
physical coordinate.

---

## 8. Highest-value successor

Intersect the two crossed principal escape surfaces carried by one hollow C4
in the genuine coordinates
[
(A,C,mu).
]

Because the two root-disjoint ladder pairings use different transition
directions but the same twelve roots, their two surfaces are not arbitrary.

A successful intersection theorem only needs to show one of:

1. the intersection projects to a bounded-degree curve in ((A,C)), paid by
   the broad-label / fixed-curved-curl cuts;
2. the two (mu)-coordinates become algebraically dependent, giving a
   characteristic-zero carrier;
3. the modular dimension drops, restoring the (O(n)) two-reference
   codegree.

This is the current generic-principal residual.

**Main scalar theorem remains OPEN.**
