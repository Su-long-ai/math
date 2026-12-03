# C01 checkpoint — CP90 Branch B is a constant score cocycle on the label-overlap surface

**Status: PROVED exact geometric retyping and characteristic-zero correspondence split. Scalar eighth remains OPEN only on the genuinely homologically-trivial higher-genus / finite-field-only Branch-B surface after the known row-isogeny lanes are removed.**

C08's live rank-drop split is

\[
\text{A. }h_x\parallel h_y
\]

or

\[
\text{B. }\alpha_x-\alpha_y\in\operatorname{span}(h_x,h_y).
\]

Branch A is now closed on the live two-port chart.

This checkpoint identifies Branch B intrinsically.

Let

\[
L:V_h\dashrightarrow \mathbf A^4
\]

be the four-coordinate physical two-port label map on the fixed exact
nonzero center level \(h\), and let

\[
C:V_h\dashrightarrow \mathbf A^1
\]

be the literal exact upper pair score

\[
C(r)=P(X-j_1)+P(X-j_2).
\]

Fix one relative label translation

\[
\delta\in\mathbf G_a\times\mathbf G_m\times
\mathbf G_a\times\mathbf G_m.
\]

On the live immersion chart, the label-overlap relation

\[
\mathcal Z_\delta
=
\{(x,y):L(y)=\delta\cdot L(x)\}
\]

has the expected local dimension two.

Then C08 Branch B is **exactly** the statement

\[
\boxed{
d\bigl(C(y)-C(x)\bigr)
\big|_{T\mathcal Z_\delta}
=0.
}
\tag{1}
\]

Hence on every irreducible two-dimensional Branch-B component in
characteristic zero,

\[
\boxed{
C(y)-C(x)\equiv T_0
}
\tag{2}
\]

for one literal constant \(T_0\).

So Branch B is not an unexplained determinant-zero set.  It is a translated
label-overlap surface on which the exact score difference is a constant
cocycle.

If \(C(x)\) itself is constant on such a component, the uniform exact
pair-score fibre already pays it.  Therefore every unpaid two-dimensional
component must have

\[
C(x)
\]

nonconstant.

For a generic exact score \(S\), slicing by

\[
C(x)=S
\]

then gives a bounded-degree one-dimensional exact correspondence

\[
\boxed{
\Gamma_S
\subset
\mathcal C_S\times\mathcal C_{S+T_0},
}
\tag{3}
\]

where

\[
\mathcal C_\Lambda:
P(u)+P(v)=\Lambda
\]

is the exact pair-score row carried by the two selected center endpoints.

Thus the residual Branch B is a **one-parameter family of exact row
correspondences at one fixed literal row translation \(T_0\)**.

This makes the existing C02 genus/isogeny ledger directly applicable.

---

## 1. Branch B equals vanishing of the score cocycle differential

Work locally in the four ambient label coordinates.

The physical label image

\[
M=L(V_h)\subset\mathbf A^4
\]

is a hypersurface on the live immersion chart.

At a label point \(L(x)\), let

\[
h_x
\]

be its nonzero hypersurface normal.

The exact score \(C\) becomes a rational function on \(M\).
Choose any ambient covector representative

\[
\alpha_x
\]

whose restriction to \(T_{L(x)}M\) is \(dC_x\).

The choice is only defined modulo \(h_x\), exactly as in C08's
port-separated normal-plane formula.

Fix a relative label translation \(\delta\).
At a point \((x,y)\in\mathcal Z_\delta\), the tangent label increment
\(\xi\) must lie in

\[
T_{L(x)}M
\cap
T_{L(y)}M
\]

after translating the second tangent space back by \(\delta\).

The score-difference differential on such a tangent vector is

\[
d(C(y)-C(x))(\xi)
=
(\alpha_y-\alpha_x)(\xi).
\tag{4}
\]

The annihilator of the tangent intersection is

\[
\operatorname{span}(h_x,h_y)
\]

when the two normals are independent; the proportional-normal case is
exactly Branch A.

Therefore, off Branch A,

\[
d(C(y)-C(x))|_{T\mathcal Z_\delta}=0
\]

if and only if

\[
\boxed{
\alpha_x-\alpha_y
\in
\operatorname{span}(h_x,h_y).
}
\tag{5}
\]

This is precisely C08 Branch B.

---

## 2. On a two-dimensional component the score difference is constant

Let

\[
Z\subset\mathcal Z_\delta
\]

be an irreducible two-dimensional Branch-B component.

In characteristic zero, (1) says the rational function

\[
T_Z=C(y)-C(x)
\]

has zero Kähler differential in the function field \(\mathbf Q(Z)\).
Hence

\[
\boxed{
T_Z\in\overline{\mathbf Q}
}
\]

is constant.

For the literal physical branch the constant is the already-fixed exact
translation

\[
T_0.
\]

For reduction modulo a canonical growing prime, the same conclusion holds
for every bounded-degree characteristic-zero lift.  A purely finite-field
component with no such lift remains explicitly separate; no modular
differential is silently promoted to an exact identity.

---

## 3. Constant absolute score is already paid

Suppose

\[
C(x)\equiv S_0
\]

on \(Z\).

Then also

\[
C(y)\equiv S_0+T_0.
\]

The integrated uniform exact pair-score theorem gives, at the fixed exact
nonzero center level,

\[
\#\{x:C(x)=S_0\}\le M^{o(1)},
\]

and the same for \(y\).

Hence the physical pair multiplicity on a fixed-\(S_0\) Branch-B component
is only

\[
M^{o(1)}.
\]

Therefore every power-rich two-dimensional component must have \(C(x)\)
nonconstant.

---

## 4. Slice by the absolute exact score

Assume now that \(C(x)\) is nonconstant on \(Z\).

For generic \(S\), the fibre

\[
Z_S
=
Z\cap\{C(x)=S\}
\]

is one-dimensional.

Since \(C(y)=C(x)+T_0\),

\[
C(y)=S+T_0
\]

on the same fibre.

Write the two selected center endpoints as

\[
u=X-j_1,\qquad v=X-j_2
\]

for \(x\), and

\[
u'=Y-k_1,\qquad v'=Y-k_2
\]

for \(y\).

By definition,

\[
P(u)+P(v)=S,
\]

\[
P(u')+P(v')=S+T_0.
\]

Thus the endpoint projection of \(Z_S\) lies in

\[
\boxed{
\mathcal C_S\times\mathcal C_{S+T_0}.
}
\tag{6}
\]

All defining equations have degree bounded only in terms of the fixed
cubic and the fixed finite role choice.  Therefore every irreducible image
component

\[
\Gamma_S
\]

has uniformly bounded bidegree.

If one endpoint-row projection is constant, that slice is a rooted/fixed
pair-endpoint lane and belongs to the existing low-dimensional ledger.
The only genuine row-correspondence branch has both projections nonconstant.

---

## 5. Genus-zero slices cannot dominate two smooth pair-score rows

After the standard singular-row cleanup, both

\[
\mathcal C_S,\qquad \mathcal C_{S+T_0}
\]

are smooth genus-one curves.

Let

\[
\widetilde\Gamma_S
\]

be the normalization of a generic correspondence component with both
projections nonconstant.

A genus-zero curve admits no nonconstant morphism to a genus-one curve.

Therefore

\[
\boxed{
g(\widetilde\Gamma_S)\ge1.
}
\tag{7}
\]

So the Branch-B family has only two geometric slice types:

1. genus one;
2. genus at least two.

---

## 6. Genus-one slice gives a genuine row isogeny

If

\[
g(\widetilde\Gamma_S)=1,
\]

both nonconstant projections

\[
\widetilde\Gamma_S\to\mathcal C_S,
\qquad
\widetilde\Gamma_S\to\mathcal C_{S+T_0}
\]

are morphisms between genus-one curves.

After choosing origins on the Jacobians, each is translation composed with
an isogeny.  Hence

\[
\boxed{
J(\mathcal C_S)
\sim
J(\mathcal C_{S+T_0})
}
\tag{8}
\]

with degree bounded in terms of the uniformly bounded projection degrees.

This is exactly the row-isogeny lane already isolated by C02.

For the non-pure cubic, bounded-degree row-isogeny sectors are on the
integrated baseline ledger.

For the pure cubic, every **Q-defined** characteristic-zero genus-one
correspondence at fixed nonzero literal translation is paid by the exact
CM-twist / divisor theorem.

Thus no new Q-defined genus-one Branch-B carrier survives.

---

## 7. Function-field version: a Q-defined genus-one family cannot persist for nonzero translation

There is a useful stronger formulation.

Suppose a Q-defined two-dimensional Branch-B component had genus-one generic
slice and induced a nonzero Jacobian correspondence over the function field

\[
K=\mathbf Q(S).
\]

Then the two generic pair-score elliptic curves

\[
E_S,\qquad E_{S+T_0}
\]

would be \(K\)-isogenous.

For the depressed non-pure cubic, the row discriminant is, up to a fixed
nonzero scalar,

\[
\Delta(S)
=
S^2(16\kappa^3+27S^2).
\tag{9}
\]

So the finite bad-reduction support is

\[
\{0,\rho,-\rho\},
\qquad
27\rho^2=-16\kappa^3.
\]

For the shifted row it is

\[
\{-T_0,-T_0+\rho,-T_0-\rho\}.
\]

An isogeny over the characteristic-zero function field preserves good
reduction at finite places.  The two finite bad-place sets would therefore
have to agree.

A finite nonempty subset of a characteristic-zero additive line cannot be
invariant under a nonzero translation.  Hence

\[
\boxed{
T_0\ne0
\Longrightarrow
E_S\not\sim_K E_{S+T_0}.
}
\tag{10}
\]

For the pure cubic, the only finite bad place is \(S=0\), while the shifted
family has \(S=-T_0\); the same rational-function-field conclusion holds.
This is consistent with the separate CM-twist theorem: geometric
isomorphism after adjoining roots is not a Q(S)-isogeny.

Thus a Q-defined genus-one Branch-B **family** is impossible for nonzero
literal translation, even before counting individual exact scores.

---

## 8. Exact remaining Branch-B object

After Sections 3--7, a genuinely new two-dimensional Branch-B carrier must
be one of:

### A. Q-defined higher-genus zero-correspondence family

For generic \(S\),

\[
g(\widetilde\Gamma_S)\ge2,
\]

and the induced correspondence on the two row Jacobians is homologically
trivial / does not produce a nonzero isogeny.

This is not paid merely by the existing row-isogeny theorem.

### B. finite-field-only rank-drop surface

The modular Branch-B component does not lift to one bounded-degree
characteristic-zero surface carrying the physical family.

This is a modular-to-exact lifting obstruction, not a new local Jacobian
problem.

These are the only new Branch-B lanes after the current ledgers.

---

## 9. Why Bombieri–Pila alone does not finish the moving surface

For one fixed \(S\), a genus-at-least-two exact curve is uniformly sparse by
the integrated Bombieri–Pila payment.

But the two-dimensional Branch-B component may supply **many different**
curves

\[
\Gamma_S,
\]

one for each broad exact score \(S\).

The uniform exact-score theorem already says each individual \(S\)-slice
contains only \(M^{o(1)}\) physical center states; a power family can spread
over polynomially many distinct \(S\)'s.

Therefore the remaining task is not point-counting one slice.

It is to rule out, classify, or exploit the **moving higher-genus
correspondence surface** over the score parameter.

---

## 10. Updated successor

Do not compute another generic CP90 Jacobian.

For Branch B, the exact target is now:

> classify a bounded-degree surface over the absolute score \(S\) whose
> generic fibre is a genus-\(\ge2\), homologically-trivial correspondence
> \[
> \Gamma_S\subset\mathcal C_S\times\mathcal C_{S+T_0}
> \]
> induced by one fixed physical label translation.

Accept either:

1. show such a surface cannot exist on the live one-port formulas except the
   known pole/alignment/isogeny families;
2. show it forces a bounded menu of \(S\)-values;
3. produce an explicit parameterization / genuine unresolved irreducible
   surface;
4. show a modular rank-drop family fails to lift to characteristic zero and
   route it through the existing two-prime CRT lifting ledger.

No global STATUS.md / HANDOFF.md edit is made.
