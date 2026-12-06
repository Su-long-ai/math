# Full-\(D\) exact two-H receiver: all exceptional native factors and true collision depths

**The unrestricted scalar eighth moment is OPEN.** This completes the **pointwise**, label-supplied receiver for the [two actual live matching flips](support-matching-two-live-flips.md), on their **same unit matching** with the true whole old conductor. The earlier exceptional product \(D_{\rm bad}\) can be removed when the two supplied values are **exact rational numbers**, rather than just their native residues. No actual target root is needed. It uses the actual first nonzero \(q\)-adic digits of those exact values and the common exact \(t\). A matching signed lower with a sufficiently short exact label menu is still missing.

## Setting and claim

Keep the original unit \(D,s\)-matching, raw-/score-injective modulo the full \(D\), all the existing narrow common head/tail raw colours at each factor, and \(q>3\) for \(q\mid D\). Let \(E\) be a fixed actual original row and \(F=(a,b,c,d)\) a candidate row of its same nonzero exact \(t\). Use the same fixed flips \(F^+=(d,b,c,a)\), \(F^-=(a,c,b,d)\) and literal values \(H_a,H_b\) of the preceding note. Write source \(j,k,g,P=jk\) and target \(r=d-b,\ u=c-a,\ G=f(d)-f(b)\), \(P'=ru\). The **exact** equations are
\[
 H_a=\frac{(g-G)(P-P')}{(j-r)(k-u)},\qquad
 H_b=\frac{(g+G-t)(P-P')}{(j+u)(k+r)}.                         \tag{1}
\]
The \(t\) in the second numerator is essential at depth two and is never dropped in an integer identity. All four displayed denominators and \(j,k,g\) are actual units at all factors, by the original narrow raw and score colours. For given two **exact rational** values of (1) of polynomial height there are only \(L=M^{o(1)}\) candidate true \(F\)'s. The target-root multiplicity bound uses the full old raw dictionary, not a selected small measuring subset. If both values are exactly zero then \(P'=P\), since \(g-G=g+G-t=0\) would give \(2g=t\) contrary to \(q\mid t\) and \(g\) a native unit. Divisorize \(r,u\) (nonzero exact product); at each old \(q\) use the original [fixed-gap native cubic/conic receiver](support-full-conductor-gap-product-receiver.md) in the flipped orientation. This case costs \(L\).

Below suppose the exact values are not both zero. All valuations and digit equalities reduce the genuine rationals in their unchanged unit localization. Assume a candidate \(F\) where needed to determine the following cases; per-factor union over the bounded cases is harmless.

## 1. Both field values zero, while the exact pair is not zero

At such \(q\), \(r,u\) are units and satisfy \(ru=P\) in the field. Indeed \(g-G,g+G-t\) cannot both vanish there, so the common product factor is zero. Moreover the exact positive valuation
\[
                  m=v_q(P-P')=\min(v_q(H_a),v_q(H_b))
\]
is now **known** from the two supplied exact values. Write \(a_1=H_a/q^m,b_1=H_b/q^m\bmod q\); not both vanish. For the native target gap variable \(J=r,K=u=P/J\), put
\[
 D_-=(j-J)(k-K)=-k(J-j)^2/J,\quad
 D_+=(j+K)(k+J)=j(J+k)^2/J .
\]
The normalized pair determines \(G=g(b_1D_+-a_1D_-)/(b_1D_++a_1D_-)\) as a rational function of \(J\): the latter denominator equals \(2g(P-P')/q^m\ne0\) at an actual candidate.

Take the midpoint score compatibility (2) of the [previous receiver](support-matching-two-horizontal-receivers.md), i.e.
\[
     ({\cal E}_J-{\cal E}_K)^2-2s^2({\cal E}_J+{\cal E}_K)+s^4=0,
     \qquad {\cal E}_J=(G/J+2\kappa+2J^2)^2(G/J-\kappa-J^2/4)/27 .
\]
This is nonzero as a rational function on the product hyperbola:

* If \(b_1j-a_1k\ne0\), \(G\) is bounded at \(J=\infty\), \(K=P/J\), and \({\cal E}_J\) has pole order six versus at most three for \({\cal E}_K\). The squared difference dominates.
* Otherwise \(b_1j=a_1k\ne0\). If \(j+k=0\) the normalized sum is identically zero, incompatible with a live true candidate. If \(j+k\ne0\), one has
\[
 G=\frac{g}{j+k}
     \left[J+\frac{k-j}{2}+\frac{(j+k)^2}{2(2J+k-j)}\right].
\]
Both energy terms have pole order six; the leading term of \({\cal E}_J\) is \(-J^6/27\) and that of \({\cal E}_K\) is \(\vartheta^3 J^6/27\), \(\vartheta=g/[P(j+k)]\). If \(\vartheta^3\ne-1\), order twelve in the squared difference wins. If \(\vartheta^3=-1\) and \(j\ne k\), the \(J^5\) term in \({\cal E}_K\) is nonzero from the constant term of \(G\), while \({\cal E}_J\) has no \(J^5\) term. If \(j=k\), both energy terms are even rational functions of \(J\); after cancelling \(J^6\) the squared difference has order eight or at most four, distinct from the nonzero order-six sum term. In every case the compatibility relation is nonconstant.

Thus there are \(O(1)\) native target gaps and midpoint pairs in this formerly unresolved case.

## 2. Actual native target coincidence, at its own first differing digit

If both target flipped gaps vanish modulo \(q\), the two genuine target matching points are the same native point on \(C_s:f(a)+f(d)=s\). They **need not** be the same actual edge. As \(t\ne0\), the true matching implies distinct actual edges and both \(r,u\) are exact nonzero integers. Guess
\[
   e=\min(v_q(r),v_q(u))\ge1,\quad
   \alpha=r/q^e,\ \beta=u/q^e,\ \theta=t/q^e,\ m=(H_a-g)/q^e\pmod q .
\]
The depth guess has \(O(\log M)\) choices, even fewer for the specified bank. The last two quotients are actual known values when the depth is correct; reject a nonintegral candidate division. Define \(A=f'(a)\), \(B=f'(d)\) at the unknown native target point. The actual exact score equation gives \(B\alpha-A\beta=\theta\). Moreover \(A-B=3(a-d)(a+d)\ne0\): raw colour gives \(a\ne d\), and \(a+d=0\) would violate \(s\ne0\).

Put \({\cal S}=H_a+H_b-(2g-t)\), and \(\ell=v_q(j-k)\), allowed infinite for the local calculation. If \(\ell<e\), dividing the actual sum by \(q^{e+\ell}\) reads \(w=\alpha-\beta\), since
\[
  {\cal S}\equiv g(j-k)(u-r)/(jk)\pmod {q^{2e}} .
\]
With \(L_0=g(1/j+1/k)\), \(Z=m+g w/k\), the first digit of \(H_a\) and exact \(t\) give
\[
       (B-L_0)\alpha=-Z,\qquad (A-B)\alpha=Aw-\theta .
\]
Elimination gives \(-Z(A-B)-(B-L_0)(Aw-\theta)=0\) on the true \(C_s\). If \(w\ne0\), its degree-four top term \(-9w a^2 d^2\) cannot be divisible by the top cubic \(a^3+d^3\); if \(w=0\) it is a nonzero conic unless \(Z=\theta=0\). This last case would force \(\alpha=\beta=0\), contrary to the very definition of \(e\). So there are only constantly many native points.

If \(\ell\ge e\), use the **second** digit of the actual compensated sum. Set \(j\equiv k=a_0\), \(\lambda=g/a_0\ne0\), \(z=(j-k)/q^e\bmod q\). In the native field, direct expansion of the two unit denominators in (1) gives
\[
 \begin{split}
 ( \lambda-B)\alpha+\lambda\beta&=m,\qquad B\alpha-A\beta=\theta,\\
 \frac{a_0}{2}\frac{{\cal S}}{q^{2e}}
  &=(m+\theta/2-z\lambda/2)\alpha
      +(m+\theta/2+z\lambda/2)\beta-2\lambda\alpha\beta .         \tag{2}
 \end{split}
\]
In particular the \(+\theta/2\) terms come from the exact \(-t\) in \(H_b\); dropping them gives a wrong digit even on real private rows. To see the expansion, the quadratic terms before scaling are \(2g(r^2+u^2)/a_0^2-2G(r+u)/a_0+t(r+u)/a_0\), in addition to the already displayed linear term; higher terms vanish modulo \(q^{2e+1}\). Replacing \(G/q^e=B\alpha\) and using \(m=-B\alpha+\lambda(\alpha+\beta)\) gives (2).

The determinant \(\Delta=AB-\lambda(A+B)\) of the first two equations is nonzero on the curve, again by its top term \(9a^2d^2\). Its zero set has bounded size. Else
\[
       \alpha=\frac{-Am-\lambda\theta}{\Delta},\qquad
       \beta=\frac{(\lambda-B)\theta-Bm}{\Delta} .
\]
Write \(M_1=m+\theta/2-z\lambda/2,\ M_2=m+\theta/2+z\lambda/2\). At each of the three geometric points at infinity of \(C_s\), \(a,d\) have simple poles with \(d/a\to\rho\), \(\rho^3=-1\), and the displayed two rational functions tend to zero at least to order two. Thus if the observed left side of (2) is nonzero there is no identity. If it is zero, an identity would force, from the order-two terms at those three different squared slopes,
\[
                        M_1m=0,\qquad M_2(m+\theta)=0 .
\]
If both \(m,m+\theta\) are nonzero this leaves only the term \(-2\lambda\alpha\beta\), not an identity. If \(m=0,\theta\ne0\), the expression is \(\alpha(\theta-2\lambda\beta)\), nonzero since \(\alpha\) is nonzero and \(\beta\to0\). If \(\theta=-m\ne0\), it is \(\beta(m-2\lambda\alpha)\), again nonzero. Finally \(m=\theta=0\) would give \(\alpha=\beta=0\) off \(\Delta=0\), impossible at the true first depth. In every case the remaining bounded-degree rational equation on \(C_s\) has finitely, uniformly boundedly many native points. This covers the previously problematic source \(j\equiv k\) as well as all target coincidence depths.

## 3. Total old-\(D\) count and scope

The ordinary both-live nonzero-native receiver (including the elementary case of exactly one native target gap zero) covers the other factors. Sections 1 and 2 cover the two old exceptional native classes. The entire number of depth combinations and native rooted target points over the original \(D\) is at most \((C_0\log M)^{\omega(D)}=M^{o(1)}\) for its actual growing small-prime bank. CRT and the actual globally raw-injective dictionary then give at most \(L\) targets. Thus two **exact** labels are a subpower-to-one code at each real source row on the whole old unit matching. The original early \(D\) names, even when fixed by \(t\), and the total possible **exact** H label pairs must still be accounted for. The calibrated positive native lower from the preceding note supplies congruence values only on its selected small \(R\), and does not provide a short menu of these two exact numbers. Nothing here changes that distinction.

[Exact regression](../experiments/check_support_matching_two_H_all_depth_receivers.js) uses three actual pure private positive integer octuples in unit \(D=253\) classes with exact \(t=-253\): one both-native-zero pair and two different true native-coincidence cases, including the needed compensated quadratic digit when \(j\equiv k\). A separate enumeration verifies (2) at two depth levels over three different characteristics, including the contribution from exact \(t\).
