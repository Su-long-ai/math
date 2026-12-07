# Full-conductor mixed phase without a target gauge: separate the characteristic-zero images before sampling the native primes

**Main theorem still OPEN.** On the moving-surface side of the actual two-scale dissection, the [pooled lower](https://github.com/Su-long-ai/math/blob/eca5b278cde2adc5b846a1dcdb332e66af715156/notes/original-unconditioned-pooled-surface-phase.md) can be made primitive in **both** coordinates at **every** terminal prime, without giving the source a target-head or target-label gauge. This is stronger than merely dropping a factor of \(J\) worth of conductor. It is not an excess above the normal square-root scale, and it does not assert this same lower on the full raw diffuse branch.

Keep that note's real two-scale selection \(J\le n^{3a_0+o(1)}\), \(Q=n^{b+o(1)}\), \(3a_0<b\), and \(\mathscr L=Q^{o(1)}\); all degrees are bounded in terms of the initial parameters. There is a choice of the fresh common bank and an actual retained stock \(W\gg T/(k^2Q)\) such that **on that very stock**
\[
  {T\over \mathscr L\,J^{3/2}Q^{3/2}}
   \ \ll\ 
  \sum_E w(E)\big|\sum_{F\ {\rm live}}w(F)e_Q(\xi H^*_E(F))
                                      \chi(\mathcal A_E(F))\big|
   \ \ll\ {\mathscr L T\over Q^{5/4}}+Ln^5                     \tag{1}
\]
for one \((\xi,\chi)\) with every \(\xi_p\ne0,\ \chi_p\ne1\). In particular \(J^{3/2}\) in this lower can be made \(Q^\epsilon\) for arbitrarily small fixed \(\epsilon>0\) by choosing \(a_0/b\) small **before** the two-scale dissection. We are not promising the identical previously selected prime vector. The upper still holds with arbitrary separate unary gauges, whereas the lower uses a single source-only phase, and none on the target.

### 1. Geometry at the true source's exact ordinary score

Merge duplicate whole surfaces at each true \(C\) and assign each unary row to just one, as before. For each fixed pair of distinct such surfaces, their intersection has bounded curve degree and no surface. At only \(O_D(1)\) values of the old score \(G\) can their geometric native fibres share an entire curve: each such curve must be a component of this intersection on which \(G\) is constant. Delete source rows with these exact \(G\)'s for *any* pair, together with the \(O_D(J)\) exceptional/native-singular fibre scores for individual surfaces. At each fixed \(C,G\ne0,C\), two actual prescribed nonzero binary scores have \(L\) lifts, so this costs \(O_D(LJ^2)\) unary rows per \(C\). Compared even to the paired final weight it is negligible: \(\sum_C m_C O_D(LJ^2)\ll Ln^4 J^2=o(T/(k^2Q))\). Zero scores were already paid by the original ledger. This step is on **exact** integer \(G\), not on a mod-\(p\) exceptional score union of size \(J^2\).

For true source \(E\), form the rational map on the irreducible chord product at its *exact* score \(G\),
\[
 \Phi_E: E_G\times E_{G-C}\dashrightarrow\mathbb G_a\times\mathbb G_m,\qquad
                          F\longmapsto (H^*_E(F),\mathcal A_E(F)).
\]
The actual target \(F\) need not have this exact score; **only** \(G(F)\equiv G(E)\bmod p\) will be required. It is the geometric curve on this exact fibre, not the target point, which is reduced. For target label \(i\), use all geometric components of the native fibre on \(S_i\), and their image closures \(\mathcal D_{E,i}\) on the literal live chart. Retain the chart where both functions are nonconstant on each participating component, as justified below.

If the ambient image has dimension one, all these nonconstant images are the same irreducible curve. If the ambient map is dominant, form a graph on the labels: \(i,j\) are adjacent if their two lists share a geometric image curve (include self-neighbours). This graph has **bounded degree**. For any such image \(D_*\), substitute its bounded-degree equation into \(\Phi_E\); the result cuts a proper divisor of bounded degree on the ambient chord product as the image is dominant. Hence only boundedly many distinct physical component curves can have that image. The preceding exact deletion made the physical fibre component sets of distinct carriers disjoint. Each label has boundedly many components. This proves the graph bound even when different components or different labels have truly identical images; we never assumed all images distinct. A zero-dimensional ambient image has no retained pair after the nonconstancy condition.

All data here have degrees bounded and logarithmic heights \(O_D(\log M)\). Indeed each retained carrier has bounded degree and polynomial height from the [whole raw recovery](https://github.com/Su-long-ai/math/blob/b2871b67430f9301b93fc36982ae810568840611/notes/support-whole-raw-surface-native-fold.md); exact \(E,G,C\) have this height too. For clarity, standard bounded-complexity elimination used here only needs the following elementary specialization consequence. For fixed \(E,i\) the decompositions, components' images, open charts, coordinate degrees and nonconstant axes specialize as used away from primes dividing a nonzero integer of logarithmic size \(O_D(\log M)\). For a non-neighbour pair \(i,j\), away from such a (possibly different) integer the reduced two lists have no common curve. To see the height assertion, work on one of finitely many leading-coefficient charts, take bounded-degree source/image equations, clear denominators, and keep nonzero pivot minors and the nonzero Noether irreducibility forms for the geometric factors. Degrees and the number of determinants in elimination/factorization are bounded for fixed initial degree: elimination matrices have bounded size; coefficients of the normalized absolute factors have bounded extension degree and height \(O_D(\log M)\) by factor height bounds. Factor identities, inverse inclusions on each live chart (saturate by the denominators), nonzero pivots, and the chosen nonconstant degrees can be preserved by excluding numerators/denominators of these boundedly many minors. For two lists of plane image curves with no common component, keep a nonzero coprimality resultant coefficient after a bounded coordinate choice. Take norms to \(\mathbb Q\) of the nonzero obstruction coefficients (one pair's composite field still has bounded degree). This proves the asserted bound on the *individual* exceptional integer. We do not form a product over \(J^2\) and require it small at one prime. One may fix a reduction place per \(p\) on the algebraic closure; equal components remain equal, and all specializations of interest are geometric, not necessarily individually rational.

### 2. Choosing actual common primes and keeping the same upper

Choose terminal primes randomly among the admissible next primes of the [original refit](https://github.com/Su-long-ai/math/blob/f7318a9f8334ec9771bf8a7f0186550d55009725/checkpoints/original-unconditional-growing-mixed-alternate-upper.md); there are at least a fixed positive proportion at every stage. Specifically, at each step apply Markov at twice the average discard cost for all the current mothers and their genuine outer weights. This only changes the negligible totals by a constant, and keeps the cap \(B^k m_i/Q^2\) and positive original unary incidence as before. One common next prime is used for all mothers. For a *fixed* nonzero exceptional integer \(\Delta\) above, conditional on this whole past, the chance \(p\mid\Delta\) is \(O_D(\log M/P)\). Hence
\[
 \mathbb E\prod_{p\mid Q,\ p\mid\Delta}p \ \le\
                 (1+O_D(\log M))^k.
 \tag{2}
\]
This moment, rather than a union bound multiplied by \(J\), handles the near-diagonal across different surfaces. Products \(Q\) of different bank outcomes differ from \(P^k\) by at most \(2^k\), absorbed explicitly. Apply (2) only to inputs fixed **before** this terminal refit, replacing adaptively retained weights by the initial positive weights for upper bounds.

Discard the whole target-carrier \(i\) for source \(E\) if any terminal prime fails its individual specialization guards. With source fixed, one target label in the matched old bin has \(\le(c_DB)^k m_i/Q\) mass by its genuine cap and its \(O_D(p)\) possibilities per local curve. Thus the expected cost summed over initial \(E,i\) is \(\ll (c_DB)^k kT\log M/(PQ)=o(W)\). If a characteristic-zero component has a constant axis, either a guard just failed or its corresponding reduction has that same constant axis. At an ordinary prime the exceptional source states for any target component are bounded, by the target-pole comparison and the genuine \(F_1,F_2\) argument in the [pooled note](https://github.com/Su-long-ai/math/blob/eca5b278cde2adc5b846a1dcdb332e66af715156/notes/original-unconditioned-pooled-surface-phase.md). Their coupled cost is \(o(W)\) by the **source** caps. The same reasoning discards components whose literal map is generically undefined on a chosen chart: an alternate denominator identically zero would make one nonconstant target gap coordinate constant, and the old zero divisors are excluded by the genuine nonconstant ratio. A truly constant ambient image gives no remaining positive stock for this reason. This is not an unpriced exceptional-source hypothesis.

A deletion depending on the pair \((E,i)\), but not on the target row inside \(i\), still permits the **original upper**: in each source-carrier/target-carrier block multiply that block's folded source vector by its source-row restriction *before folding*. The resulting vector is dominated in absolute norm by the original cap and bin mass. The old \(\ell^2\)-triangle estimate over all carrier pairs used only those majorants, not common input vectors for different target labels. The older repeated-root deletions are the separate absolute integer error \(Ln^5\). No phase chosen below depends on \(i\).

### 3. Inactive frequency leakage is small without paying \(J\) per prime

Let \(\mu_{E,i}\) be the true joint-output mass of target carrier \(i\), \(\nu_E=\sum_i\mu_{E,i}/m_C\), and give the source \(E\) normalized outer weight \(w(E)m_C/T\) (sum \(\le1\)). Write \(\mathbb E_E\) for this subprobability integral. After the small deletions,
\[
 \mathbb E_E\|\widehat\nu_E\|_2^2 \ \ge\
     {(W/T)^2\over c_D^kJQ}\ \gg\ {1\over \mathscr L JQ^3},
 \qquad
 \mathbb E_E\|\widehat\nu_E\|_4^4 \ \le\ {\mathscr L\over Q^6}.
 \tag{3}
\]
The support and the fourth moment with the individual \(m_i\)'s are precisely those of the preceding note. All sums here are nonnegative in the *state* domain.

Fix one prime \(p\) and one of the two coordinates there. Let \(\Pi\) average that state coordinate uniformly; in frequency it keeps exactly the terms principal on that coordinate. In the dimension-one ambient case every target label is on one reduced curve there, so \(\|\Pi\nu_E\|_2^2\le O_D(1/p)\|\nu_E\|_2^2\) by bounded fibres of the *other* coordinate. In the dominant case expand the projection norm in carrier pairs. For neighbours, Cauchy and their bounded degree give
\[
 \sum_{i\sim j}\langle\Pi\mu_{E,i},\Pi\mu_{E,j}\rangle
    \le O_D(1/p)\sum_i\|\mu_{E,i}\|_2^2
    \le O_D(1/p)\|\sum_i\mu_{E,i}\|_2^2 .
\]
Indeed each separate target label has bounded opposite-coordinate fibres at \(p\), even when *different* characteristic-zero components are chosen at the different primes. This is why no single char-zero component vector is incorrectly attached to an entire target row.

For non-neighbours let \(\Delta_{E,ij}\) be their coprimality certificate. At every \(q\ne p\) there are \(O_D(1)\) pairs of raw target states with equal outputs, except at \(q\mid\Delta_{E,ij}\) where there are \(O_D(q)\); this is Bézout or the individual bounded-fibre bound, respectively. At the erased \(p\), agreement on the remaining coordinate gives \(O_D(p)\) raw pairs, and uniform averaging contributes \(1/p\) or \(1/(p-1)\). After tensoring, the cross inner product is therefore
\[
 \ll {(c_DB)^{2k}m_i m_j\over Q^4}
             \prod_{q\mid Q,\ q\mid\Delta_{E,ij}}q .
\]
This dominates the actual unequal-label masses, not just a fake ambient probability. Sum after dividing by \(m_C^2\) in the original outer normalization: \(\sum_{ij}m_i m_j/m_C^2\le1\). Equations (2) and (3) show that the **expected total** non-neighbour projection leakage over all \(2k\) tested coordinates is \(\ll\mathscr L Q^{-4}\), negligible compared with the lower \((\mathscr L JQ^3)^{-1}\) since \(3a_0<b\) with a fixed margin. The neighbour leakage is at most \(O_D(k/P)\) of the actual overall second moment. By Markov take a common bank with both this small non-neighbour total and the small deletion cost of §2; the deterministic refit already supplied the baseline before those deletions. Commuting frequency projections and the union bound now retain a fixed fraction of the **pooled** second moment on frequencies fully active in both coordinates.

Finally interpolate the pooled absolute first moment with (3), jointly over true sources and the dual group, restricting to fully active frequencies. This gives \(\mathbb E_\omega 1_{\rm full}\mathbb E_E|\widehat\nu_E|\gg 1/(\mathscr L J^{3/2}Q^{3/2})\). Fixing one such frequency and undoing the normalization proves (1). This is on the same original weights and the same physical \(H^*,\mathcal A\), not on independent output labels. The [true finite Fourier audit](https://github.com/Su-long-ai/math/blob/646c2fbeaabb86f8eb8eec33de8e2c5f9e4f1b19/experiments/check_original_pooled_curve_phase.js) checks the exact mixed-energy and averaging identities, not the asymptotic existence of excessive data. The global original count, and a **larger-than-natural** lower, remain unproved.
