# A multivalued prime packet reconstructs the exact original horizontal rational

Follow-on to [the same-label polynomial multi-prime theorem and its first-inverse/union estimates](https://github.com/Su-long-ai/math/blob/8c2d6b9f948ecf48aa6541ffe7c72c44b490cef8/notes/support-native-global-marks.md). This extension allows **different** labels on the genuine same-pair packet. It yields a product exceeding rational reconstruction height, not an exact equality to any one tested \(h\). It does **not** bound the global number of packet names or prove the scalar fifth-power bound.

## Statement on the exact rows

As in the preceding theorem, take one original hard genuine same-\(t\ne0\) \(U\ge n^{1+\delta_0}\) product, \(M\le n^{O(1)}\), with the genuine \((J,K,G,P=JK)\). Fix any desired height exponent \(A>0\) and number \(r\) of distinct labels. There is a fixed finite preassigned consecutive list \(\mathcal H\) of nonzero integer values of polynomial height, all outside the real range for \(H=\Delta G\,\Delta P/(\Delta J\,\Delta K)\), and a fixed polynomial prime range \([n^\alpha,n^\sigma]\), such that on \(\gg U^2/(\log(2M))^4\) ordered original pairs, the following true packet exists:
\[
        \mathcal P(E,F)=\{(q,h): q\hbox{ is a retained prime},
               \ H(E,F)\equiv h\bmod q,\ h\in\mathcal H\}.
\]
Every marked congruence is the actual live unit relation (no axis aliases, no added rows or pair weights), and each \(q\) belongs to at most one label. The packet may be chosen to contain at least \(r\) distinct labels, with the combined squarefree prime product \(R>M^A\). Its number of primes is bounded in terms of the fixed parameters. Each such packet with \(A\) bigger than the rational height threshold decodes the exact horizontal \(H\) uniquely. The separate same-label theorem still supplies arbitrarily many primes at a *single* \(h\); this note does not assert that the single-label product alone crosses height, or that both conclusions must occur on the same pairs.

## 1. Log-weighted averaging before choosing a single test

Choose early and later broad polynomial bands \([n^\alpha,n^\beta]\) and \([n^\gamma,n^\sigma]\), with \(0<\alpha<\beta\ll\gamma<\sigma\), as in the preceding proof. These may be fixed already, for example choose \(\alpha=\beta/2\), \(\gamma=2\beta\), and \(\sigma=8\beta\) sufficiently small in terms of \(\delta_0\); only a positive gap between the band exponents is needed here. Let \(L=|\mathcal H|\), a sufficiently large fixed constant to be selected at the end. Because the labels are consecutive and all \(q\) are larger than \(L\), a prime contributes to at most one label for a given actual pair. Extra bad primes dividing \(t\) or any \(h\) are negligible in every dyad, since \(L\) is fixed, and genuine old \(p\mid t\) remains excluded. All real numerator heights below have exponents independent of \(L\) (for \(n\) sufficiently large in terms of \(L\)).

For every \(q,h\) in the early bank, call the cell nondeficient if its actual edge mass is at least \(cU^2/q\), for the small fixed absolute constant in the ambient first inverse. Consider the sum of \((\log q)/q\) over all such cells. If it is at least a fixed fraction, say \(1/4\), of \(L\sum_{q}(\log q)/q\), summing the real early edge lower yields
\[
             \sum_{E,F}\ \sum_{(q,h)\in\mathcal P(E,F)}\log q
                      \ \gg\ L U^2(\beta-\alpha)\log n.
\]
If not, some fixed label has large deficient log-weight, and therefore a dyad has a fixed fraction of deficient primes for that label. Apply [the ambient first inverse §2](https://github.com/Su-long-ai/math/blob/8c2d6b9f948ecf48aa6541ffe7c72c44b490cef8/notes/support-native-global-marks.md#2-an-ambient-min-eigenvalue-lower-gives-a-much-stronger-first-inverse) at that actual label. It produces the same bounded-degree-carrier alternative after the existing arithmetic cuts, and the original true product retains constant-fraction \(U\) on the union. There is no trade of a near-uniform density for the old \(Q^{-8}\) threshold.

In the diffuse union case of that proof, use the ambient lower for **each** of the \(L\) nonzero labels at every good later prime: the ambient spectrum has the same shape for every \(h\), and all deleted heavy, nonunit or simultaneous reduction-intersection nodes were independent of \(h\). In the concentrated case, apply the carrier result separately within each true assigned component. Every good later prime gives the lower \(\gg U_i^2/q\) for all but \(O_D(1)\) labels: the geometric exceptional list excludes at most \(O_D(1)\) choices. The good-open \(O_D(q)\) vertex deletion in this application may depend on \(h\), but lightness makes its cost negligible for each \(h\). There is no need to identify such open sets across labels or to choose \(h\) after picking individual real edges. Thus for \(L>2 O_D(1)\) the log-mass lower is
\[
 \gg L U_*^2(\sigma-\gamma)\log n\quad\hbox{in the diffuse case},\qquad
 \gg L U_i^2(\sigma-\gamma)\log n\quad\hbox{on each hard component individually}.
\]
Here \(\sum (\log q)/q\sim\log(\text{upper endpoint}/\text{lower endpoint})\), and the uniform \(o(1)\) fraction of bad primes in each dyad changes this by \(o(\log n)\). This is log-weight summation, not the earlier harmonic mass proof for a number of marks.

## 2. Bounded per-pair attachment, product and decoding

For each actual pair and each \(h\in\mathcal H\), every assigned prime divides the integer
\[
          N_h=\Delta G\,\Delta P-h\,\Delta J\,\Delta K\ne0 .
\]
It is nonzero because all test values are out of range. Its height is \(M^{C_0}\) for a constant \(C_0\) from the fixed physical height bounds and chosen out-of-range envelope. Thus the log contribution of any one label is at most \(C_0\log M\); the log contribution of a whole pair is at most \(L C_0\log M\). Also \(q\ge n^\alpha\), so a pair has at most \(O(L/\alpha)\) marked names in total. There is no multiplicity from the same \(q\) at different labels, as proved above.

Choose \(L\) so large, in terms of \(A,r,\delta_0\) and the height constants but independent of \(n,M,E,F\), that the lower mean log mass in any of the applications of §1 exceeds \(2(A+r C_0)\log M\). This is possible since all preceding constants are uniform in the number of test labels and \(M\le n^{O(1)}\). The simple upper on each pair then implies a fixed positive fraction of the original paired mass in that application with total log mass \(> (A+r C_0)\log M\). On each such pair \(R>M^A\), and at least \(r\) different labels occur. The concentrated case sums over \(i\), losing only \(\sum_i U_i^2\gg U^2/\log^4 M\); diffuse and early cases lose a constant. As before any cross-root coincidences can be removed at the true \(M^{o(1)}Un\) cost. This reasoning uses no independence of the individual prime hits.

For reconstruction, let \(H=a/b\) in lowest terms, \(|a|\le M^{A_1}\), \(1\le b\le M^{A_2}\), as follows directly from the exact raw polynomial coordinates. The denominator is a unit at every mark. From the names and labels CRT gives its class modulo \(R\). If \(a'/b'\) is another such rational respecting the same packet, then \(R\mid ab'-a'b\). If \(R>2M^{A_1+A_2}\) this forces equality, proving exact reconstruction. It does not assert that the integer \(N_h\) for any single h has too many divisors: each label uses a **different** \(N_h\), so only their combined congruences exceed height. Similarly, requiring these residues on a genuine pair does not enumerate or price possible packets.

[Exact CRT regression](../experiments/check_support_native_multivalue_crt.js) uses out-of-range consecutive tests whose marked primes belong to distinct test classes and jointly reconstruct one bounded rational value. It is an arithmetic reconstruction test, not a claim of physical stock from its toy numbers.
