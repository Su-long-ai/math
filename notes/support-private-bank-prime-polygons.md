# True cross-bank prime polygons with private physical roots and extra prime labels

**Positive structure, not closure.** On the [same-record six-bank prescribed-phase source](https://github.com/Su-long-ai/math/commit/6ee3a4b2bc58c1c41975a8c60209f151c7044cf8), one can retain the full-power original mass while supplying many genuine short **alternating cycles of actual prime names through each surviving original record**, conditional on two known complete physical chords. All other moving raw roots and the other four selected bank prime names are private across each cycle and across the family of cycles. The q-prime on each cycle vertex divides a **nonzero difference of actual integer scores** of its two neighboring original octets. This isolates a concrete arithmetic graph for the previously unpriced prime vectors. Its existence does not count the vectors, does not create a crossed missing integer record, and leaves the scalar theorem open.

## 1. The actual graph and its finite local conflicts

Fix two fully known original binary chords (four physical roots) and two of the six banks, throughout on one real oriented recut. Orient the two fixed scores as \(u,v\) and the two unknown scores as \(w\) and \(a=u+v+w\); the original word is \(\rho(a)/[\rho(u)\rho(v)\rho(w)]\), or its known reciprocal under the chosen true score orientation. The measured exact values in each bank are rational constants fixed in advance. If the record is measured at its actual chosen \(q\) in either of these banks, then \(w\bmod q\) takes one of \(O_r(1)\) values once \(u,v,q\) and the bank are held. This follows from the degree-\(2r\) ratio \(\rho(w+u+v)/\rho(w)\); \(u+v\bmod q\ne0\) by the actual signed-score privacy, and a constant ratio would stabilize the nonempty divisor of \(\rho\) under a \(q\)-cycle, impossible for the bounded support at signed-distinct good offsets.

On each side make a vertex \((q,w\bmod q)\), typed by that bank. An edge is one **actual original marked octet**, with its two selected names and their actual score residues. The other four prime names belong to that same octet and remain attached to the edge. No possible pair of labels is independently completion-tested. The graph has \(O_r(Q)\) vertices per four-root prefix. There are at most \(O(L^4)\) physical records with any given four-prefix and these two named primes, by the mixed raw/prime decoder of the six-bank source. Keep one heaviest original representative per graph vertex pair, at subpower cost, so the graph is simple. This can be done for all fixed finitely many choices of complete chord shores and bank pairs in succession; the loss remains \(L\), and further loss never turns the chosen original edges into different representatives.

Declare two vertices to conflict if their **actual prime integer** agrees (not just if their split residue nodes agree). Declare two edges to conflict if any of the following agree:
* some true moving raw root, in any of the four positions outside the known shore;
* a selected prime from any of the other four banks;
* the exact integer score \(w\).

Every conflict has bounded local load \(O_r(L^4)\): at a fixed vertex, asking for one extra raw root gives a five-root prefix and one actual prime; asking for an additional prime from an auxiliary bank gives a four-root prefix and two actual prime names. Both decode and have only \(O(L^4)\) physical lifts. There are only four possibilities for each listed class of conflicts. For an exact \(w\), the final exact \(a\) is read and the two unknown nonzero scores each have \(L\) lifts. A fixed conflicting prime integer on a vertex side has only \(O_r(1)\) split nodes. Thus these are genuine locally bounded conflicts on the graph, even when a raw root or an auxiliary prime occurs in many faraway edges.

On a cycle that avoids both conflicts, all actual primes at its vertices are distinct. At each shared vertex its two incident true records have equal \(w\bmod q\) and unequal **exact** \(w\). Hence, indexing cyclically by those true edge records,
\[
                    q_i\mid (w_i-w_{i+1}),\qquad w_i-w_{i+1}\ne0 .
\]
This is a literal one-dimensional score difference in the original integer records; it is not an equality of their missing four-root fills. All other selected prime labels and all moving raw roots are pairwise disjoint on the cycle. These claims do not assume a separate common-prime mark on a different score recut.

## 2. Many private polygons through typical edges, stably under pruning

Use [Oliver Janzer, *Rainbow Turán number of even cycles*, v3, Theorem 3.1 and (5)–(6)](https://arxiv.org/html/2006.01062#S3). His theorem takes a graph and symmetric vertex and edge conflict relations, each with per-vertex conflicting-neighbor bound \(s\), and gives a conflict-free \(2\ell\)-cycle at edge count \(C(\ell,s)N^{1+1/\ell}\). The proof (almost-regular reduction and (5)–(6)) gives \(C(\ell,s)=O_\ell(1+s)\), which is needed because the present \(s\) is subpower, not fixed independent of \(M\). For graph sizes below the fixed regularization threshold the same upper on cycle-free graphs follows from the trivial edge bound. We apply the result to the actual prime-split vertices and the local conflicts of Section 1, not to a single replacement colour artificially standing for an entire four-root tuple.

Fix \(\ell\) and \(\theta>0\) satisfying
\[
                   \nu+(1+\nu)/\ell+10\theta<\delta .
\]
For an edge that lacks a family of \(\gg n^\theta\) good \(2\ell\)-cycles through it with all noncentral labels private across those cycles, take a maximal family. Its noncentral actual prime names, moving raw roots, other-bank names and exact \(w\)'s form an obstruction list of \(O_\ell(n^\theta)\) tagged labels; every other good cycle through the edge meets this list. The central edge's labels are not in the list, and a good cycle through that edge already avoids its other appearances.

Independently retain each physical prime name, each raw value, and each exact score label with probability \(p=n^{-\theta}\), treating the label types distinctly. An edge survives when all its own labels do: two vertex primes, four moving raw roots, four auxiliary true prime names, and its exact \(w\), so the probability is \(p^{11}\). Conditional on this, it avoids the obstruction list with probability at least a fixed positive constant \((1-p)^{O_\ell(n^\theta)}\). Count those **certifying** sampled bad edges, not all sampled edges. They themselves form a conflict-cycle-free graph.

The same count works under iterative deletions, which matters for a common final stock. At the time each unsupported edge is deleted, take its maximal-family obstruction in its current surviving prefix/projection graph. If a sampled certifying-removed good cycle existed in one prefix/projection, take its earliest deleted edge: all the other edges were live when that edge was removed. But its sampled obstruction list was avoided, contradicting that choice. Thus the certified removals are conflict-cycle-free even across all deletion stages; other interleaved genuine raw-four-cut erasures also do not affect this earliest-edge argument.

The surviving vertex expectation is at most \(O_r(pQ)\) for that prefix (all residue copies of a retained prime are allowed here). Apply Janzer's edge bound with \(s=O_r(L^4)\) and \(N\le O_r(Q)\), then divide by \(p^{11}\). Summation over all \(O(n^4)\) physical prefixes, and the fixed finitely many declared shore/bank pairs, gives total removed weight at most
\[
               O_{\ell,r}\!\left(L^4 n^4 Q^{1+1/\ell}n^{10\theta}\right)
                         = o(T/\operatorname{polylog}Q).
\]
Since the bound is on removed edge count, original weights \(\le1\) do not add any cost. Thus one may prune this property simultaneously with the inherited all-70 individual-bank raw-cut property, paying each earlier raw-cut obstruction as before. In the final stock each retained edge has a polynomial-size family of these prime polygons at every declared projection: they share only the chosen central edge labels, and all noncentral raw, auxiliary-prime and exact-score labels across them are private. No whole prime vector is being kept fixed on a free replacement.

## 3. What this does and does not force on the prime names

For one actual polygon the nonzero divisor relation is
\[
             \prod_i q_i\;\bigm|\;\prod_i(w_i-w_{i+1}).
\]
It gives an exact prime receipt **once the adjacent scores are read**. The crude product height is \(M^{O(\ell)}\), and each chosen prime only constrains its own neighboring differences. One cannot infer separate simultaneous divisibility of a different global polynomial or a crossed integer corner. Nor is the name of a private ring witness free in the count of a single record. The remaining useful test is to exploit the arithmetic relation of these score differences across many private polygons in the same four-anchor graph, or the distinct attached primes in the other four banks, with an explicit price below \(n^5\).

[Exact regression](../experiments/support_private_bank_prime_polygons.js) uses one actual \(x^3+x\) four-anchor and four different genuine original octets, a closed \(q\)-polygon with true shared prime names \(593,293,1061,4751\), and 16 distinct auxiliary true prime names. One common far-offset tuple is fixed via the finite CRT and checked on all 20 named primes with the designated rational phases. All raw complements are mutually disjoint, all physical endpoint score palettes are signed-isolated, and each adjacent score difference is nonzero and divisible by its named prime. The example is not an asymptotic probability premise.
