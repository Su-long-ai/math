# C02 checkpoint — every nonexceptional cubic pair-score row is elliptic, so rational-parametric strip extremizers are impossible

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED geometric classification of the true pair-score rows. Scalar eighth remains OPEN.

The current companion-aware frontier has reached the point where purely
q-modular label geometry is known to be insufficient.  The remaining
strictness has to use the actual cubic pair-score structure.

After the standard affine depression, one same-sign pair lies on
\[
\mathcal C_\Lambda:
\qquad
X^3+Y^3+\kappa(X+Y)=\Lambda.
\tag{1}
\]

This checkpoint records the exact geometry of (1).

There are at most three algebraic values of \(\Lambda\) for which
\(\mathcal C_\Lambda\) is singular:
\[
\boxed{\Lambda=0}
\tag{2}
\]
and
\[
\boxed{27\Lambda^2+16\kappa^3=0.}
\tag{3}
\]

For every other row, the projective closure of (1) is a smooth plane cubic,
hence a genus-one curve.

Consequently:

\[
\boxed{
\text{on every nonexceptional pair-score row,
there is no nonconstant rational or polynomial parametrization.}
}
\tag{4}
\]

In particular every A08-type rational one-parameter matching mechanism,
not merely an affine line, is excluded from a live nonexceptional fixed
p-score row.

This strengthens
\`c02-inert-affine-pair-line-exceptional-row.md\`.

For a synchronized heavy strip whose two original p-score rows are both
nonexceptional, any low-complexity algebraic carrier that contains a
power-size family of upper or lower pair states must therefore be genuinely
elliptic (or contain the whole elliptic row after reduction).  A rational
curve cannot be the hidden extremizer.

This does not close the strip: an arbitrary subset of the elliptic row can
still have \(K\asymp p\) points.  The point is to identify the first genuine
cubic-specific carrier class.  The remaining arithmetic inverse is now
elliptic / exact-lift, not rational-parametric.

---

## 1. Projective closure

Homogenize (1):
\[
F(X,Y,Z)
=
X^3+Y^3+\kappa(X+Y)Z^2-\Lambda Z^3.
\tag{5}
\]

At infinity \(Z=0\),
\[
F=X^3+Y^3.
\]

A singular point at infinity would satisfy
\[
F_X=3X^2=0,\qquad
F_Y=3Y^2=0,
\]
hence \(X=Y=0\), impossible in projective space.

So every singular point is affine.

---

## 2. Affine singularity equations

Set \(Z=1\).  A singular point satisfies
\[
3X^2+\kappa=0,
\qquad
3Y^2+\kappa=0,
\tag{6}
\]
and
\[
X^3+Y^3+\kappa(X+Y)=\Lambda.
\tag{7}
\]

Equation (6) gives
\[
Y=\pm X
\]
over the algebraic closure.

### Branch A: \(Y=-X\)

Then the left side of (7) is identically zero, so
\[
\boxed{\Lambda=0.}
\tag{8}
\]

Conversely, over the algebraic closure one may choose
\[
X^2=-\kappa/3,
\qquad
Y=-X,
\]
so \(\Lambda=0\) is singular.

Indeed
\[
X^3+Y^3+\kappa(X+Y)
=
(X+Y)
\bigl(X^2-XY+Y^2+\kappa\bigr),
\tag{9}
\]
so the zero row contains the anti-diagonal component explicitly.

### Branch B: \(Y=X\)

Equation (6) gives
\[
\kappa=-3X^2.
\]
Equation (7) then gives
\[
\Lambda
=
2X^3+2\kappa X
=
-4X^3.
\]
Eliminating \(X\),
\[
\boxed{
27\Lambda^2+16\kappa^3=0.
}
\tag{10}
\]

For fixed \(\kappa\), equation (10) gives at most two values of
\(\Lambda\).

Together with (8), there are at most three singular rows.

---

## 3. Every other row has genus one

For
\[
\Lambda\ne0,
\qquad
27\Lambda^2+16\kappa^3\ne0,
\tag{11}
\]
the projective cubic (5) is smooth.

A smooth plane cubic has genus
\[
g=\frac{(3-1)(3-2)}2=1.
\tag{12}
\]

Therefore
\[
\boxed{
\mathcal C_\Lambda
\text{ is a smooth projective genus-one curve.}
}
\tag{13}
\]

In particular it is absolutely irreducible.

---

## 4. No rational one-parameter family

Suppose there were nonconstant rational functions
\[
X(t),Y(t)\in \overline{k}(t)
\]
satisfying
\[
X(t)^3+Y(t)^3+\kappa(X(t)+Y(t))=\Lambda
\tag{14}
\]
on a smooth row.

They define a nonconstant rational map
\[
\mathbf P^1\dashrightarrow\mathcal C_\Lambda.
\]

Because \(\mathcal C_\Lambda\) is proper and \(\mathbf P^1\) is smooth, the
map extends across its finitely many indeterminacy points to a morphism
\[
\mathbf P^1\to\mathcal C_\Lambda.
\]

A nonconstant morphism from genus zero to genus one is impossible by
Riemann--Hurwitz:
\[
-2
=
d(2g(\mathcal C_\Lambda)-2)+R
=
R\ge0.
\]

Hence the map must be constant.

Thus:
\[
\boxed{
X(t),Y(t)\text{ satisfying (14) are constant}
}
\tag{15}
\]
on every nonexceptional row.

Polynomial parametrizations are a fortiori impossible.

---

## 5. Consequence for synchronized heavy strips

A canonical heavy strip has two fixed original p-score rows.  After
depression they are two curves
\[
\mathcal C_{\Lambda_+},
\qquad
\mathcal C_{\Lambda_-}.
\]

Outside the finite singular-row ledger, both are genus-one curves.

Therefore no power-size strip family can be explained by a fixed rational
one-parameter pair-state formula
\[
r\longmapsto
(U_r,V_r)
\]
whose upper or lower pair projection is nonconstant.

This excludes, in one statement:

- affine taxicab lines;
- polynomially parametrized pair matchings;
- Möbius/rational reparametrized pair curves;
- every rational curve carrier wholly contained in one live pair-score row.

The first possible one-dimensional algebraic carrier is the elliptic
pair-score row itself (or another curve mapping nontrivially to it from
positive genus).

That is exactly the kind of genuine arithmetic carrier for which the
cross-prime / simultaneous-reduction machinery is relevant.

---

## 6. Bézout corollary for external low-degree carriers

Let
\[
\Gamma\subset\mathbf P^2
\]
be any plane curve of fixed degree \(d\) over the residue field, and assume
\(\Gamma\) does not contain \(\mathcal C_\Lambda\) as a component.

Then Bézout gives
\[
\boxed{
|\Gamma\cap\mathcal C_\Lambda|
\le 3d
}
\tag{16}
\]
over the algebraic closure, counted with multiplicity.

Thus a bounded-degree characteristic-zero carrier whose reduction captures
more than \(3d\) upper pair states in one nonexceptional row must reduce
with the entire elliptic score row as a component.

This is the precise interface to the existing cross-prime carrier payment:
a rich low-degree carrier cannot merely graze a live score row at many
unrelated points.

---

## 7. Scope

This theorem does **not** bound the number of physical root-set points on
one elliptic row.  There may be \(O(p)\) such residue points.

It also does not by itself improve the fixed-\(\tau\) word-level collision
energy.

Its role is structural:

\[
\boxed{
\text{the remaining exact-lift extremizer, if algebraic, is elliptic or
higher-genus; the rational-parametric obstruction is finished.}
}
\]

So further C02 work should use:

- exact integer translations on these elliptic pair-score rows;
- simultaneous reductions / isogeny data already available on main;
- or a whole-book stability theorem that forces a paid elliptic carrier.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
