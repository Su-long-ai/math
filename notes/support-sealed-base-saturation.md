# Nearly every retained atom can be the sealed edge of its own private book

This is a quantitative strengthening of [sealed private books](support-sealed-private-books.md) on the **same** actual marked full-excess reservoir and with the same directed conflict. It does not claim simultaneous edge-disjointness of alternative paths across every book.

For every fixed \(0<\chi<\delta\) and fixed intermediate \(0<\chi<\delta_0<\delta\), choose \(k,\eta\) as in equation (1) of the previous note. One can designate \(n^{5+\delta-o(1)}\) **distinct original marked atoms as base edges** with each base having its own private book of \(\lfloor n^\chi\rfloor\) alternatives of length \(2k-1\), on the original anchor link. Inside each book all the previous joint physical and modular privacy is unchanged. In contrast, the atom-disjoint version of the previous note gave only \(n^{5+\delta-\chi-o(1)}\) distinct designated bases when insisting that *all* edges of the whole selected collection of books be disjoint.

## Base-only saturation

Start with the original selected link for each actual anchor chord \(a\). Maintain the previous inventories for all currently active edges. At any stage with at least \(n^{3+\delta_0}\) active edges, regularize that active graph and find one new clean \(2k\)-cycle against the existing one-sided inventories of its own edges. The proof of that cycle works verbatim: it uses only the active link's density and the uniform \(O_k(nL)\) outgoing conflict bound from each fixed owner, regardless of whether the old stored inventory consists of active or retired edges. The no-conflict tests are on actual chord roles, exact scores, and their axis primes, all of which remain fixed independently of retirement.

Add the new cycle to the inventory of every edge on it. When an edge reaches \(L\) cycles, record the resulting sealed book at that edge and **retire just that base edge**, not its alternate edges. Keep all old stored cycles in the inventories of other active edges. Any stored cycle was a fully genuine cycle of the original marked link. A retired edge is never used in a newly selected cycle, but it may remain a genuine alternate edge in older books. No active owner's list can exceed \(L\), and each iteration increases the total of the cumulative insertion counts over original edges by \(2k\), so there cannot be infinitely many iterations. Any state still above the threshold has a next permitted clean cycle. Thus when the procedure stops fewer than \(n^{3+\delta_0}\) edges of that anchor are active. Since there are at most \(n^2\) actual anchors, the total of active leftovers is at most \(n^{5+\delta_0}\). All retired base edges are distinct original physical atoms and have the certified books. This is the claimed full-base count.

The construction is stable under opening another generation. If one runs it only on those enriched base edges, it supplies another near-full set whose books are composed of edges already enriched in the previous generation. Each generation loses at most \(n^{5+\delta_0}\) actual edges. Any fixed or logarithmic number of generations retains \(n^{5+\delta-o(1)}\) edges. This is not a claim of an infinite core obtained by an unbounded iteration.

## Two fixed true chords, a common exact sum, and \(\delta/2\) by \(\delta/2\) thinning

Partition the designated base atoms by their two actual ordered chords \((a,d_*)\), at most \(n^4\) physical choices. There is a pair with at least \(n^{1+\delta-o(1)}\) distinct closing pairs of scores \((b_*,c_*)\) satisfying
\[
                         b_*+c_*=a+d_* .
\]
Because the graph has consistent score vertices and is simple, for each fixed \(b_*\) this fixes a single \(c_*\) and vice versa. Each such closing pair has its own sealed book, with common alternate subtotal equal to the true \(d_*\).

A fixed forbidden private root rules out at most \(O(n)\) closing pairs, since there are \(O(n)\) binary chords involving that root and a pinned score determines the opposing score. A fixed forbidden score rules out \(O(1)\) such pairs, and a fixed repeated prime label at most \(O(n)\) by the full original score-residue cap. Exclude the common true \(a,d_*\) themselves from the forbidden inventory. Thus when building \(K\) books with \(J\) chosen paths each, the previously selected private inventory rules out \(O_k(KJn)\) possible next closing pairs. Once the chosen closing pair avoids that inventory, every previously selected private root, score or identical axis label rules out at most one path inside this next book, by its own joint privacy; selected closure roles have already been checked. Greedy extension therefore works whenever
\[
                         KJ<n^{\min(\delta,\chi)-o(1)}
\]
with a strict fixed power margin. Taking \(\chi\) arbitrarily close to \(\delta\) yields, for every \(0<\varepsilon<\delta/2\), both \(K,J\ge n^{\delta/2-\varepsilon}\), with the same two fixed physical chords \(a,d_*\) and the same true scalar sum throughout. Apart from these common chords, all selected physical roots, exact chord scores, and axis prime labels are pairwise distinct; the original frozen conditions are inherited on each individual atom and the full anchored prime-unit tests remain valid **within** each chosen book. A fixed outside prime could be a unit on some paths in a different book and not on others, so this last thinning does not assert all cross-book modulus-unit tests.

This still gives no \(K_{2,2}\) at arbitrary \(\delta>0\), no auxiliary physical stride forced by a selected score-axis prime, and no contradiction to the fifth-power target. It strengthens the input for the B07/B08 interface from a few packed book bases to nearly every retained original two-axis record.
