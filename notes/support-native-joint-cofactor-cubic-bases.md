# Joint cubic dispersion and two same-recut cubic bases on the true native bank

**Unrestricted scalar eighth moment OPEN.** This connects the [exact same-head double-recut receiver](https://github.com/Su-long-ai/math/blob/d83fcb0f594b6bc4c01be1d8821c541cd98190eb9/notes/support-swapped-cofactor-birational-degree.md) to the actual diffuse, single-assigned native bank used for [two conic bases](https://github.com/Su-long-ai/math/blob/1904892e/checkpoints/original-same-native-prime-crossed-cofactor-bases.md). Unlike two independent degree-three tests, it does **not** claim that either single cubic view always disperses. The output is two complete cubic bases, on the same true recut at one actual tag, in an old-signed test of the original physical edge measure.

## 1. Same original weights and simultaneous prime-late fits

Keep exactly the actual dyad, matching boxes \(B=(S,G\bmod Q)\), one assigned prime \(p\asymp P\) per edge, and the original notation \(U=PR,\ N=\#B,\ w_e=w_Ew_F,\ W=\sum_e w_e\). Thus each selected old box has \(O(U)\) real rows, the native partner cap is \(LR\), \(W\gg N U^2w_0^2/L\), and \(N U^2w_0^2\gg T/(LQ)\). The original unary weights of the [diffuse raw fold](https://github.com/Su-long-ai/math/blob/b2871b67430f9301b93fc36982ae810568840611/notes/support-whole-raw-surface-native-fold.md) are at most one, so \(N U^2\gg T/(LQ)\). This fact about the old unary weights is needed for the flex term below.

At a tag \(t=(B,p,h)\), \(h\) is the same physical target head in both true negative-slot recuts. Write the two actual cofactor pairs as
\[
         (X_1,Y_1)=(Q_F(h,z),Q_F(u,v)),\qquad
         (X_2,Y_2)=(Q_F(h,v),Q_F(u,z)).
\]
The subscript on \(Q_F\) distinguishes the genuine integral cofactor of the cubic from the old modulus. Let \(\mathbf v_i\) be its ten monomials of total degree at most three. A chooser may see the entire bank and select separately for each \(B,p,h\) a proper hyperplane in **each** feature space over \(\mathbb F_p\). Let \(k_t\) be the largest true edge weight hitting both chosen hyperplanes. Then
\[
               \boxed{\quad
 \frac{\sum_t k_t}{W}
       \ll L\left(\frac nU+P^{-1/19}
                       +\frac{n^{5/2}}{\sqrt{N U^2}}\right).
                    \quad}                                      \tag{1}
\]
The last term is \(\ll L Q^{1/2}n^{-\delta/2}\) on this genuine bank. No two views compared in (1) use different primes, heads, strata, or physical edge weights.

### Exact-cap input and determinant ledger

At fixed \(B,h\), write \(u_h\) for its actual target row count, and \(R_B(h,d)\) for the actual number of those targets with genuine lower gap \(d=u-v\ne0\) in the first recut. On the live exact chart, uniformly for any two proper rational hyperplanes, their true common hit set has at most
\[
                            L+O(1)\max_d R_B(h,d)                 \tag{2}
\]
physical rows. This is the [two true cubic argument](https://github.com/Su-long-ai/math/blob/de96a675db2e47dff3db815ab88200921472f87c/notes/support-two-actual-cofactor-cubic-recuts.md) before summing the heads: the only remaining single-head case is the real fixed-gap flex, with at most boundedly many predicted gaps. The \(L\) critical heads per exact level, where the terminal cubic can be reducible, are independent of both fitted polynomials. Their total actual rows per box is \(Ln\), so their incident mass is paid over the original singly assigned bank at relative \(Ln/U\). The analogous zero-score charts are excluded as in the original private stock; the additional crossed recut only introduces a fixed finite set of such score equalities, each paid by the same binary-count bound.

For a regular stripe let \(b_{p,h}\) count actual rows (not edges) meeting the chosen two modular hyperplanes. Put \(D_h=L+O(1)\max_d R_B(h,d)\) with a large enough absolute constant. In any ordered sample of already selected actual rows, if both rational ranks are still below ten, their two spans lie in respective proper rational hyperplanes. At most \(D_h\) rows lie in both. Hence a sample of nineteen successive choices from the modular hit set has at least \((b_{p,h}-D_h)_+^{19}\) ways to increase at least one of the two rational ranks at every step, until one rank becomes ten (after that, subsequent rows may be arbitrary). The bound nineteen is \(9+9+1\); no individual full-rank assumption is used. One \(10\times10\) integer minor in that sample is then nonzero. Every such minor in either orientation is zero modulo the actual \(p\), by the corresponding proper modular hyperplane. A fixed integer sample can thus be successful for only \(L\) primes in the bank: choose a nonzero minor from its bounded menu and use its polynomial height. Consequently
\[
 \sum_p(b_{p,h}-D_h)_+^{19}\ll L u_h^{19},\qquad
 \sum_p b_{p,h}\ll L P D_h+L u_h P^{18/19}.                       \tag{3}
\]

The flex in (2) is handled on the old boxes before multiplying by the actual native partner cap. In each real \(B\), use Cauchy in \(h\). Across boxes, the unweighted counts \(\sum_{B,h,d}R_B(h,d)^2\) are at most the same sum with the old \(G\bmod Q\) boxes reassembled at their exact \(S\). This last count is \(Ln^4\): two actual targets with common \(h,d,S\) satisfy
\[
 F(z)-F(z')=d(u-u')[\,3A(u+u'-d)+2B_{\rm coeff}\,].
\]
For a nonzero difference, after \(z,z'\) use the two signed divisors \(d,u-u'\) and the linear remaining equation, then choose the shared \(h\). For a zero difference, \(z'\) has at most three possibilities, and the fixed nonzero \(d\) makes the chord score a true quadratic in \(u\), giving at most two \(u'\). Thus
\[
                     \sum_{B,h}\max_d R_B(h,d)\ll L n^{5/2}\sqrt N.
\]
Multiply (3) by \(LRw_0^2\), sum \(B,h\), and divide by \(W\gg NU^2w_0^2/L\), using \(PR=U\) and the actual sum \(\sum_{B,h}u_h\ll NU\). This proves (1). The numerator is not a new \(p\)-conditioned phase and no near-diagonal physical row weights have been renormalized.

## 2. A signed two-group test with the *same* recut label

Let \(z_e\) be the original signed old-bank weight of absolute value at most one (including the one allowed old source gauge), so \(|\sum_e w_e z_e|/W\gg1/(LQ)\). Pick \(t=(B,p,h)\) proportionally to its true incident mass \(\rho_t/W\). At this tag draw two independent groups of nineteen edges, all ordered independent draws from its actual conditional law \(w_e/\rho_t\). Call a group valid if either recut has full cubic rank, and label it by the first orientation with full rank, breaking ties deterministically. Thus the label depends only on raw/cofactor values and the actual prime, not on its signed phases. On a successful pair of groups require that the two labels are the same.

While neither modular rank is full, the next row fails to increase both spans only if it lies in the intersection of two proper modular hyperplanes. Thus the probability that a group is invalid is at most \(19k_t/\rho_t\), irrespective of the rank choices along the sample. Let \(X_i(t)\) be the conditional expectation of the product of the nineteen \(z_e\)'s times the indicator of label \(i\), and \(\mu_t=\sum_{e\in t}w_e z_e/\rho_t\). Conditionally the *required same-label* product with the second group conjugated has expectation
\[
  |X_1(t)|^2+|X_2(t)|^2
   \ge \tfrac12 |X_1(t)+X_2(t)|^2
   \ge \tfrac12|\mu_t|^{38}-O\bigl(\Pr[\text{invalid}\mid t]\bigr).
\]
This gives a same-recut statement, not just one basis on each of two possibly different charts. After averaging \(t\), Jensen gives the original old-signed floor \(\gg(LQ)^{-38}\) up to the power-small error (1).

One may additionally require that all 38 actual native score labels in the original recut be different. Indeed equality of the target chord score to a previously given residue means its unknown raw mate lies in at most three residue classes at the physical \(h,p\); this places \(X_1\) in at most three vertical lines. The unilateral conic-cap estimate of [the original native basis proof](https://github.com/Su-long-ai/math/blob/1904892e/checkpoints/original-same-native-prime-crossed-cofactor-bases.md) bounds this error. The same unilateral conic determinant argument applies to the alternate \(X_2\) while retaining the original old boxes and the original partner cap, so one may also require distinct *alternate target* score labels \(F(h)-F(v)\bmod p\); those are not being asserted to equal scores of the source in its alternate recut. The fixed union bound over pairs and the small old-\(Q\) exponent make the unweighted failure probability negligible relative to the signed floor, using \(|z_e|\le1\). In particular each group contains ten physically realized basis vectors in the same chosen recut; the remaining nine signed factors per group are not erased from the expectation.

The same signed algebra allows the bounded rooted \(Y_e\) of [the original thick-cell signed trace](https://github.com/Su-long-ai/math/blob/0414860c/checkpoints/original-thick-private-twelve-cell-trace.md) instead of \(z_e\), with floor \((LQ)^{-152}\) and its original rooted weight/phase normalization, if \(Q\) is chosen appropriately smaller. It neither imposes new-prime nonprincipal bias nor gives a new count of true attached primes. It is also possible to use the degree-19 bound in the second feature family in (1): replace nineteen by the sum of the two feature widths minus one. This is a fixed-dimensional generalization, not necessary to the displayed thirty-eight-factor test.

[Integer regression](https://github.com/Su-long-ai/math/blob/e6ba9ece1a58c2354b84928a7153276fd4d7575d/experiments/check-native-double-cofactor-cubic-bases.js): 1,920 actual same-level row constructions, 54,960 truly singly assigned edges with distinct roots across each octet, and 80 actual tags with two size-19 groups containing full same-orientation cubic bases and distinct original and alternate target cell labels. It does not simulate the optimized old character or claim an asymptotic covariance.
