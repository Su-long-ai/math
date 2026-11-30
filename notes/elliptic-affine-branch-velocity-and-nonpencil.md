# Calibrated affine branches and étale evaluation of immersed elliptic images

This refines the [global ramified one-place elliptic cut](ramified-one-place-elliptic-global-cut.md)
in two directions. It removes some **immersed** affine multiple
points, using their actual calibrated tangent vectors on the
normalization. It also shows that a varying immersed family of
higher-class curves on a fixed score surface cannot be a fibration
with one curve through a general point. These statements are about
the true elliptic image families; they do not assert that arbitrary
cubic equalities belong to one.

## 1. A new absolute cut at an affine multiple point

Use exactly the signed-score surface and one-place genus-one
parameter families in the linked note. At a fixed smooth
\(S_{k,L}\), let \(\eta\) be a nonzero invariant regular differential
on a normalization \(E\) and \(W\) its dual invariant vector field.
For each distinct actual geometric preimage \(P_i\) of an affine
point \(P\) on the image let
\[
                      v_i=d\varphi_{P_i}(W_{P_i})
                              \in T_P S_{k,L}.
\]
These are the **calibrated** branch velocities: scaling \(\eta\)
rescales all by one common nonzero scalar, so their affine-span
condition is independent of that choice. In the affine Weierstrass
chart \(y^2=x^3+A x+B\) use
\(W=(2y,3x^2+A)\), which is dual to \(dx/(2y)\) and
extends regularly at the points \(y=0\).

Suppose that
\[
                    0\in\operatorname{AffSpan}\{v_i\}.   \tag{1}
\]
Equivalently one can choose complex numbers \(\lambda_i\)
with \(\sum_i\lambda_i=1,\ \sum_i\lambda_i v_i=0\).
It suffices to specify at most three branches, since
the target tangent space has dimension two (three
affinely independent points span an affine plane).
This includes a single vanishing \(v_i\) from affine
nonimmersion, but it also includes:
* two nonzero parallel **unequal** calibrated velocities
  at an actual self-tangency;
* three calibrated velocities not on one affine line
  at an actual triple point.

To prove the cut, work on the constructible parameter
family carrying the marked \(P_i\)'s and their common
affine image. On a smooth fixed-score stratum the
contraction of the log form with any parameter
tangent is \(c\eta\) on the elliptic fibre, since it is
holomorphic by the one-pole argument. Choose its
horizontal lift tangent to each marked section in
a neighbourhood of that branch. At the original
target multiple point all these lifts have the same
target velocity \(V\), because their common affine
image is one moving point along the parameter
stratum. The contraction is independent of the
choice of lift by the relative two-form argument.
Evaluating it on each \(W_{P_i}\) therefore gives
\[
                         \omega(V,v_i)=c
\]
up to the same sign convention on every branch.
Taking the affine linear combination in (1) yields
\(c=0\). Thus the actual evaluation map again has
rank at most one on this entire fixed-score
stratum. A transverse node gives only two linearly
independent velocities, so its affine line does not
contain 0 and there is no such conclusion.

This is a bounded polynomial incidence condition
for bounded degree: introduce at most three marked
affine Weierstrass points, require their images
equal, and record \(\sum \lambda_i=1,\ \sum\lambda_i
d\varphi(W)=0\) using the three ambient affine
coordinate functions. Distinct marked source points
are constructible open conditions. Bounded-complexity
projection, variation in the fixed score, and the
finitely many singular-score slices now give the same
proper bounded-degree signed-triple locus as in the
linked ramified cut. Therefore all true source
triples on these curves cost \(O_D(n^2)\), with
\(O(M^\eta n^3)\) six-root and \(O(M^\eta n^5)\)
eight-root completions. No shared target or prime
contact assumption is needed.

## 2. Immersed moving images have étale affine evaluation

At a fixed smooth score and for an irreducible genuine
one-parameter family of **distinct** immersed one-place
genus-one images, work over the normalization of its image parameter
curve and spread its actual smooth marked normalizations
with their universal map. Distinct parameters on a
suitable open index distinct images.
For a generic smooth parameter the horizontal
contraction cannot be zero: if it were identically
zero on an open, the actual ideal-slice map would
have derivative identically zero and the images
would not vary in characteristic zero. After
restricting further, the nonzero contraction is
an invariant holomorphic form and has no zeros
anywhere on that elliptic fibre. At each affine
source point the vertical image derivative is
nonzero by immersion. Thus the actual evaluation
from the affine family to the smooth affine score
surface has full rank two everywhere over this
open parameter set, and is étale there.

This gives a direct obstruction to describing such
a genuinely moving family as an affine pencil with
only one member through a general point. For this
part take a family **with a single fixed boundary
contact \(R\)** as follows automatically at a fixed
smooth score on a connected stratum. Suppose the
actual curve class has \(C^2>m\), where \(m=C\cdot
D_\infty>0\) is its contact multiplicity. Then the
normalized image family has at least two distinct
curves through a general affine point.

Indeed if it had only one, the underlying universal
affine incidence (normalizing each corresponding
curve) would be generically one-to-one over the
score surface. A cover used just to present
the elliptic family is not counted as distinct
curves: the underlying normalization model over
its own image parameter curve can be used directly,
after shrinking. One way is to take the normalization
of the incidence over the rational function field
of that parameter, choose its rational unique pole
as origin, and spread its smooth pointed Weierstrass
curve and the normalization morphism over an open
of the parameter curve. Étaleness proved above
applies on this very parameter curve. Characteristic
zero makes the degree-one map birational. A separated
quasi-finite birational morphism to a normal surface
is an open immersion by Zariski's Main Theorem.
All different fibres on this open would therefore
have disjoint affine images.

In fact any two general members intersect **in
the affine open**. Their contact label
\(\lambda=u_0/v_0^m\) from the linked note has
nonzero derivative on the general genuinely
moving family, so the two general members have
different labels. In local target coordinates
at \(R\), immersion makes both actual germs graphs
\[
                            x=\lambda_i y^m+O(y^{m+1}).
\]
Their intersection multiplicity at \(R\) is
exactly \(m\), by the nonzero difference of the
leading coefficients; the normalized affine
intersection away from \(R\) has total multiplicity
\(C^2-m>0\). There are no further intersections at
infinity because both curves have only the one
boundary point. This contradicts the open immersion.
For the rank-one pure noncube class \(C=aD_\infty\),
\(C^2=3a^2\) and \(m=3a\), so this applies to every
\(a\ge2\). It does not assert that every affine
point is covered by a rational chart, that the
cover is proper over the full affine surface, or
that the multiple generic choices have small
arithmetic height.

## 3. A true derivative-zero check in the even-t degree-nine chart

In the genuinely even-\(t\) large-centroid degree-nine
[quotient chart](one-place-elliptic-degree-nine-poles-and-cyclic-cut.md#4-a-genuine-projection-constraint-in-the-large-centroid-chart)
the rational plane quotient has polynomials \(s=S(u)\),
\(z=Z(u)\), and the normalization is
\(t=V(u)y,\ y^2=W(u)\), with \(V,W\) cubics and \(W\)
squarefree; a fixed nonzero scalar can be absorbed
into \(W\). This follows by factoring the exact
degree-nine \(t^2\)-polynomial into a square times
its squarefree cubic part. Every curve here with a
repeated root of \(V\) or a common root of \(V,W\)
is removed unconditionally by §1 or by the earlier
ramification cut.

At a simple root choice \(u_0\) of \(V\) with
\(W(u_0)\ne0\), the two points \(y=\pm y_0\)
have the same **genuine** affine image \((s,z,t)
=(S(u_0),Z(u_0),0)\). Their calibrated velocities
in these actual coordinates are
\[
             v_\pm=(\pm2y_0 S'(u_0),\ 
                      \pm2y_0 Z'(u_0),\ 
                           2 W(u_0)V'(u_0)).
\]
The same calculation holds at a repeated root of
\(V\); then \(V'(u_0)=0\), so the two velocities
are negatives of each other and their affine span
contains 0. If a root of \(V\) is also a root of
\(W\), the unique point there has \(y=0\) and all
three coordinates have zero derivative: \(S,Z\)
contribute a factor \(2y\) and \(t\) contributes
\(2WV'+VW'\). Thus these degeneracies are truly
selected source strata at the absolute bound, not
an assumption that a generic even-\(t\) chart
actually has a repeated root or a common factor.

[Exact branch-velocity regression](../experiments/elliptic_affine_branch_velocity_checks.py)
checks the algebra and the opposite-velocity case.
The geometric cut does not force affine multiple
points of the relevant type in the unrestricted
scalar residual.
