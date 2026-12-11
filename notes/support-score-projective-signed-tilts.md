# Score-by-score projective mixing on the true scalar cubic equation

**Unrestricted eighth moment OPEN.** This is a signed upper on specific original two-reading projective tests, including independently weighted shores and conditioning on a separate real prime. It is not an upper on the unconditioned positive stock or on the cubic discriminant in general.

Fix a true alphabet \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), a fixed integral cubic \(f=A_3 X^3+A_2 X^2+A_1 X+A_0\), \(A_3\ne0\), and \(T=T_8(A)\ge n^{5+\delta}\), with \(M=n^{O(1)}\). Set \(L=n^{o(1)}\). Let \(q\asymp Q=n^{1+\sigma}\), \(0<\sigma<\delta\), with a fixed power margin and ordinary full prime bank (fixed relative subintervals also work). Omit finitely many primes dividing \(6A_3\). For every actual \(q\) delete the true roots in any nontrivial raw residue collision, leaving \(A_q\) raw-injective mod \(q\). Each fixed \(x\) is lost with bank probability \(O(n\log Q/Q)\), since each actual nonzero \(x-y\) has \(O(1)\) prime divisors in this bank. Therefore almost every \(q\) keeps \((1-o(1))T\) of the **actual same eighth-word stock**, by averaging over original octets and then Markov. This trimming does not use a different optimizing alphabet for each score.

## 1. One coefficient, chosen once across a dense superlinear bank

Fix a polynomial-height integer \(B>8M\). Each actual ordered left or right quartet \(F=(x_1,\ldots,x_4)\) has a genuine score \(s(F)=\sum f(x_i)\). Write its point on the two-reading grid as
\[
 z_{q,c}(F)=\Big(\sum_i(x_i+B x_i^2),\
                  \sum_i(x_i^4+c x_i^2)\Big)\bmod q .
\]
For an original octet \(F,F'\) at the same **integer** score, let \(U=\Delta_1+B\Delta_2\), \(V_c=\Delta_4+c\Delta_2\). The point difference modulo \(q\) is \((U,V_c)\). Let \(Z_{q,c}\) count its full joint zero on \(A_q\), and \(S_U(q)\) count \(q\mid U\) on \(A\), including exact zero.

Use \(K=(\log n)^3\), or any \(K=\lfloor n^\kappa\rfloor<q\) uniformly throughout the bank, for a fixed \(\kappa>0\). For any two distinct tested \(c,d\in[1,K]\), simultaneous joint zero gives \((c-d)\Delta_2=0\bmod q\), hence \(\Delta_1=\Delta_2=\Delta_4=0\bmod q\). The exact conserved cubic also gives \(\Delta_3=0\bmod q\). Newton's identities imply the raw multiset on each shore agrees mod \(q\), and genuine raw injectivity makes it agree over the integers. Thus these intersections are contained in one real multiset diagonal of size at most \(24n^4\). Consequently
\[
  K^{-1}\sum_{c=1}^K Z_{q,c}\le24n^4+S_U(q)/K.
\]
Over the integers \(U=0\) forces \(\Delta_1=\Delta_2=0\), since \(|\Delta_1|\le8M\). It then forces \(\Delta_3=0\); the [elementary four-root fibre](support-true-moment-triple-products-and-projective-planes.md) gives \(Ln^4\) such original words, **not** necessarily multisets if the fourth moment differs. Every other true \(U\) is nonzero of polynomial height, so \(\mathbb E_q qS_U(q)\ll LQn^4+T\log Q\). Choose one shared coefficient \(c\) whose bank average obeys
\[
 \mathbb E_q qZ_{q,c}/T
   \ll Qn^4/T+ LQ n^4/(KT)+(\log Q)/K .
\]
The choice can depend on the input and \(n\), but not on \(q\), the integer score \(s\), the test or the two shore gauges. In the polynomial menu case the error is power-small. Markov gives the same conclusion for almost every actual \(q\), with any appropriate smaller power margin (or an \(o(1)\) rate for the logarithmic menu).

## 2. Exact conditional total variation and a stronger two-shore bound

Stay at one real integer score \(s\); write \(N_s\) for its actual quartet count on this same alphabet, \(T_s=N_s^2\), and \(Z_s\) for its joint zero count. For ray \(r\in\mathbb P^1(\mathbb F_q)\), let \(C_s(r)\) be the number of true pairs in this layer with nonzero difference on ray \(r\). Orthogonal projection onto \(\mathbb F_q^2/r\) partitions these same genuine rows into \(q\) scalar bins. Cauchy gives
\[
 C_s(r)+Z_s\ge T_s/q,\qquad \sum_r C_s(r)=T_s-Z_s.
\]
Therefore the exact half-\(\ell^1\) distance to uniform **with the same nonzero layer mass** is at most \(q Z_s-T_s/q\): the mean minus the worst lower bound is \((q^2 Z_s-T_s)/(q(q+1))\), and \(q^2 Z_s\ge T_s\) by Cauchy on \(q^2\) cells. Sum over these genuine integer layers before making an arbitrary test varying with \(s\). There is no loss from the number of distinct integer scores.

There is a stronger gauge-resilient version. On an actual score layer index rows by the true quartets, let \(J\) be the all-ones matrix, \(Z\) the equal-grid-point matrix, and \(L_r\) the equal-projection matrix for ray \(r\). Set
\[
   D_r=L_r-J/q\succeq0,\qquad
   \sum_r D_r=qZ-J/q\preceq qZ,\qquad C_r=L_r-Z .
\]
The first inequality is the identical \(q\)-bin Cauchy for any complex weights, and the sum follows by counting every nonzero difference in precisely one ray. For any per-layer bounded complex test \(|\phi_s(r)|\le1\) let \(\bar\phi_s\) be its uniform ray mean. The centered matrix is
\[
  K_{\phi_s}=\sum_r(\phi_s(r)-\bar\phi_s)C_r
            =\sum_r(\phi_s(r)-\bar\phi_s)D_r .
\]
For two independently and arbitrarily chosen shore coefficient arrays \(a_s,b_s\), PSD Cauchy in each \(D_r\), then ordinary Cauchy in \(r\), gives
\[
  |a_s^*K_{\phi_s}b_s|
  \le 2q (a_s^*Za_s)^{1/2}(b_s^*Zb_s)^{1/2}.
\]
If \(\bar\phi_s=0\) the factor two can be replaced by one. With coefficients of modulus at most one the right sides sum over integer scores to at most \(2q Z_{q,c}=o(T)\). This holds uniformly for arbitrary true subset choices and phases on each shore (possibly selected after seeing the prime and actual score); it is not an arbitrary mask or phase depending jointly on the two quartets.

In fact apply any separate bijection of \(\mathbb F_q^2\) to the point of each shore at a given score, then measure rays of the transformed differences. The left and right bijections need not be equal or linear. Prove the same PSD statement on the union of two disjoint copies of the true rows and take its cross block; each shore's diagonal Gram block is unchanged by its own bijection. The transformed zero cross-block similarly has bilinear mass at most \((a_s^*Za_s b_s^*Zb_s)^{1/2}\). One must still sample the ray of the actual two specified transformed labels; this is not a per-octet adaptive redefinition of those labels.

For example, any nondegenerate per-score Möbius map of the ratio followed by the quadratic character has uniform mean zero, with exactly \((q-1)/2\) positive and \((q-1)/2\) negative values and two exceptional points (zero and infinity). The unweighted original half-plus-half therefore holds up to \(o(T)\), also after removing the ordinary \(Ln^5=o(T)\) repeated/improper stock if desired. This does not identify the Möbius character as the discriminant of an arbitrary integer cubic difference.

## 3. A distinct secondary prime may be fully observed before the primary test

In addition let \(p\asymp P=n^\rho\) from a disjoint genuine prime bank, \(0<\rho<\delta-\sigma\), and impose \(PQ\le n^{1+\delta-\epsilon}\). The other prime does **not** need to be raw-injective: use the same \(A_q\), obtained from the superlinear primary alone. On its real quartet rows at \(p\), take the same high-coded first reading \(U\), and any one fixed second reading \(\Delta_4+c_p\Delta_2\). Let \(Z_{pq}\) be the joint zero at both primes (the product of the two literal equal-grid-point indicators). For each prime tuple, varying the primary \(c\) gives
\[
 K^{-1}\sum_{c=1}^K Z_{pq}\le 24n^4 + K^{-1}\#\{p\mid U,\ q\mid U\}.
\]
Again a repeated primary zero is an **integer** multiset diagonal by that same true raw-injective \(A_q\), regardless of the conditions at \(p\). Over independent genuine banks, the last count after normalization by \(pq\) has upper \(L P Qn^4+O(T\log P\log Q)\), by bounded polynomial-height divisors of each nonzero \(U\) and the single true full-three-moment self for \(U=0\). Choose the common \(c\) by minimizing the sum of its primary marginal and joint normalized expectations. Then for almost every actual pair \(p,q\), both \(qZ_{q,c}=o(T)\) and \(pq Z_{pq}=o(T)\) on the same stock; \(K=(\log n)^3\) suffices, and a polynomial menu gives a power margin. This makes no separate assumption that the secondary marginal is uniform.

For simple products of two centered tests, apply PSD Cauchy to \(D_a^p\circ D_b^q\), where \(\circ\) is the entrywise Schur product. PSD is preserved and
\[
  (\sum_a D_a^p)\circ(\sum_b D_b^q)
      \preceq pq(Z_p\circ Z_q)
\]
by the two PSD individual dominations. More strongly, allow an arbitrary bounded joint test \(\Psi_s(a,b)\) on the secondary full ray/zero class \(a\) and primary ray \(b\), satisfying \(\sum_b\Psi_s(a,b)=0\) for **every** \(a\). Replace \(C_b^q\) by \(D_b^q\) after using this centering. For the secondary nonzero rows write \(C_a^p=D_a^p+J/p-Z_p\); for its zero class set \(C_*^p=Z_p\). The three PSD-Schur classes bound the independently gauged bilinear form by a constant times
\[
                       qZ_{q,c}+pq Z_{pq}.
\]
Indeed the \(D_a^p\) term gets the joint bound above; repeating \(J/p\) for the \(p+1\) rays costs at most \(2qZ_{q,c}\); repeating \(Z_p\) for the \(p+1\) rays and the zero class costs at most \((p+2)qZ_{pq}\). In each term the absolute values of the real/complex coefficients are at most one, so PSD Cauchy bounds the sums before those signs are dropped in the mathematical estimate, not in the test definition. As in §2 this is also valid after independent bijections on the two shores at either prime, because their **diagonal** joint Gram blocks \(Z_p\circ Z_q\) survive unchanged.

Thus the q-side ray is conditionally near Haar **after reading the whole true p-side projective ray or zero and exact score**, in summed TV on the original same words. The secondary need not itself be Haar. A centered q-test may depend on that entire secondary outcome and actual score, not on the two full quartets jointly up to an arbitrary mask. To include the q-side zero as a cemetery outcome costs at most its actual tiny mass \(Z_{q,c}\). No strengthening of the product budget beyond the actual self term is implicit.

[Finite genuine pure/nonpure verification](../experiments/support-score-projective-signed-tilts.js) enumerates real equal-score quartet populations, all native projection and joint-zero strata, two independent nonlinear shore relabelings and complex weights, and checks the exact PSD and mixed conditional formulas. It checks identities, not the asymptotic prime density or a proof of the main scalar bound.

## 4. A cleaner physical instance: literally two crossing raw gaps, no coefficient choice and no trimming

On each actual score layer directly label a left quartet by two specified ordered physical raw roots and the right quartet by two specified ordered physical raw roots, modulo \(q\). Thus the difference point is **two true disjoint crossing gaps**
\[
       (j,k)=(x_a-y_{a'},x_b-y_{b'})\bmod q,\qquad a\ne b,\ a'\ne b'.
\]
The two slot choices may vary independently after seeing the actual score, the bank prime, and the supplied direction test; there are only finitely many ordered slot charts. It is also valid to choose charts arbitrarily *per physical quartet*, still separately on the shores, as the selected joint-zero stock is bounded by the sum over the same finite charts. The test is not permitted to choose both sets of slots using the full opposite quartet jointly.

Let \(K_q=\sum_r n_r(q)^2\) be the actual count of two roots congruent mod \(q\), including the diagonal. In any fixed chart the joint zero can choose its two congruent crossing pairs in \(K_q^2\) ways, then the other four physical roots solve one exact shifted score equation with two plus and two minus signs. Its count is at most the full scalar fourth moment \(T_4\ll Ln^2\), by taking the absolute Fourier integral. This pays the **entire untrimmed** \(Z_{\rm raw}(q)\ll Ln^2K_q^2\) (or an absolute chart factor for adaptive slot choices). For most \(q\asymp Q\ge n\), divisor averaging over nonzero raw differences gives \(K_q\le L(n+n^2/Q)\le Ln\). Thus §§2--3 apply without choosing \(c\) or deleting roots:
- At \(q\asymp n\), every genuine centered projective test of the two crossing gaps, including their Legendre product or an additive unit-ratio character, has absolute bound \(Ln^5\) with arbitrary separate complex shore gauges on the full original score layers. At \(q\asymp n^{1+\sigma}\) the absolute bound is \(Ln^{5+\sigma}\), a power-small fraction of any original excess \(\delta>\sigma\). Use zero at the infinite ray for an additive function of the slope so that it has mean zero. The four crossing raw slots are genuine even when they repeat as integer values.
- The complete additive quadratic \(e_q(a j k)\), \(a\not\equiv0\bmod q\), is not a projective function, but every one of its normalized Fourier coefficients on \(\mathbb F_q^2\) is \(q^{-1} e_q(-\xi\eta/a)\). Its unnormalized convolution operator has norm \(q\), giving the same \(qZ_{\rm raw}\) bound with separate gauges. More generally \(|\widehat F|\le1/q\) gives the same estimate, by the PSD rank-one character matrices \(v_\xi v_\xi^*\) whose sum is \(q^2Z_{\rm raw}\). This includes the given quadratic at its original sign and true physical scale. It does not include its principal \(a=0\).
- At another actual secondary prime \(p\), use any other genuine raw slot pair and read its entire projective/zero outcome. On the same original stock the joint zero Gram has total mass at most the primary's \(Z_{\rm raw}(q)\). The Schur proof of conditional distribution (or its flat quadratic version using the PSD character envelope) therefore yields absolute \(L n^4(q+pq)\), with separate arbitrary gauges. Thus a primary \(q\asymp n^{1+\sigma}\) and a secondary \(p\asymp n^\rho\) with \(\sigma+\rho<\delta\) work without a separate secondary flatness premise. For the quadratic version, the test can depend on the complete secondary outcome by selecting any primary function with all normalized Fourier coefficients bounded by \(1/q\) at each such outcome; the absolute Fourier majorant is the same for all of them. This does not permit the same prime as its own independent extra direction.

**Distinction from the earlier same-native marked bound.** The [earlier independent experiment at b4ea31a](https://github.com/Su-long-ai/math/blob/b4ea31a9c1b8efbd3f6b00a23ac9c9719db374b9/experiments/check_native_signed_gap_bilinear_upper.js) and [its GitHub run](https://github.com/Su-long-ai/math/actions/runs/48569177639/job/149232162182) contain a different placement of \(j,k\): each actual quartet contributes one within-shore ordinary chord gap and its own raw score; the pairs obey the additional true native lag cut \(p\mid t\). The one-dimensional matrix \(e_p(ajk)\) or its unit-ratio permutation has norm \(\sqrt p\), retaining that lag and genuine original gauges. The present crossing gap pair is a **two-dimensional difference of two literal raw heads** from each shore; its convolution norm is \(p\) and its upper is for the whole exact original scalar stock, not the smaller native \(T/p\) population. Imposing the additional native mark and paying only at its normalized scale does not follow by rewriting the axes.

## 5. A true sublinear native lag mark can be retained without the extra \(p\) projection cost

There is a separate case that really compares to a \(T/P\) marked population. Keep the physical primary two-gap test at \(q\asymp Q=n^{1+\sigma}\), allowing \(\sigma=0\), and take a **different** sublinear native prime \(p\asymp P=n^\rho\) with \(\rho+\sigma<\delta\). At each exact full score layer let \(t=U(F)-U(F')\) be an actual original lag, with \(U(F)\) a specified true row subtotal (for example the top two genuine scores). The condition \(p\mid t\) is one PSD equality matrix \(B_{\rm mod}\): it groups rows by this same genuine \(U\bmod p\). It is **not** observing all secondary projective rays. The exact self \(t=0\) is another PSD matrix \(B_{\rm exact}\), grouping by the **integer** \(U\). Multiply the main centered or Fourier-flat kernel by \(B_{\rm mod}-B_{\rm exact}\), representing the true nonzero native mark exactly. Bound the two terms separately by Schur: only \(qZ_{\rm raw}\circ B_{\rm mod}\) or \(qZ_{\rm raw}\circ B_{\rm exact}\) enters, at most \(q Z_{\rm raw}\) on the same two diagonal Gram blocks. There is **no factor \(p\)**, and no relabelled \(t=0\) stock.

A specified original signed quotient digit is also retained: for instance \(e_p(b t/p)=e(bU(F)/p^2)\overline{e(bU(F')/p^2)}\) on the same divisible records. Absorb its genuine factors into the two supplied gauges, with no further assumption. The resulting absolute mixed bound is \(LQ n^4\), which is \(o(T/P)\) by a fixed power in the stated range. This is a genuine relative upper when the measured nonzero native population has order \(T/P\). It is not the earlier single-superlinear-prime \(q=p\) problem and it gives no contradictory lower of the raw crossed phase on that same marked stock. A wholly arbitrary pair-dependent native mask, or even a function of the quotient with large Fourier \(\ell^1\), does not inherit this estimate. This sharp distinction is why coupling two literal equality blocks is cheaper than conditioning on all projective outcomes.
