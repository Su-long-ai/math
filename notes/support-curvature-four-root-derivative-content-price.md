# A four-root price for an actual curvature cross-ratio, via hereditary derivative contents

This improves the \(Ln\)-per-upper-shore class receiver of the [actual unordered curvature modulus](https://github.com/Su-long-ai/math/blob/c907b382d794cbd0cbf2a3d0baca7d69103ed675/notes/original-curvature-moduli-and-global-kummer-packet.md). It works for every fixed cubic and does not use the separate pure Fermat comparison. With four actual upper roots exposed, a fixed true cross-ratio gives only \(n^\epsilon L\) opposite shores on a power-pruned **hereditary** scalar stock, for any fixed \(\epsilon>0\); equivalently each of the previously paid intrinsic classes now costs \(Ln^{4+\epsilon}\) over that stock. There is still no upper on the number of possible classes or on the unrestricted scalar eighth moment.

## 1. The actual conic-factor identity

Use the depressed integer cubic \(f(x)=x^3+\kappa x\); the original fixed affine depression and score scaling preserve the equality and change heights by bounded constants. Write \(g(Q)=f(x)-f(y)=hH_Q\), \(h=x-y\), \(H_Q=x^2+xy+y^2+\kappa\), and use curvature \(c(Q)=g(Q)/h^2=H_Q/h\). This is the common negative of the convention in the four-mark note and leaves its cross-ratio unchanged.

Fix the actual first shore \((P,Z)\) and its nonzero \(s=g(P)-g(Z)\). Write its two distinct curvatures as \(p_0,p_1\), and fix the genuine cross-ratio
\[
 z=\frac{(p_0-p_1)(c(Q)-c(W))}{(p_0-c(Q))(p_1-c(W))},\qquad z\ne0,1,\infty .
\]
The two opposite curvatures lie on the **nonaffine** Möbius graph
\[
 (c(Q)-\alpha)(c(W)-\beta)=\mu,\qquad
 \alpha=p_0-(p_0-p_1)/z,\quad \beta=p_1+(p_0-p_1)/z,\quad
 \mu=(p_0-p_1)^2(z-1)/z^2 .
\]
The nonaffine condition follows directly from \(z\ne0\), the coefficient of \(c(Q)c(W)\) in the defining equation. Choose known integers \(A,B,C,E\) of polynomial height with \(B>0\), \(\alpha=A/B,\ \beta=C/B,\ \mu=E/B^2\), \(E\ne0\). With \(h,k\) the two actual nonzero gaps on the opposite side, put
\[
 U=B H_Q-Ah,\qquad V=B H_W-Ck.
\]
The projective identity and the true chord-score equality are exactly
\[
 UV=Ehk,\qquad hH_Q-kH_W=s. \tag{1}
\]
This is an identity on the actual integer chords, not a polynomial equation with freely guessed ratio inputs.

Write \(d_Q=\gcd(h,H_Q)=\gcd(h,3x_Q^2+\kappa)\) and similarly \(d_W\), both positive, and \(G=\operatorname{lcm}(d_Q,d_W)\). Any **known polynomial-height multiple** of \(G\) suffices in the following argument. Indeed
\[
 \operatorname{den}(V/h)\mid \gcd(h,U)\mid B d_Q,\qquad
 \operatorname{den}(U/k)\mid \gcd(k,V)\mid B d_W .
\]
For the first assertion, \(UV=Ehk\) gives \(v_\ell(h)-v_\ell(V)=v_\ell(U)-v_\ell(E)-v_\ell(k)\) at every rational prime; its nonnegative contribution to the denominator is at most both \(v_\ell(h)\) and \(v_\ell(U)\). The second is symmetric. Thus the two integers \(BG\,V/h,\ BG\,U/k\) multiply to the known nonzero \(E(BG)^2\). For each supplied \(G\) they run over a divisor list of size \(L\), so both rational quotients \(v=V/h,\ u=U/k\) are known up to \(L\) choices. They satisfy \(uv=E\).

## 2. One exact quadratic, including its singular case

Set \(m=v-u\). The remaining exact equation from (1) is
\[
                       A h^2-mhk-Ck^2=Bs. \tag{2}
\]
Its homogeneous discriminant is \(\mathcal D=m^2+4AC\), not the discriminant of the cross-ratio's Legendre curve. If \(\mathcal D\ne0\) and \(A\ne0\), clear a fixed denominator of \(m\) and complete the square, obtaining an integer norm equation with nonzero prescribed norm \(4ABs\) times a known square. A rationally split norm pays by two integer factors of that nonzero norm. A nonsplit norm pays in its quadratic field: each element of prescribed nonzero integer norm has ideal in a subpower divisor list, and the associate generators of polynomial bounded height contribute at most \(O(\log M)\). This unit bound is uniform in quadratic fields: there are boundedly many roots of unity, and a non-torsion real quadratic unit has absolute logarithm bounded below by an absolute positive constant (its integer trace and norm give this immediately). Norm and coordinate heights control both embeddings, including inverse comparisons. Thus every fixed \(u,v\) costs \(L\) gap pairs. For \(A=0,\ m\ne0\), (2) factors as \(-k(mh+Ck)=Bs\), so divisors pay directly after clearing the fixed denominator. Known gaps determine both true scores, since \(H_Q=(Ah+uk)/B\), and the two physical chords follow by binary divisors (in fact by their actual midpoint square).

If \(\mathcal D=0,\ A\ne0\), (2) gives the at most two affine lines \(2Ah-mk=\pm 2\sqrt{ABs}\); if there is a rational point their right sides are rational. If \(m\ne0\), \(k\) is affine in \(h\), hence \(H_Q=(Ah+uk)/B\) is affine in \(h\). Its true midpoint \(S_Q=x_Q+y_Q\) still obeys
\[
                    h^2+3S_Q^2+4\kappa=4H_Q.
\]
Completing the positive square in \(h\) gives an integer definite norm of a fixed polynomial-height value, again \(L\) by divisors in the Eisenstein field (zero value gives at most one point). The affine line then reads \(k\). If \(m=0\) and \(A\ne0\), necessarily \(C=0\) and \(h\) is fixed. Then \(H_W=(Ck+vh)/B\) is fixed; use the counterpart definite midpoint norm for \(k\). If \(A=0,\ m=0\), \(C\ne0\) because \(s\ne0\), and \(k\) is fixed; \(H_Q=(Ah+uk)/B\) is fixed and its midpoint norm pays \(h\). There is **no unpaid singular affine family**. Thus a fixed true four-root shore, exact \(z\), and one supplied \(G\) have only \(L\) actual opposite shores.

## 3. Hereditary payment for the derivative divisor, using one actual chord

Work first on a subset \(A\) maximizing \(E_8(A)/|A|^{5+\kappa_0}\), as in the [hereditary pruning](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md), with \(\kappa_0>0\) fixed small relative to the original excess. Denote its size by \(n\) and exact positive eighth moment by \(T\); now \(E_8(C)\le T(|C|/n)^{5+\kappa_0}\) for every \(C\subseteq A\). The maximizing step leaves some fixed power excess and \(M\le n^{O(1)}\) by the same lemma. **Re-run** the [four-mark theorem](https://github.com/Su-long-ai/math/blob/6fb18fba33ecc0680633686af4cd60622dbddf7b/notes/original-four-sided-curvature-replant.md) and its reduced-ratio refinement on this hereditary set; do not merely intersect an old marked lower bound with a new root subset. After the replant, loss bounds below remove original octuples, so bounded or subpower true name attachments cost at most another \(L\).

Remove fixed actual critical roots of \(f'\) at negligible eight-root cost: each fixed root contributes at most \(\int |S_A|^7\le T^{7/8}\) for each placement. For \(d\ge2\) form the critical raw residue cells
\[
               C_{d,r}=\{x\in A:x\equiv r\bmod d,\ f'(r)\equiv0\bmod d\}.
\]
Each noncritical actual \(x\) belongs to only \(L\) such cells **summed over all \(d,r\)**, because \(d\) is a divisor of its nonzero polynomial-height \(f'(x)\). Thus \(\sum_{d,r}|C_{d,r}|\le Ln\). Call a cell cold when its size is \(\le n^{1-\sigma}\), for a fixed \(\sigma>0\). By Minkowski and heredity,
\[
 \left\|\sum_{\rm cold\ C}|S_C|^2\right\|_4
 \le T^{1/4}\sum_{\rm cold\ C}
             (|C|/n)^{(5+\kappa_0)/4}
 \le LT^{1/4}n^{-\sigma(1+\kappa_0)/4}.
\]
Any actual opposite-score chord with \(d=\gcd(h,H_Q)\ge2\) lies in such a critical raw cell for **its actual \(d\)**. When that cell is cold, use the nonnegative Fourier coefficients of \(\sum_{\rm cold\ C}|S_C|^2\) and of \(|S_A|^6\) to dominate the marked original octuples, allowing harmless repeats. Hölder bounds their count by
\[
                  LT n^{-\sigma(1+\kappa_0)/4}.
\]
The same applies to any of the four physical opposite-sign chords in the parallelogram; no second chord sharing the derivative divisor is needed. This is a power-small exclusion before exploiting any class name.

There are at most \(L n^\sigma\) heavy critical cells. After the exclusion every derivative content belongs to the **one early global menu** of their \(d\)'s and \(1\), so \(G\) has at most \(L n^{2\sigma}\) names. The earlier receivers for [one intrinsic quadratic product or cubic Kummer class](https://github.com/Su-long-ai/math/blob/c907b382d794cbd0cbf2a3d0baca7d69103ed675/notes/original-curvature-moduli-and-global-kummer-packet.md) leave only \(L\) rational \(z\)'s at a fixed specified class. Composing with (1)–(2) gives \(\ll L n^{2\sigma}\) opposite shores per exposed true upper shore and supplied class, or \(L n^{4+2\sigma}\) globally. Choose any sufficiently small fixed \(\sigma\); there is no claim that a vanishing \(\sigma\) can be inserted without revisiting all losses. This pays per-source menus up to \(n^{1+\delta-2\sigma-\epsilon}\) at the re-run excess \(T\ge n^{5+\delta}\), a full power of \(n\) larger than the prior \(Ln^5\) per one supplied class. The modulus and its classes can still vary beyond this menu size.

[Exact reproducible integer regression](../experiments/check_support_curvature_derivative_gcd_price.js) verifies over 118,000 genuine eight-distinct-root shifted-reciprocal factorizations for pure and nonpure cubic charts, with over 76,000 unequal contents. A synthetic degenerate norm with a real integer opposite shore also exercises the fixed opposite curvature numerator and its definite midpoint completion; it is not advertised as a four-mark witness.
