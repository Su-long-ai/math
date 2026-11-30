# Coefficient-sensitive cuts at the balanced cubic endpoint

This note continues the [rational normalization cut](balanced-cubic-rational-normalization-cut.md)
for a fixed integer cubic \(P\) with leading coefficient \(p_3\ne0\).
Use the same actual integer roots and indices
\[
 aP(x)+k\equiv0\pmod {q_0},\qquad (a,q_0)=1,
\]
and the balanced scales \(q_0=n^{5+O(\zeta)}\), \(x\)-box
width \(X\le n^{4/3+O(\zeta)}\), \(k\)-box width
\(L\le n^{1+O(\zeta)}\). All variable coefficients have polynomial
height. We consider an absolutely irreducible factor
\(F(x,k)\in\mathbb Z[x,k]\), made primitive, whose \(x\)-degree
is three and whose support is in
\[
 4i/3+j\le4 \qquad\text{for all occurring monomials }x^ik^j.
 \tag{1}
\]
Non-absolute factors cost only a bounded number of rational
points by intersection with their conjugates. Integer translations
do not create monomials outside (1). Curves with a monomial
strictly above (1) already save by lopsided Bombieri–Pila
at the balanced exponents.

Write \(A\ne0\) for the constant coefficient of \(x^3\); it
is constant in \(k\) by (1). Put \(G=aP(x)+k\),
\(c_0=ap_3\), and
\[
 R=c_0F-AG,\qquad
 g=\gcd(q_0,\text{all coefficients of }R),\qquad q'=q_0/g.
 \tag{2}
\]
If \(R=0\) then \(F\) is rational (linear in \(k\)), so this
does not happen for a positive-genus factor. The aim is to
remove all shapes other than
\[
 F=A x^3+A_2x^2+B xk+C k^2+D x+E k+F_0,\qquad C\ne0.
 \tag{3}
\]
In particular no moving positive-genus degree-four curve is
claimed to survive this local test.

## 1. Compressing \(x\) using the nonproportional coefficient modulus

The polynomial \(R\) has \(x\)-degree at most two. On an actual
point \(R/g\equiv0\pmod {q'}\), and substitution of
\(k=-aP(x)\pmod {q'}\) gives the integral polynomial congruence
\[
 U(x)=(R/g)(x,-aP(x))\equiv0\pmod {q'} .
 \tag{4}
\]
For \(0\le i\le2\), the highest degrees of the polynomials
\(x^i(-aP(x))^j\) are the distinct integers \(i+3j\).
Thus (4) is a nonzero polynomial equation before taking
residues. Moreover at each prime \(\ell\mid q'\) not dividing
\(p_3\), its polynomial is primitive modulo \(\ell\):
the composition map is triangular on the coefficient
coordinates indexed by \(i+3j\), with diagonal
\((-ap_3)^j\), all units. The input \(R/g\) is primitive
at every prime of \(q'\) by its definition. At the fixed
bad primes dividing \(p_3\), the same triangular matrix
has determinant of bounded valuation, because \(a\) is a
unit and the degrees are bounded. Thus the coefficient content
of \(U\) can remove only a fixed factor depending on \(P\)
from \(q'\). A primitive degree-\(d\) congruence gives at most
\(d\) classes of pitch \(\ell^{\lceil e/d\rceil}\) at modulus
\(\ell^e\), by interpolating all coefficients at separated
roots. CRT now supplies \(O_\eta(M^\eta)\) classes
\[
 x=z+S t,\qquad S\gg_P(q')^{1/d},\qquad d=\deg U.
 \tag{5}
\]
If \(U\) is constant nonzero, there are no roots unless
\(q'\) is bounded by the fixed content loss; that case
can be left in the large-\(g\) branch below.

When \(\deg_k F=2,3,4\), respectively, (1) gives
\(d\le7,9,12\). For example the highest possible term at
\(k\)-degree two is \(xk^2\); \(x^2k^2\) is outside (1).
An irreducible factor remains irreducible under the invertible
affine substitution in (5). Terms of the original top
homogeneous degree scale by the expected powers \(S^i\);
the nonzero leading monomials needed in the lopsided bound
are retained. Both widths are at most polynomial height.

For reference, small \(g\le n^{1/3-\gamma}\) always gives
a strict saving already. If \(\deg_k F=2\), (5) gives
new \(x\)-width \(X/S\ll n^{2/3-c\gamma}\) and lopsided
Bombieri–Pila gives \((X/S)^{1/2}M^\eta\) from the \(k^2\)
monomial, or from an appropriate term of \(k\)-degree two;
the latter can only enlarge the support weight. If
\(\deg_k F=3\) or \(4\), the corresponding bounds use
\((X/S)^{1/3}M^\eta\) or \((X/S)^{1/4}M^\eta\)
and give larger margins. Add \(O(1)\) inside each width
when it is shorter than one. Choose all losses small in
the fixed margin. This leaves \(g\ge n^{1/3-\gamma}\),
and regards this as a quantitative lower bound on a
genuine integer coefficient divisor, not a mere modulus label.

## 2. Large coefficients survive primitive compression

A needed point is that the divisor of the top coefficients in (2)
is not erased when \(F(z+St,k)\) is made primitive.

At a prime \(\ell^b\Vert g\), put \(w=v_\ell(c_0)=v_\ell(p_3)\).
If \(b>w\), then \(v_\ell(A)=w\). Indeed \(F\) and \(G\)
are coefficient-primitive at \(\ell\), and coefficient vectors
of unequal minimum valuations could not have difference
divisible by \(\ell^b\). Dividing (2) by \(\ell^w\) yields
\(F\equiv uG\pmod{\ell^{b-w}}\) with \(u\) a local unit.
After any integer \(x\)-affine substitution \(x=z+St\)
and any integer \(k\)-translation, the reduction remains
nonzero and primitive modulo \(\ell\), even when \(\ell\mid S\):
\(G\) has coefficient 1 on \(k\). Thus the coefficient content
removed after substitution contains no such prime factor.
If \(b\le w\) the lost divisor at this prime is bounded
by \(\ell^w\). In particular every non-\(x^3\) top-degree
monomial of total degree at least three remains divisible
by \(g/O_P(1)\) in the primitive transformed polynomial,
in the sense that the divisor obtained by subtracting
the fixed valuation \(v_\ell(p_3)\) at each prime divides it.
Indeed all these monomials are absent from \(G\);
scaling a top monomial by \(S^i\) cannot remove its divisor.
Translations do not affect the top homogeneous part.

## 3. Applying the coefficient-height estimate

We use the coefficient-sensitive consequence in Remark 2 of
[Ellenberg–Venkatesh, On uniform bounds for rational points on
non-rational curves](https://math.stanford.edu/~akshay/research/tdd.pdf):
for a primitive irreducible degree-\(m\) affine plane polynomial
with top homogeneous form \(F_m\), the square-box count is
\[
 O_{m,\eta}\!\left(H^{1/m+\eta}\|F_m\|^{-1/m^2}+H^\eta\right).
 \tag{6}
\]
The scale is the enclosing square's side; we first translate
it to the origin, which leaves the top form unchanged.
The application here is to the explicit top-form height,
not a genus-only improvement or a conjectural bound.

If the total degree is four, (1) shows the degree-four
monomial is \(k^4\). Its coefficient has magnitude at least
\(g/O_P(1)\) by (2). The lower bound from Section 1 makes
(6) a strict saving over \(n^{1/3}\) with \(H=X\).
For total degree three and a nonzero top mixed term \(x^2k\),
\(xk^2\), or \(k^3\), the same top-form bound applies.
If \(g\ge n^{1+\gamma'}\) for a fixed small \(\gamma'>0\),
use (6) directly with \(H=X\); the gain in the coefficient
more than covers the gap from \(n^{4/9}\) to \(n^{1/3}\).

Otherwise \(g\le n^{1+\gamma'}\), so \(q'\ge n^{4-\gamma'-O(\zeta)}\).
For degree three one has \(\deg_k F\le3\), and (5) yields
\(S\gg n^{(4-\gamma'-O(\zeta))/9}\).
Thus the compressed \(x\)-width is strictly below \(n\)
for all sufficiently small fixed losses. Use (6) in the
square of side \(n^{1+O(\zeta)}\) on each progressions'
primitive substituted polynomial. Section 2 ensures its
top-form height is still \(\gg_P g\), not lost on making
the polynomial primitive. Since there are only subpower
many progressions and \(g\ge n^{1/3-\gamma}\),
this is again a strict power saving. A nonzero \(x^3\)
coefficient of magnitude at least \(n^{1+\gamma'}\)
also gives a saving directly in (6).

In the remaining degree-three case there is no mixed
cubic term, and no \(k^3\) term. The \(k\)-degree-one
case is already excluded by the rational graph cut.
Thus only (3), with sole cubic top term \(Ax^3\) and with
\(A\) not large enough for (6) alone, remains. This is a
moving Weierstrass-type family; converting to a monic
Weierstrass model can enlarge the box, so a standard
square-box elliptic count cannot simply be applied at
side \(n\). The subsequent [birational top-form cut](balanced-cubic-weierstrass-blowup-cut.md) supplies the needed bound on (3).
