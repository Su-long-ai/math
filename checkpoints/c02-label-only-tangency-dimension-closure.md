# C02 checkpoint — label-only tangency has no new two-dimensional fixed-output component

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED closure of C08's label-only tangency branch after the one-port identity/reflection carriers are removed. Scalar eighth remains OPEN only on score-coupled tangency and the separate broad terminal branches.

C08 factors true fixed-target relative-map rank drop into:

1. local one-port degeneration;
2. **label-only tangency**
   \[
   h_x\parallel h_y;
   \]
3. score-coupled tangency.

C02 then classifies every positive-dimensional fixed-relative-label
correspondence on one clean port: for fixed source anchors \(X,Y\), it is
either

- the trivial identity lane; or
- one explicit reflection lane.

The identity lane is excluded on the root-private live book, and the
reflection lane is paid in

- \`c02-double-reflection-fixed-translation-paid.md\`;
- \`c02-one-reflection-two-port-fibre-paid.md\`.

This checkpoint proves that, after those lanes are removed, **Branch 2
cannot have a new two-dimensional fixed-output component**.

The proof is purely algebraic dimension/fibre-product bookkeeping and uses
the one-port classification at exactly the place where it is strongest.

---

## 1. Fix the four relative label coordinates

Use center variables
\[
x=(X,j,k),
\qquad
y=(Y,\ell,m).
\]

Fix the two literal target chords and a prescribed four-label relative
output
\[
\delta_L=(H_L,R_L),
\qquad
\delta_R=(H_R,R_R).
\]

For the left port define
\[
W_L
=
\left\{
(X,j,Y,\ell):
F_Y^L(\ell)
=
\delta_L\cdot F_X^L(j)
\right\}.
\tag{1}
\]

For the right port define
\[
W_R
=
\left\{
(X,k,Y,m):
F_Y^R(m)
=
\delta_R\cdot F_X^R(k)
\right\}.
\tag{2}
\]

Each is a bounded-degree characteristic-zero algebraic correspondence.

Let the common anchor base be
\[
B=\mathbf A^2_{X,Y}.
\]

The full four-label fixed fibre is the fibre product
\[
\boxed{
W
=
W_L\times_B W_R.
}
\tag{3}
\]

Its points are exactly the center pairs with the prescribed left and right
relative labels, before fixing the exact score translation \(T\).

---

## 2. One clean port is finite over the anchor base

Consider one irreducible component
\[
Z_L\subset W_L
\]
which is not contained in a standard denominator/zero-phase chart.

Project to the source anchors:
\[
\pi_L:Z_L\to B,
\qquad
(X,j,Y,\ell)\mapsto(X,Y).
\]

Suppose the generic fibre of \(\pi_L\) were positive-dimensional.

Then for a generic fixed anchor pair \((X,Y)\), the one-port fixed-relative
label equations would have a positive-dimensional solution set in
\((j,\ell)\).

C02's exact one-port theorem says this is possible only on:

- the identity correspondence; or
- the explicit reflection correspondence.

After those paid/deleted components are removed, every remaining
irreducible component therefore has
\[
\boxed{
\dim \pi_L^{-1}(X,Y)=0
}
\tag{4}
\]
generically on its anchor image.

Hence
\[
\boxed{
\dim Z_L
=
\dim\overline{\pi_L(Z_L)}
\le2.
}
\tag{5}
\]

Moreover \(Z_L\) is generically finite over its anchor image.

The identical statement holds for every clean nonreflection component
\[
Z_R\subset W_R.
\]

---

## 3. Fibre product of the two clean port correspondences is at most two-dimensional

Take clean irreducible components
\[
Z_L\subset W_L,
\qquad
Z_R\subset W_R.
\]

Both maps
\[
Z_L\to B,
\qquad
Z_R\to B
\]
are generically finite onto their images.

Therefore every irreducible component of
\[
Z_L\times_B Z_R
\]
has dimension at most the dimension of the intersection of the two anchor
images, hence
\[
\boxed{
\dim(Z_L\times_B Z_R)\le2.
}
\tag{6}
\]

The worst case is when both anchor images are dense in \(B\), in which case
the four-label fibre has dimension exactly two generically.

If either one-port component lives over a one-dimensional anchor image, the
fibre product is even smaller.

Thus, after identity/reflection lanes are removed,
\[
\boxed{
\dim W_{\rm clean}\le2.
}
\tag{7}
\]

---

## 4. Label-only rank drop is confined to the singular locus of the two-dimensional fibre

Let
\[
\mathcal L:
\mathbf A^6\to\mathbf A^4
\]
be the four relative-label map.

A point of the prescribed four-label fibre \(W\) lies on C08's label-only
tangency branch exactly when the four-label Jacobian has rank at most three:
\[
\boxed{
\operatorname{rank}d\mathcal L\le3.
}
\tag{8}
\]

Now let
\[
Z\subset W_{\rm clean}
\]
be a reduced irreducible component of dimension two.

At every smooth point of \(Z\),
\[
\dim T_zZ=2.
\]
Since \(Z\) is a fibre of four scalar label equations in a six-dimensional
source,
\[
\dim T_zZ
\ge
6-\operatorname{rank}d\mathcal L_z.
\]

Therefore at a smooth point,
\[
2
\ge
6-\operatorname{rank}d\mathcal L_z,
\]
so
\[
\operatorname{rank}d\mathcal L_z\ge4.
\]

The label map has only four rows, hence
\[
\boxed{
\operatorname{rank}d\mathcal L_z=4
}
\tag{9}
\]
at every smooth point of every two-dimensional clean component.

Consequently the label-only tangency locus (8) is contained in the singular
locus of \(Z\).

Over characteristic zero, a reduced irreducible two-dimensional variety has
a proper singular locus. Thus
\[
\boxed{
\dim
\left(
Z\cap\{\operatorname{rank}d\mathcal L\le3\}
\right)
\le1.
}
\tag{10}
\]

The same conclusion is automatic on components of dimension \(<2\).

Hence the clean label-only tangency locus inside one fixed four-label cell
has dimension at most one.

---

## 5. Fixing the exact translation cannot create a larger component

The full CP90/C08 relative output also fixes
\[
T_*=C(y)-C(x).
\]

Intersecting (10) with
\[
T=T_*
\]
can only decrease dimension.

Therefore every clean fixed-output label-only tangency component satisfies
\[
\boxed{
\dim Z_{\rm label\ tangency}\le1.
}
\tag{11}
\]

There is **no** two-dimensional endpoint-projection carrier in Branch A
after the one-port identity/reflection lanes are removed.

---

## 6. Physical payment

C08's existing endpoint routing already pays every fixed-output component
with:

- constant endpoint projection, by the uniform exact-score fibre;
- one-dimensional power-rich endpoint projection, by the integrated
  terminal-curve / cross-prime theorem.

Equation (11) puts the entire clean label-only tangency branch in exactly
this paid range.

If a one-dimensional component has both endpoint projections constant,
it is even smaller and is paid by the first bullet.

Thus:
\[
\boxed{
\text{C08 Branch A: }h_x\parallel h_y
\text{ is fully paid on the live nonreflection chart.}
}
\tag{12}
\]

---

## 7. Why reflection was the only possible dimension escape

The argument identifies precisely why the reflection theorem mattered.

A four-label fibre can exceed the generic two-dimensional size only if one
of the one-port correspondences has a positive-dimensional fibre after
fixing the anchor pair.

C02 proves that this happens only on identity/reflection.

So the reflection carrier is not merely one example of label tangency; it is
the **only algebraic mechanism capable of raising the one-port fibre
dimension enough to support a two-dimensional label-only rank-drop
component**.

Those components are already paid.

---

## 8. Updated fixed-target rank-drop P0

After the current C02/C08 chain:

- standard denominator/zero-phase charts: separately routed;
- complete-port identity/diagonal: excluded by root privacy;
- one-port reflection on either shore: paid;
- label-only tangency \(h_x\parallel h_y\): paid by this checkpoint.

Therefore the only genuinely new fully immersive fixed-target rank-drop
branch is C08 Branch B:
\[
\boxed{
\alpha_x-\alpha_y
\in
\operatorname{span}\{h_x,h_y\}.
}
\tag{13}
\]

The next calculation should classify **score-coupled tangency** components
with two-dimensional endpoint projection.  All lower-dimensional
projections are already paid.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
