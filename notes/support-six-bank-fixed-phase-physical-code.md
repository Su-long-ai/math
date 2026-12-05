# A common six-bank exact-phase stock: all physical four-cuts and a mixed raw/prime decoder

**Positive synthesis, not a name price.** On a fixed-power original scalar excess, one common tuple of polynomial-height integer offsets and six predetermined wide genuine superlinear prime banks with six prescribed *exact rational phase values* support \(T/\operatorname{polylog}Q\) distinct original octets. Each octet carries a genuine chosen prime from **every** bank. On the same surviving stock:
* any specified \(m\) physical root positions and their values, together with the actual chosen prime names from any \(6-m\) banks, determine the exact signed score profile for \(0\le m\le5\), hence a subpower menu of all eight roots;
* for every one of the 70 four-root cuts and every **individual** bank, keeping those four physical roots and that bank's chosen prime fixed still leaves polynomially many pairwise raw-disjoint four-root replacements from this same six-mark stock, each with the known exact phase of that bank.

This eliminates the need to keep an unmeasured root-of-unity value as a local label. The individual bank menus here remain superlinear. In particular **both** prime names fixed with four known roots is already a decoder, not two primes that can be kept simultaneously while freely replacing the same four roots. Neither the count of all such prime vectors nor the scalar theorem is proved.

## 1. True old records and common random offsets

Use the same scalar hypothesis, one-sign monotone cubic chart, \(M\le n^C\), \(0\le w_e\le1\) original weights, and \(T\ge n^{5+\delta-o(1)}\) as the [pointwise calibrated commuting phase theorem](https://github.com/Su-long-ai/math/commit/c57049d44a20cd7f94de94aa6170cd86c30005f9). Remove exact repeated physical roots and exact zero or signed-alias chord scores there, costing \(Ln^5\). For the now true distinct-root records write \(a+d=b+c\), and use the same common word
\[
 \rho_{\boldsymbol K}(x)=\prod_i(K_i+x)/(K_i-x),\qquad
 V_{\boldsymbol K}=\rho_{\boldsymbol K}(a)\rho_{\boldsymbol K}(d)/
                  [\rho_{\boldsymbol K}(b)\rho_{\boldsymbol K}(c)]
\]
with a fixed number \(r\ge5\) of offsets. Prescribe one fixed nonzero rational \(\zeta_j\) per bank. The value 1 is allowed: the far positive offsets give each factor \(V_K-1\) the strict sign of the actual nonzero separator \(Dts\); hence their real product isn't 1. For every other fixed rational value, make the offsets large enough that the real word's uniform closeness to 1 excludes that value. Thus each eligible true mark is a divisor of a genuinely nonzero polynomial-height integer from the actual full tuple. Every true record has at most \(O_{r,C,\zeta_j}(1)\) candidate primes in bank \(j\), including after one choice per bank is made.

Put \(Q=n^{1+\nu}\) with \(0<\nu<\delta\), and take six disjoint broad subinterval prime banks of the comparable scale \([Q,2Q]\), each of cardinality \(\asymp Q/\log Q\). They are fixed before the offsets; ignore the finitely many rational phase numerator/denominator primes as needed. For each fixed real record the mod-\(q\) ambient raw and score isolation and signed-score profile requirements forbid only \(O_C(n)\) candidate primes, so each bank retains the same count asymptotically. These eligibility cuts are independent of the offsets; offset and corresponding numerator/denominator unit failures are left in the measurement itself. The intervals for the independent offsets may now have length \(B_0=Q^{B_*}\) with \(B_*\) a sufficiently large **fixed** power, with real starting points chosen far enough apart to preserve the same literal separator rounding. All heights remain polynomial in \(M\).

For any at most twelve distinct measuring primes, the residue law of a single offset modulo their product is within \(O(Q^{12}/B_0)\) of uniform. Under exactly uniform residue law the Chinese remainder theorem gives independence across these actual primes. We only need these fixed-size marginal comparisons, not uniformity modulo the product of the entire prime bank. We choose \(B_*\) large enough that summing these box approximation errors over all finite prime choices throughout the proof is negligible.

For a \(q\)-private true record, its single-offset phase function of \(K\) has a simple zero or pole at one of its four signed-score classes. Expanding the indicator of \(V_{\boldsymbol K}=\zeta_j\) over all multiplicative characters, the Weil estimate in the preceding note and \(r\) independent offsets give the probability
\[
                \frac{1+O_r(q^{-1}+q^{1-r/2})}{q-1}.
\]
This is a one-record probability, not an assumption of independence of original raw points. Each principal term includes the true unit gate, whose mean loss is \(O_r(1/q)\). Zero extensions on singular values are used for all characters, including the principal one. One may also insist that the common offsets are nonzero and distinct up to sign at each marked prime. A specified offset collision has probability O(1/q); conditional on it, the remaining r−2≥3 independent offsets still give an O(1/q) bound for any prescribed phase by the one-record estimate. Thus requiring distinct offsets loses only O_r(1/q²) at a given prime, already within the one-record error. Two-record upper bounds can simply ignore this extra cut.

## 2. Each true octet is jointly sampled across the six banks

For one fixed record \(e\), let \(N_j\) be its number of successful actual primes in bank \(j\) and let \(X=\prod_{j=1}^6 N_j\). For its eligible primes in a bank write \(\sigma_j=\sum_q 1/(q-1)\asymp1/\log Q\). Exact independence over any selected CRT residue list and the error bound above give
\[
       \mathbb E_{\boldsymbol K}X\asymp\prod_j\sigma_j,\qquad
       \mathbb E_{\boldsymbol K} X^2\ll\prod_j(\sigma_j+\sigma_j^2)
                                     \ll\prod_j\sigma_j.
\]
In the second moment, two uses of the same prime in one bank count as one event; different primes use at most twelve actual CRT coordinates. Cauchy–Schwarz then gives \(\Pr(X>0)\gg(\log Q)^{-6}\). Summing the **original weights** proves
\[
 \mathbb E_{\boldsymbol K} Y\gg T/(\log Q)^6,\qquad
 Y=\sum_{e\ \mathrm{with\ a\ mark\ in\ every\ bank}}w_e .
\]
Since \(Y\le T\), the event \(Y\gg T/(\log Q)^6\) has probability \(\gg(\log Q)^{-6}\) (with a smaller fixed constant in the threshold). This polynomial-logarithmic probability will survive the power-small decoding and pruning expenses below. The mark assignment may choose exactly one actual \(q_j(e)\) in each bank after the common offsets are fixed. None of these assignments provides a short pre-existing prime menu.

## 3. The partial decoder by a genuine pair collision deletion

For an actual exact record \(e\), let \(\Pi(e)\) be the unordered set of its four exact classes \(\{\pm g_i\}\); this retains nonzero integer magnitudes and is not just a finite-field class. A fixed exact profile has \(O(L^4)\) physical ordered octets, by the finitely many assignments and signs of four exact nonzero scores and the four exact binary divisor bounds.

For any pair \(e,e'\) with distinct exact profiles, their private reduced profiles can agree only for \(O_C(1)\) broad primes: an exact score with class absent from the other profile must meet one of its four distinct classes modulo \(q\), pinning a divisor of a fixed nonzero product of sums and differences. At any other jointly eligible \(q\) the two profiles both have a **private score class** relative to the other. Expanding the two phase indicators, every nonprincipal vector of characters thus has some private divisor valuation (use a generating character to combine powers). With the same \(r\) independent offsets the probability that both records have the same prescribed mark at this actual \(q\) is \(O_r(q^{-2})\); at the \(O(1)\) exceptional alias primes the marginal \(O_r(q^{-1})\) upper suffices. Entirely ineligible primes have no joint event. Summing over the actual primes in a bank gives \(O(1/Q)\), including the exceptional integer score-divisor names. The CRT independence calculation now shows that the probability that a given pair of distinct exact profiles has **any common marked name in each of \(k\) specified distinct banks** is \(O_k(Q^{-k})\), for \(1\le k\le6\).

Fix \(m\le5\) actual raw positions and values. Given one true octet there are at most \(Ln^{6-m}\) other octets with this prefix: choose all but two of the remaining roots in \(n^{6-m}\) ways, and lift the last exact signed binary score. Its zero case is excluded in the one-sign distinct-root chart. The same bound for \(m=0\) is the usual raw \(Ln^6\) bound from choosing six true roots and reading the last pair. For each record and each choice of \(m\) positions and \(6-m\) banks, delete the record if any other different-profile record agrees with it on that prefix and has common true marked names in all those banks. This uses all possible marked names prior to choosing one, and its expected removed original weight, summed over the fixed finite patterns, is
\[
          O\!\left(TL\sum_{m=0}^5 n^{6-m}/Q^{6-m}\right)
                                  = T n^{-\nu+o(1)} .
\]
We used the weight of the record deleted, not a product of both record weights. Thus the estimate tolerates arbitrary pre-offset original positive weights and even potential competitors of zero weight, if desired. By Markov, a power-small bad probability suffices to ensure a power-small actual deletion expense. Intersect its good event with the positive-logarithmic-probability six-bank lower event of Section 2. One common offset tuple now supplies \(T/\operatorname{polylog}Q\) distinct true original octets with the announced mixed raw/prime decoder. Choosing one real prime per bank and further deleting original octets cannot invalidate that decoder. This argument uses actual distinct-profile comparisons, not an over-height product assertion for the rational word whose coefficient heights depend on the multi-bank sampling.

## 4. All 70 four-root cuts survive at each single named prime

For each bank separately, the \(m=5,k=1\) case says that a given five-root prefix and its one required exact-phase prime can hold only one exact profile and hence at most \(O(L^4)\) actual records in the surviving source. A different record with the same other bank labels was not posited in this count.

Fix any of the 70 choices of four positions, a physical four-root prefix, and its chosen prime in one bank. If the remaining complement quadruples have no matching of \(>n^\theta\) pairwise disjoint actual **values**, a maximal matching provides at most \(4n^\theta\) physical hitting values. In each of the four unknown positions, exposing a value in that list gives a true raw five-prefix at the same named prime; by the preceding case those records cost \(O(L^4n^\theta)\). Erase that prefix/prime vertex for that cut and bank. Iteratively doing so over all cuts and all six banks costs at most
\[
                  O(L^4 n^{4+\theta} Q)=o(T/\operatorname{polylog}Q)
\]
for any fixed \(0<\theta<\delta-\nu\). This follows by charging each actual prefix/prime vertex at most once, since every later adjacency list only gets smaller. The procedure takes place after the six-bank source and the decoder deletion. It keeps the entire six-mark status of each retained edge and obtains genuine upper/lower statements in the **same** final subgraph. All other occurrences of the central record's raw complement values in the selected petals can be discarded using only four extra petals.

For a fixed four-prefix and one named prime in any bank, the many true variants span polynomially many **different** actual prime names in any other bank: a given second name plus that same four-prefix already decodes the profile, and one profile contributes only \(O(L^4)\) variants. This is a true cross-prime local label inventory, not a free pairing of new witnesses from separately sampled products. It suggests looking at the physical bipartite graph of pairs of prime names for one four-prefix; a completed missing integer corner or a sparse global entropy statement does not follow merely from its degree.

[Exact regression](../experiments/support_six_bank_fixed_phase_physical_code.js) uses one true integer cubic octet with its actual \(q=131,\zeta=44\) and \(q=151,\zeta=1\) marks. In a common ambient-isolated 28-root stock it checks all 70 four-role choices: both names restrict to the original exact profile, whereas one name alone admits genuine different-profile fills. This checks the raw convention and finite marker mechanism, not the asymptotic probability argument.
