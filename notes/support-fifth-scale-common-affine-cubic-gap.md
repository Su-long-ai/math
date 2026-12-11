# One common affine cubic probe has a fixed gap on full original superlinear ledgers

Use the complete original all-positive \(4+4\) ledger \(\mathcal L_{c,p}\) from [the physical two-block involution and fifth-scale mass theorem](support-fifth-scale-exact-odd-character-balance.md). On the dense true cubic input \(A=[1,H]\), \(1<a<b<4/3\), it has \(\asymp H^5\) true marks over the original split superlinear bank \(p\in[H^a,H^b]\), even restricting to \(p\equiv7\bmod12\). No thin word-selected subledger is used. All comparisons below keep the same exact integer level \(c\), original prime, genuine transverse secant, and full original denominator.

**Theorem.** There is one common positive integer \(h\le \lceil H^{2b+\eta}\rceil\) (any fixed \(\eta>0\)) such that the genuine affine probe \(c+h\beta_X\) has a constant cubic-character deficit on a collection of individual \((c,p)\) full ledgers carrying \(\gg H^5\) total true marks. More precisely, for almost every such integer \(h\), with a power-small exceptional fraction, this collection has at least \((1/2-o(1))\) of the original proper transverse marked weight. On each selected bin the normalized absolute mean of either nontrivial cubic character is at most \(5/6\), on the full ledger using zero extension, or among all its records where that probe is a unit. The same \(h\) is used at every level and every prime; it is not a forecast chosen separately in each bin, and no fixed small prescribed \(h\) is asserted.

## 1. Turning exact physical swap into genuinely cubic discrepancy

Under simultaneous swapping of both native binary blocks of \(X,Y\), the records in each \(\mathcal L_{c,p}\) are paired with equal weight. Their first scores \(t,s\) modulo \(p\) swap, where \(s=c-t\), \(p\nmid cts\), and \(t\ne s\). The time-honest rational third point is carried to the permuted third point, keeping all original crossing gates. For the same common \(h\) define
\[
   \Delta_h(c,p;X,Y)=1_{\chi_p(c+ht),\ \chi_p(c+hs)\ \text{nonzero and unequal}},
\]
and let \(\delta_h(c,p)\) be its fraction in the full ordered ledger. This definition of conflict is independent of the choice of the nontrivial cubic character. For each true swap pair, when \(h\) ranges over \(\mathbb F_p\), the rational map \((c+ht)/(c+hs)\) is a projective bijection (determinant proportional to \(c(t-s)\ne0\)). On its live affine points it runs over \(\mathbb F_p^\times\setminus\{t/s\}\) exactly once. Hence the complete fraction of conflict is
\[
  \frac{2(p-1)/3-1_{\chi_p(t/s)\ne1}}{p}=\frac23+O(p^{-1}),
\]
uniformly in the true record. This is an exact finite-field count on the **parameters of a common probe**, not a uniform assumption on the physical bin.

On a conflicting involution pair the two unit cube-root phases sum to a complex number of absolute value \(1\), whereas their count is \(2\). On any other pair the triangle inequality bounds its contribution by its number of unit entries. If \(W_{c,p}=|\mathcal L_{c,p}|\) and \(U_{c,p}\) is the number of entries where \(c+h\beta\) is a unit, this proves
\[
  \left|\sum_{\mathcal L_{c,p}}\chi_p(c+h\beta_X)\right|
   \le U_{c,p}-\tfrac12\,\delta_h(c,p)W_{c,p}.
\]
The character on the left extends by zero. The inequality holds also with denominator \(U_{c,p}\), without presuming that the single-probe unit restriction is symmetric under the swap: mixed zero/unit pairs were explicitly included in the triangle inequality. If \(\delta_h(c,p)\ge1/3\), both normalizations are \(\le5/6\).

## 2. One shared integer for the complete weighted bank

Let \(W=\sum_{c,p}W_{c,p}\) and \(W_p=\sum_c W_{c,p}\). For uniform \(1\le h\le K=\lceil H^{2b+\eta}\rceil\), the expected actual weighted conflict fraction
\[
  D(h)=W^{-1}\sum_{c,p}W_{c,p}\delta_h(c,p)
\]
is \(2/3+O(H^{-a}+H^b/K)\). Even a single average at \(K\gg H^b\) supplies one common \(h\) of good total weight. To get the stronger exceptional-fraction statement, note that every normalized \(p\)-summand is a bounded \(p\)-periodic function of the same integer \(h\). For \(p\ne q\), CRT implies that the covariance of any such two functions is \(O(pq/K)\). For equal primes use the bound \(1\).

Here the original weighted bank has power-small maximal prime weight. Write \(R_4(k)\) for the true number of positive binary score differences \(k\). At each exact \(k\ne0\), fixing the first two raw roots fixes a **positive** target binary score or has no completions, so \(R_4(k)\le L H^2\) by the divisor bound. The whole four-root residue score match count is \(O(H^4/p+p^2(\log p)^4)\): on the homogeneous smooth Fermat surface its zero Fourier coefficient is \(O(p^3)\), and all other complete coefficients are \(O(p^2)\) by exact scaling along each projective line and intersecting a hyperplane, as in [the lag-aggregated probe calculation](support-fifth-scale-superlinear-full-transverse-mass.md#5-exact-aggregation-of-one-true-cubic-probe-without-choosing-a-favorable-word). Completion of the four original interval indicators gives the bound, with no claim of equidistribution on individual exact levels. Therefore
\[
 W_p\le \sum_{k\ne0,\ p\mid k} R_4(k)^2
 \ll L(H^{6-a}+H^{2+2b}).
\]
This holds for the full displayed-order and existential-order inventories: either is a subset of original ordered exact octets. Since \(W\asymp H^5\), \(\max_p W_p/W\ll H^{-\nu}\) for some fixed \(\nu>0\). Summing covariances gives \(\operatorname{Var}D(h)\ll H^{-\min(\nu,\eta)}\). Thus \(D(h)=2/3+o(1)\) except on a power-small fraction of the stated common integers. The bins with \(\delta_h(c,p)\ge1/3\) have at least \((D(h)-1/3)/(2/3)=1/2-o(1)\) of **all true** weight. Forgetting the prime still leaves \(\gg H^5\) actual distinct proper octets, since each true nonzero lag has only \(O(1)\) factors in that bank. The construction and every cubically valued probe survive common pure dilation to original ambient size \(M\asymp H^2\).

## 3. What an all-word extension would still need

The theorem is not restricted to one of two odd sextic phases: for its chosen affine slope \(h\), the **even** order-three modes already have the gap in every selected full bin. It does not assert a uniform ratio of all three colors: even two colors suffice for the displayed inequality. It does not automatically apply to the old \(\beta\) reading without \(h\), or to an externally prescribed early list of small \(h\)'s, or prove a common good set for all modes of a growing word.

There is a precise conditional continuation. On one original \((c,p)\) bin collapse the matched \(t\)-cells into unordered exact swap atoms \(a=\{t,c-t\}\) with populations \(w_a\). Distinct atoms give disjoint pairs of roots in \(h\) of their two affine forms \(c+ht,c+h(c-t)\). For any fixed nonzero frequency of a word in independent uniform slopes \(h_j\bmod p\), choose one nonzero coordinate. On two distinct atoms the complete correlation of their two ratio characters in that coordinate is \(O(p^{-1/2})\) by the multiplicative Weil bound: the four simple affine roots are distinct, their valuations have a nonzero exponent modulo three, and at most four poles/zeros are present. One may orient each unordered atom in either fixed way (the real sign or the conflict count is unaffected). Thus the swap character-ratio empirical mean has expected squared magnitude at most
\[
      W_{c,p}^{-2}\sum_a w_a^2+O(p^{-1/2}).
\]
Nonunit terms have expected fraction \(O(r/p)\) and can be handled by a union bound. Replacing uniform residues by independent common integers in \([1,K]\) adds \(O(rp/K)\), so it uses actual polynomial-range common slope choices, not one arbitrary per-prime lift. When the displayed weight concentration is sufficiently small, Markov and the union over \(3^r\) frequencies give simultaneous gaps on the same original bin; the simple inequalities in §1 applied to the associated product character justify the transfer. The necessary remaining supply is **weighted dispersion across many actual swap atoms** if this is to give a growing all-word result on a positive original global mass. A bin supported on a single atom can have at most two words regardless of the slope list. Fifth-scale finite examples of this obstruction are in the companion exact ledger audit; this is not a claim that such bins dominate asymptotically.
