# Paying rational local curves in an isolated short-direction score box

**PROVED receiver; unrestricted scalar eighth moment OPEN.** This continues [the common short-direction alternative](https://github.com/Su-long-ai/math/blob/5d05a1b82a9f28bb600103d081b4d3c09ffcc9d9/checkpoints/original-greedy-cubic-labels-and-true-spectrum-jumps.md). It prices actual genus-zero local curves near the short direction, not merely integer points satisfying a modular model. It does not show that the isolated direction must have a sufficiently large nonzero residual or that the remaining local curves have genus zero.

Use integral primitive strides \((b,c)=1\) for the statement below, score equation
\[
  f(x)=a+b u+c v,\qquad u,v\in\mathbb Z,\quad 0\le u\le U ,
\]
and a genuine primitive short direction \((q,-p)\) with nonzero residual \(d=bq-cp\), \(q\ne0\), \(c\ne0\). Put \(g=\gcd(q,c)>0\), \((q',c',d')=(q,c,d)/g\), and \(\ell=p u+q v\). Then \((q',d')=1,\ a\in\mathbb Z\), and on the same actual points
\[
                q'(f(x)-a)-c'\ell=d'u.                              \tag{1}
\]
In a true raw interval \(x=x_0+h\) of length \(R\), with \(x_0\) an integer left endpoint and \(1\le R\le M\), let \(Q_2(h)\) be the quadratic Taylor polynomial of \(q(f(x_0+h)-a)/c\). With \(\alpha_f=\operatorname{lc}(f)\ne0\),
\[
          |\ell-Q_2(h)|\le (|\alpha_f q| R^3+|d|U)/|c|.             \tag{2}
\]
Assume the last quantity is at most \(M^{-\eta}\), fixed \(\eta>0\), with original coordinates, data and moduli all of polynomial height.

Let these actual points in coordinates \((h,\ell)\) lie on one bounded-degree rational curve with a polynomial-height rational normalization. This last hypothesis is available on a bounded-degree absolutely irreducible genus-zero plane curve of polynomial height if there are at least three distinct nonsingular actual rational points, by [the existing three-real-point height argument](balanced-cubic-rational-normalization-cut.md#1-a-polynomial-height-rational-normalization). There are only a bounded number of singular points. If the normalized coordinate functions have at least two distinct geometric poles in total, the original curve points cost \(M^{o(1)}\). If they have a single common pole and \(h\) is nonconstant of degree \(s\) on the normalization, their count on the actual bin is
\[
                  M^{o(1)}\left(1+(R^3/|d'|)^{1/(3s)}\right).     \tag{3}
\]
In particular if \(|d'|\ge R^3 M^{-o(1)}\), *every* such supplied genus-zero component costs only \(M^{o(1)}\) actual roots in the original bin. A constant \(h\) costs one actual root. If the same score labels arise on finitely many conjugate components of a non-absolutely irreducible rational plane curve, their rational intersection points are counted separately by Bézout.

## 1. Where the rational-curve input is used

The multiple-pole argument in [the earlier balanced rational normalization cut, §2](balanced-cubic-rational-normalization-cut.md#2-at-least-two-poles-a-binary-form-count) applies verbatim to integral coordinates \(h,\ell\) here. In each homogeneous coordinate quotient \(A(a,b)/B(a,b)\), the primitive parameter \((a,b)\) has polynomial height (rational root theorem from one nonconstant coordinate of bounded height). Two Bézout charts show \(B(a,b)\) divides a fixed nonzero polynomial-height integer. If some irreducible denominator factor has degree at least three, use [Bombieri–Schmidt](https://doi.org/10.1007/BF01405092) on each possible nonzero divisor value; if quadratic, use the uniform nonzero quadratic-norm and unit count; otherwise two distinct rational linear factors across the quotients determine \((a,b)\) from their two divisor values. This accounts also for poles at infinity. No curve is declared rational merely because it has one rational infinity point.

With one common pole it is rational; move it to infinity by a projective change of polynomial height. Then both \(h\) and \(\ell\) are rational-coefficient polynomials in a rational parameter. If \(h=A(t)/D_0\), \(A\) integral and nonconstant, \(h(a/b)\in\mathbb Z\) on a reduced pair implies \(b\mid\operatorname{lc}(A)\) by reducing the cleared identity modulo \(b\). Fix any one of the divisor-many \(b\)'s with \(b>0\); the parameter is now its integer numerator. Each integrality condition of the two coordinates is a genuine univariate polynomial congruence modulo a fixed polynomial-height denominator. Both can be simultaneously divided into \(M^{o(1)}\) actual AP classes, such that on every whole AP both coordinate polynomials are integer-valued.

For the last fact: at a prime power, factor the relevant nonzero polynomial in the \(p\)-adic algebraic closure. A solution is associated to a root \(\xi\) maximizing \(v_p(t-\xi)\). Every integer \(s\) in the ball about \(t\) of radius \(p^{-\max(0,\lceil v_p(t-\xi)\rceil)}\) still satisfies the congruence, since each valuation in the product does not decrease. For a fixed nearest root these solution balls are nested, so the largest covers all of them. An exact root is covered by the nearby points in the same root class (take sufficiently high finite precision, since the congruence exponent is finite). Thus at most the degree many integer residue balls suffice. Constant polynomials are immediate. CRT intersects the two lists; powers, leading coefficients at ramified primes and varying moduli of the individual balls are allowed.

## 2. One pole: the near-quadratic approximation also pays all high-degree labels

In each AP class use its true integer parameter \(k\) so that \(h=H(k)\), \(\ell=L(k)\) are integer-valued rational polynomials on all integer \(k\), with \(\deg H=s\ge1\). Write \(B=\operatorname{lc}(H)\ne0\). The degree here is after normalization, not the total degree of the original defining polynomial.

* If \(\deg L>2s\), the real polynomial \(L(k)-Q_2(H(k))\) has leading coefficient \(\operatorname{lc}(L)\). Its absolute value is at least \(1/\deg(L)!\), by applying the top finite difference to the integer-valued \(L\). Its sublevel set of width \(O(M^{-\eta})\) in (2) is in a bounded number of bounded intervals, by the real root-distance bound for a polynomial of bounded degree. Thus there are \(O(1)\) actual integer parameters. This argument includes \(\deg L=3s\) where the leading terms in the modular polynomial could cancel, and no unit leading coefficient of \(L\) is assumed.
* If \(\deg L\le2s\), the polynomial
\[
                       q'(f(x_0+H(k))-a)-c'L(k)
\]
has degree \(3s\) and leading coefficient \(q'\alpha_f B^3\), and its actual values are multiples of \(d'\) by (1). At a prime \(p^j\Vert d'\) use the leading-coefficient Lagrange formula at \(3s+1\) distinct parameters in different classes modulo
\[
 p^{d_p},\qquad d_p=\max\big(0,\lceil (j-v_p(\alpha_f)-3v_p(B))/(3s)\rceil\big).
\]
If so many classes were occupied, each term computing the leading coefficient would have valuation at least \(j-3s(d_p-1)>v_p(q'\alpha_f B^3)\), since \(q'\) is a unit at this prime. This is a contradiction. **The lower coefficients need not be integral:** interpolation uses only the true integer divisibility of the values actually attained. CRT gives \(M^{o(1)}\) lanes of common pitch \(P_0=\prod p^{d_p}\). Since \(B\in(1/s!)\mathbb Z\), \(|B|P_0^s\gg_{f,s}|d'|^{1/3}\) (multiply the inequalities over primes and charge only the fixed factorial denominator and fixed leading coefficient). The real constraint \(H(k)\) in a width \(R\) interval confines \(k\) to \(O_s(1)\) intervals of length \(O_s((R/|B|)^{1/s})\). Intersecting with the genuine lanes gives (3).

Thus the shared short direction is used simultaneously in the real condition (2) and the arithmetic one (1). This supplies the zero-genus price at the large-residual scale, using [the saturated local determinant](original-saturated-taylor-score-box-curve.md) only when local curves are actually present. Positive-genus curves and small \(|d'|\) are unpriced by this conclusion. If \(d=0\) in the primitive-stride setting, then \(q=\pm c,p=\pm b\) and the claimed shortness alone already contradicts \(|c|\gg U\); in a nonprimitive presentation a large common score divisor would instead require the usual root-coset price.
