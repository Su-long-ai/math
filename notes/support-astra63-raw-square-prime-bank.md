# Real raw-square injectivity and primitive higher-digit owner rows

**Partial receiver, not a projection supplier.** At the critical raw height \(M=n^{2+o(1)}\), with raw (not cubic) additive energy \(E(A)\le n^{2+o(1)}\), a typical prime a little above \(n^{2/3}\) makes the real raw reading modulo \(p^2\) injective after deleting a power-small set of true roots. This strengthens the physical four-source linear receiver for a primitive additional congruence modulo \(p^h\), \(h\ge2\). There is no claim that near-sixth excess supplies that extra row or the requested large modular sumset.

Write \(f\) for a fixed integral cubic and \(T\) for the genuine integer eighth moment. Let \(|A|=n\), \(A\subset[1,M]\), \(0<\eta<1/6\) fixed, \(n^{2/3+\eta}\le P\le n^{1-\eta}\). One can use all primes in \([P,2P]\) or either nonzero residue class modulo 3, omitting the finitely many bad coefficient primes. For all but \(O(n^{-c_\eta})\) of those primes, there is a subset \(A_p\subset A\), \(|A\setminus A_p|\le n^{1-c_\eta}\), satisfying
\[
 \max_{r\bmod p}|\{x\in A_p:f(x)\equiv r\}|\ll_f n^{1+\eta/4}/P,\qquad
 \max_{r\bmod p^j}|\{x\in A_p:f(x)\equiv r\}|\le3\quad (j\ge2).
 \tag{1}
\]
For \(f(x)=x^3\) and \(p\equiv2\bmod3\), the latter bound is one. If \(T=n^{6-o(1)}\), these subsets each retain all but a power-small fraction of the same true integer octet stock. They need not be the same subset for different primes.

For any such prime, let each of the four genuine source roots choose an extra exact linear condition on the target scores modulo \(p^h\), where the coefficients and offset may depend on the entire true source quartet. Suppose the four coefficients are **not all equal modulo \(p\)**. Then the number of retained true octets meeting the extra condition is
\[
                         \ll_{f,h,\varepsilon} M^\varepsilon n^{23/4}.
\tag{2}
\]
Here the equalities defining the original octets are in \(\mathbb Z\). One may instead use any fixed masks of this original positive stock. If the source coefficients are all equal in the shallow digit, the conclusion (2) is not asserted; dividing a common prime factor can turn the whole demand into a first-power condition only.

## 1. True raw difference bank

Let \(r(d)=\#\{(x,x')\in A^2:x-x'=d\}\). For \(i=1,2\) put \(\omega_i(d)=\#\{p\text{ in the chosen bank}:p^i\mid d\}\) for \(d\ne0\). The actual bound \(0<|d|\le M\) and power-size primes give \(\omega_i(d)=O_\eta(1)\). The prime number theorem, including either stipulated residue class when used, gives \(\#\mathcal P\asymp P/\log P\). Since \(\sum_{0<|d|\le M}\omega_2(d)\ll\#\mathcal P \cdot M/P^2\), we obtain
\[
\begin{aligned}
 \frac1{\#\mathcal P}\sum_{p\in\mathcal P}
       \sum_{\substack{d\ne0\\p^2\mid d}}r(d)
 &\le \frac{\sqrt{E(A)\sum_{d\ne0}\omega_2(d)^2}}{\#\mathcal P}\\
 &\ll \frac{\sqrt{E(A)M\log P}}{P^{3/2}}
 \le n^{1-3\eta/2+o(1)} .
\end{aligned}
\]
If \(P^2>M\) the collisions are zero. Markov permits at most \(n^{1-\eta/2}\) such ordered collisions off an \(n^{-c_\eta}\) proportion of primes. Delete roots involved in a collision, which leaves raw reduction modulo \(p^2\) injective.

Independently \(\sum_{p\in\mathcal P}\sum_r |A\cap(r+p\mathbb Z)|^2\le n\#\mathcal P+O_\eta(n^2)\). Thus, outside another power-small fraction of primes, this square sum for a given prime is \(O(n^{2+\eta/16}/P)\); the logarithm is absorbed because \(\eta>0\) is fixed and \(P\le n^{1-\eta}\). Delete every class exceeding \(n^{1+\eta/4}/P\) roots; the number removed is \(O(n^{1-3\eta/16})\). Delete also those of the finitely many derivative-zero classes. The latter cost at most \(O_f(n^{1+\eta/4}/P)\) after the first-digit pruning. For a good coefficient prime each output \(f(x)\bmod p\) now has at most three nonsingular raw residues, each lifting uniquely to an output value at every \(p^j\) by Hensel. Raw injectivity modulo \(p^2\) gives the second bound of (1); in the pure nonsingular case \(p\equiv2\bmod3\) there is a unique raw residue at each nonzero output. Under the stipulated height and prime range \(p^3>M\); the top raw digit has actual integer width \(O(1+M/p^2)\ll p\, n^{-c_\eta}\). This is a raw width, not a bound on the cubic-score top digit.

For positive raw roots, true pair sums of \(f\) have \(M^{o(1)}\) representations, as do true nonzero pair differences; [the proof by integer factors](support-astra63-four-source-nonlinear.md#1-real-combinatorial-conventions) applies. Pin one removed actual root, allow five other roots at cost \(n^5\), and leave the two remaining signs on the same shore. The divisor argument costs \(M^{o(1)}\) choices for those two. Thus raw deletion of \(n^{1-c_\eta}\) roots removes at most \(M^{o(1)}n^{6-c_\eta}\) actual original octets. This is negligible at an actual near-sixth lower bound, not necessarily at the fifth scale.

## 2. Distinguish the two physical cap depths in the same graph

The proof adapts the [original four-source linear graph](https://github.com/Su-long-ai/math/blob/a558a69381441f14b52e52c5941e1df6c3ab1f45/checkpoints/original-four-source-adaptive-linear-row.md) and retains the two available depths rather than replacing both by the worse one. We write \(L=M^{o(1)}\), \(\rho_1\) for the first-score-digit cap divided by \(n\), and \(\rho_h\) for the cap modulo \(p^h\) divided by \(n\). First select for each exact common score \(c\) the whole linear row and offset from the source maximizing target count. As before assign \(\mu_c=r_4(c)/n^4\), \(\mu_c\le L/n^2\). Using \(n\) instead of \(|A_p|\) in these normalizations only weakens the inequalities.

If two target coefficients agree mod \(p\) but not all four do, reduce the extra row mod \(p\), subtract the common coefficient times the exact total, and there remain one or two nonzero coefficients. In the first case that root score lies in one residue and the exact remaining three-root sum has at most \(Ln\) representations. In the other case select one exceptional root, use a single residue for the other, and a true two-root sum for the remaining two. Either way there are at most \(Ln^2\rho_1\) target completions per source, at most \(Ln^6\rho_1\) overall.

In the other case all four coefficients are pairwise different mod \(p\). Delete the fourth slot; among the remaining three, subtract a common coefficient using their known exact total and divide by a unit, obtaining the condition
\[
                   s_2+\alpha(c)s_3=t(c,Y_4)\pmod {p^h},
\]
where \(s_i=f(Y_i)\) and both \(\alpha(c)\) and \(\alpha(c)-1\) are units. There is no assumption on the center. In the weighted pair expansion over shared true triples, different labels \(\alpha(c),\alpha(c')\) leave an equation
\((\alpha(c)-\alpha(c'))s_3=t-t'\pmod {p^h}\).
A nonzero coefficient difference may have large valuation, but its exact remaining congruence pins at least the first digit or gives an empty set. That costs \(n\rho_1\) choices for one true root and \(L\) true pair choices. For distinct \(c,c'\) the fourth-root pair is constrained by the true nonzero difference \(c-c'\), also costing only \(L\). The different-label off-diagonal part is therefore \(\ll Ln\rho_1\), and the diagonal is \(O(L)\).

For a fixed label \(\alpha\), let \(R_\alpha(\sigma)=\max_t\#\) of true triples at score \(\sigma\) satisfying that residue condition. On putting \(F(\theta)=\sum_{x\in A_p}e(\theta f(x))\), exact orthogonality gives
\[
 \sum_\sigma R_\alpha(\sigma)^2
 \le \mathbb E_{v\bmod p^h}\int
 |F(\theta)F(\theta+v/p^h)F(\theta+\alpha v/p^h)|^2\,d\theta
 \ll L n^4\rho_h.
\]
Indeed Cauchy in the integral and average uses the two integrals
\(\mathbb E_v\int |F(\theta)|^4|F(\theta+\alpha v/p^h)|^2\)
and its translate with \(\alpha-1\). Both multipliers are units, so the average of the squared last factor is at most \(n^2\rho_h\) uniformly in \(\theta\). The fourth moment is at most \(Ln^2\) by the true pair-sum bound.

For each label with total owner weight \(\mu_\alpha\), let \(k_\alpha(\sigma)\) count the available shared-sum completion pairs weighted by \(\mu_c\mu_{c'}\), dropping the residue tests and excluding \(c=c'\). Nonzero true signed differences give \(\|k_\alpha\|_1\le L\mu_\alpha^2\) and at a fixed shared sum \(\|k_\alpha\|_\infty\le (n\max_c\mu_c)^2\le L/n^2\). Thus the same-label part is \(\sum_\alpha\langle R_\alpha,k_\alpha\rangle\ll Ln\sqrt{\rho_h}\). On the other hand Cauchy on the at most \(n^3\) original true triples bounds the entire pair inventory from below by \(N^2/n^{11}\) for \(N\) the target-stock count. In full this proves
\[
 N\ll L n^6\left(\rho_h^{1/4}+\rho_1^{1/2}+n^{-1/2}\right)
\]
for the primitive extra row. In (1), \(\rho_h\ll 1/n\) and \(\rho_1\ll n^{\eta/4}/P\le n^{-2/3-3\eta/4}\), which proves (2). No Fourier evaluation on a different prime, mutant stock, or rounded real shift enters.

**Next falsifiable interface.** The raw-square bank yields true high-digit graphs with a narrow physical top raw address, but not a narrow cubic-score interval: changing the branch multiplies the top raw digit by \(f'(r)\) and shifts it by a true quadratic in the middle digit. The missing result is a bound for the additive projection \(|k f(A_p)\bmod p^3|\) using these actual branch graphs, or an independent source of the primitive extra row for enough of the unfiltered original octets.

**Branch regression.** [Run 48997807968, job 150707095041](https://github.com/Su-long-ai/math/actions/runs/48997807968/job/150707095041) passed, counting all 360 ordered nonzero raw square-prime collisions of a 520-root real Sidon set across 27 primes, verifying the retained score cap and the physical first-, second- and third-digit slope distinction.
