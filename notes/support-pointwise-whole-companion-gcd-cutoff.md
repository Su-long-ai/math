# A pointwise gcd cutoff for every actual early whole companion

This is a short positive successor to the [shared whole-companion supplier](https://github.com/Su-long-ai/math/blob/782c8c30efb12b33ece5237165e453589a0e12ba/notes/support-whole-companion-primes-sparse-name-price.md) and the [weighted sixth/short-normal estimate](https://github.com/Su-long-ai/math/blob/aac3a6ee67dcf3e04404f42b1d65f5ea302a7b63/notes/support-whole-companion-below-product-short-normals.md). It needs no ordering of names, no cyclic pair-product decoder, and no bounded true pair-residue atom. It gives a **pointwise sub-naive all-three-slot gcd** against every early helper after a globally paid deletion. It still does not bound the broad global index menu or prove the unrestricted scalar moment.

At each actual retained level \(S\), fix the genuine earlier list \(R_1,\ldots,R_K\) of whole triples, with the original companion supplier and five-known weight unchanged. Write a true target \(X\in\mathcal R_S\) and let all raw coordinates have integer height \(O(M)\). We continue to work on \(M\le n^C,T\ge n^{5+\delta}\).

## 1. Pay all short-normal planes through just one early helper

For an integer \(H=M^{\sigma}\) rounded down, \(0<\sigma<1/4\), discard the targets on the union of all planes
\[
           \mathbf a\cdot X=\mathbf a\cdot R_j,\qquad
           0<\|\mathbf a\|_\infty\le H,\quad
           \mathbf a\in\mathbf Z^3\text{ primitive},\quad j\le K.
\tag{1}
\]
The planes are fixed by actual helper rows before reading the targets or their prime assignments. Deduplicate them separately at each exact level. There are \(O(KH^3)\) per level and \(O(H^3)\) possible normals altogether. By the [actual weighted linear/cubic sixth lemma](https://github.com/Su-long-ai/math/blob/aac3a6ee67dcf3e04404f42b1d65f5ea302a7b63/notes/support-whole-companion-below-product-short-normals.md#1-a-weighted-price-for-the-actual-skew-plane-alternative), for each such normal \(\sum_{S,h}R_{\mathbf a}(S,h)^2\ll L n^3\), including a normal with zero components. Cauchy, and the exact original \(\sum_S U_S^2\le n^2 T\) tenth/eighth moment comparison, give the total positive deletion
\[
 \begin{split}
 \sum_S U_S\#\{X\in\mathcal R_S:\ X\text{ lies in (1)}\}
       &\ll \big(KH^3\sum_S U_S^2\big)^{1/2}
              \big(H^3 L n^3\big)^{1/2}\\
       &\ll \sqrt K\, H^3 L \, n^{5/2}\sqrt{T}.
 \end{split}                                                       \tag{2}
\]
As in the earlier lemma, \(L=M^{o(1)}\) can change by a fixed power. This is a single actual original-weight bound, not a new price for every prime. For example, when \(K=n^{o(1)}\), choose \(3C\sigma+\delta_1<\delta/2\). Then (2) is negligible even against the later genuinely retained product \(T'\gg T n^{-\delta_1}\). There is no need to claim that a conditioned source retains its original mass after arbitrary further cuts.

For a surviving actual \((X,R_j)\) with \(X\ne R_j\), write \(d=\gcd(X-R_j)>0\) and \(v=(X-R_j)/d\) its primitive difference. If \(\|v\|_\infty \ll H^2\), with sufficiently small fixed constant, there is a nonzero primitive integer normal of height at most \(H\) orthogonal to \(v\). In fact among the integer vectors in \([0,H]^3\), their dot-products with \(v\) lie in an interval of \(O(H\|v\|_\infty)\) integers; two coincide. Subtract them and divide out content. Equivalently the elementary rank-two lattice has a shortest normal of size \(O(\sqrt{\|v\|})\). Such \(X\) would be on (1). Thus for *every* retained helper name, independently of other choices,
\[
                 \gcd(X-R_j) \ll M/H^2 \ll M^{1-2\sigma}.               \tag{3}
\]
This price holds for the whole gcd and all prime powers, not just its radical. It is stronger than the obvious \(O(M)\) size bound and does not introduce an auxiliary coordinate that needs an extra name.

## 2. More genuine names at a lower global product

To apply (3), every actual matched prime assigned to helper \(j\) divides \(\gcd(X-R_j)\), since it matches all three original raw coordinates of that actual same-level helper. Therefore a code using \(m\le m_0\) distinct helpers implies
\[
                            Q\le (C M^{1-2\sigma})^{m_0}
\]
on the paid true stock. All that matters is the set of used names, not their assignment to primes. No collision assumptions beyond the actual whole-companion supplier enter this elementary product step.

One may take
\[
     m_0=\left\lfloor\sqrt{\log n/\log\log n}\right\rfloor,\quad
     P=n^{\beta/m_0},\quad
     \eta=\eta_0=c_0/m_0,\quad K=\lfloor P^{2-\eta}\rfloor .
\]
The original supplier proof uses only the actual whole raw cell count \(3p^2\), the true unary exact bound, bounded-prime coverage variance, and the ordinary bank \(|\mathcal P|\gg P/\log P\). It remains valid for this larger \(m_0\). In detail, \(K=n^{o(1)}\), the pairwise actual-helper disjointness loss is \(O(K^2 L/R_S)=o(1)\) on true thick levels, and the raw low-cell tail is \(\exp(-\gg\log n/m_0^2)=o(1)\). Each nonidentical helper covers at most \(O(m_0)\) primes, which is negligible relative to the expected polynomial-in-\(P\) covered-prime count. These errors are thrown away **before** the global tuple is chosen.

Fix \(0<\tau<\sigma\) and freeze a globally common \(k\)-tuple from the same genuine bank with
\[
                   k=\left\lceil (1-2\sigma+\tau)m_0\log M/\log P\right\rceil .
\]
Then \(Q\ge M^{(1-2\sigma+\tau)m_0}\). The true bank success fraction at each good target is \(\gg P^{-2c_0/m_0}\); averaging the common tuple of \(k=O(m_0^2/\beta)=o(\log n)\) primes retains at least \(T n^{-O_C(c_0)-o(1)}\) actual positive weight, without any shift of its known-side roster. Choosing \(c_0\) small gives the desired fixed \(\delta_1<\delta/8\). The product overhead \(2^k P\) has \(\log(2^k P)=o(m_0\log M)\), so this is genuinely below \(M^{m_0}\) by a fixed relative gap in the exponent. After the early-plane deletion (2), (3) rules out **every** code using \(\le m_0\) actual helpers for large \(n\), since \(M^{\tau m_0}\) absorbs \(C^{m_0}\). This uses neither a cycle of reference words nor a divisor enumeration after \(Q\) is fixed.

The new cutoff is restricted in scope: the retained supercritical stock still has codes of unbounded broad helper index entropy. Shortening \(Q\) does not attach a uniformly short arbitrary name/prime list to those codes, and the independence-like bank matching rates are not upgraded by (2). Thus the main proof remains open.

The [exact small regression](https://github.com/Su-long-ai/math/blob/57032e170d0e9849c4c4c7f7adf28c47ba82ab0b/experiments/check_support_single_companion_short_normal.js) uses six actual full raw matches at real pure/nonpure same levels and explicitly finds the primitive normal defining its legitimate single-reference plane. The independent weighted sixth-moment regression supplies the arithmetic exception checks for the positive plane price in (2).
