# Support — an anchored, double-rainbow physical CRT cycle with a common literal aggregate

**PROVED interface using the actual singleton CRT selector.** One genuine fixed corner anchors a polynomial family of exact alternating root cycles, with private upper/lower matching arms and two simultaneous native moduli on one longer integer aggregate. This is an additional exact constraint on the carry-rich source; no upper for its nonzero or zero aggregate families is asserted.

## 1. Select one true corner and a graph with one edge per real occupied cell

Start from [8359006943, the actual one-pair CRT selector](https://github.com/Su-long-ai/math/commit/83590069) on the original common doubly root/score-injective subset \(A_p\cap B_q\). For a fixed native pair \((p,q)\), every occupied cell \((i,j)\) carries exactly one selected **unordered physical pair** of distinct roots and its exact integer score
\[
 s_{ij}=P(x_{ij})+P(y_{ij}),\qquad s_{ij}\equiv i\bmod p,\quad s_{ij}\equiv j\bmod q.
\]
An occupied row and an occupied column are both matchings of actual roots. Retain only genuine strict four-corner zero-carry rectangles from the source, with all eight roots distinct. Their ordering multiplicities are bounded constants; none of the following treats different orderings of the same physical corners as extra edges.

Suppose the chosen array has \(R\ge n^{3+\delta_1-o(1)}\) such rectangles for fixed \(\delta_1>0\). Averaging their corner counts over at most \(n^2\) occupied physical cells supplies one fixed actual anchor cell \((i_0,j_0)\) with at least \(n^{1+\delta_1-o(1)}\) strict rectangles through it. In the variant with [near-all prime-pair witnesses](https://github.com/Su-long-ai/math/commit/4f168e31) this applies individually with that pair's selected masks; that variant does not authorize merging different mask realizations into one array. When keeping **one frozen global** \(A_p,B_q\) family throughout, its total \(n^{5+\delta-o(1)}\) raw source and elementary per-array cap \(O(n^4)\) still give at least \(n^{1+\delta-o(1)}\) native pairs above the lower threshold \(n^{3+\delta/2}\): the weaker arrays together contribute at most \(n^{5+\delta/2+o(1)}\). This does not claim the near-all density for a single frozen family.

For an anchor rectangle with fourth cell \((i,j)\), write \(U_i\) for the physical row arm at \((i,j_0)\), \(V_j\) for the physical column arm at \((i_0,j)\), \(W_{ij}\) for the actual interior root pair and \(U_*\) for the anchor pair. Put \(\alpha_i=T(U_i),\ \beta_j=T(V_j),\ s_*=T(U_*)\) with \(T(\{x,y\})=P(x)+P(y)\). Literal real-frequency orthogonality in this very rectangle gives the **exact**, not residue-level, gauge identity
\[
                       T(W_{ij})=\alpha_i+\beta_j-s_* .     \tag{1}
\]
For the fixed anchor there is at most one admissible rectangle with a specified interior cell, and each actual unordered interior root pair occupies exactly one CRT cell. This is where the singleton selector is needed. The raw graph whose vertices are the physical roots and edges are these \(W_{ij}\) therefore has \(n^{1+\delta_1-o(1)}\) **different** simple edges.

## 2. Private arms AND a doubly-rainbow raw-root cycle

First randomly partition the physical roots other than the two anchor roots into three true roles: row arm, column arm, and interior. For each eligible rectangle its eight true roots are distinct, so the event that \(U_i\) has both roots in the row role, \(V_j\) in the column role and \(W_{ij}\) in the interior role has probability precisely \(3^{-6}\). Some one partition retains this proportion of the \(W\) edges; freeze it. This prohibits accidental target-versus-arm overlaps across **different rectangles**, which cannot be ruled out by row/column rainbow colours alone.

Use the actual interior simple graph, with each edge carrying its native row \(i\) and column \(j\) colours. At a physical vertex both colourings are proper: the actual p/q-score injectivity makes each row/column a matching. Declare two edges conflicting if either of these two colours agrees. At a fixed vertex there are at most two neighbors giving a conflict with any already fixed edge. Thus [Janzer, Theorem 3.1 in the conflict form](https://arxiv.org/pdf/2006.01062) applies with \(s=2\) and any fixed \(k\ge2\) such that \(1/k<\delta_1\). It yields a simple \(2k\)-cycle whose row colours are all distinct and whose column colours are all distinct, simultaneously. This is not an application of the ordinary one-colour rainbow theorem to the ordered pair of colours, which would only prohibit equality of both together. Iteratively removing the \(2k\) edges keeps the same properties, and extracts \(n^{1+\delta_1-o(1)}\) target-edge-disjoint such cycles at this anchor. Arms may be reused **between** those cycles, not within any one of them.

In each \(2k\)-cycle:
- Its \(2k\) interior vertices are distinct actual roots.
- Its \(2k\) row arms are disjoint because they occupy distinct rows in the one fixed column \(j_0\). Its \(2k\) column arms are disjoint because they occupy distinct columns in the one fixed row \(i_0\).
- The three frozen roles and the anchor exclusion make these sets jointly private, and the original double mask gives joint root/score privacy up to sign at **both** large primes. There are \(10k+2\) different physical roots counting the fixed anchor, \(2k\) target-cycle vertices and \(8k\) arm roots. Counting both endpoints of every interior edge as separate atoms would double-count its actual cycle vertices.

If needed the target graph can also be made bipartite by a further independent true two-colouring, keeping a constant fraction of the rooted edges while preserving this entire argument.

## 3. The literal common aggregate, and a precise missing real test

Write the interior edges successively as \(W_{i_\ell,j_\ell}\), \(\ell=1,\ldots,2k\). Each interior root occurs in exactly two neighboring edges with opposite alternating signs, so
\[
 \sum_{\ell=1}^{2k}(-1)^\ell T(W_{i_\ell,j_\ell})=0 .
\]
Using (1), the constant anchor cancels, and the following is one **true integer**, with no replacement witnesses:
\[
 L_{\mathrm{cyc}}=
 \sum_{\ell=1}^{2k}(-1)^\ell\alpha_{i_\ell}
 =-\sum_{\ell=1}^{2k}(-1)^\ell\beta_{j_\ell}.
\]
Every row-arm score is \(j_0\bmod q\), so \(q\mid L_{\mathrm{cyc}}\). Every column-arm score is \(i_0\bmod p\), so \(p\mid L_{\mathrm{cyc}}\). Thus \(pq\mid L_{\mathrm{cyc}}\) on one literal, physically private matched pair of longer words. This is different from asserting that both primes divide an original four-chord rectangle side. The two separate long signed words use \(4k\) different physical roots each.

The argument does **not** force \(L_{\mathrm{cyc}}\ne0\). One exact way to see the residual test is to orient the optional bipartite target graph from left to right, and put a real integer edge voltage \(\alpha_i\) on each edge. If the voltage sums vanish on **all** cycles of a connected component, then (and only then) there are integer vertex potentials \(a(x),a(y)\) with \(\alpha_i=a(x)+a(y)\) on each edge: choose values along a spanning tree and check the remaining fundamental cycles. By (1) the same is true of \(\beta_j\), with complementary potentials obtained from the true individual \(P(x)\)'s and \(s_*\). In this exactly flat case the row-arm potentials may be normalized modulo \(q\) to one residue on each side, since \(\alpha_i\equiv j_0\bmod q\); the column-arm potentials have the analogous \(p\)-normalization. But vanishing only on the supplied short rainbow cycles does not in itself imply that all cycles are flat or generate the cycle space. Equally, inverse-free \(\ell^2\) energy, bounded modulo fibres or a second-prime phase alone do not imply a nonzero longer word. A global arithmetic exclusion for these literal private aggregates, or a real interference lemma on this voltage graph, is the next missing input.

## Finite check and provenance

The exact single-corner gauge (1) can be checked on the strict native fixture in [support-two-axis-crt-schatten-carry.js](../experiments/support-two-axis-crt-schatten-carry.js): \(p=29,q=1867\), true blocks \((3,5,6,7)\) and \((2,11,14,16)\), \(t=29,\ h=-3734\). These primes and the eight physical roots exhibit one valid gauge rectangle; they are not a numerical example of the asymptotically forced cycle. The cycle theorem and privacy argument above are independent mathematical steps from that interface.
