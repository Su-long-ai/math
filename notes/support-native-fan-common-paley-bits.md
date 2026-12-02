# One common set of actual probe roots mixes an almost optimal number of sign bits in the native prime fan

**Unconditional consequence of a putative power excess, in the original globally injective two-colour supplier.** Keep the [five-root notation and original pads](support-native-five-root-field-flags.md). Choose `0<mu<delta`, native p of size P=n^(1+mu), switched q in its original disjoint bank. For any fixed `0<xi<delta-mu`, there is ONE set of
```
                    k=floor((delta-mu-xi) log_2 n)
```
distinct actual probe roots e in the original A such that, over almost all retained weighted rectangles after the preparations below, the native prime and the true five-root/q fan attached to that rectangle pass this test: over the other true tips z of this same fan the k-bit signatures
```
                ( chi_p((f(z)-f(e))/(S-f(e))) : e probe )
```
are within O(n^(-c)) total variation distance of the uniform distribution on all 2^k sign vectors, for some c=c(delta,mu,xi)>0. Each tip keeps its original two private companion roots, its original native prime and its common switched prime, not putative completions of e or z. In a signature test p is the native prime of the *tested row*, not necessarily of the other tipped row. The probes are actual elements of A but are generally **additional roots**, not replacements for one of the five original anchors; a cross-probe pair does NOT create another eight-root solution. The result excludes a new low-complexity sign obstruction, not the full unrestricted eighth moment.

### Prepare a genuine, large, essentially simple incidence fan

Use the [original weighted trace construction](support-weighted-two-colour-trace.md). Before building its native signed walk, restrict to typical p at which all but n^(1-c0) of A have globally unique score residues. This is a valid original typical-prime choice, not a late arbitrary deletion from an unknown positive measure: each unequal-score difference has O(1) prime divisors of size P and the whole bank has size P^(1-o(1)); the excluded bank proportion is o(1) for, e.g., c0<mu/2. The padded native lower is available on the remaining typical positive-proportion bank before the switched second-axis extraction. Fix the four true first roots and attached q|u, then y. The true completion (z,v,w,p) has f(z)-f(v)+f(w)=L and p|S-f(z), with S,L determined by this prefix. Separate all four *original* row denominators into dyadics, so every weight in one such prefix-cell differs by at most a fixed factor. Splitting does not change the individual weights. Let h>0 be an arbitrarily small constant relative to xi and mu throughout.

Each fixed free coordinate z, v, or w has only M^o(1) true completions, by exact binary-score divisor counting. At any p, z is unique in the ORIGINAL p-injective root support; it too attaches divisor-many tuples. Thus the graph where two records share any of their three free roots or the native p has maximum degree M^o(1). Properly colour it into M^o(1) classes and split the prefix-cell by that colour. The number of cells is at most n^(5+o(1)), including q-divisors and dyadics. Cells of size <n^(delta-h) are power-negligible at the original normalized scale by the per-atom ceiling P²Q²/n^12. No Cauchy replaces this first mass. Each remaining cell comprises m>=n^(delta-h) genuine private tips z_j with distinct native p_j. If there are no such cells we already contradict excess.

For any one such cell,
```
    sum_i sum_r #{j : f(z_j)=r (mod p_i)}² = O_C(m²).
```
The diagonal contributes m². Each ordered unequal pair of true tips gives a nonzero difference of size <=M^O(1), hence attaches O(1) of these distinct large native primes. For all but O(n^-h m) rows i, the squared multiplicities at p_i sum to <=m n^h. For this i, delete residue buckets of multiplicity greater than n^(2h). Their total true tips are at most n^-h m. Of the remaining tips, at most one has f(z)=S mod p_i: the original tip z_i was globally unique in its score residue in A, even among originally unselected roots. One may keep it, or pay it here. We now have a list of m'=(1-O(n^-h))m real tips, with repetitions of their *residues* bounded by n^(2h), not a fabricated residue list.

### The sign matrix and moving-native-prime concentration, without a character-sum heuristic

For fixed good row i, let E_i consist of all roots e with unique score at p_i, excluding denominator zero. Its size N=n-O(n^(1-c0))-1. As e runs through E_i, the residues f(e) are distinct. Form the N-by-m' matrix H from the true signs above with denominator as row sign, temporarily replacing a zero numerator by 1. The unrestricted Paley matrix `C(x,y)=chi_p(y-x)` has `CC*=pI-J` by the elementary complete quadratic correlation (for different x,y sum -1; on the diagonal p-1). Row restriction and multiplication by signs do not increase its norm. Repeating a selected column at most n^(2h) times has norm cost <=n^h. Before repetition the zero corrections form a partial matching, hence cost <=1 in operator norm. Consequently
```
 ||H||op <= (sqrt(p)+1)n^h,    ||H||F²=N m'.
```
For its normalized column Gram correlations rho_jl=(H^T H)_jl/N this implies
```
              sum_(j,l) rho_jl² <= (sqrt(p)+1)² n^(2h) m'/N.
```
Sample k probe roots independently uniformly from the ORIGINAL A. Conditional on all lying in E_i they are independent uniform there; the excluded probability is O(k n^-c0). For tips j,l their signature collision probability is exactly ((1+rho_jl)/2)^k. For |rho_jl|<=theta=n^-h this is at most 2^-k(1+O(k theta)). The other pairs have proportion at most O(p n^(2h)/(N m' theta²)). Thus, writing pi for the actual empirical signature law on these m' columns,
```
 E [ 2^k sum_sigma pi(sigma)^2 - 1 | all probes in E_i ]
    <= O(k n^-h + 2^k p n^(4h)/(N m')) = O(n^-c).
```
Here h is chosen e.g. with 10h<xi, and logarithms may be absorbed in c. The left is an expected chi-square distance to the uniform distribution, always nonnegative; total variation is at most half its square root. Correct the artificial numerator zeros at the sampled e's by dropping at most k n^(2h) columns, negligible compared with m. Discarded large-bucket tips also have negligible true proportion. If all probe roots must be physically distinct from all three tip roots, drop at most 3k tips (those three-coordinate sets were private). Bad denominators, repetition of sampled roots, or intersection with the five prefix roots have probabilities O(k n^-c0+k²/n) for each good row/prefix. These interventions cost only n^-c in the empirical law or in the weighted fraction of rows, NOT 2^k n^-c. In particular we bound the chi-square distance *before* these last small deletions and total variation afterwards.

This expectation is uniform in every genuine rich prefix and every good row in it. Sum the failure probabilities against the original positive, normalized mass over ALL of them, and use Markov (and the globally negligible probability of two probes repeating). One common choice of distinct actual probes works for all but n^-c of that retained original weighted mass, decreasing c if necessary. Uniformity on all signatures here is for the empirical distribution of true tips in the specified fan (counted once), not for arbitrary extra nonfactorized weights placed on different tips; the actual rows themselves remain weighted by their original four pads in the global failure estimate. Any fixed power-sized collection of additional *prespecified* fan partitions costs their true multiplicity; no conditional independence for an arbitrary choice of subpopulation after the probes is claimed.

### Rank, external theorem, and scope of the original-anchor interface

For a simpler exact-rank statement, from the same good row retain >=m n^(-O(h)) distinct tip residues by Cauchy. Retain at most n/12 of them if necessary, costing only an absolute factor. Keep their true companion triples; other physical roots can be removed from the clean probe set to leave >=n/2 actual probes, with all signs nonzero and distinct residues. The resulting literal sign matrix has spectral norm <=sqrt(p). For any proposed binary matrix of F2-rank R, its sign matrix B has ordinary real rank <=2^R (at most 2^R row patterns). Nuclear-norm duality gives
```
 abs(sum H_ej B_ej)/(N m') <= sqrt(2^R p/(N m')).
```
So even a predictor that knows the whole cell and p cannot substantially beat a random bit on this full probe-by-tip product if R<=(delta-mu-xi)log_2 n. Separately, [Forster, JCSS 65 (2002), Thm 2.2](https://www.sciencedirect.com/science/article/pii/S0022000002000193/pdf#page=7) for a rectangular real ±1 matrix bounds the dimension of any exact real threshold-sign realization below by sqrt(Nm')/||H||op. Here its two dimensions are the *distinct actual probe scores* and *distinct actual tip scores*, and entry signs are the literal original-p character, so even real sign-rank is >=sqrt(Nm'/p). This latter exact threshold statement does not grant robustness for arbitrary real low-rank threshold approximants.

A balance statement over full A probes is not yet an upper bound on the original signs of the five already exposed anchors. In the genuine re-slicing at fixed scores S,L,c=S-L, the front triples solve f(x1)-f(x2)+f(y)=S and rear triples f(z)-f(v)+f(w)=L. These are true source fans, but an endpoint of the front fan need not run through >=n^(1-o(1)) distinct roots. The spectral argument needs the two *effective* support sizes to multiply to more than p; two fans of size n^delta alone do not give that when 2delta<=1+mu. Nor has any full original frozen mask been proved to retain an entire independently chosen Cartesian product. The next useful interface is to prove this product-size or a substitute directly on the positive original count, or exploit the near-uniform signatures with an additional probe that the native signed walk can actually spend. No Chebotarev assumption and no interchange of native and switched primes is involved.

[Exact actual-fan matrix/Gram/collision regression](../experiments/support_native_fan_common_paley_bits.js). The main theorem remains open.