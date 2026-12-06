# Genuine variable two-boundary carriers with one mixed S-unit key

This is a positive counting cut on the original \((j,k,g,t)\) rows, not a geometric section test and not the \(JK,G\)-only norm family. It gives \(M^{o(1)}n\) original rows per true level for a different class of genuine bidegree-\((2,2)\), two-slope carriers, including arbitrarily variable coefficient functions of the original score \(G\). It does not assert that every such carrier has the certificate below.

## 1. A physical unit certificate

Keep the exact original variables
\[
     j=x-y,\quad k=u-v,\quad g=f(x)-f(y),\quad
     g-t=f(u)-f(v),\quad t\ne0,\quad f(z)=z^3+\kappa z.
\]
Use the live original chart \(jk\,g(g-t)\ne0\), so \(j\mid g,\ k\mid g-t,\ \gcd(j,k)\mid t\). Assume all heights are polynomial in \(M\), and that degrees and height exponents of the supplied equations below are bounded. Write \(L=M^{o(1)}\).

Let an original irreducible carrier component \(S\) satisfy
\[
               F(J,K,G)=H(J,K,G)\Psi(J,K,G)-cJ^m=0,       \tag{1}
\]
where \(H,\Psi\) have integer coefficients after clearing denominators, \(c\ne0\) is a fixed polynomial-height integer at this level, and \(m\ge1\) is fixed. Suppose
\[
                     H(0,K,0)=B K^\ell,\qquad B\ne0,     \tag{2}
\]
with \(\ell\ge0\), and \(H\) is nonconstant on \(S\). The latter holds in particular if \(S\) contains the entire first distinguished boundary \(K=0,G=t\) and \(H(J,0,t)\) is nonconstant.

Every original row on \(S\) satisfies \(H(j,k,g)\ne0\) and \(H(j,k,g)\mid c j^m\). For a prime \(p\) dividing this actual key but not \(cBt\), one has \(p\mid j\), hence \(g\equiv0\pmod p\). As \(k\mid g-t\), this implies \(p\nmid k\). Equation (2) gives \(H(j,k,g)\equiv Bk^\ell\not\equiv0\pmod p\), a contradiction. Thus **all** prime divisors of \(H(j,k,g)\) lie in the one early fixed integer \(cBt\), not in a variable later menu.

There are only \(L\) signed values of this physical key: their integer sizes and the product of the allowable primes have polynomial height; the standard height-bounded \(S\)-unit count is detailed in the [original one-slope receiver](https://github.com/Su-long-ai/math/blob/ea37b272/notes/original-one-slope-gap-score-carrier.md). For each of these values \(s\), the proper cut \(S\cap\{H=s\}\) is a bounded-degree curve or finite set. Its inverse in the original four-root level is again dimension at most one on \(jk\ne0\): \((j,k,g)\) gives at most two actual first midpoints and at most two actual second midpoints, by their quadratic chord formulas. Degrees of the inverse are bounded by the fixed original polynomial equations. On each nonempty curve component use a nonconstant **actual raw coordinate**, with its at most \(n\) allowed values and bounded-degree fibres. This costs \(O_D(n)\) original rows, so the entire carrier satisfying (1)–(2) costs \(O_D(Ln)\).

The stated operation is not an effective claim that an arbitrary two-slope carrier admits a low-height \(H,\Psi\). The certificate is an input verified on the given carrier, and its coefficient heights matter for the count of \(S\)-units.

## 2. Both orientations and both real score packets

The same proof allows an additional factor from the early score \(g\), on replacing (1) by \(H\Psi=cJ^mG^a\) and requiring the stronger entire-section restriction \(H(J,K,0)=B K^\ell\). Then any prime outside \(cBt\) dividing the right side divides \(g\), even if it divides \(j\) through \(g\), and the same argument works with \(k\) a unit. There is a separate literal swapped statement using \(k,g-t,-t\), not an independent replacement of prime roles.

In particular the following two-score certificate works for any bounded fixed nonnegative exponents \(m_1,m_2,a,b\):
\[
 \begin{split}
 H\Psi&=cJ^{m_1}K^{m_2} G^a(G-t)^b,\\
 H(J,K,0)&=B K^\ell,\qquad H(J,K,t)=D J^r,\qquad BD\ne0.
 \end{split}
\]
For any \(p\not\mid cBDt\) dividing the original key, the right side makes \(p\) divide \(g\) or \(g-t\). It cannot divide both at this true nonzero level. The appropriate entire section then makes \(H\) a unit since \(k\mid g-t,\ j\mid g\). The same nonconstant-key count applies. These are physical valuation tests, not independent uniform distribution assumptions at the two marks.

## 3. A genuinely two-slope family outside the score-product norm

For example take nonzero integer \(\lambda\) and fixed-degree integer polynomials \(A(G),B(G),C(G)\), and define
\[
 \begin{split}
 H&=A(G)J+B(G)K+C(G)JK,\\
 F&=H(G+\lambda JK)-tA(t)J .
 \end{split}                                                       \tag{3}
\]
Assume \(A(t) B(0)\ne0\). Here the certificate is \(c=tA(t)\) and \(H(0,K,0)=B(0)K\). Both original distinguished boundary lines lie on \(F=0\). On a component containing both, \(H\) is nonconstant by \(H(J,0,t)=A(t)J\), hence the previous theorem applies. Components missing an axis are already paid by the [uniform missing-axis bound](https://github.com/Su-long-ai/math/blob/87ef0e9a400e6a7d7adb272e151809976e7f37df/notes/original-two-chord-surface-boundaries.md), so no irreducibility assumption on this particular family is required for its overall count.

The carrier (3) has gap bidegree at most \((2,2)\). It has **both genuine slopes in both orientations** provided
\[
 A(t)+tA'(t)\ne0,\quad (B(t),C(t))\ne(0,0),\quad
                              (A(0),C(0))\ne(0,0).
\]
Indeed the \(K\)-constant term is \(J[GA(G)-tA(t)]\) with simple zero at \(G=t\), while the other two \(K\)-coefficients restrict nontrivially there. For the swapped test the constant term in \(J\) is \(GB(G)K\) with simple zero at \(G=0\), and the two other coefficients restrict to \(-tA(t)+\lambda B(0)K^2\) and \(\lambda K[A(0)+C(0)K]\), respectively. The Newton data in each case are exactly \((1,0,0)\), the two different slopes \(0,1\). The terms \(JGA(G)-tA(t)J\) and \(GB(G)K\) also show that (3) is not a polynomial in the score and \(JK\) alone. This is a new priced class, not a repeated proof of the scalar \(JK,G\)-norm.

The [exact regression](https://github.com/Su-long-ai/math/blob/2336726778704b9c3ec45aa6fbaf7a48df0046ee/experiments/support-two-boundary-mixed-unit-key.js) verifies 17,144 four-distinct original rows and 62,536 attached prime checks. A single genuinely variable irreducible fixture is
\[
 (x,y;u,v)=(8,2;16,23),\quad \kappa=-4,\quad
 (j,k,g,t)=(6,-7,480,8523),\quad
 A=B=219,\ C(G)=219(G-480)-614,\quad\lambda=1 .
\]
Its key is \(25569\), and the variable gap quadratic is irreducible: at \(J=1,G=1\) its integral discriminant is a nonsquare \(2\bmod5\), so the polynomial discriminant was not square in \(\mathbb Q(J,G)\). The \(K\)-coefficient content is trivial over \(\mathbb Q[J,G]\): the constant term is \(219J(G-t)\), \(J\) does not divide the linear coefficient, and \(G-t\) does not divide the quadratic coefficient. This fixture verifies a real surviving two-slope polynomial, rather than a factor missing an axis.

No global scalar closure follows. On an original weighted exact-level product this cut is multiplied by the actual opposite roster size. It neither manufactures the certificate on an arbitrary rich carrier nor supplies an unpriced record-dependent \(H\).
