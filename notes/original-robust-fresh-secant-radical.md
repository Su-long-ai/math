# Robust fresh squarefree denominator mass outside any source-known polynomial-height support

Use the [denominator-only receiver](original-moving-secant-reduced-denominator-receiver.md) for the genuine reduced denominator q of the normalized moving crossing secant difference D/(ab), and its single payable ray. This note removes the need to pay exponents or already-known prime support in that receiver.

**Smooth support counting lemma.** Fix H,K=O(1), and let B be any nonzero integer |B|<=M^H. Uniformly over B, the number of positive integers d<=M^K with rad(d)|B is M^{o(1)}. Indeed for every fixed epsilon>0 Rankin gives at most
    M^(K*epsilon) product_(p|B) (1-p^(-epsilon))^(-1).
The logarithm of this product is o(log M): split at a fixed Y, charge the finitely many primes <=Y a constant depending on epsilon,Y, and bound each larger prime by O_epsilon(Y^(-epsilon)); their number is O(log M) (or use the stronger distinct-prime bound). Let Y tend to infinity after epsilon is fixed and then take epsilon arbitrarily small. No distribution of the primes in B is required.

Consequently for any squarefree r<=M^K and any such B the number of q<=M^K with
    rad(q) outside the support of B = r
is M^{o(1)} (take prime support B*r). This handles arbitrary powers, not only squarefree denominators, and is uniform in the actual source B,r.

**The global bound.** For each actual four-root source E choose *any* nonzero polynomial-height integer B_E before the other row is exposed; it may depend on all four source roots, the exact nonzero level t(E), the input set A and global deterministic choices. Let
    r_E(q) = rad(q)/gcd(rad(q),rad(B_E)).
Then for any R>=1, on arbitrary A of size n and polynomial height, the total original weighted, physically private octuples with r_E(q)<=R is
    <= M^{o(1)} (n^4 R+n^5).
The n^5 term is the explicit ray in the preceding receiver. Off that ray, for each source there are at most R possible integer r_E; for each there are M^{o(1)} possible full denominators q by the lemma; for each q there are M^{o(1)} exact target pairs and hence complete opposite rows by the decoder and the exact cubic level. The bound does not sum over prime names, and does not freeze the unknown raw gaps. A union of K0 preassigned source supports of polynomial height costs K0 in the first term but not in the ray term.

More generally replace r_E(q)<=R by membership in ANY source-dependent menu of R squarefree outside-support values, and the same bound holds. Thus a pricing theorem need only pay for fresh radicals, not full denominators or prime-power exponents.

**A necessary original excess property.** If T>=n^(5+delta) with M<=n^C, then for every fixed eta<delta and every source-known B_E as above, all but n^(-c) of the original positive private mass has
    r_E(q)>n^(1+eta),
where c>0 after allowing divisor slack and the ray bound. This is also true for any fixed finite family of physical crossing faces and supports, by a union bound on the original unrenormalized mass. It survives attachment of boundedly many genuine primes p|t in a fixed polynomial-scale bank; for a regenerated reservoir of size T/n^o(1) the discarded proportion is still power-small.

The support can include all prime divisors of the exact level, source-root pair gaps, source score differences, their derivative coefficients, and any other fixed finite product of polynomial-height integers computable before the target. It can also include all primes <=c0*log M, since their product has polynomial height by the elementary Chebyshev bound. The conclusion is therefore a robust **superlinear fresh squarefree product** in the genuine reduced secant denominator, not just an isolated positive-power factor or a large denominator with all its primes already known.

Since q divides |ab|, the same strict lower holds for the fresh radical of the actual product of cross displacements. It does not imply a single prime of polynomial size, nor a short menu for their names; the product can consist of many relatively small primes. Nor may the support B_E include target-dependent information for free. The main unresolved budget is the number or weighted law of these fresh products.

**Successor.** To obtain a contradiction, one needs a genuinely source-measurable covering of the target-dependent fresh radical by <=n^(1+o(1)) possibilities, or an independent geometric obstruction to such large fresh products across different crossing faces. The above result does not assume either.
