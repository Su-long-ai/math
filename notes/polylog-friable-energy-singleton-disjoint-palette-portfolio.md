# A completely disjoint two-palette portfolio for true long-rich gaps

18 December 2026 UTC. **A replacement of the quadratic source before the signed nonlinear singleton receiver, not an estimate of that receiver.**

Keep the true old palette \(B\), top height \(V\), \(L=\log V\), frozen \(y\ll L^{3/2}\), \(2/3<\lambda<3/4\), and actual joint measure \(d\mu=H^{-\lambda}dH/H\,d\theta\). Let \(M=\int |F_{H,B}|^4 d\mu\). Use the real retained long-rich pair inventory of the [primitive same-gap certificates](polylog-friable-energy-singleton-primitive-gap-witnesses.md): for each \(H\) and literal \(h\ne0\), it is a symmetric subfamily of ordered pairs \(w=(x,y)\) with \(x-y=h\). Here use **every retained witness with its original count**, not the rationally weighted selection of a few witnesses. Denote its signed gap polynomial by \(R_B\). For a witness, use its own actual \(g=\gcd(x,y)\), primitive endpoints \(x/g,y/g\le H/g\), and literal primitive difference \(h/g\).

## Small-support exact colors

Put \(W=\exp(L/\sqrt{\log L})\). On two distinct witnesses of one physical \(h\), call their overlap large if some cross-endpoint gcd between the two pairs is at least \(W\). Otherwise the intersection of the two primitive support sets has cardinality
\[
                 O(\log W/\log\log W)=O(L/(\log L)^{3/2}).
\]
Indeed every common prime belongs to a physical gcd in one of four cross positions, even if the two pair gcds \(g\) are different. The usual bound on the number of distinct prime factors follows by comparing their product to the factorial of their number.

Take an integer \(K\) above this bound, and give every allowed prime a vector \(v_q\in\mathbb F_2^r\) so no nonempty set of at most \(K\) distinct primes has vector sum zero. Such vectors exist by taking independent uniform vectors: every one of the \(\sum_{i\le K}\binom{\pi(y)}{i}\le(\pi(y)+1)^K\) nonempty tests fails with probability \(2^{-r}\). Take \(r=O(K\log(\pi(y)+1))=O(L/\sqrt{\log L})\) with a strict union bound; one may choose the first admissible family in a fixed finite ordering. Append a \(1\) to each vector to obtain tags \(\tilde v_q\).

Choose independent fair base signs \(\sigma_q\). For each \(b\in\mathbb F_2^{r+1}\), give prime \(q\in B\) the sign \(\sigma_q(-1)^{b\cdot\tilde v_q}\). Its positive and negative primes are two **completely disjoint actual old palettes**. A retained witness contributes in this orientation only if its actual normalized \(x/g\) is supported on the positive palette and \(y/g\) on the negative one. Then give it the compensation \(2^{\omega(x/g)+\omega(y/g)}\), and keep its frequency at **\(h\)**, not \(h/g\). The true common \(g\) stays outside the two palette tests; it can itself contain primes of either palette. Average these normalized pair counts over the \(2^{r+1}\) orientations. The result is again a real gap polynomial: translation in the last coordinate of \(b\) swaps the entire red/blue orientation and hence gives the same averaged weight on the reversed witness. It is an average of actual colored counts before any radial operation.

## Exact covariance in a real same-gap coefficient

Define \(a_q(w)=1,-1,0\) according as \(q\) belongs to the actual normalized first support, the second support, or neither. The first two possibilities are disjoint by primitive gcd division. The averaged witness weight is
\[
 Z(w)=\underset{b}{\operatorname{avg}}\ \prod_{q} (1+\sigma_q(-1)^{b\cdot\tilde v_q}a_q(w)).
\]
The expansion over \(b\) retains only subsets of zero tag sum. Averaging over the base signs first moments keeps the empty subset, so \(\mathbb E_\sigma Z(w)=1\). In the covariance of two weights the only terms are identical nonempty zero-tag subsets contained in their common primitive support. Thus covariance is **exactly zero** for two distinct low-overlap witnesses of this same real \(h\), even across different actual \(g\)-bins. This statement concerns the two witnesses' actual support, not independence of their whole rows.

For a large-overlap pair or diagonal, the absolute covariance is at most \(2^{O(L/\log L)}\) from the number of distinct prime factors of each physical endpoint. The weighted crossed-divisor proof of the [stretched-log estimate](polylog-friable-energy-singleton-primitive-gap-witnesses.md#4-stretched-log-scale-weighted-real-divisors-no-extra-divisor-factor) applies at \(W=\exp(L/\sqrt{\log L})\): its two Euler losses have fixed powers of \(L\) strictly below \(1\), and are \(o(L/\sqrt{\log L})\). The integrated number of distinct high-overlap same-gap pairs is therefore at most \(M\exp(-cL/\sqrt{\log L})\) for some \(c>0\), also across different \(g\)-bins. This absorbs the explicit \(2^{O(L/\log L)}\) factor. The true diagonal is the number of witnesses, not their squared multiplicity: \(\sum_h r_H(h)\le |A(H;B)|^2\). Its Mellin integral, even with \(2^{O(L/\log L)}\), is \(V^{o(1)}\) by Rankin and \(\lambda>2/3\).

Writing \(R_{B,\sigma}\) for the actual portfolio polynomial, Parseval after grouping by the **same physical frequency** gives
\[
        \mathbb E_\sigma\|R_{B,\sigma}-R_B\|_{L^2(d\mu)}^2
              \ll M\exp(-c'L/\sqrt{\log L})+V^{o(1)} .
\]
For each actual \(B\) one can therefore fix a single base sign assignment for all heights, and all receiving primes, with this integrated error. The ratio of the diagonal to \(M\) is negligible after the actual phase \(M\ge V^\zeta\). The earlier positive singleton ledger, not the portfolio, handles the phase before that threshold.

The number of actual palette pairs in the portfolio is \(\exp(O(L/\sqrt{\log L}))=V^{o(1)}\). In the [signed transfer](polylog-friable-energy-singleton-long-rich-transfer.md), replacing \(f_j(R_B)\) by \(f_j(R_{B,\sigma})\) costs only the actual joint spectral error above times the already controlled polylogarithmic rotation costs. **The outer \(F_{H,B}\), \(K_p\), height cutoffs, original angular masks and both second-prime certificates are unchanged.** The two disjoint palettes only enter the normalized witnesses of the quadratic source. This does not justify choosing one coloring, commuting the orientation average through \(f_j\), or bounding the remaining signed pairing.

For the separate positive full-energy question, the [cross-coprime reduction](polylog-friable-energy-cross-coprime-reduction.md) needs neither this portfolio nor its spectral approximation. A single fair colouring in each true primitive difference bin and Jensen suffice to compare the frozen positive envelopes. That comparison does not estimate the signed pairing above.
