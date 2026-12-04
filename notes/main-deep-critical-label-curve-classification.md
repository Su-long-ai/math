# Deep fixed-outer critical components map to label curves: point, zero-slice coset, or relative-Sidon

**Status: PROVED structural classification of the all-deep fixed-outer branch. Scalar eighth remains OPEN.**

Continue from
\`notes/main-fixed-outer-fold-critical-bessel.md\`.

The only local center obstruction left there is

\[
\mathcal D_{\rm deep}
=
\{F=G_1=G_2=G_3=0\},
\]

where \(F=0\) is the fixed-outer Jacobian critical divisor and the \(G_j\)
detect whether the one-dimensional kernel crosses that divisor.

This note identifies what happens if an **entire irreducible divisor
component** remains deep.

Let

\[
Y\subset\{F=0\}
\]

be an irreducible live two-dimensional component on which the ambient center
map

\[
\Phi=(C,Z,Q)
\]

has generic rank two and whose kernel is generically tangent to \(Y\).

Then

\[
\boxed{
\dim\overline{\Phi(Y)}\le1.
}
\]

So an all-deep divisor is necessarily contracted to a bounded-degree curve
(or a point) in the already-legal joint label space.

After projecting to the physical additive--Mellin half-label

\[
(Z,Q)\in\mathbf G_a\times\mathbf G_m,
\]

every irreducible curve image has a sharp algebraic dichotomy:

1. it is a translate of one of the two coordinate one-dimensional
   algebraic subgroups, hence
   \[
   Z=Z_0
   \quad\text{or}\quad
   Q=Q_0;
   \]
2. otherwise every finite subset of the curve is relative-Sidon:
   \[
   E(S)\ll_P |S|^2.
   \]

Thus the deep critical branch has only three label geometries:

\[
\boxed{
\text{one label point}
\quad\text{or}\quad
\text{one zero-slice coset}
\quad\text{or}\quad
\text{a bounded-degree relative-Sidon curve}.
}
\]

The point case is automatically small on the broad-label branch by the
existing anti-concentration.  The coset cases are exactly the two
principal/zero-frequency obstructions already isolated by the
double-nontrivial verifier.  The noncoset case is not a hidden high-energy
exception: it is deterministically at Sidon scale.

This does not yet close the noncoset curve sector; the Sidon scale is known
to be normalization-sharp.  It does, however, remove arbitrary deep
two-dimensional label geometry from the fixed-outer residual.

---

## 1. Rank of the restriction to an all-deep divisor

Let \(y\) be a generic smooth point of \(Y\).

By assumption,

\[
\rank D\Phi_y=2,
\]

so

\[
\dim\ker D\Phi_y=1.
\]

Since the component is all-deep, its kernel direction is tangent to \(Y\):

\[
\ker D\Phi_y
\subset
T_yY.
\tag{1}
\]

But

\[
\dim T_yY=2.
\]

Therefore the restriction

\[
D(\Phi|_Y)_y:
T_yY\longrightarrow T_{\Phi(y)}
(\mathbf A^2\times\mathbf G_m)
\]

has kernel dimension at least one, hence

\[
\boxed{
\rank D(\Phi|_Y)_y\le1.
}
\tag{2}
\]

In characteristic zero this immediately gives

\[
\dim\overline{\Phi(Y)}\le1.
\]

For every sufficiently large good finite characteristic the same conclusion
holds on the separable live chart; purely inseparable exceptional primes are
part of the usual fixed finite bad-prime set because all degrees are bounded
independently of \(p\).

Thus

\[
\boxed{
\Gamma:=\overline{\Phi(Y)}
}
\tag{3}
\]

is either a point or an algebraic curve.

---

## 2. The image has uniformly bounded degree

All equations defining

- the live center chart;
- \(Y\);
- the graph of \(\Phi\)

have degree bounded solely in terms of the fixed cubic and the finite role
choice.

Take the graph closure

\[
\mathcal G_Y
=
\overline{
\{(x,\Phi(x)):x\in Y\text{ live}\}
}.
\]

It has \(O_P(1)\) degree.

Linear projection of a projective variety does not increase degree after
passing to the image with the standard bounded-degree elimination estimate.
Hence

\[
\boxed{
\deg\Gamma=O_P(1).
}
\tag{4}
\]

There are only \(O_P(1)\) irreducible critical components, so only
\(O_P(1)\) such image curves/points occur for one fixed outer pair.

---

## 3. Project to the actual additive--Mellin half-label

Let

\[
\pi(C,Z,Q)=(Z,Q)
\]

and put

\[
\Lambda
=
\overline{\pi(\Gamma)}
\subset
G:=\mathbf G_a\times\mathbf G_m.
\tag{5}
\]

Again

\[
\dim\Lambda\le1,
\qquad
\deg\Lambda=O_P(1).
\tag{6}
\]

If \(\Lambda\) is a point, then every center on the corresponding deep
component has the same physical joint half-label

\[
(Z,Q)=(Z_0,Q_0).
\tag{7}
\]

This is the most coherent possible branch.

If \(\Lambda\) is a curve, the next sections classify its translation
geometry.

---

## 4. Translation stabilizer of a bounded-degree curve

For an irreducible curve

\[
\Lambda\subset G
\]

define its translation stabilizer

\[
\operatorname{Stab}(\Lambda)
=
\{g\in G:
g\Lambda=\Lambda\}.
\tag{8}
\]

It is an algebraic subgroup of \(G\).

If its identity component has positive dimension, then it has dimension one.
Since \(\Lambda\) also has dimension one and is invariant under that
connected subgroup, \(\Lambda\) is one of its cosets.

The connected one-dimensional algebraic subgroups of

\[
\mathbf G_a\times\mathbf G_m
\]

are only the two coordinate factors.

Indeed, for a connected one-dimensional subgroup \(H\):

- if the projection \(H\to\mathbf G_m\) is zero-dimensional, then
  \[
  H=\mathbf G_a\times\{1\};
  \]
- otherwise that projection is an isogeny onto the torus.  There is no
  nontrivial algebraic-group morphism from a torus to \(\mathbf G_a\), so
  the additive projection is zero and
  \[
  H=\{0\}\times\mathbf G_m.
  \]

Therefore a positive-dimensional stabilizer gives exactly

\[
\boxed{
Q=Q_0
}
\tag{9}
\]

or

\[
\boxed{
Z=Z_0.
}
\tag{10}
\]

These are the only algebraic subgroup-coset curve exceptions.

For sufficiently large good \(p\), if the stabilizer is zero-dimensional
then its number of geometric points is \(O_P(1)\).  A fixed-degree curve
cannot possess an unbounded finite translation stabilizer without its
Zariski closure becoming positive-dimensional.

---

## 5. Every noncoset curve is relative-Sidon

Assume now that \(\Lambda\) is not one of the cosets (9)--(10).

Let

\[
S\subset\Lambda(\mathbf F_p)
\]

be any finite subset.

For \(g\in G(\mathbf F_p)\), define

\[
r_S(g)
=
\#\{(x,y)\in S^2:xy^{-1}=g\}.
\tag{11}
\]

If

\[
g\notin\operatorname{Stab}(\Lambda),
\]

then

\[
y\in
\Lambda\cap g^{-1}\Lambda.
\]

The two curves are distinct and have bounded degree, so Bézout gives

\[
\boxed{
r_S(g)\ll_P1.
}
\tag{12}
\]

If

\[
g\in\operatorname{Stab}(\Lambda),
\]

use the trivial bound

\[
r_S(g)\le |S|.
\]

There are only \(O_P(1)\) such stabilizer elements.

The group energy is

\[
E_G(S)
=
\sum_g r_S(g)^2.
\]

For the nonstabilizer part use (12) together with

\[
\sum_g r_S(g)=|S|^2.
\]

For the stabilizer part use the bounded number of exceptional translations.
This gives

\[
\boxed{
E_G(S)
\ll_P
|S|^2.
}
\tag{13}
\]

The diagonal already contributes \(|S|^2\), so (13) is sharp up to the
constant:

\[
\boxed{
E_G(S)\asymp_P |S|^2.
}
\tag{14}
\]

Thus every subset of a noncoset deep label curve is relative-Sidon.

---

## 6. Exact relation to the two zero-slice obstructions

The verifier's double-nontrivial identity distinguishes

- the principal Mellin slice;
- the additive-zero slice.

The two coset curves above are exactly their geometric models.

### Fixed additive label

If

\[
Z=Z_0
\]

while \(Q\) varies, the additive coordinate is compressed to one value.
This is the geometry in which summing multiplicative labels at one additive
label can make the principal-Mellin slice large.

### Fixed multiplicative label

If

\[
Q=Q_0
\]

while \(Z\) varies, the multiplicative coordinate is compressed to one
value.  This is the geometry in which the additive-zero slice can survive
after summing additive labels at one multiplicative label.

So an all-deep divisor does not create a third mysterious zero-mode
mechanism.

It produces either one of the two already-known coordinate compressions or
a relative-Sidon curve.

---

## 7. Point images are paid by broad-label anti-concentration

Return to one broad fixed-outer boundary from the corrected
double-nontrivial-or-broad-label dichotomy.

Let

\[
P_b
\]

be its total physical walk mass, and suppose

\[
R_b\ge L.
\]

The existing anti-concentration gives

\[
\boxed{
\max_{Z,Q} A_b(Z,Q)
\le
\frac{P_b}{\sqrt L}.
}
\tag{15}
\]

There are only \(O_P(1)\) all-deep components for this fixed outer pair.

Hence the total mass lying on components whose projected image
\(\Lambda\) is a point is

\[
\boxed{
P_b^{\rm point}
\ll_P
\frac{P_b}{\sqrt L}.
}
\tag{16}
\]

Consequently their contribution to the boundary square is

\[
\boxed{
(P_b^{\rm point})^2
\ll_P
\frac1L P_b^2.
}
\tag{17}
\]

Summing broad boundaries pays the point-image deep branch with a full
\(L^{-1}\) factor.

Thus a power-relevant deep branch must project to a genuine label curve.

---

## 8. What remains on a noncoset curve

Equation (14) is strong but is not itself a scalar contradiction.

A \(K\)-point near-Sidon set inside the ambient group

\[
|\mathbf F_p\times\mathbf F_p^\times|
\asymp p^2
\]

is exactly at the square-root scale when \(K\asymp p\).  This is the same
normalization-sharp phenomenon already proved for generic one-port curves.

Therefore the noncoset deep branch should **not** be discarded merely
because it is Sidon.

The useful conclusion is narrower:

> the only way the all-deep fixed-outer branch can exhibit
> super-Sidon label energy is through one of the two coordinate-coset
> zero-slice geometries.

Any further saving on a noncoset curve must use

- exact center-score/lift provenance;
- the second physical prime;
- multi-edge closed-word coupling;
- or another arithmetic structure beyond abstract label energy.

---

## 9. Updated fixed-outer residual

Combining the generic-rank, fold and present image classification gives:

### Generic/fold

Bounded \((C,Z,Q)\) fibre and the joint \(M^{o(1)}p^{-1}\) Bessel theorem.

### Deep component with point label image

Paid by broad-label anti-concentration at \(L^{-1}\).

### Deep component with coordinate-coset image

Exactly one of the already-known zero-slice obstructions:

\[
Z=Z_0
\quad\text{or}\quad
Q=Q_0.
\]

### Deep component with noncoset curve image

Every finite label subset is relative-Sidon:

\[
E_G(S)\ll_P|S|^2.
\]

This is now the only genuinely diffuse fixed-outer critical geometry.

---

## 10. Highest-value successor

The next fixed-outer theorem no longer needs to classify an arbitrary
Jacobian hypersurface.

It may target only the relative-Sidon deep curve sector and ask:

\[
\boxed{
\text{can a synchronized exact-lift strip put polynomial positive square
mass on a contracted center component whose }(Z,Q)\text{ image is
noncoset relative-Sidon?}
}
\]

A successful answer can come from either:

1. exact-score/lift transversality forcing a characteristic-zero carrier;
2. a two-prime theorem showing the same physical centers cannot lie on such
   contracted curves at both native primes;
3. a genuine multi-edge B09 contraction which gains on the relative-Sidon
   image before the outer-anchor square.

The unrestricted scalar theorem remains open, but the deep fixed-outer
branch is now classified at the joint-label level.
