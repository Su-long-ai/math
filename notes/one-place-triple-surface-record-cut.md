# A three-anchor record cut for all bounded-degree one-place triple curves

The [pure-cube twist argument](bounded-degree-one-place-fermat-triple-cuts.md)
has a score-by-score cube-class conclusion. For the eighth-moment
upper there is a shorter exposure in the other direction: all
geometric one-place triples together, at **all** scores, lie on a
proper bounded-degree algebraic subset of triple space. This also
works for a general cubic with polynomial-height integral
coefficients, without any restriction on which scores occur.

Fix \(D_0\ge1\) and write \(f_k(z)=z^3+kz\). For three signed
coordinates \(X,Y,Z\), take the surface at their exact subtotal
\(L=f_k(X)+f_k(Y)+f_k(Z)\):
\[
 S_{k,L}:\ X^3+Y^3+Z^3+kT^2(X+Y+Z)=LT^3.
\]
A one-place curve means a geometrically integral rational curve
not contained in \(T=0\) whose normalization has precisely one
geometric point over \(T=0\). The entire curve is included,
not just its smooth affine points.

## 1. Uniform algebraic constraint

For every \(k\in\mathbb Q\) there is a nonzero polynomial
\(F_k(X,Y,Z)\) over \(\overline{\mathbb Q}\) of degree at most
\(C_*^{D_0}\), for an absolute constant \(C_*\), such that
every affine point on every one-place curve of degree at most
\(D_0\), on any \(S_{k,L}\) over \(\overline{\mathbb Q}\),
satisfies \(F_k=0\).

On \(T=0\) the boundary is the same smooth Fermat elliptic
cubic for all \(k,L\), and no singular point of the projective
surface lies there. An affine singular point requires
\(3X^2=3Y^2=3Z^2=-k\) and the prescribed \(L\). For fixed \(k\)
there are only finitely many such \(L\) (at most eight).
On every other fibre the [log-volume argument](bounded-degree-one-place-fermat-triple-cuts.md#1-the-finite-geometric-inventory-on-a-fixed-surface)
gives finitely many one-place curves of bounded degree: the
proof uses only smoothness and the smooth anticanonical
boundary. In particular for each positive parameter degree
\(m\le D_0\), every irreducible component of the coefficient
space of polynomial triples at \(k,L\) has one-dimensional
evaluation image. No birationality assumption is needed
about the polynomial maps in that coefficient space.

For a fixed \(k\), allow \(L\) to vary in the coefficient space
of exact degree \(m\) polynomial triples satisfying the identity
\(f_k(X(t))+f_k(Y(t))+f_k(Z(t))=L\). Their image under evaluation
at a variable \(t\) is constructible in \((L,X,Y,Z)\)-space.
All geometric one-place curves of degree at most \(D_0\) appear
in the union for \(1\le m\le D_0\), since their normalization
is a polynomial map of precisely that degree after the unique
pole is placed at infinity. Every image point lies in the
graph \(L=f_k(X)+f_k(Y)+f_k(Z)\). A smooth fixed-\(L\) fibre
has evaluation-image dimension at most one. At the finitely
many singular levels the evaluation image has dimension at most
two, since it lies on the corresponding cubic surface.
Consequently the fixed-\(k\) constructible image has dimension
at most two across **all** scores: at most one plus the
dimension of the smooth level parameter, and finitely many
additional strata of dimension at most two. The same dimension
bound holds after projecting onto \(X,Y,Z\) and taking closure.

For the degree bound, each exact-\(m\) incidence source is
specified by \(3m+1\) coefficient equations of degree at most
three, and three equations for the evaluation coordinates
whose degree in the coefficients and the parameter is at most
\(m+1\). Requiring some leading coefficient to be nonzero
just restricts to an open set. The sum of degrees of
irreducible components of the closed equation set is at most
\(3^{3m+1}(m+1)^3\) by iterating affine Bézout: for each successive
equation, keep a component on which it vanishes identically,
and otherwise cut the component with the degree-product
bound. The closure after restricting to the exact-degree
open set is a subset of the original components. Linear
projection followed by closure does not increase degree: one
can first cut a source component by general hyperplanes to
make the projection generically finite onto its image, and
then count a generic complementary linear section of the
image by pulling it back. Thus the sum of degrees of the
irreducible closures of the projected components is at most
\(\sum_{m\le D_0}3^{3m+1}(m+1)^3\).

Each resulting component of dimension \(r\le2\) in
\(\mathbb A^3\) is contained in a hypersurface of degree at
most its own degree. Project it dominantly and generically
finitely to its closure in a general \(\mathbb A^{r+1}\);
that closure is a hypersurface of no greater degree, whose
equation pulls back to a nonzero polynomial on \(\mathbb A^3\).
For \(r=0\) one may just choose a hyperplane. The product of
these equations gives \(F_k\) of degree at most the displayed
sum, bounded by \(C_*^{D_0}\). No coefficient-height bound for
this equation is needed. In particular this proof is uniform
even when \(k\) moves with \(M\).

## 2. The original unnormalized record bound

Let \(P(x)=A x^3+B x^2+C x+D\) with \(A\ne0\) and integer
coefficients of polynomial height in \(M\). Here \(A\) denotes
the leading coefficient; write \(\mathcal A\subset[1,M]\) for
the root set, \(n=|\mathcal A|\). In an eight-root exact
collision with four roots on each sign and all eight roots
distinct, use \(z=3Ax+B\) and \(k=9AC-3B^2\). Then
\[
 27 A^2 P(x)=f_k(z)+(27 A^2 D-9ABC+2B^3).
\]
Thus the exact equation is unchanged after passing to
\(f_k\) and signing each \(z\) by its role, since \(f_k\)
is odd. The constant cancels in the full balanced equation;
the triple score is its **actual** signed normalized
subtotal, not the unshifted \(P\)-subtotal.

Suppose any specified triple of the eight actual normalized
signed roots lies on a one-place curve of degree at most \(D_0\)
on its triple surface. Expose this triple **first**. Its three
fixed signed value sets each have cardinality \(n\); by the
elementary Schwartz–Zippel grid bound on \(F_k\), there are
at most \(C_*^{D_0}n^2\) true choices. The bound holds over
the algebraic closure and for different signed sets in the
three slots. Then choose three of the remaining five roots
freely, leaving one root from each sign. This is always
possible since the first triple used no more than three
slots of either sign. The remaining normalized **unsigned-role**
values \(x,y\) satisfy a fixed
\[
                         f_k(x)-f_k(y)=N .
\]
Regardless of their numerical signs, \(x\ne y\) because the
original roots were distinct and the normalization is injective.
For \(N\ne0\), the signed difference \(x-y\) is a divisor of
\(N\ne0\), and at fixed difference the second factor
\(x^2+xy+y^2+k\) is a nonconstant quadratic in \(y\), giving
at most two solutions. For \(N=0\), discard the unavailable
diagonal \(x=y\); the equation is the definite binary norm
\(x^2+xy+y^2=-k\). It has no allowable point if \(k\ge0\),
and otherwise has divisor-many solutions by factoring ideals
in the fixed Eisenstein field, whose units are finite.
All attained scalars have polynomial height in \(M\), so
completions cost \(O_\eta(M^\eta)\), with the coefficient
height exponent held fixed.

The total is \(O_\eta(C_*^{D_0}M^\eta n^5)\), unchanged by
taking the union over the finitely many choices of triple slots.
For each \(\eta>0\) this is \(O_\eta(M^\eta n^5)\) even when
\(D_0\le c\eta\log M\) for a sufficiently small absolute
\(c>0\), using the divisor bound with \(\eta/2\).
This is an **unnormalized** bound, so the whole stratum may
be removed before a prime-label inverse argument. It includes
singular triple levels, algebraic parameterizations, and zero
normalized triple score. No supplied list, coefficient height of
a curve, or arithmetic classification of its score is involved.
It does not establish a curve cover for arbitrary collisions.
