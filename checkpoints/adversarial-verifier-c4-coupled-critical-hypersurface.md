# Adversarial verifier — the coupled-curl critical atlas is an \(O_P(n^{11})\) raw carrier

**Status:** proved exact characteristic-zero occupancy bound.

Continue from the coupled \(K_4\) curl recovery theorem and the verifier
repair of the \(\kappa\)-quantifier.

For one physical \(K_4\) atlas orient the six edges \(e=ij\) and write the
actual incidence-root pair on edge \(e\) as
\[
(x_e,y_e)\in A^2.
\]

Put
\[
J_e=y_e-x_e,
\qquad
Q_e=y_e^2-x_e^2.
\]

The coupled gradient Jacobian has one row per edge. Its two nonzero
coefficient types are
\[
A_e
=
4J_e(\kappa-3x_ey_e),
\qquad
B_e
=
6Q_e.
\tag{1}
\]

The row places \(A_e\) in the two endpoint columns of the ordinary
vertex-gradient block and \(B_e\) in the corresponding two columns of the
quadratic vertex-gradient block, with opposite incidence signs.

Let
\[
\boxed{
\mathfrak D_\kappa
(x_{01},y_{01},\ldots,x_{23},y_{23})
}
\tag{2}
\]
be this \(6\times6\) determinant.

## 1. \(\mathfrak D_\kappa\) is a fixed bounded-degree polynomial

Each \(A_e\) has root degree at most three and each \(B_e\) has root degree
two.

Every determinant monomial uses one entry from each of the six rows.

Therefore
\[
\boxed{
\deg\mathfrak D_\kappa\le18.
}
\tag{3}
\]

Its coefficients depend only on the fixed depressed cubic parameter
\(\kappa\).

No score positions, blocks, primes or synthetic variables are needed in
(2).

## 2. It is nonzero for every fixed \(\kappa\)

For \(\kappa\ne0\), scale the main \(\kappa=1\) nondegenerate fixture by
\[
X\mapsto\sqrt\kappa\,X.
\]
The coupled Jacobian changes only by invertible diagonal row/column scalings,
so its determinant remains nonzero.

For \(\kappa=0\), the verifier fixture
\[
(v_0,v_1,v_2,v_3)
=
(0,-1395,-4123,2728)
\]
with edge root pairs
\[
(4,-11),(3,-16),(-12,10),(12,-10),(-3,16),(-19,-2)
\]
has
\[
\det\mathcal J_0
=
26528795751659930910720\ne0.
\]

Hence for every fixed rational \(\kappa\),
\[
\boxed{
\mathfrak D_\kappa\not\equiv0.
}
\tag{4}
\]

## 3. Characteristic-zero Schwartz--Zippel

Let
\[
A\subset\mathbf Z,
\qquad
|A|=n.
\]

For any nonzero polynomial \(F\) of fixed degree \(D\) in \(m\) variables
over characteristic zero,
\[
\#\{a\in A^m:F(a)=0\}
\le
D\,n^{m-1}
\tag{5}
\]
up to the standard harmless induction constant.

Apply this directly to (2).

The number of ordered twelve-root edge atlases satisfying the coupled
critical equation is
\[
\boxed{
\#\{
(x_e,y_e)_{e\in E(K_4)}\in A^{12}:
\mathfrak D_\kappa=0
\}
\ll_P
n^{11}.
}
\tag{6}
\]

Endpoint-distinctness, the exact \(K_4\) score-gradient constraints, hidden
holes and matching-level conditions only reduce this set.

Thus (6) is a valid global upper for every physical critical atlas.

## 4. Interpretation

The coupled-curl theorem now has a completely explicit dichotomy on the raw
twelve-root level:

1. **generic atlas:** fixed physical score positions and six curl coordinates
   recover the twelve incidence roots with \(O_P(1)\) fibre;
2. **critical atlas:** the twelve roots lie on one fixed degree-\(\le18\)
   hypersurface, hence there are only \(O_P(n^{11})\) raw possibilities.

This is one full Cartesian root power below the unrestricted \(n^{12}\)
atlas ambient.

## 5. What is still missing

The private \(C_4\) target is much smaller than \(n^{11}\), so (6) is not a
standalone terminal.

To turn the raw \(n^{-1}\) cut into the required code saving one needs one
of:

- many **compatible** atlas lifts per bad scalar tetrahedron coming from the
  six broad rooted books;
- a short/effective-support theorem for the six curl coordinates on the
  generic branch;
- an additional independent root-level equation whose codimension with
  \(\mathfrak D_\kappa\) is proved rather than assumed;
- or the variable-horizontal cubic incidence input.

The six book cardinalities cannot simply be multiplied: the Singer
countermodels already show that marginally broad books need not be
simultaneously compatible inside one physical four-star.

## 6. Verifier rule

The coupled critical determinant is now safe to treat as a genuine
codimension-one **raw-root carrier**.

Do not:

- discard it merely as “generic measure zero”;
- count it as more than one \(n^{-1}\) without proving independent
  codimension;
- or multiply the \(n^{-1}\) raw saving by six marginal book sizes without a
  compatibility theorem.

No scalar-eighth closure is claimed.
