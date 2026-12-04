# Rational exact matching-product / absolute-score carriers: both boundary axes can be paid

For a fixed whole first actual quartet let \(t\ne0\) be its exact scalar. In the genuine opposite quartet put
\[
 (j,k)=(x-y,z-w),\qquad q=jk,\qquad g=f(x)-f(y),\qquad g-t=f(z)-f(w),
\]
with neither actual binary score zero and \(jk\ne0\). The coordinate \(g\) is the actual **integer** first chord score of the opposite quartet, not simply its native residue. This note prices an exact supplied \((q,g)\) carrier, not an assumption that the positive scalar source lies on one.

## 1. The only hard boundary is genuinely double, but degree two is safe

If a supplied polynomial equation \(\Phi(q,g)=0\) has \(\Phi(0,0)\ne0\) or \(\Phi(0,t)\ne0\), then respectively \(j\mid\Phi(0,0)\) or \(k\mid\Phi(0,t)\). Indeed \(j\mid q,g\), and \(k\mid q,g-t\). This fixes a divisor-small menu of one exact integer gap; choose its true first endpoint in \(n\) ways and complete the other exact nonzero binary score. All integers remain polyheight for bounded-degree, polyheight \(\Phi\). The only possible harder branch has \(g(g-t)\mid\Phi(0,g)\), unless the polynomial is globally divisible by \(q\) and can be simplified on the live chart.

Here is an explicit check at degree two. In the remaining case write
\[
 a q^2+b gq+cq+\lambda g(g-t)=0,\qquad \lambda\ne0.
\]
If \(a=0\), set \(A=g/j\), \(B_0=(g-t)/k\). Then \(A(\lambda B_0+bj)=-c\). If \(c\ne0\), \(A\) is divisor-thin and fixes the actual first chord by its binary quadratic norm \((x-y)^2+3(x+y)^2=4(A-\kappa)\) in depressed cubic coordinates. If \(c=0\) then \(\lambda B_0=-bj\) and \(j\mid\lambda t\), already paid at \(M^{o(1)}n\).

If \(a\ne0\), put \(V=2a q+bg+c\), \(\Delta=b^2-4a\lambda\), \(B=2bc+4a\lambda t\). Then \(V^2=\Delta g^2+Bg+c^2\). For \(\Delta\ne0\), completing the square gives
\[
 (2\Delta g+B)^2-4\Delta V^2=B^2-4\Delta c^2.
\]
A fixed nonzero right hand side gives divisor-many integer points by the same quadratic norm argument used in the [exact opposite-product receiver](https://github.com/Su-long-ai/math/blob/4338d04b/notes/upstream-linear-defect-and-one-exact-matching-product.md); over a split field this is ordinary factorization. If the norm vanishes, it gives at most one point or at most two rational lines, paid by the first paragraph. If \(\Delta=0=B\) it also gives lines. In the remaining parabolic case \(b\ne0\) and
\[
 q=-\frac{b}{2aB}(V-c)(V-c-bt).
\]
The two factors are genuinely divisible by \(j\) and \(k\), respectively. Write \(V-c=jU\), \(V-c-bt=kW\), both with integer quotients. Then \(UW=-2aB/b\) is a fixed nonzero value, so there are divisor-many pairs \((U,W)\). Each gives the exact **affine gap line** \(jU-kW=bt\). Such lines are paid by the [true gap-curve resultant](support-weighted-native-gap-inverse-and-full-crt.md#1-any-exact-gap-curve-of-polylogarithmic-degree-is-payable); no assumption that the line's constant term is nonzero is needed. Thus every supplied exact conic, including the real double-axis parabolic case, costs only \(M^{o(1)}n\) counterparts.

## 2. All bounded-degree rational carriers, including several poles

Suppose the \((q,g)\) carrier is supplied as the image of a nonconstant rational map
\[
 q=Q(a,b)/D(a,b),\qquad g=G(a,b)/D(a,b),\qquad [a:b]\in\mathbf P^1(\mathbf Q),
\]
with fixed bounded same-degree integral binary forms \(Q,G,D\), of polynomial height, and no common projective basepoint. Choose primitive integers \(a,b\). A fixed nonzero integer \(R\) of polynomial height bounds the numerical gcd of \(Q(a,b),G(a,b),D(a,b)\): choose one \(Q+\mu G\) coprime to \(D\) (a bounded integer \(\mu\) exists), and use the resultant on both affine charts. Explicitly homogenized Bézout identities give fixed multiples of powers of \(a\) and \(b\); at every prime at least one of \(a,b\) is a unit. Since actual \(q,g\) are integers, \(D(a,b)\mid R\) after this choice of fixed integer bound, and on the actual affine chart \(D(a,b)\ne0\).

Let \(A_0=\gcd(Q,G)\), \(A_t=\gcd(Q,G-tD)\), taken as primitive integral forms. They are coprime over \(\mathbf Q\) because any common factor divides \(Q,G,tD\), and \(t\ne0\). Thus \(Q=A_0 A_t U_0\) for an integral binary form \(U_0\). Applying the same two-chart numerical gcd argument to the coprime quotient forms gives
\[
 j\mid R_0 A_0(a,b),\qquad k\mid R_t A_t(a,b)
\]
with fixed nonzero integers \(R_0,R_t\) of polynomial height: \(j\) divides \(Q(a,b),G(a,b)\) and \(k\) divides \(Q(a,b),G(a,b)-tD(a,b)\) regardless of the actual nonzero integer denominator. It follows from \(jk=q\) and \(qD=Q=A_0 A_t U_0\) that \(U_0(a,b)\mid R_0 R_t D(a,b)\). All these evaluations are nonzero on the retained product chart. There are therefore only divisor-many exact values \(D(a,b),U_0(a,b)\).

For each such pair of values, put
\[
 J_0=\frac{R_0 A_0(a,b)}{j},\qquad K_0=\frac{R_t A_t(a,b)}{k}.
\]
Their product is the fixed nonzero integer \(R_0R_tD(a,b)/U_0(a,b)\); hence the two exact quotients also have divisor-many possibilities. After fixing these choices the actual gap pair \((j,k)\) is the image of the fixed plane curve \(D(a,b)=d_0\ne0\) under two bounded-degree polynomial functions of \(a,b\). It lies on a nonzero bounded-degree plane gap equation. For example, compose all low-degree \((j,k)\) monomials with the polynomial map and reduce modulo \(D-d_0\); the dimension grows only linearly in the degree, so a nontrivial relation results at a degree depending only on \(d\). Its coefficients can equally be taken to have polynomial height by reinterpolating on the actual integer gap pairs (bounded monomial degree and bounded coordinate height). The exact gap resultant then pays at most \(M^{o(1)}n\) true counterparts, even when an individual \((q,g)\) equation touches both boundary axes or has several poles.

All factor and resultant heights here are polynomial in \(M\) for fixed degree: primitive binary factors of a bounded-degree input of polynomial height have polynomial height by the univariate factor-height bound on a chart. Fixed zero or constant factors are handled directly; a constant map gives fixed binary chord scores and is only divisor-thin. No uniform Siegel theorem for arbitrary genus is being assumed.

## 3. Supplied implicit geometric genus-zero curves also give polynomial-height parametrizations

If a supplied geometrically integral plane curve of bounded degree and polynomial height has genus zero, all but \(O_d(1)\) of its actual rational points are nonsingular. If there are fewer than three actual nonsingular points, it is already paid by the exact binary scores at each point. Otherwise choose three distinct actual nonsingular points, of polynomial height. The normalization is \(\mathbf P^1\) over \(\mathbf Q\) because it has a rational point, and there is a unique plane map of the correct degree from \(\mathbf P^1\) onto this curve sending \(0,1,\infty\) to these chosen points. This follows from uniqueness of normalization up to automorphism and the three-point determination of a projective automorphism.

To see the required height bound, write the \(3(d+1)\) coefficients of its same-degree binary forms as variables. Impose the fixed implicit curve equation on the three forms coefficientwise, and the three prescribed projective evaluations by cross-products. Fix one nonzero coefficient to 1, and impose no common basepoint by using an inverse auxiliary variable for a nonzero resultant \(\operatorname{Res}(D,Q+\mu G)\) with a bounded integer \(\mu\) (choose a working such chart). These are polynomially many-height equations of fixed bounded degrees and dimension. The basepoint-free degree-\(d\) map is nonconstant and has mapping degree one onto the fixed degree-\(d\) image. Thus the normalized solution is isolated and rational, and [Bilu–Strambi, Proposition 2.6, equation (2.6)](https://www.impan.pl/shop/publication/transaction/download/product/82405?download.pdf=#page=7) bounds its logarithmic height by \(O_d(\log M)\). Clearing its finitely many rational denominators gives the polynomial-height map used above.

This yields the exact \(M^{o(1)}n\) receiving bound for every bounded-degree supplied rational \((q,g)\) carrier after the whole first quartet, and hence fifth scale for the original scalar count on such a supplied covering. It does not say that an arbitrary \((q,g)\) carrier is rational, or that the old native score plus fresh product information forces any implicit graph at all. The positive-genus exact-shape branch and the honest global companion-menu cost remain open.

[Exact regression](../experiments/support-rational-absolute-score-product-carriers.mjs) checks 180 true same-level quartets on a rational two-boundary carrier with two different actual projective denominator values, together with both actual gap divisors in the doubly resonant parabolic equation.
