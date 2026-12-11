# The Lai–Wu v2 horizontal slice and a full variable-defect curve cut

**Unrestricted cubic scalar eighth moment OPEN.** The new result below excludes an entire *moving horizontal curve* at the fourth-power budget per three-anchor list, not just a menu of prescribed \(h\)'s. It does not show that an arbitrary fixed-power scalar excess lies on such curves.

## 1. Verified external input and the true scalar \(TT^*\) problem

[Lai–Wu, arXiv:2611.32210v2, 10 December 2026, Theorem 1.1 and Propositions 2.1–2.2](https://arxiv.org/html/2611.32210v2#S1) give, on the positive integer support \([1,N]\) and the actual bivariate monomial curve \((x,x^3)\),
\[
 I_8(b)\ll_\epsilon N^{7/15+\epsilon}\|b\|_2^8
\]
for arbitrary complex weights. The earlier [v1](https://arxiv.org/abs/2611.32210v1) exponent was \(1/2-1/47500\). The unweighted indicator propositions in v2 give separately \(N^{7/3+\epsilon}|A|^2\) and \(N^\epsilon|A|^4\max(N^{41/88},|A|^{1/2})\). At critical height \(M\asymp n^2\) the latter is \(n^{5-3/44+o(1)}\), slightly stronger than the weighted \(n^{5-1/15+o(1)}\). Signed raw support costs only a constant by splitting positive and negative roots, reflecting, and taking the Minkowski sum; this preserves the \(\ell^2\) weighted estimate. The fixed-cubic substitution \(u=3a x+b\) depresses \(f(x)=a x^3+b x^2+c x+d\). The linear term in the depressed cubic is sheared off in the bivariate torus, so \(\Delta_1=h\) on the **original** scalar equality is the coefficient at an actual pair \((3ah,-\kappa(3ah))\). No loss in the root exponent comes from this fixed affine substitution. A far-translated interval's width cannot be substituted for the physical height in the monomial result; its translation would introduce a quadratic term.

For the unmodified summation problem let \(N(h)\) be the actual number of original scalar-equal ordered octets with raw-sum difference \(h\). If \(G(\alpha,\beta)=\sum_A e(\alpha x+\beta f(x))\), then
\[
 H(\alpha)=\int_{\mathbb T}|G(\alpha,\beta)|^8\,d\beta
        =\sum_hN(h)e(h\alpha),\qquad
 \|H\|_2^2=\sum_h N(h)^2 .
\]
The uniform coefficient bound is \(0\le N(h)\le N(0)\), and Lai–Wu bounds \(N(0)\) via the genuine planar moment. In particular the immediate \(TT^*\) estimate is
\[
        \sum_h N(h)^2\le N(0)\,T .
\]
It only gives a **lower** bound \(T/N(0)\) for the effective horizontal support \(T^2/\sum_h N(h)^2\), not its necessary upper. Writing \(m_s(u)\) for the genuine number of four-root rows of integer score \(s\) and raw sum \(u\), \(N=\sum_s m_s*\widetilde m_s\). Applying triangle, Young and Cauchy to this finer genuine row decomposition gives exactly the same upper; it does not decorrelate different \(s\)'s. At the scalar endpoint an actual critical-height dilation \(A=d[1,n]\), \(d\asymp n\), has \(T=n^{5+o(1)}\) by the score range lower and the raw-projection upper, and its h-law is supported on \(O(n)\) names, so \(\sum_h N(h)^2\gg T^2/n\). Thus a general target \(Ln^4T\), if provable, would be endpoint-sharp, and a power saving beyond that uniformly is impossible. This is not a hypothetical excess example.


### What can be removed from the actual squared horizontal count

At \(M\asymp n^2\), pairs of true octets at the same \(h\) sharing at least one actual raw root cost \(L T n^{4-3/88}\), uniformly in how the common slot appears; fixing two distinct shared roots costs \(L T n^3\). Fix the first whole octet and the named shared roots. Each remaining Fourier factor is the same planar \((x,f(x))\) sum up to signs, and the residual constraints are exact. With seven factors, Hölder and the planar eighth and sixth bounds give \(I_7\le\sqrt{I_6 I_8}\le L n^{4-3/88}\). With six use the coefficient-uniform planar sixth estimate (or the depressed pure cubic sixth on split support); the bound is \(Ln^3\). Within one octet same-sign repeats allow an identical seven-factor bound by Haar invariance under a fixed nonzero integer dilate; opposite-repeat slots cancel, leaving six factors and a free raw root, costing \(Ln^4\). Thus an attempted improved global \(TT^*\) estimate need only pay the genuinely sixteen-distinct remainder.

For each true score layer put \(N_s=m_s*\widetilde m_s\), \(r_s=\|m_s\|_1\), and \(b_s=\|N_s\|_2\). Young gives \(b_s\le r_s\|m_s\|_2\), and the fixed cubic binary divisor fourth bound gives \(r_s\le T_4\le Ln^2\). Hence
\[
 \sum_s b_s^2\le L n^4 N(0),\qquad \sum_s b_s\le \sqrt{T N(0)}.
\]
For each fixed difference of two true score levels \(s-s'\), their \(TT^*\) mass is at most \(\sum_s b_s^2\). A genuine integer menu of \(J\) such score differences, **not** a menu of \(h\)'s, costs \(LJ n^4N(0)\). This is power-small against \(n^4T\) for \(J\le n^{\delta+3/44-\eta}\) at critical height and fixed \(\eta>0\). Averaging distinct primes of scale \(Q\) and marking \(q\mid s-s'\) costs \(L(n^4N(0)+T N(0)/Q)\), by the true integer divisor bound on \(s-s'\ne0\); the exact same-score line costs the first term. These statements do not impose a score neighborhood on the surviving unrestricted graph.

An independent true sector comes from the *second* raw moment. Let \(C_h(v)\) count original octets with \((\Delta_1,\Delta_2)=(h,v)\); the original scalar determines \(\Delta_3\) on this pair. Apply the weighted cubic moment-curve \(\Lambda^{12}\) estimate of [Bourgain--Demeter--Guth, Theorem 4.1](https://annals.math.princeton.edu/2016/184-2/p07) to the genuine full raw curve \((x,x^2,x^3)\). The complete full moment defects are the Fourier coefficients of its genuine \(|F_\Gamma|^8\). Hausdorff--Young with exponent \(3/2\) gives their \(\ell^3\)-norm \(\le Ln^4\), inherited by the scalar-conserved section \(C\); interpolate with \(\sum C=T\). Hence
\[
   \sum_{h,v} C_h(v)^2\le L n^6\sqrt T.
\]
For each \(h\), after seeing this true \(h\) one may prescribe any bipartite relation in \((v,v')\) with uniformly bounded left and right degrees \(J,K\). The \(\ell^2\) operator bound \(\sqrt{JK}\) gives at most \(L\sqrt{JK}\, n^6\sqrt T\) actual same-\(h\) pairs where the two second defects satisfy it. This includes equal second defects, two-sided affine forecasts, arbitrary lists of integer shifts (allowed to change with true \(h\)), and any fixed-degree real algebraic curve in \((v,v')\) with no horizontal or vertical line component. It saves a genuine power over \(n^4T\) whenever \(\sqrt{JK}\le n^{(1+\delta)/2-\eta}\). This is an upper on a **two-word** relation, not an assumption that \(v\) can be read from \(h\) on one word. The surviving full-private, separated-score, unconstrained second-defect pairs still have no unconditional upper below \(N(0)T\).

## 2. An arbitrary bounded-degree horizontal graph costs \(Ln^4\) without restricting \(h\)

Let \(L=M^{o(1)}\), \(M=n^{O(1)}\). Prescribe two genuine left roots \(a_1,a_2\) and one right root \(b_0\) first. After seeing those roots choose any **two** real rational functions of bounded degree \(P(h),Q(h)\), defined at the actual arguments. Keep the original scalar conservation and impose
\[
                  \Delta_2=P(h),\qquad \Delta_4=Q(h),
                  \qquad h=\Delta_1,
\]
with \(h\) completely free. Then there are at most \(Ln\) genuine completions with distinct raw roots for that prefix. Thus \(J\) such graph choices per actual early crossed prefix cost \(LJ n^4\), even if the same graph visits many actual horizontal defects. Only distinct roots are needed; excluding strict score subsums can only help. This improves on the affine-line receiver independently of the number of supplied \(h\)'s.

For real coefficients it suffices to use rational polynomial-height functions agreeing at all actual occupied integer points. If there are at most \(2D+1\) different \(h\)'s for a fixed degree \(D\), the fixed full-defect receiver costs \(Ln\) per prefix anyway. Otherwise encode numerator/denominator coefficients linearly at the occupied bounded integer arguments and outputs, use a rational basis from bounded minors, and choose a bounded-in-height integer combination avoiding all the finitely many denominator-zero hyperplanes. The number of occupied arguments is at most \(O(M)\), so this has polynomial height. Clearing common factors, if a chosen function is nonpolynomial rational \(R/S\), the actual integer output forces \(S(h)\) to divide the nonzero fixed resultant of \(R,S\) (using integer coefficients with a common denominator clearing). There are \(L\) possible \(h\)'s and the [fixed full-defect crossed receiver](support-true-moment-triple-products-and-projective-planes.md#1-exact-full-moment-fibres-and-a-cross-anchor-raw-product) pays each at \(Ln\); \(\Delta_3\) is determined by the exact scalar from \(h,\Delta_2\). It remains to consider polynomial \(P,Q\), with polynomial-height rational coefficients and arbitrary fixed degrees.

### Actual Newton identity and the generic divisor case

Let \(s_1=a_1+a_2\), \(s_2=a_1a_2\), and \(H_2(X)=(X-a_1)(X-a_2)\). Fix the remaining two unknown left roots \(d,\xi\) only as names; put \(s=d+\xi,\ p_*=d\xi\). Write \(b=b_0\). The four power differences are functions of \(h\) on the graph, and the true \(\Delta_3=-(b_f\Delta_2+c_f h)/a_f\) in the notation \(f=a_f X^3+b_f X^2+c_f X+d_f\). Expand \(H_2(X) \exp(\sum_{j=1}^4\Delta_j/(jX^j))\) at infinity. Let \(F(X,h)\) be its monic quadratic polynomial part and \(C_3(h),C_4(h)\) its coefficients of \(X^{-1},X^{-2}\). Truncating the Newton relation for the actual right polynomial \(\mathcal Q\) gives
\[
 \mathcal Q(X)=(X^2-sX+p_*) F(X,h)+(X-s)C_3(h)+C_4(h).
\]
Put \(B(h)=F(b,h)\), \(N=(b-d)B+C_3\), \(C=C_4-dC_3\). The actual product \(\prod_{y\ne b}(\xi-y)=N\) is nonzero, and
\[
   (\xi-b)N=C,\qquad
   K:=B(C_4-bC_3)-C_3^2=\frac{N\mathcal Q(d)}{b-d}.
\]
The last identity follows by evaluating the true \(\mathcal Q\) at \(d\). In particular every actual distinct word has \(K(h)\ne0\); a forecast for which \(K\equiv0\) has no such solutions.

Suppose \(B\not\equiv0\). Divide \(B,C_3,C_4\) by their universal polynomial gcd \(G\). A remaining common root of \(N/G,C/G\) must be a root of the nonzero \(K/G^2\), and after it is fixed determines at most one \(d\); two possible \(d\)'s would say all three divided polynomials vanish there, excluded by construction. Thus only \(O(1)\) actual \(d\)'s are exceptional. If \(N/G\) is nonconstant, its value at any integral \(h\) with \(\xi\) integral divides a fixed nonzero resultant after common integer denominator clearing. This gives \(L\) possible \(h\)'s for each ordinary \(d\), and \(\xi\) plus the remaining roots are read by the full-defect product decoder. For an exceptional \(d\), cancel its residual common factor. Either the denominator stays nonconstant, or \(\xi=b+C/N\) is polynomial in \(h\). A nonconstant such polynomial has \(O(1)\) preimages per actual \(\xi\). If it is constant, \(\xi,d,a_1,a_2,b\) are all fixed, and the remaining three right roots at a fixed scalar score cost \(Ln\): fix one root and use the binary cubic divisor bound, with only \(O_f(1)\) choices of that root giving the exceptional centered sum. Roots where a canceled factor vanishes do not belong to the original nonzero \(N\).

The only direction in which \(N/G\) can be identically constant in \(h\) for all \(d\), with \(B\not\equiv0\), is \(\deg P=2\) with leading coefficient \(-1/3\), and \(G\) of degree two. Indeed for \(\deg P>2\), \(C_3\) has strictly higher degree than \(B\) by its \(hP(h)/2\) term. For degree at most two, \(\deg C_3=3>\deg B\) unless that same coefficient is \(-1/3\); at \(-1/3\), \(B\) has degree two. A single \(d\) canceling a leading coefficient is treated as an exceptional \(d\) as above. It remains to cover the two universal cases explicitly.

### Universal common factor, and the identically zero evaluated quadratic

If \(G\) has degree two in the preceding exceptional family, write \(C_3=gB\), \(C_4=\ell(h)B\) with \(g\) constant and \(\ell\) a bounded-degree polynomial. From \(\mathcal Q(b)=0\) we have \(p_*=(b+g)(s-b)-\ell(h)\). Any actual other right root \(z\ne b\) gives
\[
 0=(z+b+g-s)B+(z^2-sz+p_*)R_z,\qquad R_z(h)=h+z+b-s_1.
\]
The coefficient of \(s\) is \(D_z(h)=-B+(b+g-z)R_z\), a genuine quadratic in \(h\). Modulo \(D_z\), its constant term is exactly \(R_z[g(b+g)-\ell(h)]\). If \(\ell\not\equiv g(b+g)\), a common root either solves \(R_z=B=0\), giving at most two \(z\)'s, or is a root of a bounded fixed-degree polynomial \(\ell(h)-g(b+g)\), each allowing at most two \(z\)'s in the genuine quadratic \(D_z(h)\) as a function of \(z\). For all other \(z\), divisor-count \(h\), then read \(s,p_*,d,\xi\) and the right polynomial. At the finitely many exceptional \(z\)'s, cancel common factors; a remaining nonconstant denominator still gives \(L\) possibilities. At a canceled root of \(D_z\), there are only \(O(1)\) possible \(h\)'s; the fixed full-defect receiver costs \(Ln\) without further restriction. Otherwise \(s=s(h)\) is a polynomial of bounded degree. For each true \(d\), use
\[
    d(s(h)-d)=(b+g)(s(h)-b)-\ell(h).
\]
It is either a nontrivial polynomial equation in \(h\) or a polynomial identity. If \(s(h)\) is nonconstant, at most one \(d\) gives such an identity, and for that one \(d\) one reads an actual \(\xi=s(h)-d\). If \(s\) is constant and the identity occurs, \(\ell\) is constant too, so the pair \(d,\xi\) is fixed up to exchange; the two still unread right roots solve a fixed binary scalar sum, costing at most \(Ln\) including the centered target. This handles all exceptional \(z\)'s. If instead \(\ell\equiv g(b+g)\), choose one of the three true distinct extra right roots \(z\) where \(D_z(h)\ne0\) (the polynomial in \(z\) is quadratic). Then the displayed equation forces \(s=z+b+g\) and \(p_*=(b+g)z\), so \(z\) is also a left root, forbidden. Thus this constant exceptional graph has no distinct solutions.

If \(B\equiv0\), then \(P(h)\) is forced quadratic with leading term \(-h^2\); \(C_3\) genuinely has degree three. We now have \(s=b+C_4/C_3\) and \(F(X,h)=(X-b)R_X(h)\). If the reduced fraction has nonconstant denominator there are \(L\) possible integral \(h\)'s by the resultant. Otherwise \(s(h)\) is polynomial. Expose one genuine other right root \(z\ne b\). Its condition is
\[
     (z^2-sz+p_*)R_z(h)=-C_3(h).
\]
Thus the monic linear \(R_z(h)\) divides a nonzero fixed remainder except at the at most three actual \(z\)'s satisfying \(C_3(-z-b+s_1)=0\). Its zero at an actual \(h\) is impossible since \(C_3=N\ne0\). At a genuine exceptional \(z\) put \(p_*=d(s-d)\). The polynomial identity \((d-z)(s(h)-d-z)=-C_3(h)/R_z(h)\) can hold identically for at most one actual \(d\): two different \(d\)'s would force \(s\) constant, whereas the right side has degree two. Each other \(d\) gives boundedly many \(h\)'s, and the exceptional identity is paid by the actual \(\xi=s(h)-d\) with nonconstant \(s\). Hence the same \(Ln\)-per-prefix price holds.

These finite arithmetic cases address all true polynomial graphs, without restricting the number of visited \(h\)'s, and without using the new Lai–Wu exponent as a global horizontal summation. [Actual fixture](../experiments/support-lai-wu-horizontal-curve-audit.js) checks score-conditioned moment graphs and the exact \(TT^*\) ledger on genuine octets; it is not evidence of a large-amplitude supplier for these graphs.
