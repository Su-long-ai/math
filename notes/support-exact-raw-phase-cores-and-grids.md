# Exact literal phase cores and same-level physical grids at one named prime

This complements the [one-named-prime calibrated source](https://github.com/Su-long-ai/math/blob/83f574b1e6bdf750952956c1216ae0a837c5e76f/checkpoints/original-one-named-prime-and-five-root-switches.md). It concerns one literal **raw** product, not a new B09 chord word. The positive count is at exact field phase, not a nonprincipal character sum. In particular all the claims below are compatible with a phase palette that is asymptotically uniform.

Fix a good named superlinear prime \(q\asymp n^{1+\mu}\), where on the remaining true stock all physically used roots are score-isolated in the signed dictionary. The prime may be selected by the usual average per-record deletion before choosing any random raw tags; it need not isolate the entire input set. Use the one-sign fixed depressed cubic with \(M\le n^C\), and four positive raw score rows with their exact total \(t\). On the second shore reverse signs to read the genuine original eighth moment. Write \(U_t\) for actual rows in the isolated alphabet of total \(t\), and \(T=\sum_tU_t^2\). Remove within-row repeated physical roots, at the usual fifth-scale cost; a binary same-sign score has \(L=M^{o(1)}\) lifts, so \(U_t\le Ln^2\). Assume the remaining \(T>n^{5+\delta}\). Choose fixed \(0<\mu<\gamma<\delta\). Rows with \(U_t<n^{1+\gamma}\) contribute at most \(n^{5+\gamma}\).

Choose one tuple of \(r\) independent polynomial-height uniform intervals of offsets \(K_i\), wide enough to make each residue asymptotically uniform with a sufficiently small power error. Define each actual row's product
\[
 U(R)=\prod_{x\text{ a root of }R}\prod_i\frac{K_i+s(x)}{K_i-s(x)} .
\]
Only unit rows are used in the tag. The full phase of an actual scalar collision \(E=(R,T')\) is \(U(R)/U(T')\) on this cut, exactly the same physical product on any of the other 35 cuts. No reshuffle samples a new edge.

## 1. A near-full true unary phase palette

For two distinct actual rows whose unordered physical root sets differ, the one-offset ratio \(U_K(R)/U_K(R')\) has a private simple zero/pole in the measuring field: select a root in their symmetric difference, using signed dictionary isolation. Rows with identical unordered root sets have bounded multiplicity. Multiplicative character expansion of equality in \(\mathbb F_q^\times\) and one-variable Weil therefore give
\[
 \Pr[U(R)=U(R'),\text{ all unit}]
 \le \frac1{q-1}+O_r(q^{-r/2})
\]
for the distinct-set pairs. The principal term is at most \(1/(q-1)\) even with unit deletions; those deletions affect the mean unit row count by \(O_r(U_t/q)\). Let \(N_{t,\eta}\) be the true number of unit rows with tag \(\eta\). Expansion of the square (diagonal plus pairs) gives
\[
 \mathbb E \sum_{\eta}
     \left(N_{t,\eta}-\frac{U_t}{q-1}\right)^2
     \ll_r U_t+U_t^2/q^2+O_r(U_t^2q^{-r/2})\ll_r U_t .
\]
No high tuplewise independence hypothesis on all four rows is used in this variance.

Say a phase cell is good at \(t\) if its true size lies in \([U_t/(2(q-1)),2U_t/(q-1)]\). On the heavy levels the expected \(U_t^2\)-weighted relative fraction of nongood phase cells is at most \(O(q n^{-1-\gamma})\). Indeed their number is controlled by the squared deviation above divided by \((U_t/(2(q-1)))^2\). Consequently, for some fixed \(b>0\) depending on \(\gamma-\mu\), with probability tending to one one common choice of offsets gives, apart from \(O(n^{-b}T)\) of the true scalar weight, levels with at least \(1-n^{-b}\) of the unary phases good. This argument chooses the tuple before counting any particular exact full phase.

On the **same** tuple we can insist on the following simultaneous physical cell bounds, using the [exact-value calibration](support-one-mark-ternary-score-genus.md) with sufficiently many offsets. At fixed \(t\) and a specified physical root, the unrestricted count of rows is at most \(Ln\), and two such rows conflicting in any additional root have only \(O(L)\) choices for one given row (the other two roots have a prescribed binary score). At fixed \(t\) and a true ordinary sum \(u=\sum x\), the same two bounds hold: fix an additional actual root, then for the remaining three both their ordinary sum \(w\) and scalar sum \(s\) are fixed, so
\(3(X+Y)(Y+Z)(Z+X)=f(w)-s\) is a nonzero integer, and its divisor triples recover them. Thus the private-offset high moment on either type of cell gives \(O(L)\) rows at a specified exact unary phase, uniformly over all the specified \(t\), root or \(u\), and phase. In the ordinary-sum calibration there is no distinguished known root until the conflict check; this only makes it easier to find a private simple zero for a conflict-free candidate tuple. The tuple choice can also satisfy the calibrated \(O(L)\) cap for every exact phase and every actual five-prefix in the full eight-root stock, as in the cited note.

For any one specified \(\zeta\in\mathbb F_q^*\), each good \(t\) has at least \((1-2n^{-b})(q-1)\) true source/target phase-cell pairs \((\eta,\eta/\zeta)\) both good. In particular its genuine phase-\(\zeta\) mass is \(\gg U_t^2/q\). For these pairs the pairs sharing a physical root are at most \(O(LU_t)\), because fixing that root and the required target cell reads at most \(L\) rows. This is \(o(U_t^2/q)\). The simultaneous near-full statement avoids relying on an expectation of order only \(T/q\) to overwhelm a larger probability of a bad calibration choice.

## 2. Same exact field value at all four-root cuts

For each desired specified \(\zeta\), take all genuine eight-root edges with exactly that phase and no repeated physical root. Iteratively remove a state consisting of four particular actual roots in any of the 70 cut orientations if it has fewer than \(n^\theta\) surviving continuations, where \(0<\theta<\delta-\mu\). A state is removed only once. This deletes \(O(n^{4+\theta})=o(T/q)\) true edges. It is an all-cuts **exact value** core, not a stated mass in an entire order class. On each retained four-prefix, the \(O(L)\) five-prefix exact-phase cap supplies polynomially many pairwise disjoint four-root completions (greedily remove conflicts). Only root privacy and the original scalar equation are used.

There is a continuum-sized alphabet of possible exact phases but one does not need to union bound the clipping probability over that alphabet. The near-full property in section 1 holds for every exact \(\zeta\), and the deterministic clipping budget applies separately for each. For any fixed finite collection of desired labels the following embedding obtains one shared good \(t\).

## 3. Actual phase-labeled grids and cycles inside the clipped graphs

Let \(G\) be a specified oriented graph with distinct vertex multipliers \(a_v\in\mathbb F_q^*\). Require edge \(v\to w\) to have the literal label \(a_v/a_w\), with only a fixed finite set of such labels taken across edges. Suppose the numbers of vertices and edges are at most \(n^\beta\) for a sufficiently small fixed \(\beta>0\) depending on the above margins. On all but \(o(T)\) good-level scalar weight, for every desired label \(\zeta\) the number of edges deleted by its all-cut clipping at that level is at most \(n^{-b'}U_t^2/q\), for some \(b'>0\), by the global clipping ledger and a weighted Markov bound. Also apply the earlier \(O(LU_t)\) budget to deleted shared-root pairs restricted to good cells. Choose such a common real level.

Pick one uniform \(\eta\), then independently pick each physical row \(R_v\) uniformly from its actual phase cell \(\eta a_v\). If a cell is not good declare failure. This occurs with probability \(O(|V(G)| n^{-b})\). On good cells the probability a specified edge lands in the actual clipped edge set's complement is at most \(O(q\,\operatorname{deleted}_t/U_t^2)\), averaging over the single uniform translation \(\eta\). Indeed each pair of good phase cells has at least \(cU_t^2/q^2\) possible ordered pairs; as \(\eta\) varies each source/target phase pair for that label is read once in this bound. Two selected rows share a root or share their exact ordinary sum with probability \(O(Lq/U_t)\), by the calibrated true cell caps. The union loss is at most
\[
 O\bigl(|V(G)|n^{-b}+|E(G)|n^{-b'}+|V(G)|^2 Lq/U_t\bigr)=o(1)
\]
for small fixed \(\beta\). Thus there is a single set of actual globally raw-private rows with distinct exact ordinary sums, all at the same exact scalar level, and every edge occurs in its genuine exact-phase all-four-cut core.

For a long chain use multipliers \(a_j=\zeta^j\) with order larger than the chain. A fixed cyclic order \(k\ge3\) gives a genuine root-private closed cycle when such a field value exists. For a grid choose \(a_{ij}=\zeta^i\rho^j\) distinct in the desired range, with all horizontal and vertical labels among just two prescribed exact values. For example a generator raised to exponents \(i+Lj\) works when \(L\) exceeds the grid width and the exponent range is below \(q-1\). This is a field-phase ladder/grid on one shared exact integer level, not an exact multiplicative progression of the rational phases in characteristic zero, and not a supply of true short integer displacements or signed cancellation.

[Exact integer regression](../experiments/check_support_exact_raw_phase_grid.js): at \(q=113\) four fully disjoint positive actual cube quartets at exact total \(77896\), with distinct true ordinary sums, realize a \(2\times2\) raw phase grid with labels 84 and 58. It checks the actual full ratio on all 35 cuts of all four edges. It is not a finite instance of the asymptotic width/degree pruning conclusion.
