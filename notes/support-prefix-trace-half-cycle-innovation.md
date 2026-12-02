# Most true native cycles can have every half-plus-one arc branch-innovating

This is a graph count for prefix-dependent rules, applied to the exact **pure-cube** B04 correspondence. It does not use an upper bound for all shape lists or the full scalar eighth moment. It is on real graph edges, not arbitrary residues. It is independent of any claim about whether a terminal pair detects the full path function field.

### 1. Bounded rooted choices depending on an entire half-walk

Let \(G\) be a simple graph with \(N\) vertices, symmetric adjacency matrix \(A\), maximum degree \(\Delta\), spectral radius \(\rho\), and \(T_m=\operatorname{tr} A^m\) (including \(T_0=N\)). A rule, after seeing ALL of a specified \(h\)-step oriented walk from \(x\) to \(y\), may forbid at most \(D\) next neighbors of \(y\). It need not be pairwise, symmetric, independent of the prefix, or consistent between different starting points. The number of oriented based closed \(2k\)-walks, forbidden at this prescribed position, is at most
\[
 \big(D\Delta T_{2h}T_{\,4k-2h-2}\big)^{1/2} . \tag{1}
\]
Indeed for a fixed such prefix \(P\) ending at \(y\), its forbidden completions are at most
\(\left[D\sum_{w\sim y}(A^{2k-h-1}_{wx})^2\right]^{1/2}\).
There are \(A^h_{xy}\) prefixes with these endpoints; Cauchy over \(x,y\) and summation of the second factor give (1). In particular, if the rule depends on only a terminal portion of this prefix, the unused initial vertices can be ignored, without replacing \(h\) by a shorter/less advantageous trace exponent. This is a direct extension for half-walk rules of the trace comparison in [Janzer, *Rainbow Turán number of even cycles*, Lemmas 2.1–2.2](https://arxiv.org/pdf/2006.01062); those original lemmas by themselves concern bounded pairwise conflicts, not arbitrary prefix menus.

For a tested arc of length \(k+s\), \(h=k+s-1,\ 1\le s\le k\). From \(T_{2k+2s-2}\le\rho^{2s-2} T_{2k}\), \(T_{2k-2s}\le N^{s/k}T_{2k}^{1-s/k}\), and \(T_{2k}\ge\rho^{2k}\), obtain
\[
  \frac{\#\mathrm{forbidden}}{T_{2k}}
      \le \frac{\sqrt{D\Delta}}{\rho}\, N^{s/(2k)}. \tag{2}
\]
This estimate does not assert that a rule depending on all preceding \(2k-1\) steps can be made rare: forbidding the closing edge to the known start is a direct counterexample to such a blanket assertion.

Suppose \(E(G)\ge n^{1+\gamma-o(1)}\), \(N\ll n\), and every relevant rooted menu is \(D=n^{o(1)}\). For example, split each vertex into clones by partitioning its incident edges into batches of size at most \(\lceil2E/N\rceil\), connecting only the two assigned clones for each original edge. This does not add or duplicate any edge and gives \(N'\le2N,\ \Delta'\ll1+E/N,\ \rho'\ge2E/N'\). Any old rooted menu still costs at most \(D\) incl. the pullback to physical candidates. Thus (2) is at most \(n^{-\gamma/2+s/(2k)+o(1)}\). Fix \(k\) large and \(s\ge1\) with \(s/k<\gamma\) with slack. Rotations, both directions, and **every** consecutive subwindow of length at most \(k+s\) can be imposed at once by a finite union (pad shorter windows with earlier unused steps). All but \(o(T_{2k})\) walks satisfy the tests. For a graph with more vertices after prescribed-residue clones replace the exponent condition using (2) with its actual \(N,\Delta,\rho\).

The same denominator counts simple physically clean cycles: a repeated original graph vertex at cyclic distance at most \(k\) forces one next physical vertex, which gives at most one edge at the current clone by original simplicity. A clash of an edge with an old palette (companion physical root, color, etc.) with rooted multiplicity \(n^{o(1)}\) is tested after viewing the earlier conflicting edge within a suitable preceding half-walk in one cyclic orientation. Only forbidden reuse is removed, not the two edges' required common graph vertex. Alternatively apply Janzer's quantitative bounds to the same trace. If the original edge count is to be packed rather than tested once, delete the selected cycle's actual edges and repeat, rerunning the splitting on each residual graph down to (say) half its original edges.

### 2. Algebraic branch innovation at a real physical vertex

Take a supplied simple native pure-cube graph of distinct true positive four-root records, all at the same exact nonzero \(t\) up to traversal sign, as in the [two-transition code](https://github.com/Su-long-ai/math/blob/main/notes/integrator-two-transition-cycle-code.md). Its \(\gamma\), graph palette and density conditions are hypotheses of this implication. At a step with \(s=(W'-W)/W,\ Z=W^3\) (i.e. ordinary increment divided by current \(W\)), its characteristic-zero edge parameter \(s\in\mathbf P^1\) defines
\[
        Z=t/f(s),\quad Z'=t(1+s)^3/f(s)
\]
where \(f(s)=3(\alpha-1)s+3A_1s^2+A_2s^3\). Both projections have degree three and the pair generates the parameter field by [the exact pure native branch theorem, §§1–3](support-pure-rooted-branch-values.md). For each true oriented root and \(t\), all-special-root edges cost \(M^{o(1)}\), and any prescribed non-special source branch value costs \(M^{o(1)}\) true possible outgoing edges. Physically remove the all-special edges at \(n^{1+o(1)}\) cost; for opposite traversal apply the reversal formula, not the original orientation. The affine inherited height regime converts \(M^{o(1)}\) here to arbitrarily small exponents in \(n\).

For a fixed genuine prefix of bounded length, consider the branch locus in its FINAL coordinate of its normalized path cover, on each irreducible component if needed. The union has bounded cardinality (the old covers are fixed-degree maps on bounded-degree curves and we use fixed \(k\)). The menu depends on that actual prefix, not on the unexposed continuation. Forbid all continuations for which every available non-special incoming branch value is in this finite union. If the union contains any attainable value, that value is algebraic of bounded height relevant to the rooted count; unattainable values cost zero. Allowing the finitely many supplied values and the already removed all-special case gives \(D=n^{o(1)}\) next true edges. Branch innovation ensures by induction that the longer prefix is geometrically irreducible and degree three over the prefix: a cubic extension that becomes reducible over the prior function field has a root there, embedding a degree-three edge field there; a branch value of that field at a place unramified in the entire prior field forbids such an embedding. Normalization is of the dominant fibre product of finite maps of projective curves.

Combining with (2), the physical graph contains edge-disjoint native cycles \(C_{2k}\) on which *every* consecutive arc of up to \(k+s\) actual edges, in either direction, generates an irreducible path cover of exact degree \(3^{\#\mathrm{edges}}\) over its first coordinate. In particular this is more than a construction of open paths or two-edge irreducibility: the controls coexist on the SAME closed physical cycle. The selected finite physical point itself still belongs to the equal-endpoint locus.

An identity component on the full cyclic closure would now require the long arc of length \(k+s\) to have hidden endpoint degree
\[
 [\,\overline{\mathbb Q}(Z_0,\ldots,Z_{k+s}):
       \overline{\mathbb Q}(Z_0,Z_{k+s})\,]\ge3^{2s}.
\]
Indeed an opposite complementary arc has degree at most \(3^{k-s}\) over \(Z_0\); a positive-dimensional common locus would give the same endpoint image on some component of that complementary arc. The long arc here is already irreducible. This statement concerns nonconstant identity components, not abundance of isolated integer points. The [separate unique-extremal-slope criterion](support-b04-endpoint-primitive-unique-infinity-product.md) can exclude the hidden degree under its exact leading-root hypotheses; it is not smuggled into (1). Even once a profile has no identity component, its shape list may vary across the graph, so one must pay its population, its list multiplicity, and the weight on the original scalar problem before asserting a global E8 result.

[Finite prefix-dependent matrix/brute check](../experiments/check_support_prefix_half_cycle_trace.js).
