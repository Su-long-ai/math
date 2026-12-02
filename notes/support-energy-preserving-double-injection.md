# A double-injective subfamily can keep the global excessive Fourier mass, not just a heavy cell

Refine [the B07 obstruction](support-semiprime-zero-chord-obstruction.md) for a **maximal fixed/subpower-ratio band**. For a selected good near-\(n\) pair \(p,q\), let \(A_0\) be the true support after component cold-fibre trimming, with individual \(P\)-score bucket size \(\le K=n^{o(1)}\). Enlarge \(K\) if necessary so both original component trims delete \(o(\lambda n)\) roots. At this fixed/subpower amplitude the additionally removed composite-score repetitions on a typical pair number \(n^{o(1)}\), hence have the same pointwise price; no role split is needed in the following resampling. On the original excessive band \(E\), the full root sum over \(A_0\) remains of magnitude \(\gg\lambda n\). Use the genuine \(b\ge n^{1+\delta-o(1)}\) records of the fixed \(t,R\) already carried by these roots.

Pad each occupied \(p\)- and \(q\)-score bucket to exactly \(K\) with dummy symbols, choose one uniform symbol per bucket independently, and let \(B\) be the real roots selected in both families. Each true root individually survives with probability \(\rho=K^{-2}\); each true four-root record survives with probability \(K^{-8}\) because all four of its bucket names differ at both primes. **Condition** on one such record \(r\) surviving. Only its own roots and at most \(8K\) other true roots sharing one of its buckets can change their individual inclusion probabilities: the other conflicting choices have probability zero. Consequently
\[
 \mathbb E[F_B(\alpha)\mid r\subset B]=\rho F_{A_0}(\alpha)+O(4+8K\rho).
\]
This has magnitude \(\gg\rho\lambda n\) on \(E\). Jensen, integration on \(E\), and summing over *the actual records* give
\[
 \mathbb E\!\left[b_t(B)\int_E |F_B|^8\right]
 \gg K^{-24} b\,(\lambda n)^8 |E|.
\]
On some single outcome the product attains this lower bound. Since \(b_t(B)\le b\) for the count of retained designated records and \(\int_E|F_B|^8\le E_8(P,B)\le E_8(P,A)\) by full positive collision counting, maximality of the band implies **both** \(b_t(B)\ge b n^{-o(1)}\) and \(\int_E|F_B|^8\ge E_8(P,A)n^{-o(1)}\). The individual \(p\)- and \(q\)-maps are globally injective on \(B\) and the original native marks/denominators on its retained records do not change. If desired, \(|B|=n^{1-o(1)}\) follows from the band lower or the product argument with \(|F_B|\le |B|\) and the fixed/subpower \(\lambda\).

Thus even retaining high total eighth energy alongside the prescribed superlinear cell does not force B07 physical zero-score chords for *that same two-prime label*. It remains possible that another pair or a genuinely different first test forces them. On the positive side [the two-prime residue-cycle result](support-real-two-prime-reconnection.md) constructs a connected recutting without such zero-score chords. No contradicting asymptotic input is constructed.