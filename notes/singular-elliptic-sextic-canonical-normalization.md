# Canonical integral normalization of a true one-place elliptic sextic

This addresses the broader degree-six one-place pure elliptic
images on the genuine noncube-score surface, including the
finite-double-point chart \(b\ne0\) left by the
[one-place pole analysis](singular-one-place-elliptic-degree-six.md).
A canonical long Weierstrass model with polynomial-height
coefficients transports all genuinely integral image points
to genuinely integral elliptic points, even though the
normalization map is not a polynomial inverse in the image
coordinates. This gives the absolute sixth-scale count for
every such shared chart with a rational 2-isogeny or fixed
2-division algebra, and a quantitative field-discriminant
loss in the general case. One real exceptional coefficient
relation is impossible for \(b\ne0\). There is no assertion
that arbitrary charts have a controlled 2-division field.

## 1. A canonical rational normal form by the genuine pole orders

Use \(s=x_{\rm root}+y_{\rm root},\,t=x_{\rm root}-y_{\rm root}\)
on the genuine surface
\(4z^3+3s t^2+s^3=4L\), where
\(t=a s^2+bz+c s+d,\,a\ne0\).
We consider an integral degree-six image of a smooth genus-one
normalization; integral as an algebraic variety here means
geometrically irreducible and reduced. Its sole place at infinity
is rational, and the true pole orders there are
\(\operatorname{pole}(s,t,z)=(3,6,5)\).
Scale all three actual affine coordinates by \(a\),
and \(L\) by \(a^3\), to arrange \(a=1\);
\(b,c\) stay unchanged, \(d\) is multiplied by \(a\).
This is a rational chart scaling, not an assertion that
the rescaled actual coordinates are still integers.

On the normalization with its pole as origin, the
Riemann–Roch spaces \(L(2O)\), \(L(3O)\), \(L(4O)\)
have dimensions \(2,3,4\), respectively. There is a rational
function \(X\in L(2O)\) with pole exactly two, normalized
so that the leading pole coefficient of \(Xs\) equals
that of \(z\). Indeed the rational one-dimensional
leading-coefficient spaces at the rational pole
have this quotient defined over \(\mathbb Q\).
Then \(z-Xs\in L(4O)\), and
\(1,X,s,X^2\) give a basis by distinct pole orders.
Translation of \(X\) by a rational constant removes the
\(s\)-term of that basis expansion (the change in \(X^2\)
only affects the other terms), fixing \(X\) **uniquely**.
The standard relation of \(L(6O)\) then gives
\[
 \begin{split}
  z&=Xs+A X^2+C X+D,\\
  s^2&=(\ell X+m)s-\tfrac43 X^3+f X^2+g X+h .
 \end{split}                                                   \tag{1}
\]
Here all eight displayed coefficients are rational. The
leading coefficient \(-4/3\) follows from cancellation
between the leading poles of \(4z^3\) and \(3s^5\):
since \(z\) has the same leading term as \(Xs\),
\(4X^3+3s^2\) must have order below six at \(O\).
The functions \(X,s\) generate the normalization. For
example \(s\) has function-field degree three and \(X\)
cannot belong to \(\mathbb Q(s)\) by its pole order two.
The monic completed-square cubic in (1) is nonsingular;
a repeated root would give a rational normalization.

The equations determining the coefficients of (1) are
bounded in degree, since substitution of \(t=s^2+bz+cs+d\)
and reduction modulo the second equation of (1) give two
polynomials in \(X\). Also require the completed-square
cubic discriminant to be nonzero by one inverse variable.
There is only one solution over \(\overline{\mathbb Q}\):
such a smooth elliptic solution supplies a map to the
given image and its actual pole orders are \(2,3,5\);
\(z\notin\overline{\mathbb Q}(s)\) by its pole order five,
so the map is birational by the prime degree-three
extension. Its normalization and the preceding choice
of \(X\) are then forced. Conversely the actual curve
supplies a solution. Bounded-degree zero-dimensional
elimination (as in the
[height-free incidence argument](height-free-multipole-rational-curve-count.md))
therefore gives polynomial height of all these rational
coefficients whenever the actual image coefficients have
polynomial height. The image quadric coefficients indeed
have that height when a bounded number of plus-one real
integer points determine the image; otherwise the number
of actual partners is already bounded. The score \(L\)
originally has polynomial height, and the scaling by
\(a\) preserves that property.

## 2. An exact forbidden real hyperplane when b is nonzero

This is one checkable new constraint on the remaining
coefficient space, not a solution of that coefficient space.
For the canonical form (1), one always has
\[
                         b\ne0\ \Longrightarrow\ \ell+b\ne0 .
                                                               \tag{2}
\]
To see it, assume \(\ell=-b\). Reduce
\(4z^3+3s(s^2+bz+cs+d)^2+s^3-4L\)
by the second equation of (1) and write the remainder
as \(U(X)+s V(X)\).
In descending order the vanishing coefficients
\([X^7]U,[X^5]V,[X^6]U,[X^4]V,[X^5]U,[X^3]V\)
force, respectively,
\[
 \begin{split}
 A&=b/3,\qquad f=-b^2/3,\\
 C&=(b^3+72c+36m)/108,\qquad g=-b^4/36,\\
 D&=-b^2(b^3-36c-18m)/648,\\
 h&=(19b^6-504b^3c-144b^3m+1296c^2-2592cm
                           -7776d-2592m^2-1296)/3888 .
 \end{split}
\]
In these exact values the next coefficient
\([X^4]U\) equals
\[
             \frac{b}{729}\bigl((b^3+18c+36m)^2+972\bigr).
\]
It is nonzero over the reals when \(b\ne0\), proving (2).
This also shows explicitly that solving the two high
equations for \(d,h\), whose determinant is proportional
to \(b+\ell\) in the generic computation, does not
discard any real \(b\ne0\) chart.

## 3. Genuine integrality after fixed scaling and the arithmetic cut

For any smooth actual rational image point its unique
normalization preimage is rational (normalization is an
isomorphism on the smooth part). Singular image points
are boundedly many for each curve and are paid separately.
The actual \(s\) after our rational scaling lies on one
known fixed denominator lattice. Rearranging (1) makes
\(X\) a root of the monic integer-lattice polynomial
\[
 X^3-\tfrac34 fX^2-\tfrac34(g+\ell s)X
                             +\tfrac34(s^2-ms-h)=0.
\]
All evaluated coefficients have a **fixed** denominator,
uniformly over all actual points of the true image.
If \(N\) clears that denominator, the monic equation for
\(NX\) has integer coefficients (its terms acquire
powers \(N,N^2,N^3\)); the actual rational \(NX\) is
therefore integral. Both \(N\) and the heights of the
actual roots \(X\) are polynomial in \(M\), the latter by
the Cauchy root bound on this same equation. We did
not bound an independently chosen rational denominator
on a point-by-point basis.

Set \(Y=s-(\ell X+m)/2\). Its Weierstrass equation has
cubic
\[
   Y^2=-\tfrac43X^3+(f+\ell^2/4)X^2
                       +(g+\ell m/2)X+(h+m^2/4).          \tag{3}
\]
Now make the leading coefficient monic by multiplying
both \(X,Y\) by \(-4/3\), and take a sufficiently large
fixed polynomial-height common integral scaling in weights
two and three to clear all curve and coordinate denominators.
This gives an integral Weierstrass equation of polynomial
height and **integral** points for *every* actual smooth
image point. The map is injective on these points by (1):
\(X,Y\) give \(s,z\), hence \(t\) and both original roots.
This is a different input from a bounded rational point
height on a moving elliptic family.

Consequently the
[Helfgott–Venkatesh and fixed descent input](varying-j-integral-secant-models.md)
applies directly to the native cubic (3). If it has a
rational root, or its étale 2-division algebra is in a
fixed finite list, it supplies the absolute per-chart
\(O_\eta(M^\eta)\) actual points, without an assumption
on \(j\), a fixed score cubeclass, or a supplied
prime-square tag. For an irreducible moving 2-division
field \(K\) the same bound is
\(O_\eta(M^\eta|\operatorname{Disc}K|^{0.112})\)
using the already stated class-group version.
Using the
[first-actual-triple finite list](one-place-elliptic-triple-incidence.md)
and its exceptional set, these bounds give the
absolute \(M^\eta n^3\) shared degree-six cut whenever
the descent input applies (or explicitly with its field
loss), including \(b\ne0\). Genuine additional \(p,q\)
labels attach after both actual triples by their nonzero
matched gaps. There is as yet no uniform bound on the
2-division field or short common-curve selection for
generic actual collisions.

[Exact coefficient regression](../experiments/singular_sextic_canonical_normalization_checks.py)
checks the excluded real hyperplane and the real signed
\(L=56\) point against this canonical rational model.
