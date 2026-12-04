# C4 / ℓ=2: curved transition Kummer invariant determines the native lambda ratio

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact algebraic bridge between the characteristic-zero curved-gap transition label and the native B09 one-chord lambda ratio.  For a fixed score increment (D), the ordinary gap defect (A) and the within-transition curved-label defect (C) determine the two ordinary gaps up to (O(1)); on a native prime (pmid D), they determine the transition lambda ratio up to inversion.

This links the two strongest labels currently available on the superwide C4
carrier:
`c4-l2-curved-label-superwide-refinement.md`
and
`c4-l2-b09-lambda-mu-crossratio.md`.

---

## 1. One physical transition

Let a transition consist of two oriented cubic chords
[
e_0=(x_0,y_0),
qquad
e_1=(x_1,y_1)
]
with exact score increment
[
oxed{
V_1-V_0=D,
}
	ag{1}
]
where
[
V_i=P(x_i)-P(y_i),
qquad
P(X)=X^3+kappa X.
]

Write
[
u=x_0-y_0,
qquad
v=x_1-y_1
]
for the ordinary gaps and
[
S_0=x_0+y_0,
qquad
S_1=x_1+y_1
]
for the ordinary centers.

Define the ordinary transition defect
[
oxed{
A=v-u
}
	ag{2}
]
and the curved-gap labels
[
L_0=uS_0^2,
qquad
L_1=vS_1^2.
]

Put
[
oxed{
C=L_1-L_0.
}
	ag{3}
]

---

## 2. Exact Kummer identity

For
[
g(z)=z^3+4kappa z,
]
the cubic chord identity is
[
4V_i=g(u_i)+3L_i.
]

Subtract the two instances:
[
4D
=
g(v)-g(u)+3C.
	ag{4}
]

Since
[
g(v)-g(u)
=
(v-u)(v^2+uv+u^2+4kappa),
]
and
[
v^2+uv+u^2
=
rac{3(u+v)^2+(v-u)^2}{4},
]
equation (4) becomes
[
16D
=
Aigl(3(u+v)^2+A^2+16kappaigr)
+
12C.
]

Therefore
[
oxed{
3A(u+v)^2
=
16D-12C-A^3-16kappa A.
}
	ag{5}
]

This identity is characteristic-zero and uses the actual physical gaps.

---

## 3. Fixed ((D,A,C)) has only two gap pairs

Assume
[
A
e0.
]

Equation (5) fixes
[
oxed{
m^2:=(u+v)^2
=
rac{
16D-12C-A^3-16kappa A
}{
3A
}.
}
	ag{6}
]

Since
[
u=rac{m-A}{2},
qquad
v=rac{m+A}{2},
]
the sign choice
[
mmapsto-m
]
is the only remaining ambiguity.

Hence
[
oxed{
(D,A,C)
Longrightarrow
O(1)
	ext{ ordinary gap pairs }(u,v).
}
	ag{7}
]

At
[
A=0
]
equation (4) gives
[
C=rac{4D}{3}.
]
This is a separate equal-gap transition branch and is already one of the
fixed ordinary-defect / derivative-boundary lanes.

Thus the generic residual may assume (A
e0).

---

## 4. Native same-score lambda ratio

Now work modulo a good native prime
[
pmid D.
]

The two chord scores are equal modulo (p):
[
V_1equiv V_0=:Spmod p.
]

For a chord with gap (j),
[
lambda=rac{Q}{j}
=
rac{S}{j^2},
]
on the nonzero-score/gap chart.

Therefore the transition ratio is
[
oxed{
Lambda
:=
rac{lambda(e_1)}{lambda(e_0)}
=
left(rac{u}{v}ight)^2.
}
	ag{8}
]

Using (6),
[
rac{u}{v}
=
rac{m-A}{m+A}.
]

Changing
[
mmapsto-m
]
sends this ratio to its reciprocal.  Consequently
[
oxed{
(D,A,C)
Longrightarrow
{Lambda,Lambda^{-1}}
	ext{ uniquely}.
}
	ag{9}
]

Thus the only ambiguity in the native lambda ratio is inversion.

---

## 5. A rational formula for the symmetrized lambda ratio

Let
[
z=rac{m^2}{A^2}.
]

For
[
ho=rac uv,
]
one has
[
z=rac{(ho+1)^2}{(ho-1)^2}.
]

Hence
[
ho+ho^{-1}
=
2,rac{z+1}{z-1},
]
and therefore
[
Lambda+Lambda^{-1}
=
ho^2+ho^{-2}
=
left(
2rac{z+1}{z-1}
ight)^2-2.
	ag{10}
]

Substituting (6) gives a fixed rational function
[
oxed{
Lambda+Lambda^{-1}
=
mathscr K_kappa(D;A,C)
}
	ag{11}
]
with explicitly polynomial numerator and denominator.

So the native transition lambda class modulo inversion is a
characteristic-zero rational image of the exact local labels ((A,C,D)).

---

## 6. Collision consequences

### Lambda collision

If
[
Lambda=1,
]
then
[
u^2=v^2.
]

Thus either
[
u=v
quad(A=0)
]
or
[
u=-v
quad(m=0).
]

These are exactly the equal/reversed-gap branches already isolated by the
derivative-boundary supplier and tangent ledgers.

### Prescribed lambda ratio

Fix
[
D, A, Lambda
]
with
[
Lambda
otin{0,1}.
]

Equation (8) fixes
[
u/v
]
up to two signs, while
[
v-u=A
]
then fixes
[
u,v
]
up to (O(1)).

Equation (4) subsequently fixes
[
C.
]

Hence the three labels
[
(A,Lambda,D)
]
and
[
(A,C,D)
]
are equivalent up to bounded algebraic ambiguity on the live chart.

---

## 7. Use on a C4 edge

For a hard-hard C4 rectangle, let
[
E,F
]
be the two opposite fixed-(D) transitions.

Each vertex has labels
[
(A_E,C_E,Lambda_E),
qquad
(A_F,C_F,Lambda_F).
]

The two-layer curved increments satisfy
[
ell^+-ell
=
C_F-C_E.
	ag{12}
]

Therefore the exact pair
[
(ell,ell^+)
]
controls the difference of the two Kummer invariants, while the B09
principal equation controls a projective cross ratio of the underlying
lambda values.

This is the first exact algebraic coupling between the curved-gap
superwide refinement and the B09 principal correspondence.

---

## 8. Updated inverse target

An unclosed superwide bin is already broad in

- companion scalar difference (t);
- nonzero curved increment (ell);
- local ordinary transition defects (A).

By (11), these labels also drive a broad family of native lambda ratios unless
the Kummer invariant
[
mathscr K_kappa(D;A,C)
]
is concentrated.

Thus the remaining principal B09 escape can be attacked in two equivalent
coordinate systems:

1. (lambda/mu) projective cross-ratio coordinates;
2. exact ((A,C)) Kummer coordinates plus the symmetric (mu)-kernel.

A bounded-degree concentration of
[
(A,C)
]
is already a supplied transition-curve lane; a broad family must therefore
make the B09 rank-one correspondence coexist with broad Kummer coordinates.

The next useful theorem is a joint incidence bound for that coexistence.

**Main scalar theorem remains OPEN.**
