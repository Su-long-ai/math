# Distinct-prime primitive covariance on the real first-valuation bridge

**Unrestricted eighth moment OPEN.** This analyzes the signed calibrated lower of [19981517](https://github.com/Su-long-ai/math/blob/19981517f4606ae294709fd1b30c311f58693410/checkpoints/original-two-calibrated-primes-linked-by-fresh-cubic-roots.md) on its branch with exact valuation \(e=1\). No assertion that \(e=1\) holds on the general superlinear bank is made. The result does not replace the one-prime physical packet upper of [c557be6c](https://github.com/Su-long-ai/math/blob/c557be6c45b78043abb170e5d94bc28e09350721/checkpoints/original-cubic-spectrum-on-sublinear-prime-squares.md). All bridge labels, its fresh four cubic roots, and the signs are the original ones.

## 1. Two independent primitive projectors on actual different primes

Use the notation \(p\asymp P,\ H_p,\ h,\ g,\ \lambda_0,\ v,\ S_0,\Omega,V\) from 19981517; \(L=n^{o(1)}\). For clarity, \(g\) is the common occupancy dyad at **two** effective digits, \(S_0\asymp_L\lambda_0^2 P h\), and the signed \(\lambda_{p,t}\) satisfy \(|\lambda_{p,t}|\asymp_L\lambda_0\). Fix the common actual character order \(p^d\), \(d=1\) or \(2\). Reduce a numerator by \(p\) if the winning set lies in \(p\mathbb Z/p^2\). Its actual density in \(\mathbb Z/p^d\) is \(\gamma'_p=p^{2-d}\gamma_p\), not \(\gamma_p\). Define \(G=P^{2-d}g\). Every actual \(d\)-digit cell contains at most \(O(G)\) true integer lags and \(\gamma'_p v^2 h\gg G/L\). In particular the specific two-digit calibration must choose order \(p^2\) whenever \(h\ll Pg\) by a power; directly running a different one-digit calibration is not forbidden by this fact.

Let \(Q(u)\) be the actual private fresh four-root kernel in 19981517. For distinct \(p,q\), form the actual weighted active-residue matrix
\[
 A_{pq}(b,c)=\sum_{\substack{t\in H_p,\ t'\in H_q\\ t'\ne\pm t\\
                   t/p=b\bmod p^d,\ t'/q=c\bmod q^d}}
          \lambda_{p,t}\lambda_{q,t'}Q(t'-t).
\]
One may take these old products before the phase-blind balancing, or replace them by the calibrated compatible physical pair weights (both choices below have the same bounds up to \(L\)). Write \(D_p=I-\mathcal E_p\), where \(\mathcal E_p\) averages each residue class modulo \(p^{d-1}\) across its \(p\) possible last digits in \(\mathbb Z/p^d\). This is the orthogonal projection onto the primitive additive characters: averaging \(e(ab/p^d)\) in that last digit gives zero iff \(p\nmid a\). With the actual reduced winning set \(E'_p\) put \(\phi_p(b)=|E'_p|^{-1}\sum_{a\in E'_p}e(ab/p^d)\). Thus \(D_p\phi_p=\phi_p\) and the unnormalized counting norm satisfies \(\|\phi_p\|_2^2=1/\gamma'_p\).

Before sampling one concrete vector of numerators, the proof of 19981517 gives exactly the distinct-prime signed mean product
\[
 \operatorname{Re}\sum_{p\ne q}\sum_{b,c}
         A_{pq}(b,c)\phi_p(b)\overline{\phi_q(c)}
       \gg v^2S_0 V^4/L.
\]
The preceding stage matters: arbitrary pointwise upper bounds for unaveraged copies have a different normalization. The displayed bound also tolerates the phase-blind private balancing by its original total absolute rounding-error estimate. Since the test vector on both coordinates is primitive, the same expression results on replacing \(A_{pq}\) by \(D_p A_{pq}D_q\). Cauchy--Schwarz gives
\[
 \boxed{\quad
 \Xi:=\sum_{p\ne q}\|D_p A_{pq}D_q\|_{\rm HS}^2
             \gg \lambda_0^4 G^2 V^8/L .
 \quad}                                                        \tag{1}
\]
Indeed the squared norm of the dual test family is at most
\(\sum_{p\ne q} 1/(\gamma'_p\gamma'_q)\ll L P^2(v^2h/G)^2\); use \(S_0\asymp_L\lambda_0^2Ph\). Equivalently, (1) is a lower for the sum of the actual two-dimensional Fourier energies with **both** prime-digit frequencies primitive. Centralizing either one side alone would not be the same estimate.

This projection is exact, not an automatic source of an upper. For instance, suppose in each lower \(d-1\) residue at prime \(p\) there are at most \(J_p\) occupied last digits. Cauchy in that fibre gives \(\|\mathcal E_p A\|_{\rm HS}^2\le (J_p/p)\|A\|_{\rm HS}^2\) for every matrix supported on those rows. The symmetric estimate holds in the other direction, so
\(\|D_p A D_q\|_{\rm HS}^2\ge (1-J_p/p-J_q/q)\|A\|_{\rm HS}^2\).
When both sides are sparse inside their fibres, deleting nonprimitive modes removes almost none of the possible energy.

## 2. Exact price still needed, and an all-lifts receiving condition

Let \(R_H^\ne(u)\) count actual \((p,t,q,t')\) with \(p\ne q,\ t'\ne\pm t,\ t'-t=u\). Each nonzero exact physical lag has at most \(L\) original prime names. By O(\(G^2\)) possible exact old products in one matrix cell and Cauchy in that cell,
\[
 \Xi\ \ll\ L\lambda_0^4 G^2\sum_u R_H^\ne(u)\,Q(u)^2.
\]
Thus a sufficient genuinely cross-prime receiver would be
\[
             \sum_u R_H^\ne(u)Q(u)^2 \ll n^{-\epsilon}V^8 .
                                                               \tag{2}
\]
It is enough to control the doubly projected norm, even if this stronger absolute receiver fails. Current physical estimates give only \(\sum_u R_H^\ne(u)Q(u)^2\ll L Ph T\), from \(R_H^\ne(u)\le L Ph\) and \(\sum_u Q(u)^2\le T_8\). The latter uses the referee-free actual four-root kernel, coefficientwise bounded by the full signed score-difference counts, and scalar Parseval. Using \(h\ll Lm^4/(PTz^2)\) gives only \(Lm^4/z^2\). In the worst \(m=n^2,z\asymp1,T=n^{5+\delta}\) and lowest permitted \(V^4\asymp_L n^{3+\delta}\), the exponent gap is \(2-2\delta\) in (2). More exactly, the original calibrations \(\mu s^2h\asymp_L1/P\) and \(T\asymp_L\mu V^8\) identify the residual gap as the actual fifth-read factor \(PhT/V^8\asymp_L s^{-2}\), not a general lower bound on that exponent. A single-prime short translated window upper does not supply this correlation of two pairs of genuine old and fresh lag names.

A second useful conditional receiver does cover **unrestricted** higher lifts in a small active-residue vocabulary, without asking for any short interval. Let \(R_p\) be the number of active \(d\)-digit residues of the prime's true retained lag set, and \(N_{4,m}=\sum_{u\equiv0\bmod m}[e(u\theta)]|F(\theta)|^4\) the actual four-score zero-congruence count. For every true \(t\), \(\sum_{t'\in H_q}Q(t'-t)\le R_q N_{4,q^{d+1}}\): on each prescribed target active residue \(t'\equiv q c\bmod q^{d+1}\), the entire sum over its high lifts is bounded by the full fresh bridge count in that translate. Every translated four-score count is at most the zero one by Cauchy on the cyclic convolution of two-score sums. The reverse column sum bound is \(R_p N_{4,p^{d+1}}\). Schur, followed by Cauchy across prime names, gives an absolute upper on the conditional mean product of
\[
 \left(\sum_p R_pN_{4,p^{d+1}}\right)
 \sum_p\|\lambda_{p,\bullet}\phi_p(\bullet/p)\|_2^2
       \ \ll\ L v^2S_0\sum_p R_pN_{4,p^{d+1}} .
\]
This also holds with the physical balanced product weights, by bounding their absolute values pointwise by the unbalanced products. A power-small ratio \(\sum_p R_pN_{4,p^{d+1}}/V^4\) therefore eliminates that concentrated entire-lift branch. Ordinary divisibility only gives typical \(N_{4,p^{d+1}}\le L(T_4+n^4/P)\), not \(T_4+n^4/P^{d+1}\). Genuine two-prime averaging does give \(N_{4,p^{d+1}q^{d+1}}\ll L(T_4+n^4/P^2)\) for most pairs, but this is *not* a valid substitution: here \(t'\!-\!t\) has a joint residue mod that product only after also reading \(t\bmod q^{d+1}\) and \(t'\bmod p^{d+1}\). Ordinary active measurements do not supply those cross-residues. Splitting over all such classes incurs their genuine support cost.

For one nonvacuous physical range, the true chord-score power-difference graph of c557be6c restores the missing near-diagonal square count without any uniformity assumption. With \(a=d+1\), typical \(N_{4,p^a}\ll L[n^2+n^3(1+M^3/P^a)/P]\); the exact zero chord with weight \(O(n)\) is restored by \((x+y)^2\le2x^2+2y^2\). Thus at \(P>n,\ P^{d+2}\gg nM^3\) one has \(N_{4,p^a}\ll Ln^2\). On the actual two-digit branch at critical height this holds when \(\beta>3/4\); a vocabulary \(R_p\ll n^{\delta-\beta}\) by a power is excluded even with all its higher lifts. Using \(R_p\ll_L h/g\) there, the more precise sufficient condition is \(g\gg n^2/(\mu V^4s^2)\) by a power. At one digit the corresponding raw-span condition is \(P^3\gg nM^3\), not the general critical height.

## 3. Why the obvious large sieve or a completed sum does not pay (2)

Even under the favorable additional hypothesis that all the per-prime positive calibration sequences are projections of one static \(w_t\), with no deep or off-ledger terms and \(\|w\|_2^2\asymp_L \lambda_0^2 s^2 Ph\), the coefficient
\[
 R_p(a)=\sum_{p\mid t}w_t e(at/p^{d+1})
       =p^{-1}\sum_{j\bmod p}\widehat w((a+jp^d)/p^{d+1})
\]
for \(p\nmid a\) uses disjoint translated primitive numerators as \(a\bmod p^d\) varies. On \(|t|\le Z\), the usual large-sieve bound is \(L\Delta_{d+1}(P,2Z)\|w\|_2^2/P\). The winning-set lower is \(\gg P^dG\|w\|_2^2/L\). Yet \(g\le O(1+Z/P^3)\), so in both branches \(P^{d+1}G\ll P^{d+2}+Z\). Even the conjectural generic constant \(O_\epsilon((PZ)^\epsilon(P^{d+2}+Z))\) cannot contradict the calibrated lower by a power. This computation grants the static-sequence hypothesis for the sake of comparison; it must not be used to apply a static large sieve directly to an adaptive per-prime restriction.

Primary references checked: [Baier–Corrigan–Lynch–Zhao, arXiv:2611.38704v1](https://arxiv.org/html/2611.38704v1), square-modulus Theorem 5 improves the critical-window cluster term but retains \(Z\) and the sample-volume term; [Baier–Lynch, arXiv:2303.07613v3](https://arxiv.org/pdf/2303.07613), defines the universal \(Z\) obstruction and its newer main improvements concern powers at least four. [Kowalski–Michel–Sawin, Ann. Math. 186 (2017)](https://annals.math.princeton.edu/2017/186-2/p02) treats bilinear forms with a common modulus and a hyper-Kloosterman kernel, not a prime-dependent witnessed lag ledger with an exact additive difference and an adaptive coefficient function on sparse true lifts.

For fixed *different* \(p,q\) and one exact actual fresh difference \(u\), write \(t=p(k_0+qj)\), \(t'=q(l_0+pj)\), \(ql_0-pk_0=u\). With primitive \(a,b\), the relative phase progresses in the integer \(j\) with frequency
\[
    \alpha=\frac{a q}{p^d}-\frac{b p}{q^d},
       \qquad \operatorname{den}(\alpha)=(pq)^d .
\]
For one \((p,q,u)\) this is a **linear additive character**, not a Kloosterman sum. Completion of a constant-weight block vanishes over a full period but does not bound the physical weight \(j\mapsto\lambda_{p,p(k_0+qj)}\lambda_{q,q(l_0+pj)}\). The two original higher-lift patterns enter this same integer \(j\). A bounded-variation, Fourier-flatness, or decorrelation estimate must apply to their product on the actual bridge, not only separately to the monotone integer enclosing windows. In the two-digit case at critical raw height and \(P>n\), a pair of *active cells* has at most one exact \((t,t')\) for a given \(u\), since moving both exact labels preserves their difference only in steps divisible by \(p^3q^3\gg Z\). This injectivity does not prevent different \(u\)'s from accumulating in that same cell with signed coherence. Squaring and summing across those \(u\)'s is exactly the additional arithmetic burden identified in (1)–(2).

### Quantitative conditional prices directly on the relative CRT lifts

Two additional sufficient conditions can be tested on the actual triple \((p,q,u)\) or individual active cells. Neither follows from a one-leg forecast.

* Define \(D\) to bound the number of **different fresh differences** \(u\) with \(Q(u)>0\) represented in any one true active cell pair. For fixed \(u\) and a fixed active cell pair, the possible \((t,t')\) lie on a common arithmetic line with step \(p^{d+1}q^{d+1}\) in both coordinates. On \(|t|,|t'|\le Z\) there are at most \(K=O(1+Z/P^{2(d+1)})\) pairs on it. Instead of Cauchy with the crude \(O(G^2)\) total exact products per cell, use the smaller of \(O(G^2)\) and \(KD\). Thus the known trivial \(\sum_u R_H^\ne(u)Q(u)^2\ll L PhT\) suffices if
\[
             K D \ll n^{-\epsilon}\frac{G^2 V^8}{PhT}.
\]
Equivalently this requires \(KD\ll n^{-\epsilon}G^2s^2\) with the stated subpower loss. For two active digits at critical height \(K=O(1)\), the required saving against \(G^2\) at the weakest band is only the fresh bridge occupancy ratio \(n^{-2+2\delta-\epsilon}\). This condition concerns actual physical cubic realizability of the *difference* in a paired lattice, not just the number of available high lift names of either side.

* For fixed \(p,q,u\), extend the actual product coefficient \(w_{p,q,u}(j)\) on the relative CRT lift line by zero outside its physical support, including all reality, sign and pair filters. Let \(\operatorname{TV}(w)=\sum_j|w(j+1)-w(j)|\). As \((a,b)\) range over \(E'_p,E'_q\), the resulting \(\alpha\)'s are distinct reduced classes in \(\mathbb Z/(pq)^d\), each of probability \(1/(|E'_p||E'_q|)\). Partial summation and the elementary geometric progression bound therefore give the rigorous conditional upper for the full original mean cross signal:
\[
  |\mathcal B|
    \ll \log(2P)\sum_{p\ne q,u}
             \frac{Q(u)\operatorname{TV}(w_{p,q,u})}
                  {\gamma'_p\gamma'_q}.
\]
The numerator-dependent initial phase at \(j=0\) is harmless for this absolute upper. In fact the geometric sums are bounded by \(1/\|\alpha\|\), whose average over the full nonzero residue set is \(O(\log P)\); conditioning loses only the displayed density product. Thus a sufficiently smooth **joint** normalized lift ledger would close the adaptive statistic if the right-hand side were \(o(v^2 S_0 V^4/L)\). Low total variation of unmasked integer intervals is irrelevant if the actual cubic lift products are sparse or oscillatory within those intervals.

Finite check: run the scoped GitHub workflow with `experiments/check_cross_prime_active_covariance.js`. It uses a genuine fixed nonpure cubic and finite actual old/fresh roots. It tests normalization and exact identities, not a presumed asymptotic excess lower.
