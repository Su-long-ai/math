# Pure split native row: the old discriminant sign as a four-factor CM correspondence

**Proved.** At one genuine fixed large \(q\) and one genuine old common binary score \(C\), every actual binary vertex gives a point on the same original-shape elliptic curve \(E_C\). When the cubic is pure and \(q\equiv1\bmod3\), the old discriminant sign factors as a product of **four translated elliptic-coordinate characters** along fixed CM automorphisms. This is an exact same-vertex rewriting, not a replacement of the old binary edge by an individual chord with score \(h\), and not a claim that the four-factor kernel is a single group convolution.

## 1. One actual pair on \(E_C\), as its score rather than the edge carry

Over any good field of characteristic \(>3\), a true binary pair \((a,b)\) of common depressed-cubic score \(C=f(a)+f(b)\ne0\) has \(s=a+b\ne0\) and \(d=a-b\) with
\[
 d^2=\frac{4C/s-s^2-4\kappa}{3}.
\]
Consequently
\[
 x_E=\frac{12C}{s},\qquad y_E=\frac{36C\,d}{s},
 \qquad E_C:\ y_E^2=x_E^3-12\kappa x_E^2-432C^2 .
\]
This is the \(E_b\) model with **\(b=C\)**, attached to a genuine binary vertex, not with \(b=h\) where \(h=0\bmod q\). No root is inserted into the original support; the observation that \(f(a)+f(b)=f(a)-f(-b)\) is merely algebra. Swapping the two true slots negates the elliptic point. Both ends of a genuine old \(q\)-edge share this \(C\), so are two actual points on the same \(E_C\) at that fixed \(q\). On the native rainbow the \(q\)'s and corresponding \(C\)'s vary; choosing one common exact \(b\) across it has not been justified by this calculation.

## 2. The exact pure CM product

Now take \(\kappa=0,\ q\equiv1\bmod3\), fix \(\omega\ne1,\ \omega^3=1\), and use the CM map \([\omega]:(x,y)\mapsto(\omega x,y)\) on \(E_C\). Write the actual source point \(P\) with \(x=12C/S\) and the actual target point \(Q\) with \(z=12C/s\). For \(\zeta=\omega,\omega^2\), the ordinary elliptic addition law gives
\[
 x_E(Q+\zeta P)x_E(Q-\zeta P)
 =\frac{z^2(\zeta x)^2+1728C^2(z+\zeta x)}{(z-\zeta x)^2}.
\]
Indeed the two addition coordinates have numerators with opposite \(2y_Py_Q\) terms; multiplying squares and factoring the common \((z-\zeta x)^2\) yields the stated Kummer differential identity. This is checked using the separate same-field points \(P,Q\), not by choosing synthetic roots or evaluating a divisor parameter as a label.

The two numerator factors equal \(20736 C^3/(S^2s^2)\) times \(S^2s+\zeta S s^2+C\zeta^2\). Their latter product is
\[
 W(S,s)=S^2s^2(S^2+s^2-Ss)-CSs(S+s)+C^2 .
\]
The true binary cross resultant
\[
 K=(x_{\rm root}-a)(x_{\rm root}-b)(u_{\rm root}-a)(u_{\rm root}-b)
\]
equals \((s-S)^2 W(S,s)/(9S^2 s^2)\) by the paired Vieta identity when both scores are \(C\). Combining these identities gives the exact rational square factor
\[
 K=\left(\frac{S^2}{3\cdot12^3 C^2}
         \frac{z^3-x^3}{z^2}\right)^2
           \prod_{\zeta=\omega,\omega^2}
             x_E(Q+\zeta P)\,x_E(Q-\zeta P).
\]
The old private \(q\)-mask already excludes the problematic denominators: if \(z=\zeta x\) then \(s=\zeta^{-1}S\), and the binary product determined by the fixed \(C\) forces the target roots to be \(\zeta^{-1}\) times the source roots. Their cubes would then repeat, contrary to genuine global signed \(q\)-score injectivity on private edges. The same argument covers \(s=S\). The condition \(C\ne0\) rules out \(S=0\) or \(s=0\). The four coordinate factors are nonzero on the true live edge because \(K\ne0\).

Let \(g(P)=\left(\frac{x_E(P)}q\right)\), extended by \(0\) at its zeros and at the identity. Since \(-3\) is a square at split \(q\), we get the literal discriminant sign identity
\[
 \left(\frac{-3K}{q}\right)
    =\prod_{\zeta\in\{\omega,-\omega,\omega^2,-\omega^2\}}
                   g(Q+\zeta P).
\]
The choice of ordering of each actual binary pair does not affect the product.

## 3. Analytic scope of this rewriting

Each individual term \(g(Q+\zeta P)\) is a genuine translate kernel on the finite group \(E_C(\mathbf F_q)\), composed with the indicated fixed CM automorphism. Its group Fourier eigenvalues have magnitude \(O(\sqrt q)\) with counting-measure normalization. Indeed \(x_E\) has two simple zeros at the rational order-three flexes \(X=0\) (their \(Y\)'s are the two square roots of \(-432 C^2\)) and its pole at the origin has even order. The quadratic Artin character of \(x_E\) is therefore ramified at those two points; multiplying by any unramified Lang character of \(E_C(\mathbf F_q)\) remains geometrically nontrivial. The ordinary conductor-degree-two Weil estimate gives the bound, with at most a bounded contribution from the removed origin. The underlying Lang and rank-one Weil inputs are stated in [Farashahi–Fouque–Shparlinski–Tibouchi–Voloch, §4](https://www.normalesup.org/~tibouchi/papers/welldistributed.pdf).

The literal old kernel is the **entrywise product** of the four translated kernels, not their matrix composition. Individual multiplier bounds cannot be multiplied to obtain an operator upper, and this observation neither supersedes the square-root Gram estimate on the same \(q,C\) block nor supplies a signed lower for it. A stronger use would need genuine higher moments of this four-slope CM correspondence or a legal arithmetic factorization in the original operator. No correspondence across the four distinct old \(q\)'s is implied.

[Regression](../experiments/check_support_rainbow_pure_cm_kummer_factorization.js) verifies the exact square factor and the addition-law values on 3,789 small-field pairs and on all eight real upper/lower binary sides of the original rough-prime rainbow. In the latter, the four true upper scores modulo their own \(q\)'s are \(2313,7496,34746,14732\), illustrating why a common global \(C\) is not part of the original four-mark support. The scalar eighth remains open.
