# C4 / ℓ=2: the exact-score Cayley kernel is an affine Kummer pencil in tangent-vector defect

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED exact projective normal form of the role-separated triangle phase. The nonprincipal square-root operator remains OPEN, but its phase is now an affine Kummer pencil rather than a general three-state cross-ratio.

Continue from
`c4-l2-role-separated-cayley-triangle-operator.md`.

For one physical chord state (e=(x,y)), write
[
J_e=y-x,qquad
Q_e=y^2-x^2,qquad
d_e=P(y)-P(x),
]
with
[
P(X)=X^3+kappa X.
]

The current Cayley label is a Möbius transform of the tangent slope
[
ho_e=rac{x+y}{kappa-3xy}.
]

This note identifies a two-dimensional tangent vector
[
T_e=(A_e,Q_e)
]
for which (ho_e=Q_e/A_e).  On an exact-score transition
[
d_f=d_e+d_g,
]
the Kummer cross-ratio is, up to diagonal row/column gauges, exactly
[
1+rac{[T_g,Lambda]}{[T_g,T_e]},
qquad
Lambda=T_f-T_e-T_g.
]

So the remaining operator is an affine Kummer pencil with a physical
two-vector defect (Lambda).

---

## 1. A polynomial tangent vector

Put
[
S_e=x+y=rac{Q_e}{J_e}.
]
The tangent denominator is
[
U_e=kappa-3xy.
]

Using
[
xy=rac{S_e^2-J_e^2}{4}
]
and
[
d_e
=
rac{J_e(3S_e^2+J_e^2+4kappa)}4,
]
one obtains
[
U_e
=
J_e^2+2kappa-rac{d_e}{J_e}.
	ag{1}
]

Define
[
oxed{
A_e:=J_eU_e
=
J_e^3+2kappa J_e-d_e.
}
	ag{2}
]

Then
[
oxed{
ho_e
=
rac{S_e}{U_e}
=
rac{Q_e}{A_e}.
}
	ag{3}
]

Thus the physical tangent direction is represented projectively by
[
oxed{
T_e=(A_e,Q_e)inmathbf A^2.
}
	ag{4}
]

The derivative-regular / nonzero tangent charts already retained in the
current branch are exactly the charts where this projective coordinate is
defined; the complementary singular lanes have been paid at fifth scale.

---

## 2. Tangent brackets are ordinary determinants

For two states (e,f), write
[
[T_e,T_f]
=
A_eQ_f-Q_eA_f.
	ag{5}
]

The tangent determinant from the Ceva factorization satisfies
[
D_{e,f}
=
(kappa-3x_ey_e)(x_f+y_f)
-(x_e+y_e)(kappa-3x_fy_f).
]

Using (U=A/J) and (S=Q/J),
[
oxed{
D_{e,f}
=
rac{[T_e,T_f]}{J_eJ_f}.
}
	ag{6}
]

Hence the already-paid zero-bracket lane is simply
[
[T_e,T_f]=0.
]

---

## 3. Remove the Cayley Möbius gauge

For (kappa
e0), the edge Cayley label is
[
Z_e=m(ho_e)
]
for one fixed Möbius map
[
m(r)=rac{1+kappa c r}{1-kappa c r},
qquad
c^2=-3/kappa.
]

For any three live slopes,
[
rac{m(ho_g)-m(ho_f)}
     {m(ho_g)-m(ho_e)}
=
rac{ho_g-ho_f}
     {ho_g-ho_e}
,
rac{1-kappa cho_e}
     {1-kappa cho_f}.
	ag{7}
]

The last factor depends only on the row state (e) and column state (f),
not on the companion (g).  For a multiplicative character it is therefore
a diagonal row/column gauge and does not change the operator norm.

Using (3)--(5),
[
rac{ho_g-ho_f}{ho_g-ho_e}
=
rac{[T_g,T_f]}{[T_g,T_e]}
,
rac{A_e}{A_f}.
	ag{8}
]
The second factor is another row/column gauge.

Consequently the role-separated Kummer kernel is unitarily/diagonally
gauge-equivalent, in absolute operator norm, to
[
oxed{
widetilde K_chi(e,f)
=
sum_{substack{g {m actual}\ d_g=d_f-d_e}}
chi!left(
rac{[T_g,T_f]}{[T_g,T_e]}
ight).
}
	ag{9}
]

The pure-cube reciprocal chart has the same projective determinant form after
using its corresponding affine projective coordinate; the nonzero-(kappa)
formula is the cleanest statement.

---

## 4. Exact-score additivity leaves one tangent-vector defect

On one transition
[
d_f=d_e+d_g
	ag{10}
]
define
[
oxed{
Lambda
=
T_f-T_e-T_g.
}
	ag{11}
]

Then bilinearity and alternation of the determinant give
[
[T_g,T_f]
=
[T_g,T_e+T_g+Lambda]
=
[T_g,T_e]+[T_g,Lambda].
]

Therefore
[
oxed{
rac{[T_g,T_f]}{[T_g,T_e]}
=
1+
rac{[T_g,Lambda]}{[T_g,T_e]}.
}
	ag{12}
]

So, after the harmless gauges,
[
oxed{
widetilde K_chi(e,f)
=
sum_{substack{g {m actual}\ d_g=d_f-d_e}}
chi!left(
1+
rac{[T_g,Lambda(e,f,g)]}
     {[T_g,T_e]}
ight).
}
	ag{13}
]

This is an **affine Kummer pencil**.

The pole divisor is
[
[T_g,T_e]=0,
]
exactly the tangent-collision geometry already isolated and globally paid in
the physical (C_4) count.

---

## 5. Relation to the raw local transition moments

The earlier local transition label is
[
H=J_f-J_e-J_g,
qquad
K=Q_f-Q_e-Q_g.
	ag{14}
]

The second coordinate of the tangent-vector defect is therefore exactly
[
oxed{
Lambda_Q=K.
}
	ag{15}
]

For the first coordinate, using (2) and (10),
[
Lambda_A
=
J_f^3-J_e^3-J_g^3
+
2kappa H.
	ag{16}
]

Writing
[
J_f=J_e+J_g+H,
]
this becomes
[
oxed{
Lambda_A
=
3J_eJ_g(J_e+J_g)
+
3H(J_e+J_g)^2
+
3H^2(J_e+J_g)
+
H^3
+
2kappa H.
}
	ag{17}
]

Hence
[
oxed{
Lambda
=
left(
Lambda_A, K
ight)
}
	ag{18}
]
is an explicit polynomial refinement of the already-proved
((H,K)) transition word.

No new untyped coordinate has been introduced.

---

## 6. Why this is useful for (TT^*)

For two source rows (e,e'), the (TT^*) phase from companions (g,g')
has the form
[
chi!left(
rac{[T_g,T_f]}{[T_g,T_e]}
rac{[T_{g'},T_{e'}]}{[T_{g'},T_f]}
ight),
]
with
[
d_{g'}-d_g=d_e-d_{e'}.
]

Equation (12) shows that each factor has one explicit simple Kummer pole
along a tangent bracket and one affine numerator controlled by the physical
defect (Lambda).

This is the correct shape for a finite-pole / inverse theorem:

- if many rows share the same pole or numerator component, the corresponding
  tangent collision / bounded-degree carrier should be paid;
- otherwise the nonprincipal character should exhibit cancellation.

The previous complete-field no-go does not apply to this formulation, because
the exact integer score constraint remains inside (13).

---

## 7. New precise operator target

The square-root theorem can now be stated as:

> **Sparse affine-Kummer theorem.**  
> On six fixed root-role classes, for every nonprincipal character at the
> root-scale split measuring prime,
> [
> left|
> (e,f)mapsto
> sum_{d_g=d_f-d_e}
> chi!left(
> 1+rac{[T_g,Lambda(e,f,g)]}{[T_g,T_e]}
> ight)
> ight|_{2	o2}
> ll M^{o(1)}n.
> ]

Fixed ((H,K)) transition menus are already paid by the preceding
label-resolved Schur theorem.  Therefore only a broad family of the explicit
defects (18) remains.

This phase is substantially more rigid than an arbitrary Cayley cross-ratio
and should be the starting point for any further (TT^*), Kummer-sheaf, or
characteristic-zero carrier analysis.

**Main scalar theorem remains OPEN.**
