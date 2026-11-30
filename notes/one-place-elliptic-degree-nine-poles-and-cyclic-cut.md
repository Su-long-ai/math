# Degree-nine pure one-place elliptic images: two pole patterns and no cyclic small-centroid chart

This starts the next genuine degree after the completed
[degree-six cut](singular-sextic-shape-faltings-cut.md).
On a noncube pure score surface a rational degree-nine
one-place genus-one image has exactly two possible pole
patterns. In the small-centroid pattern the rational cyclic
centroid cover is **impossible**, both with and without a
\(z\)-linear term in the actual \(t\)-equation.
This does not cut arbitrary noncyclic small-centroid images
or the full large-centroid pattern.

## 1. The actual pole patterns

Use the notation of the [rank-one
noncube surface argument](singular-one-place-elliptic-degree-six.md).
Let \(L\ne0\) be a noncube rational pure score and choose
its rational boundary flex to be \([1:-1:0:0]\) by
permuting the signed roots. Put \(s=x+y,\ t=x-y\), so
\[
                  4z^3+s(3t^2+s^2)=4L .
\]
A rational one-place degree-nine image has class \(3D_\infty\),
so the affine equation of its cubic section is
\[
                            s^3+F_2(s,t,z)=0,
                       \qquad \deg F_2\le2 .
\]
The leading \(s^3\) boundary term follows from the known
contact \(9[1:-1:0]\) and restriction to the plane cubic
at infinity. The pole order of \(t\) at the sole point
of the normalization is 9, and \(s,z\) have smaller pole
orders. Constant \(s\) would make the image planar of
degree at most three. With \(m=\operatorname{pole}(s)>0\),
leading cancellation in the pure score gives
\(3\operatorname{pole}(z)=m+18\), since \(3s t^2\)
has higher order than \(s^3\). Thus
\[
              (\operatorname{pole}(s),\operatorname{pole}(z),
                \operatorname{pole}(t))=(3,7,9)\ \text{or}\ (6,8,9).
\]
In the \((3,7,9)\) pattern all quadratic monomials of
weight greater than 9 have distinct weights:
\(t^2,tz,z^2,st,sz\) have weights \(18,16,14,12,10\).
Vanishing of the section forces their coefficients zero
in descending order. The pole-nine \(s^3\) term forces
a nonzero \(t\)-coefficient. Hence it is the genuine chart
\[
              t=T(s)+b z,\qquad \deg T=3.                \tag{1}
\]
In the \((6,8,9)\) pattern the highest pole \(18\) must
cancel between \(s^3\) and \(t^2\), so \(t^2\) has nonzero
coefficient, and completing the square gives
\[
              (t+\gamma z+\delta s+\epsilon)^2
                            =\kappa s^3+Q_2(s,z),
                    \qquad \kappa\ne0,\ \deg Q_2\le2.    \tag{2}
\]
One cannot deduce that the cross terms already vanish in
this second pattern: cancellation of the top two leading
terms can leave lower pole terms.

## 2. No rational cyclic small-centroid chart with b=0

If \(b=0\) in (1), the degree-three centroid projection
is geometrically cyclic and the function field is the
normalization of
\[
                       z^3=L-s(3T(s)^2+s^2)/4 .
\]
The polynomial on the right has degree seven. Ramification
over infinity has index three. By Riemann--Hurwitz the
elliptic normalization allows exactly two distinct finite
roots with multiplicity not divisible by three. Since the
degree is seven, their two multiplicities must both be
\(2\bmod3\); the only multiplicity partitions are \((5,2)\)
and \((3,2,2)\). In either case the unique root of multiplicity
at least three, \(\sigma\), is rational. Also \(\sigma\ne0\)
since \(L\ne0\), and \(T(\sigma)\ne0\) by the first derivative
equation. Set \(u=T(\sigma)/\sigma\in\mathbb Q^*\).
Writing \(s=\sigma(1+y)\), the exact triple-contact jet is
\[
 \frac{T(s)}{\sigma}
  =u-\frac{u^2+1}{2u}y+\frac{(u^2-1)(3u^2+1)}{8u^3}y^2+\mu y^3,
 \qquad
    \mu\ne0,\quad \frac{4L}{\sigma^3}=3u^2+1 .
\]
The linear and quadratic coefficients follow from the first
and second derivatives of the true cubic score (the cubic
coefficient of \(T\) is free at that jet stage).

After removing the factor \(y^3\), the residual degree-four
polynomial for the cubic score is a nonzero constant times a
monic square. This is true in both partitions, including when
one square root vanishes at \(y=0\) in the multiplicity-five
case. Equating its coefficients to a monic quadratic squared,
the two top nontrivial coefficients first determine the
quadratic's lower coefficients. The two remaining conditions,
after nonzero denominators are cleared, are
\[
 \begin{split}
 -4\mu u^3-45u^4+14u^2-1&=0,\\
 12\mu^2u^6-1476\mu u^7+120\mu u^5+12\mu u^3
                -405u^8+140u^6+42u^4-36u^2+3&=0 .
 \end{split}
\]
Their resultant in \(\mu\) is
\[
              4u^6(70875u^8-29284u^6+3642u^4-180u^2+3).
\]
The octic has no root modulo 13, as is verified by testing
the 13 residues. Its leading coefficient is a 13-unit, so a
rational root has 13-unit denominator (or use the rational
root theorem). Thus no nonzero rational \(u\) fits the
actual equation, and the chart is impossible.

## 3. No rational cyclic small-centroid chart with b nonzero

If the actual degree-three centroid map of (1) is
geometrically cyclic, then its deck transformation fixes
the unique pole and has order three. As in the completed
[degree-six trace model](singular-sextic-trace-norm-and-cubeclass.md),
the trace-zero order-two coordinate \(U\) satisfies
\(U^3=Q(s)\), with \(Q\) quadratic of nonzero leading
coefficient \(q_2\). This follows from the origin-preserving
order-three action on a short \(j=0\) model: \(s\) is linear
in the odd Weierstrass coordinate, and a trace-zero
order-two function is a constant multiple of the even one.

In this degree-nine case \(1,U,s,U^2,Us,s^2,U^2s\) are
the basis of functions of pole order at most seven.
The trace-zero part of the actual \(z\) is therefore
\[
                   \zeta=z+b^2 s/4=A(s)U^2+B(s)U
\]
with \(A,B\) linear and \(A\) of degree one. If \(a_3\) is
the cubic coefficient of \(T\), cancellation of the pole
of the true score gives
\((\operatorname{lc} A)^3 q_2^2=-3a_3^2/4\).
Thus \(\operatorname{lc} A=-3r^2\) for a nonzero rational
\(r\) by squareclasses. Scaling \(U\) by \(r\), one can
arrange \(A(s)=-3s+\gamma\), and the sign of \(U\) can
make \(q_2=a_3/6\). These are global rational scalings
of the model, not artificial conclusions about actual
integer coordinates.

The trace and norm coefficients of the depressed
\(\zeta\) cubic now are
\[
 \mathcal P=-3 A B Q,\qquad \mathcal N=Q B^3+A^3Q^2 .
\]
On the actual score surface one still has
\(\mathcal P=(3b/2)s(T-b^3s/8)\), since \(t=T+bz\).
The \(s^4\) coefficient forces \(\operatorname{lc} B=b\),
so \(B=b s+\delta\). At \(s=0\), the identities
\(\mathcal P(0)=0,\ \mathcal N(0)=L\ne0\) force
\(Q(0)\ne0\), exactly one of \(\gamma,\delta\) zero.
Eliminate \(T\) as in the degree-six trace norm, which is
valid in every degree of \(T\) here:
\[
 s\mathcal N+\frac{\mathcal P^2}{3b^2}
   -\frac{b^2s^2}{8}\mathcal P+\frac{64-b^6}{256}s^4-Ls=0 .
\]
Reducing this exact identity modulo \(Q\) gives
\[
 Q(s)\mid K s^3-L,\qquad K=(64-b^6)/256 .
\]
Since \(L\ne0\), \(K\ne0\). A rational quadratic factor of
\(s^3-L/K\) is possible only if \(L/K=\xi^3\) for rational
\(\xi\ne0\); then \(Q=q_2(s^2+\xi s+\xi^2)\).
This is the sole rational quadratic factor, because
its discriminant is \(-3\xi^2\).
After dividing by \(Q\), the full identity reads
\[
 sB^3+sA^3Q+3A^2B^2Q/b^2
               +(3b^2/8)ABs^2+(K/q_2)s(s-\xi)=0 .        \tag{3}
\]
If \(\delta=0\), then \(B=bs,\gamma\ne0\). Dividing
(3) by \(s\) leaves the term \(\gamma A^2Q\) of degree
four, and all other terms degree at most three, impossible.
If \(\gamma=0\), then \(A=-3s,\delta\ne0\); after division
by \(s\), the combined second and third terms are
\[
                  (27\delta/b^2)s Q(2b s+\delta),
\]
again a nonzero degree-four term while all other terms
have degree at most three. This proves the cyclic exclusion
for all rational \(b\ne0\). It is not an exclusion of
noncyclic \(j=0\) elliptic images.

## 4. A genuine projection constraint in the large-centroid chart

If the affine section (2) is **already even in the actual
\(t\)**, not just after a nontrivial linear shear, then
\(t^2=\kappa s^3+Q_2(s,z)\). Eliminating \(t^2\) from the true
score gives an affine plane equation in \((s,z)\) of degree
four, with weighted top form \(4z^3+3\kappa s^4\) for weights
\(3,4\). This top binomial is geometrically irreducible
because \(3,4\) are coprime; hence the whole polynomial
is geometrically irreducible by the positive-weight
leading factor argument. Its projection to \(s\) has
degree three. At a pole of \(s\) on its normalization,
the top Newton terms force \(3\operatorname{pole}(z)=
4\operatorname{pole}(s)\), since all other weighted
degrees are below 12; this can also be read as the
unique leading Newton slope of its monic cubic in \(z\).
The divisibility of the pole order of \(s\) by three,
and degree three of the projection, give one pole with
orders \((3,4)\). The map from the true elliptic
normalization is therefore degree two and ramifies at
infinity, since the true orders above are \((6,8)\).
Riemann--Hurwitz forces this plane image's normalization
to have genus zero. Its sole infinity place is rational,
so it is a rational parameter line with actual polynomials
\(s=S(u),\ z=Z(u)\) of degrees 3 and 4.
The symmetry lift \(t^2=\kappa S(u)^3+Q_2(S(u),Z(u))\)
is a true degree-nine polynomial, with squarefree part
of degree three (count finite odd multiplicities).
This is a restrictive structural chart, not a count
of its rational coefficients or integrals, and is not
asserted when the shear in (2) is nontrivial.

[Exact small-centroid regression](../experiments/one_place_degree_nine_cyclic_checks.py)
checks the true cubic jet, both equations for its square
condition, the octic modular obstruction and the two
degree-four contradictions. No generic genus-one curve
selection or main scalar bound follows from this note.
