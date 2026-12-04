# A degree barrier for retained exact polynomial petals

This is a conditional classification of exact polynomial
parametrizations of the same original three-petal surface.
It explains why the [two genuine polynomial fixtures](https://github.com/Su-long-ai/math/commit/76dc7ce4a5b3fc4df942df872ad33eb9c94bdc7c)
meet simple arithmetic cuts. It does not claim that the original
scalar excess must lie on polynomial curves, or control general
rational charts, positive genus, or degree-six-and-higher petals.
The unrestricted eighth remains **OPEN**.

Let \(f(z)=z^3+\kappa z\), and suppose
\(f(y(T))+f(u(T))-f(v(T))=F\) identically over \(\mathbb Q[T]\).
Assume the chart is nonconstant and has truly private
signed raw slots on the physical portion. Assume also
\(f(Z)-F\) irreducible over \(\mathbb Q\), as on the retained
first-prefix sector.

Write the three signed polynomials \(Y_1=y,Y_2=u,Y_3=-v\);
thus \(\sum_i f(Y_i)=F\). For any nonzero signed pair sum
\(\tau=Y_i+Y_j\), every nonconstant irreducible rational
factor of \(\tau\) has degree divisible by \(3\): at one of
its roots \(z_0\), oddness gives \(f(Y_k(z_0))=F\).
The field of \(z_0\) contains the degree-three field of the
remaining score root. Therefore \(\deg\tau\) is a multiple
of three, with a nonzero constant sum allowed. An
identically zero sum is the original same/reflected raw
collision, excluded by the chart's physical privacy.

Let \(d>0\) be the maximum degree of the three polynomials.
At degree \(3d\), their rational leading coefficients have
zero sum of cubes. Exponent-three Fermat forces exactly
two degree-\(d\) leading terms, opposite to one another
(and the third has degree \(r<d\)). Let their signed
sum \(\tau\ne0\) have degree \(e<d\).
Then \(f(Y_i)+f(Y_j)=\tau(Y_i^2-Y_iY_j+Y_j^2+\kappa)\)
has degree \(2d+e\); the leading quadratic cannot cancel
because \(Y_j\) has opposite leading term. Thus
\[
 3r=2d+e,\qquad e\le d-3,\qquad 3\mid e,\quad 3\mid d .
\]
If \(d\le5\), necessarily \(d=3,r=2,e=0\).
With no constant signed pair sum one needs \(d\ge6\);
at \(d=6\) the only such pattern is \(6,6,5\) with
\(\deg\tau=3\), and this gap cubic is irreducible with
root field the actual degree-three score-root field.
These constraints are over \(\mathbb Q\), not over finite
fields or a geometric field containing cube roots of unity.

## Exact constant-gap refinement and a pure global deletion

Reorient the two dominant signed polynomials, using oddness,
as \((P,Q)\) with \(Q=P+\tau\), preserving a third signed
variable \(R\) in \(f(P)+f(R)-f(Q)=F\). If a degree-three
chart has this constant nonzero \(\tau\), then its varying
\(R,P\) satisfy
\[
 f(R)-F-\tau^3/4-\kappa\tau
       =3\tau (P+\tau/2)^2 .
\]
If the polynomial in \(R\) on the left were squarefree,
its smooth projective double cover would have genus one:
the three finite roots and infinity are its four simple
branch points. The displayed nonconstant rational map
from \(\mathbb P^1\) is then impossible by Riemann--Hurwitz.
Thus there is a repeated root \(\alpha\in\mathbb Q\)
(it cannot have degree at least two inside a cubic with
multiplicity at least two), and necessarily
\[
 f'(\alpha)=0,\qquad F=f(\alpha)-\tau^3/4-\kappa\tau .
\]
This is a constraint on the *actual constant gap of
each chart*, not an assumption that all first prefixes
share the same constant gap. In particular it also
excludes the degree-three case when \(-\kappa/3\) is
not a rational square, even if the gap value is allowed
to adapt arbitrarily.

For the pure depressed cubic one gets
\(F=-\tau^3/4\). This degree-three sector, with arbitrary
actual \(\tau\)'s and first prefixes, is globally affordable:
at the four original base roots set \(G=f(a)-f(b)\),
\(H=f(c)-f(d)\). The original prefix equation
\(F=H-G+x^3\) gives the exact irreducible binary cubic
\[
                 4x^3+\tau^3=4(G-H).
\]
If the right-hand side vanishes it has no nonzero
\(\tau\) solution. Otherwise, the gcd of actual \(x,\tau\)
can have only divisor-many values by its cube, and after
dividing by it the primitive binary form equation has
\(M^{o(1)}\) solutions. This is the corrected uniform
[Bombieri--Schmidt primitive Thue theorem](https://doi.org/10.1007/BF01405092)
([published correction](https://link.springer.com/content/pdf/10.1007/BF01389050.pdf)),
as used in the independent
[integer moment-line Thue estimate](https://github.com/Su-long-ai/math/commit/77810cb4).
The fixed form \(4X^3+T^3\) is irreducible over
\(\mathbb Q\) since \(4\) is not a rational cube.
For each resulting original \(x,\tau\), choose one actual
endpoint of the constant signed gap (\(\le n\) choices);
the other is exact and the third actual hidden root
is determined by its integer cubic value. Finite choices
of the two signed gap slots, and the divisor-many
true prime marks on the exact nonzero \(t\), add only
subpower. This yields \(L n^5\) over all four base
roots, **even if the gap was chosen per first prefix**,
without treating arbitrary adapted gap values as a
fixed global gap menu.

For a nonpure cubic the last equation instead contains
linear terms in both variables; no homogeneous Thue
bound is asserted for that. The constant-gap example
in the preceding fixture note had one genuinely fixed
global value and could be removed by a simpler global
five-root cut. Multipole rational parametrizations and
higher-degree exact polynomial charts are beyond this
degree barrier.
