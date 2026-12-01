# All bounded-degree one-place rational charts have a finite actual score menu

Let \(D_0\ge1\). For a nonzero rational score \(L\), consider the
smooth cubic surface
\[
 S_L:\quad X_1^3+X_2^3+X_3^3=L T^3
 \quad\text{in }\mathbb P^3,\qquad
 D_\infty=S_L\cap\{T=0\}.
\]
There is a list of \(O(D_0^2\,27^{D_0})\) rational cubeclasses,
depending only on \(D_0\), with the following property. If any
true rational affine point of \(S_L\) lies on a geometrically
irreducible curve \(C_L\) of degree at most \(D_0\) whose
normalization is rational and has just one point over
\(D_\infty\), then \([L]\) is on that list.

In particular the curve itself does **not** have to be defined
over \(\mathbb Q\), and the chart may be genuinely sheared. The
single-place condition is on the normalization, not only on
the set of image points at infinity. No integral-point or
monodromy estimate is needed to prove the menu.

## 1. At score one there is no moving rational one-place family

Work over an algebraic closure of characteristic zero, or over
\(\mathbb C\) for the local differential calculation. A rational
one-place curve of degree \(d\) at score one admits a birational
parametrization by three polynomials \(f_i(u)\) of maximal
degree \(d\). Indeed the normalization is \(\mathbb P^1\), its
single boundary point is the pole of all affine coordinates
that have a pole, and intersection with a hyperplane pulls back
to a divisor of degree \(d\). The homogenized map is a morphism:
the only point with \(T=0\) has at least one nonzero leading
coefficient.

For any algebraic family of such parametrizations, let \(v\)
be a tangent vector to the parameter space at a general smooth
parameter \(b\). Adjunction gives a nowhere-zero logarithmic
two-form \(\omega\) on \(S_1\) with a simple pole along
\(D_\infty\), because \(K_{S_1}+D_\infty\) is trivial. Locally
near the boundary it has the form
\[
 \omega=h(x,y)\,\frac{dx}{x}\wedge dy,\qquad x=0
 \text{ defining }D_\infty .
\]
Near the unique source pole use \(w=1/u\). In the family,
\(x=w^d a(w,b)\) with \(a\) a unit, and \(y\) is regular.
Consequently the relative one-form obtained by contracting
the pulled-back form with \(v\) is regular on the affine
source and has **at most one simple pole** at \(w=0\).
In symbols it lies in
\[
 H^0(\mathbb P^1,\Omega^1_{\mathbb P^1}(\infty))=0.
\]
It vanishes even if the actual image of the pole moves.
Thus at a general affine point, where \(\omega\) is
nondegenerate, the derivative in every family direction is
dependent on the source derivative. The algebraic evaluation
map has generic rank at most one in characteristic zero, so
its image closure has dimension one. For an irreducible
parameter space the curve image is therefore constant.

Here this argument may be applied inside elementary finite
type coefficient spaces; no unproved log-moduli compactness
claim is needed. For each \(d\) and one index \(i\) of degree
\(d\), use affine reparametrizations to make \(f_i\) monic
and its \(u^{d-1}\) coefficient zero. This leaves \(3d+1\)
free coefficients, with equations obtained by equating
coefficients of \(\sum f_i^3=1\), all of degree at most
three. The locus on which the maps are birational is open.
For an explicit test, in the variable \(v\) divide each
\(f_j(v)-f_j(u)\) by \(v-u\); the quotient for the monic
\(f_i\) is monic of degree \(d-1\). Over \(\mathbb C(u)\)
the quotients have no common root exactly at the birational
locus: the chosen coordinate has nonzero derivative at the
generic \(u\), and the degree of the remaining common
fibre is the separable function-field degree minus one.
Equivalently the other two polynomials generate the unit
ideal in the finite algebra given by the monic quotient.
A maximal-rank minor in the multiplication-matrix test
is a polynomial in \(u\); that some such polynomial is
not identically zero is open in the coefficients.
For \(d=1\) the map is already birational.

On any irreducible coefficient component meeting this open
locus, the preceding differential argument fixes its image.
Two birational maps onto a fixed image differ by an
automorphism of its normalization fixing \(\infty\), hence
by an affine change of parameter. The monic and centered
normalization leaves at most \(d\) such changes. So any
component meeting this locus is zero-dimensional. The
elementary affine Bézout bound on isolated zeros of the
cubic coefficient system is \(3^{3d+1}\). One obtains it
by taking \(3d+1\) general linear combinations of the
equations, keeping these points isolated, and applying
the product-of-degrees bound to their isolated
intersections. Summing over the three indices and
\(d\le D_0\), the full normalized menu has \(O(27^{D_0})\)
images. The isolated coefficient points also show that
all these shapes are defined over \(\overline{\mathbb Q}\).

## 2. A shape contributes at most \(3d^2+1\) actual cubeclasses

Let \(\zeta\) be a primitive cube root of unity, and let
\(\tau\) act on the affine score-one surface by multiplying
all three affine coordinates by \(\zeta\). It fixes
\(D_\infty\) pointwise and has no affine fixed points.
For any rational one-place shape \(C\), its \(\tau\)-orbit
has size three. Otherwise \(\tau\) would induce a
nontrivial order-three automorphism of its normalized
\(\mathbb P^1\). It fixes the unique boundary point; its
second fixed point would map to an affine fixed point,
a contradiction.

Choose \(\theta^3=L\), let \(P\) be the true rational
physical point, and set \(R=P/\theta\) in affine
coordinates. Let \(G\) be the absolute Galois group of
\(\mathbb Q(\zeta)\) and \(\kappa_L:G\to\mathbb Z/3\)
given by \(g\theta/\theta=\zeta^{\kappa_L(g)}\). Then
\[
 R\in C\cap\tau^{\kappa_L(g)}gC\quad\text{for every }g\in G .
\]
If some fixed \(g\) takes \(C\) outside its \(\tau\)-orbit,
the possible \(R\)'s are among the three fixed proper
intersections \(C\cap\tau^j gC\), at most \(3d^2\) points.
For this bound one can project the two distinct projective
curves generally to a plane and apply planar Bézout.
A fixed affine \(R\) supplies at most one rational score
cubeclass: choose a nonzero coordinate \(R_i\); then
\(L=P_i^3/R_i^3\), with \(P_i\in\mathbb Q^\times\).

If every \(gC\) lies in the orbit, define \(a(g)\) by
\(gC=\tau^{a(g)}C\), which is unique since the action
on the orbit is free. For each score with
\(\kappa_L\ne-a\), some \(g\) forces
\(R\in(C\cap\tau C)\cup(C\cap\tau^2 C)\), contributing
at most \(2d^2\) more candidates in this case. The
scores with \(\kappa_L=-a\) give at most one rational
cubeclass: equality of characters makes the quotient
of two cube roots lie in \(\mathbb Q(\zeta)\); taking
the norm shows that the square of the ratio of the
scores is a rational cube, hence the ratio itself is
a rational cube. This proves the asserted uniform list
size without estimating a splitting field.

## 3. Application to the genuine shared native source

The true ternary scores in the positive common-sign source
are integral and nonzero. In the
[existing binary norm count](native-ternary-star-cubeclass-and-polynomial-degree-cut.md),
a menu of \(J\) actual score cubeclasses can be provided
*before* revealing the owner and costs
\(O_\eta(M^\eta J n^2\mu)\), where
\(\mu\ll_\eta M^\eta n/Q\) is its actual light square-row
cap. The single menu here depends only on \(D_0\) and
can be supplied in advance on either actual ternary leaf.
Thus **all rational one-place charts of bounded degree**,
on both even and genuinely sheared sectors, are deleted
at absolute sixth scale \(M^\eta n^3\). The explicit
menu bound also absorbs \(D_0\le c_\eta\log M\) for a
sufficiently small positive \(c_\eta\), by splitting
the total allowed \(M^\eta\) among the norm estimate,
row cap and menu.

This does not assert that generic actual leaves lie on
any such chart. Elliptic normalizations do not obey the
same argument: their one-dimensional space of
holomorphic one-forms permits genuinely moving immersed
families. Several pole places are likewise not covered.
The arbitrary mixed-derivative fourth mean and the
unrestricted scalar eighth target remain open.
