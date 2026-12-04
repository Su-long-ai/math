# A fixed mixed phase on the growing native product retains its exact labels

The [relative joint receiver](support-finite-relative-joint-HV-curve.md) applies without averaging at all when testing **exact** complex phase labels for an arbitrary fixed full-order native mixed mode, on almost all growing-product choices from the [actual positive supplier](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md). This does not turn phase atoms into an estimate for approximate angles or a pointwise bound on the linear signed sum.

## 1. Little redundancy in a true random bank product

Keep \(k\asymp\sqrt{\log n}\asymp\log P\) and the actual bank of primes in \([P,2P]\) from the supplier. For \(D\) the product of a uniformly random \(k\)-subset, put
\[
       J(D)=\frac{\prod_{p\mid D}(p-1)}
                        {\mathrm{lcm}_{p\mid D}(p-1)}.
\]
For a prime power \(d=\ell^a\), let \(N_d(D)\) count the chosen primes with \(p\equiv1\bmod d\), and let \(\pi_d\) denote the fraction of the bank having this property. Then
\[
 \log J(D)=\sum_{\ell,a\ge1}(N_{\ell^a}-1)_+\log\ell,
 \qquad
 \mathbb E(N_d-1)_+\ll\min(k\pi_d,k^2\pi_d^2).
\]
The second inequality follows either from \(N_d\) itself or from its distinct-pair count in uniform sampling without replacement.

For \(d\le P^{1/2}\), the [Montgomery–Vaughan interval Brun–Titchmarsh inequality, Theorem 2 (1.10)](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf#page=3) with \(x=y=P\) gives \(\pi_d\ll1/\varphi(d)\); the bank size is \(\asymp P/\log P\). Restricting to a fixed positive-density residue bank still permits the same upper. Above \(P^{1/2}\) use simple integer counting \(\pi_d\ll \log P/d\) for \(d\le2P\). For the small powers \(d\le k\), the first term of the minimum contributes \(O(k\log k)\) by the elementary bound \(\sum_{\ell^a\le k}(\log\ell)/\ell^a=O(\log k)\) and \(\varphi(\ell^a)\ge\ell^a/2\). The second term gives \(O(k)\) on \(k<d\le P^{1/2}\), using \(\sum_{\ell^a>k}\log\ell/(\ell^a)^2\ll1/k\). Both elementary prime-power sums follow by partial summation from the Chebyshev bound \(\sum_{\ell^a\le x}\log\ell\ll x\). For \(d>P^{1/2}\) even the sum over all integers with weight \(\log d\) costs \(O(k^2(\log P)^3/P^{1/2})=o(1)\). Consequently \(\mathbb E\log J(D)\ll k\log k=o(\log n)\). Markov, for example at \((\log n)^{3/4}\), shows \(J(D)=n^{o(1)}\) on \(1-o(1)\) of the actual \(D\)'s. Since \((N_d-1)_+\) is monotone in the prime set, this holds uniformly for all subproducts \(R\mid D\). Define this good subbank **before** the original root masks and positive projection. Its cardinality differs by \(1-o(1)\), so the supplier's per-root acceptance/Jensen and actual nonzero-level accounting are unchanged.

## 2. A fixed mode reads the two actual labels up to only subpower ambiguity

Same-short-bank odd primes \(p,q\in[P,2P]\) never have \(q\mid p-1\): \(0<p-1<2q\), and \(p-1\) is even whereas \(q\) is odd. Thus
\[
   \gcd\!\left(R,\operatorname{lcm}_{p\mid R}(p-1)\right)=1.
\]
Fix any primitive additive frequency \(\xi\in(\mathbb Z/R)^\times\), and a multiplicative character \(\chi\) whose local component at every prime has full order \(p-1\). The complex value \(e_R(\xi H)\chi(V)\) uniquely determines its additive part by the coprime orders, hence the complete native \(H\) label. For the multiplicative part the homomorphism from the product of the local unit groups has image of order \(\operatorname{lcm}(p-1)\) and kernel precisely of size \(J(R)\). Thus it fixes the full native \(V\) label up to \(n^{o(1)}\) choices, uniformly in the value and in the chosen primitive generators. The same applies to the ratio of two actual mixed phase values. This step is exact, not a claim about proximity of angles on the circle.

Use the [same true fully live word](support-composite-native-single-live-mixed.md) on the retained \(R\mid D\), with its clone-free ordinary unit conditions and nonzero additive values. For any fixed pair of actual reference rows, an exact complex relative phase value corresponds to at most \(n^{o(1)}\) complete native joint relative labels. Apply the [relative raw curve-product receiver](support-finite-relative-joint-HV-curve.md) to each label, dropping only its already-paid exceptional reference pairs. In particular an arbitrary exact separable-complex-phase graph
\[
                 e_R(\xi H(E,F))\chi(V(E,F))=\alpha(E)\,\beta(F)
\]
on that static live mask has density \(\rho\) satisfying \(\rho^2\ll n^{o(1)} B_{D,t}/U\) on equal/comparable weight groups: two independent actual reference rows have expected common target mass at least \(\rho^2\); on each such target the relative phase is fixed, paid by the receiver. The genuine target gauge \(\beta\) cancels exactly in this comparison. Menus of \(J_0\) exact values per source after division by a common target gauge cost at most an additional \(J_0^2\) in this squared bound. The weighted aggregate uses precisely the previous raw-curve ledger and its usual Hölder bound. This gives fixed-mode **exact** nonconcentration even when each bin is allowed to choose its own primitive mode; it gives neither small angular arcs at useful scales nor a fixed-mode signed bound, and not the main proof.

[Finite exact check](../experiments/support-fixed-composite-phase-labels.js): short prime-bank products, unit-group character kernel cardinalities, and additive recovery by the coprime orders. The bank counting estimate uses the interval sieve above, not those finite checks.
