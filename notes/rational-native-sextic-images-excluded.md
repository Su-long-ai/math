# No rational one-place degree-six image at a noncube pure score

At a nonzero pure cubic score \(L\) which is not a rational cube,
there is **no rational one-place curve of image degree six defined
over \(\mathbb Q\)**. The proof covers the noncyclic case as well
as the easier cyclic discriminant cut. Its arithmetic step is an
exact polynomial ideal-membership certificate followed by a small
projective obstruction modulo 7; it is not a finite sample of
parameters or an assumption on how many integral points fit a curve.

For the [true native ternary star](native-ternary-star-cubeclass-and-polynomial-degree-cut.md),
the score classes \(1,2\) were already removable by actual binary
divisors. After that deletion, there is no noncancelling rational
polynomial map of maximum degree at most eight through a genuine
leaf. The first possible degree is now nine. This is a statement
about genuine polynomial curves, not about arbitrary stars.

## 1. Exact four-parameter normalization

Use the [rational Picard-class and pole argument](singular-one-place-elliptic-degree-six.md#1-rational-divisor-class-at-noncube-scores)
for the score surface \(X^3+Y^3+Z^3=L\).
The rational image class of degree six is \(2D_\infty\), its
one rational infinity branch lands on a rational Fermat flex,
and, after a permutation of the signed roots, the affine
variables
\[
 s=X+Y,\qquad t=X-Y,\qquad z=Z
\]
have pole orders \((3,6,5)\), respectively.
The image is the quadric section
\[
 t=a_s s^2+bz+c_s s+d_s,\qquad a_s\ne0.
\]
The normalization is \(\mathbb P^1_\mathbb Q\) because the
unique infinity point is rational, with all three functions
polynomial in a rational coordinate \(u\).

Let the original leading coefficients of \(s,z,t\) be
\(a,b_5,c_6\). The exact score \(4z^3+s(3t^2+s^2)=4L\)
gives \(4b_5^3+3ac_6^2=0\).
Changing the parameter by the nonzero rational slope
\(-2b_5/c_6\) makes the leading coefficients
\(\sigma,-3\sigma,6\sigma\), respectively.
Translate this new parameter to kill the quadratic term
of \(s\). Thus write \(s=\sigma R\), \(z=\sigma Z_0\),
\(t=\sigma T\), \(C=L/\sigma^3\), and
\[
 \begin{split}
 R(u)&=u^3-3ku-h,\\
 Z_0(u)&=-3(u^2+l u+m)R(u)+A(u^2-2k)+Bu,\\
 T(u)&=6R(u)^2+b Z_0(u)+c R(u)+d.
 \end{split}                                                   \tag{1}
\]
Here the various lowercase and uppercase coefficients in (1)
are rational shape variables, not root-set cardinalities.

To verify the remainder shape, at each root of \(R\) one has
\(Z_0^3=C\). A rational root of \(R\) would give a rational
cube root of \(C\), impossible. Thus \(R\) is an irreducible
cubic and the degree-at-most-two remainder \(Z_0\bmod R\)
has trace zero: it is a cube root of \(C\) in this degree-three
field. The trace of \(u\) is zero and the trace of \(u^2\)
is \(6k\), giving exactly the two terms in (1).
Reducing its exact cube modulo \(R\) gives the additional
necessary field relation
\[
                         A^2k^2+ABh+kB^2=0.                 \tag{2}
\]
For example the two nonconstant coefficients of
\((A(u^2-2k)+Bu)^3\bmod R\) are this relation times
\(3A,3B\), respectively, and \(A,B\) are not both zero.

Let
\[
             G(u)=4Z_0(u)^3+R(u)(3T(u)^2+R(u)^2).
\]
It is constant. The highest coefficient (degree fifteen)
cancels by construction. In order, the coefficients in
degrees \(14,13,12,11,9\) solve for \(b,m,c,B,d\).
All five pivots are nonzero constants, so there is no
omitted denominator branch. The first four substitutions
are
\[
 \begin{split}
 b&=-3l,\qquad m=(3l^2-8k)/4,\\
 c&=3(-4A+8h+12kl-5l^3)/4,\\
 B&=(8Al+48k^2-24kl^2+3l^4)/16.
 \end{split}
\]
The degree-nine coefficient is affine in \(d\) with
coefficient \(36\); the checker performs that last
substitution exactly. Degree ten and the redundant degree
seven are not needed. Thus in the four rational variables
\(A,h,k,l\), the seven residual coefficients in degrees
\(8,6,5,4,3,2,1\), and (2), all vanish.

## 2. An exact rational membership and its projective obstruction

Let \(I\) be the ideal of those eight polynomials over
\(\mathbb Q[A,h,k,l]\) after the substitutions.
The [exact certificate driver](../experiments/rational_native_sextic_elimination_checks.py)
computes the characteristic-zero elimination ideal and verifies
its explicit generator, in particular proving that
\[
                                  P_8(A)P_{40}(A)\in I.
\]
The first factor is
\[
                P_8(A)=1215A^8-7020A^6-486A^4-108A^2-1.
\]
The twenty-one integer coefficients of the even polynomial
\(P_{40}\) are recorded in the same driver. This is checkable
directly by ideal membership; one does not need to reproduce
a numerical or modular Gröbner lift. Both factors have
no projective root over \(\mathbb F_7\).
Their leading coefficients modulo 7 are \(4,5\);
their values at \(0,\ldots,6\) are respectively
\[
 (6,5,5,4,4,5,5),\qquad (1,2,5,2,2,5,2).
\]
If a rational \(A=a_0/b_0\) in lowest terms were a root
of either, the primitive pair \((a_0,b_0)\bmod7\) would
be a projective root of its homogenization: when \(b_0=0\)
the leading coefficient is nonzero, and otherwise use the
displayed actual affine values. This is impossible.
Therefore (1) cannot exist, proving the whole degree-six
image exclusion. The proof does not assert that all
one-place images of other degrees are absent.

## 3. Application to degrees six, seven, and eight

The genuine star cut above proves that off the actual
score classes \(1,2\), any polynomial ternary map has
maximum degree a positive multiple of three, at least six.
If that maximum degree were six, its image degree would
divide six (intersect the projective map with a general
hyperplane), and must itself be a multiple of three by
the Picard argument. The image is rational by Lüroth and
has exactly one point over infinity on its normalization:
the polynomial parameter map has only one pole and is
surjective onto that normalization.

Image degree six is excluded above. Image degree three
would be the plane section through the flex tangent,
\(s=s_0\). If \(s_0=0\), no rational point exists on that
section at noncube score; if \(s_0\ne0\) its normalization
has genus one unless \(L=s_0^3/4\), which is the removed
rational cubeclass \(2\). Thus a possible double cover
of a degree-three image is also absent.
This yields the advertised minimum possible maximum
degree nine on the genuine surviving pure-cube star.
