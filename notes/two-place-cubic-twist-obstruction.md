# Two-pole multiplicity and the cubic homothety obstruction

This is a refinement of the
[same normalized two-place curve cut](two-place-triple-incidence-exceptional-locus.md)
for pure cubes. After the [fixed-boundary deletion](fixed-boundary-rational-triple-curve-cut.md),
a \(\mathbb Q\)-defined rational two-place curve has two conjugate
places of equal multiplicity, and hence even projective degree.
Two such \(\mathbb Q\)-defined curves sharing a normalized cubic
shape must have signed score ratio a rational cube. This is not
a claim that two arbitrary equal-score blocks share a curve.

## 1. Equal pole multiplicities prohibit cubic scaling symmetry

On the pure-cube surface
\[
      S_L:X^3+Y^3+Z^3=LT^3,\qquad L\ne0 ,
\]
let \(C\) be a geometrically rational, geometrically integral curve,
not contained in the boundary \(T=0\). Suppose it has exactly two
geometric places over that boundary on its normalization.
If \(C\) is defined over \(\mathbb Q\), the divisor on its
normalization pulled back from \(T=0\) is Galois invariant. When
the two places have distinct multiplicities they are each rational
by this invariance. Their images lie in the finite \(E(\mathbb Q)\)
set of the Fermat boundary, a branch already paid for by the
fixed-boundary cut. Thus a surviving \(\mathbb Q\)-defined curve
has conjugate nonrational places of the same multiplicity; this
equality also follows whenever the two places form a nontrivial
Galois orbit. The sum of their multiplicities is \(\deg C\) by
the degree of the normalization's pullback hyperplane.

Let \(\tau\) multiply all three affine coordinates by a primitive
cube root \(\zeta\). If \(\tau(C)=C\), its action on the
normalization is nonidentity, since its only affine fixed point
would be the origin and that point is unavailable at \(L\ne0\).
It has order three and fixes both boundary places individually.
Choose a geometric rational parameter \(t\) with these places
at \(0,\infty\), so its action is \(t\mapsto\zeta^j t\) with
\(j=1\) or \(2\). The three affine coordinate functions are
Laurent polynomials in \(t\): they have no poles away from
those two places. Every Laurent exponent \(b\) of any of the
three functions with a nonzero coefficient satisfies
\(jb\equiv1\pmod3\), by \(\tau\)-equivariance. In particular
the largest exponent \(b_{\max}>0\) and least
\(b_{\min}<0\), taken jointly across all three coordinates,
are congruent to the same nonzero residue modulo three.
The multiplicities of the two boundary places are
\(b_{\max}\) and \(-b_{\min}\), opposite nonzero residues
modulo three, hence unequal. A surviving \(\mathbb Q\)-defined
nonsplit equal-multiplicity curve cannot be invariant under
either nontrivial cubic scaling.

For two \(\mathbb Q\)-defined such curves \(C\subset S_L\),
\(C'\subset S_{L'}\), suppose \(C'=\theta C\) for
\(\theta^3=L'/L\in\mathbb Q^\times\), using affine coordinate
scaling. If this ratio is not a rational cube, there is a
Galois conjugate \(\sigma\theta=\zeta^j\theta\) with \(j\ne0\).
Applying \(\sigma\) to \(C'=\theta C\) would make \(C'\)
invariant under the nontrivial cubic scaling, a contradiction.
Thus **a noncube score ratio cannot carry two surviving
\(\mathbb Q\)-defined two-place curves of the same normalized
shape**. If the same shape is retained at such a ratio, at
least one of the two curves is not defined over \(\mathbb Q\)
and then has only \(O_D(1)\) rational points for degree
\(\le D\), by intersection with a distinct conjugate. There
is no assumption on the height of the geometry.

Without equal pole orders the scaling obstruction is false
over the algebraic closure. For example
\[
             (X,Y,Z)=(t+t^{-2},-t+t^{-2},-\sqrt[3]{2}\,t^{-2})
\]
has constant cube score \(6\), is birational since
\(X-Y=2t\), and is \(\tau\)-invariant under \(t\mapsto\zeta t\).
Its two orders are \(2,1\). The image of its place at infinity
of order one is the \(\mathbb Q\)-point \((1:-1:0)\), so
it is in the fixed-boundary sector; the curve is not
\(\mathbb Q\)-defined.

## 2. Why the three-place extension needs a different input

It is not enough to replace two places by three in a
same-geometric-curve hypothesis. On \(S_1\), a generic pair
of geometric points lies on an irreducible **rational plane
cubic section** with three distinct normalization places at
infinity. Indeed a generic secant line is general in the
Grassmannian (a general line meets the cubic in three
distinct points). The pencil of planes through the line
is therefore a general line in dual projective space, which
meets the dual surface at a general tangent plane. Such a
plane has an ordinary node at its general tangency point
and its section is irreducible. For the ordinary quadratic
tangent condition, at \((a,a,a)\), \(a^3=1/3\), the second
form \(3a\sum dx_i^2\) on \(\sum dx_i=0\) is nondegenerate;
for irreducibility choose the point away from the 27 lines
on the smooth cubic, since any reducible plane cubic section
would have a line and its singular points on its line
components. An irreducible nodal plane cubic is rational.
The tangent plane's line at infinity generically meets
the Fermat elliptic boundary transversely: the tangent
\(X=T\) at \((1,0,0)\) witnesses that this is a nonempty
open condition. The node is at an affine point and the
three distinct boundary points give three different
normalization places.

This is a geometric obstruction to a finite curve list
from one source point, not an arithmetic construction of
many true integer collisions. The plane tangent through
a pair of rational points need not be defined over \(\mathbb Q\).
A proof across generic three-place or positive-genus curves
would require an additional genuine arithmetic selection.
