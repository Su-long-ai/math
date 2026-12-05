# Private pole packets for genuine products of the literal additive word

This extends [the exact denominator receiver on two genuine rows](support-additive-word-denominator-gcd.md) to bounded connected graphs of genuine independently drawn rows **at one actual exact \(t\)**. There is no new physical pair when \(G\) is a single edge. For a general graph the scalar normalization is still the original squared-level measure, not the unnormalized sum of all \(U_t^{|V(G)|}\) tuples. Each graph edge keeps private large prime-power denominators, and one exact rational weighted graph sum reads the whole graph from one complete actual vertex. For a four-cycle, its sum with alternating signs is the literal additive curl and is unchanged by arbitrary row/column additive gauges. These are exact rational claims, not a signed lower at a prescribed live old prime.

## 1. Exact normalization and heavy denominator support known at each level

For clarity take the full true nonzero exact \(t\)-row roster \(B_t\), of size \(U_t\), with its private positive monotone score chart. At level \(t\) draw all \(v\) graph vertices independently from the original row probability \(\mu_t\) (uniform for unweighted stock, or comparable positive weights). At the external step draw \(t\) with weight proportional to its original positive squared-level mass, which is \(U_t^2\) unweighted. Consequently the marginal of **every** single ordered edge is the exact original two-row measure. The same reasoning works for comparable old dyadic product rosters if the matching two-row estimate holds after summing the old marks, with their usual subpower multiplicity; retain that roster name in the readout. We do not allow arbitrary correlated edge masks or select a new outer weight proportional to \(U_t^v\).

Under fixed excess \(T\ge n^{5+\delta}\), the true small rosters \(U_t<n^{1+\delta-\eta}\) have original squared-level mass at most \(n^{5+\delta-\eta}\), using \(\sum_t U_t\le n^4\). The zero level has \(O(Ln^2)\) rows by the nonzero cubic-score divisor bound and the bounded multiplicity of zero scores, hence squared-level mass \(O(Ln^4)\). Remove it and restrict to these thick rosters. The exact raw gap fiber of either genuine coordinate \(j(E),k(E)\) on one true row has cardinality \(\ll Ln\): choose one true endpoint of that chord, read the other from the gap, then the nonzero exact complementary score gives divisor-many pairs. Its weighted probability is \(\ll Ln/U_t\) for comparable weights. The same bound applies to the number of rows with one specified physical endpoint in a fixed slot, so discarding any graph assignments with nonprivate actual endpoints costs \(o(1)\) by independent sampling and a finite union.

Let \(J\) denote either raw gap coordinate. For a prime \(p\), define the non-exact modular collision probability
\[
 b_{p,J}=\Pr_{E,F\sim\mu_t}\{J(E)\ne J(F),\ p\mid J(E)-J(F)\}.
\]
For every actual unequal gap pair the sum of \(\log p\) over its distinct prime divisors is at most the log of its integer height. Hence, for a uniform fixed absolute height exponent,
\[
       \sum_p \log p\, (b_{p,j}+b_{p,k})\ll \log M.
\]
Take a fixed \(\tau>0\), to be chosen at the end, and let \(K_t\) be the product of all primes with \(b_{p,j}+b_{p,k}>\tau\). Include fixed normalized coefficients, affine scales and the nonzero numerator/denominator coefficients of the graph linear combination if desired. This is one integer of polynomial height \(M^{O(1/\tau)}\), known from the true roster only. For any \(p\nmid K_t\), every \(j\)-residue or \(k\)-residue has mass at most
\[
                         \sqrt{\tau+L n/U_t}.
                         \tag{1}
\]
Indeed the square of a residue atom is bounded by the full probability of equal residues, and the exact integer coincidences are at most \(Ln/U_t\). This uses neither a large uniform bank nor any assumption of independence of the two genuine coordinates.

## 2. Private primes on all graph edges and a genuine exact holonomy

Fix a finite simple graph \(G\) with no loops or duplicate edges. Let \(B_e=\operatorname{den}(H_e)\) on its ordered endpoint pair. Here \(H\) is the original full exact additive CP word with its prescribed unary vertical gauges removed. It is symmetric as a rational function of its two vertices: swapping reverses \(D\) and both gap differences, and replacing \(r\) by \(j\) and \(k\) by \(s\) in the numerator portions changes their sum by \(1-1=0\). All original \(t\)-levels remain the same when a spanning-tree edge is traversed in either direction. The bad cross-gap exact aliases or zero coefficients can be excluded by the physical pair estimates already used for the receiver; a full \(j\)- or \(k\)-exact equality fiber, in particular, is \(\ll Ln\), even on the original thick product.

For each edge \(e\) let its foreign-part integer \(B'_e\) consist of the full prime powers in \(B_e\) with \(p\nmid K_t\) that also divide the denominator of at least one other edge of \(G\). Given the true endpoints of \(e\), consider one such prime and a distinct edge \(f\). There is always at least one still independent true vertex of \(f\); if both are independent, first condition on one of them. A prime in \(B_f\) must divide \((j_i-j_\ell)(k_i-k_\ell)\) on that edge, by the literal formula. By (1) the conditional chance is at most \(2\sqrt{\tau+Ln/U_t}\), even when \(e,f\) share a vertex and even though \(p\) was selected by \(e\). If one denominator is undefined on a chart hole, set it to \(1\) in this expectation and discard that hole afterwards. Therefore
\[
 \mathbb E[\log B'_e\mid E_i,E_\ell]\ll_G\sqrt{\tau+Ln/U_t}\,
                     \log B_e
               \ll_G\sqrt{\tau+Ln/U_t}\log M .                       \tag{2}
\]
The use of **full valuations** in (2) is important. A bound on the radical of the overlap alone would not suffice for the decoder below.

Fix any constants \(\epsilon,\zeta>0\) with \(4\gamma+\epsilon+\zeta<\delta\); \(\epsilon\) is the small exponent in the overlap budget. By Markov and a union bound, taking the fixed \(\tau\) sufficiently small makes \(B'_e\le n^\epsilon\) simultaneously for every edge with probability arbitrarily close to one, uniformly for large \(n\) on these thick rosters. The costs of the four local gcd exclusions, the zero gaps and the original denominator radical bound are controlled separately: by (1) of [the denominator receiver](support-additive-word-denominator-gcd.md), outside \(K_t\) each edge has radical \(>n^{1+\delta-4\gamma-\zeta}\) except at power-small mass in the **original** pair marginal. The same is true simultaneously for the finitely many edges of the graph in the original squared-level graph experiment. This does not require a per-level extremizer; the receiver's global exclusion and the actual common edge marginal suffice. Thus the private part of each \(B_e\) outside \(K_t\) has radical at least
\[
                  n^{1+\delta-4\gamma-\zeta-\epsilon} .              \tag{3}
\]
These are distinct prime packets by construction. The graph retention may be made \(1-\rho-o(1)\) for any fixed \(\rho>0\) by taking smaller fixed \(\tau\); it is **not** claimed that the Markov error is power-small at a fixed polynomial support height exponent.

Let \(C_e\) be nonzero fixed integer coefficients (clear a fixed rational denominator first if needed), with their primes included in \(K_t\). Then for
\[
                          \mathcal W=\sum_{e\in G} C_e H_e
\]
every private prime of \(B_e\) appears with the **same full valuation** in \(\operatorname{den}(\mathcal W)\): the \(e\)-summand is the only one with a pole at that prime and \(C_e\) is a unit. In particular \(\mathcal W\ne0\) on the retained graph and one rational denominator contains all private packets at once. For bipartite \(C_4\) with the original two left and two right rows, \(C=(+1,-1,-1,+1)\) gives actual additive holonomy, with exact cancellation of any whole-row and whole-column additive calibration. No selection conditioned on an independent signed kernel is used.

## 3. From one exact graph word and one complete actual anchor

Give \(\mathcal W\) and one true complete vertex, so \(t\) is specified. The previously declared true roster defines \(K_t\). Every exterior prime power of \(\operatorname{den}(\mathcal W)\) may be allocated to one edge or to junk, at cost
\((|G|+1)^{\omega(\operatorname{den}(\mathcal W))}=L\) since the graph and coefficient heights are fixed. The true allocation recovers the entire private exterior part of each actual \(B_e\) (not just a modulus subset). The unknown exterior overlap part is an integer at most \(n^\epsilon\); there are at most \(n^\epsilon\) candidates per edge. Finally the part supported on \(K_t\) has \(L\) admissible exponent choices by the Rankin cutoff and polynomial height; no assumption that its prime powers are bounded by those in \(K_t\) is made.

It is enough to guess these overlap and support factors **only on a connected spanning tree**, with each oriented ordinary edge on the denominator receiver's nonexceptional chart; the globally paid exceptional branches are omitted beforehand by the same original marginal. Starting with the named vertex, the exact denominator on each next edge recovers its other complete actual row up to \(Ln^{4\gamma}\) candidates by the exact-denominator receiver, without another physical root. Hence, on the same retained original graph distribution, each supplied \((\mathcal W,\text{one actual vertex})\) has at most
\[
                          L n^{(4\gamma+\epsilon)(v-1)}
\]
true completions. As one consequence, conditioned on an actual first vertex and level, the normalized subprobability of retained graphs at one exact \(\mathcal W\) is at most this bound times the \((v-1)\)st power of the maximum actual vertex probability at that level. It is not the probability estimate for the complement of the retained set.

The [test on three exact physical sixteen-root four-cycles](../experiments/support-additive-graph-private-poles.py) checks 17 private full valuations, both signs and whole-row gauges, and an actual shared denominator prime. A graph word with private denominator primes is a genuinely nonzero rational phase, and may be used for rational orthogonality. It is not a guarantee of a nonzero or large signed scalar result at the original old **finite** frequency (where the same prime can even be a pole), and no sufficient price for the total number of exact words or the record-dependent private prime names is proved here.
