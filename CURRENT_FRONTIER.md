# Current Frontier — 2026-12-15

This file is the current index. **One research target is active; the global proof remains open.**

## Closed research dependency

For every fixed $f\in\mathbb Z[X]$ of degree three, $\varepsilon>0$,
real $M\ge1$ and $A\subseteq[1,M]\cap\mathbb Z$,
$T_8(A)\ll_{f,\varepsilon} M^\varepsilon |A|^5$.

The accepted upstream proof belongs to @canmeng-fu. The exact public
filtered cut also checks locally, but its own upstream ID was inactive
and has no separate acceptance. See the
[short proof](notes/original-cubic-upstream-exact.md),
[Lean declarations](experiments/cubic_upstream/Exact.lean), and
[verified replay](checkpoints/original-cubic-upstream-exact.md).
The independent geometric and elementary routes remain research assets.

## Active successor — OPEN

[L-goldbach-polylog-friable-dyadic-additive-energy](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy).
Bound the additive energy of the even smooth integers in the dyadic
interval, with the lead exponent strictly below $3/4$.

The official task was registered, ready and unresolved with zero
active claims and zero pending verifications at the audit. Among the
genuinely open tasks screened, this one best matches our exact
integer-collision and energy tools without requiring a new estimate
about pairs of primes over the full minor arcs. It still requires a
new arithmetic estimate about smooth numbers; our cubic moment is
not an input that already implies it.

[Many primitive gaps with both roots large and primes in a located band](notes/polylog-friable-energy-marked-primitive-rows.md#4-sharpening-located-primes-both-roots-large-and-no-short-marked-gaps): if S01 fails, one true gap has at least `T^(31/480−ε)` ordinary coprime squarefree representations, and at least `T^(1/220−ε)` distinct gaps each have `T^(19/480−ε)` representations. Both roots are large, each gap exceeds `T^(31/160−ε)` and has at least `floor(log T/(20 log log T))` prime divisors above `(log T)^(17/16)` from the smoothness palette. The complementary upper at these scales remains open.

[One extremal equality law at every private mark order](notes/polylog-friable-energy-variational-marks.md) (17 December, 11:11 UTC): a possible obstruction now forces **individual** nonzero-gap comparisons with all four roots coprime to the mark. The same weighted law has high factorial moments of its genuine unit-prime count up to a fixed multiple of \(\log X/\log\log X\). The first-order necessary exponent approaches \(5/8\); the independent weighted tail bound is open.

[True-source CRT transversality, strict tilted lift and cofactor Gram](notes/polylog-friable-energy-crt-transversality.md) retains a subpower fraction of real equality/marked-gap mass with genuine polynomial unit conditions, controls three-dimensional joint-orbit box discrepancy and signed Laurent marks, and reads the unique true short cofactor from a unit Ramanujan bank. The exact global prefix Gram pays its nonzero off-source part and isolates a surviving physical rank term from true label multiplicities. The strict tilted pair-trace pays the extra exact algebraic exceptions; the main bound remains open. [Exact finite CRT regression](https://github.com/Su-long-ai/math/actions/runs/49859825718) passed.

[Native marked address reuse and genuine diffuse-row supply](notes/polylog-friable-energy-crt-transversality.md#10-relative-absolute-dilation-bound-with-a-native-mark-kept-on-the-physical-diagonal): the original label on a true nonzero gap survives the physical diagonal, so all large overlapping labels and the entire low-spread native color sector pay relatively. A near-extremizer then forces diffuse actual same-color bundles and a signed primitive angular moment on near-full native labels, without dropping their weights. The exact twisted full-angle coupling still lacks an independent upper for the coherent diagonal/true-label rank (and cannot substitute a random subpower divisor). The main theorem is open.

[Pinned Lean reduction to large coprime midpoint rows](notes/polylog-friable-energy-lean-midpoint.md) (17 December, 10:55 UTC): the only analytic input in this alternative criterion is \(r^{1/3}R_{X,W}(r)\ll X^{31/75}\) for \(X^{31/50}\le r\le2X\) and \(W=1+\lfloor X^{999/1000}\rfloor\). Relative width, capped gcd weights and short-stock divisor spacing pay all smaller heights. The full project builds locally and the expanded 29-declaration axiom audit passes. **The large-height estimate is open.**

[Joint rather than separate Smith bounds](notes/polylog-friable-energy-relative-smith.md#4-a-joint-bound-for-the-capped-volume) (17 December, 10:39 UTC): lifting the earlier inputs at mixed prime-power precisions bounds the **whole** capped large-prime log volume by \(O((\log h)^{3/2})\) for trade cutoff equal to the degree. A separate finite argument includes all primes at a polynomial-logarithmic cap with longer trades. Neither controls the excess above its cap or supplies a short reverse lift.

[Pinned Lean reduction to high-multiplicity primitive gaps](notes/polylog-friable-energy-lean-primitive-tail.md) (17 December, 10:12 UTC): exact finite gcd division and weighted dilation, a subpower Rankin mass bound and removal of low ordinary multiplicities reduce the **literal S01 statement** to one weighted primitive tail estimate. The whole project builds locally and ten declarations pass the transitive axiom audit. The remaining estimate is an explicit hypothesis, not a proof of S01.

[Relative Smith factors on one progression-normalized row](notes/polylog-friable-energy-relative-smith.md) (17 December, 09:52 UTC): a single large substock gives a simultaneous large-prime product bound \(\log g_{s,>}\ll\log(2T_s)/s\) for the \(s\)-th invariant factor from the top of the short product-trade quotient. At the original cutoff this is \(o(\log h)\) for \(s\ge(\log h)^{1/2+\eta}\). The top factors, small primes and sizes of the integer corrections are still uncontrolled, so the reverse relation and S01 remain open.

[Short integral brackets beyond polynomial slot counts](notes/polylog-friable-energy-bracket-lattice.md) (17 December, 09:24 UTC): charge deleted masks by their exact rank inside the bracket space and compute its integer covolume. A near-full set of independent vectors has log coefficient height \(\le\sqrt{k}\log\log h\) and exact high-order vanishing on the hypothetical private row, even when \(k\) is a small fixed power of \(h\). The argument still does not force a nonzero specified coordinate or exclude the row.

[Full-stock product chirps and polynomial sampling](notes/polylog-friable-energy-product-chirp.md) (17 December, 08:52 UTC): retaining the product \(zw\) of the second root pair gives a **single-angle** centered RMS \(\le T^{o(1)}N^2\) for the original energy, with no disjointness assumptions. For each fixed \(k\), a family of separated quadratic phases has centered \(2k\)-th moment at most \(T^{o(1)}N^{4k}\). The polynomial sampling transfer gives sharp sufficiently high uncentered moments on that same family, but not at the order needed to bound the mean. S01 remains open.

[Polynomial minor arcs and sharp high moments](notes/polylog-friable-energy-polynomial-restriction.md) (17 December, 08:38 UTC): bounded multiplicative twists now work for **any fixed list of positive powers**. The [simultaneous product estimate](notes/polylog-friable-energy-product-monomials.md) treats arbitrary composite and overlapping conductors by correcting a putative additive graph one prime power at a time. For the unrestricted signed quadratic transform the large-order exponent is \(4p/3-4\); both angles have resolution \(X^{-2}\). This controls very high peaks but not a large nearly constant signed mean. The fourth-moment problem remains open.

[Paired quadratic phases on the entire trace](notes/polylog-friable-energy-signed-chirp.md) (17 December, 08:05 UTC): the signed transform now retains the ordinary divisor of the literal root gap without a moving window. Its nonzero-frequency RMS is at most \(T^{.483+o(1)}\) on the medium band; an alternative with all smooth labels has RMS \(T^{.744+o(1)}\) after one short modulus average. For the unrestricted energy \(E\) itself, the centered RMS is at most \(T^{o(1)}N\sqrt E\). The mean, not the false terms, still needs an independent upper. Separately, [inverse-address and reciprocal bilinear estimates](notes/polylog-friable-energy-inverse-address-bilinear.md) give a primitive composite-modulus supplier and a .0265 power gain for a factored score sum in an independent average.

[Reduced rational shells and the actual child scale](notes/polylog-friable-energy-rational-shells.md) (17 December, 01:16 UTC): at the original cutoff the sharp moment thresholds drop to \(2+4/(3c)\) for multiplicative twists and \(2+8/(3c)\) for arbitrary weights. A second monic quadratic in the fixed roots removes the singular-root loss in a simultaneous sum/product count; the six-term estimate extends to \(D\le X^{1+3c}\). Both the parent and the actual shorter cofactor must sit at maximal denominator powers on a bottom-level macro incidence. Separately, [a finite-difference angular filter](notes/polylog-friable-energy-binomial-filter.md) now permits order proportional to the auxiliary exponent even on a fixed bank, with an exactly normalized binomial-tail estimate. Neither result closes the fourth-moment or relative-lift gap.

[Sharp high moments and a real minor-arc estimate](notes/polylog-friable-energy-high-restriction.md) (17 December, 00:48 UTC): for each fixed \(B>1\), the **actual** smooth sum at \(y\le C(\log X)^B\), even with any bounded multiplicative twist, saves a fixed power of \(\min_{q\ge1}(q+X\|q\theta\|)\) up to \(X^{o(1)}\). This gives the sharp exponent for all sufficiently high moments and a high-order restriction theorem for arbitrary weights. At \(B=3/2\) interpolation would need the sharp moment below \(22/3\), not the large order proved here. The fourth-moment problem stays open. The [average-address estimate](notes/polylog-friable-energy-average-ap-supplier.md) also now covers a primitive smooth ratio rather than only one root.

[One level at every macro scale](notes/polylog-friable-energy-macro-fibre-gram.md) (17 December, 00:33 UTC): a positive weighted Gram bound **excludes a fixed strip at the highest Fourier amplitudes**. Every remaining excess would require weighted genuine nonzero differences divisible by smooth labels at each fixed scale \(\tau<3(\alpha-2/3)\), on the same squarefree profile. Near the lower amplitude endpoint it also supplies a primitive near-diagonal difference row with a strict smooth label and a multiplicity gain. The necessary weighted gap upper is open. Separately, [average unit AP suppliers](notes/polylog-friable-energy-average-ap-supplier.md) remove bad one-address moduli at native, ordinary and joint resolutions from the medium trace relative to its strict-energy envelope.

[A real prime-fibre core with the actual cofactor amplitude](notes/polylog-friable-energy-prime-fibre-core.md) (17 December, 00:14 UTC): any energy excess would force many distinct prime directions **at every point** of a large single amplitude level. Each active direction has a large clique of real shifts with a common shorter cofactor value and positive phase alignment. The admissible exponents now satisfy joint bounds from dilation, Parseval and nonrepeating paths. An unequal-alphabet model demonstrates why high-support projections alone are insufficient; exclusion of the genuine core is open.

[Private midpoint extraction and one universal integer test](notes/polylog-friable-energy-midpoint-filter.md) (16 December, 23:53 UTC): a hypothetical excess forces a **near-midpoint** genuine squarefree private row with multiplicity at least \(h^{1/12-5\epsilon/3-o(1)}\). A single explicit even polynomial replaces the growing family of half-window tests and removes the exponential-in-\(k\) loss. Its projected row also supplies its own low-degree approximation; a relative lower bound for a short matching lift is still missing.

[A prescribed nonzero coordinate](notes/polylog-friable-energy-designated-coordinate.md) (16 December, 23:38 UTC): fixing the bank first, any bounded number of arbitrary modular rows now admits an exponentially short lift with the common **constant** coordinate nonzero and an explicit absolute lower bound. This does not yet give the necessary relative lower bound in the growing angular window. On a different branch, [adaptive fresh poles](notes/polylog-friable-energy-fresh-pole-rank.md) certify rank up to \((\log T)^{20}\) on a single fixed product fibre of a hypothetical large actual menu near the top of the medium band.

[Short common weighted feature lifts](notes/polylog-friable-energy-common-feature-lift.md) (16 December, 23:24 UTC): a selected-prime pivot count now gives **nonzero matching feature images** with a height saving of order \(k/\sqrt{\log h}\) in the exponent, simultaneously for every digit of the needed reciprocal residues. The resulting image span grows at least as \(\sqrt{\log h}\). A separate sign-polynomial argument forces the constant coordinate to be relatively tiny; proving that some lift escapes this restriction remains open. [Private quotient collisions](notes/polylog-friable-energy-private-quotient-collisions.md) now also force large pole mass simultaneously for arbitrary polynomial moments on the feasible medium menu band.

[Nonzero endpoint jet trades](notes/polylog-friable-energy-endpoint-jet-trades.md) (16 December, 23:09 UTC): on a single exact product fibre, balanced differences with coefficients \(0,\pm1\) reach prescribed linear orders of vanishing at both endpoints and can also cancel the top degrees. A positive proportion of the full dimension survives. The [private ordinary quotient count](notes/polylog-friable-energy-private-quotient-collisions.md) also gives a nonzero reciprocal moment in a short multiplicative collision on a large true score menu. The high-order construction still has a large total number of terms; no height contradiction yet.

[One scalar and two signs](notes/polylog-friable-energy-scalar-window.md) (16 December, 23:00 UTC): the shifted window now uses only polynomially many digit slices and congruences, even when the prime alphabet grows. An alternative single-clump test needs just \(r\) scalar congruences and has a nonzero rational selector. The height gap persists, and an explicit dual polynomial phase shows why exact rank or first-digit dispersion is not sufficient.

[One-window signed interpolation](notes/polylog-friable-energy-radial-interpolation.md) (16 December, 22:48 UTC): the large-row contradiction now needs only a nonzero layer sum, not one prescribed mask coefficient. The exact mixed moments can use just the prime records and the layer; a double Taylor expansion cancels the full power of the real gap. A sufficiently short signed rule remains missing, with obstructions from affine lines and modular clocks.

[Two-sided incidence operator and harmonic levels](notes/polylog-friable-energy-scope-normalization.md) (16 December, 22:30 UTC): both scopes and their complements admit simultaneous normalization by the smaller side on two close-profile real clumps. This gives a power saving in the sum of local coupling depths as a real quadratic form for every low harmonic level. It does not give a common short integral lift or control modular reductions of rational subspaces.

[Whole signed rough-ray shell](notes/polylog-friable-energy-rough-ray-shell.md) (16 December, 22:21 UTC): without any energy hypothesis the nonzero smooth-gated difference square of the full signed score set is \(\lesssim T\) when both thresholds are at least \(T^{3/4}\). This includes unequal smooth-part bands; a true rough quotient is essential. The mixed correlation against smooth roots still needs a primitive envelope, and this is not the missing one-score trace.

[Short product trades and moment rank](notes/polylog-friable-energy-profile-moment-rank.md) (16 December, 22:15 UTC): signed trades preserving the exact prime profiles span all but at most \(s-1\) polynomial moment directions through degree \(d\), with \(s\) just above a power of \(\log h\) of exponent \(3/8\) for one role or \(7/16\) for both near the critical row size. The bulk Smith factors admit prime-power and simultaneous large-prime constraints. A short relation in the **reverse** direction, killing moments with small nonzero profile, remains missing.

[Assignment determinant and common-residue rank test](notes/polylog-friable-energy-assignment-determinant.md) (16 December, 21:52 UTC): the prime cost is a minimum over whole permutations, not independent row clearances. Exact degree-depth divisibility even holds for bases not individually congruent to one, provided their products have constant residue on the chosen masks. A nonsingular cheap design from a large true row remains missing; simple presence / absence and full bilinear cubes have obstruction theorems.

[Two-cap height obstruction](notes/polylog-friable-energy-filtered-bracket-lifts.md) (16 December, 21:20 UTC): even if all central coefficients are arbitrarily large and carry no divisibility, a nonzero anchor needs a large coefficient on the two outer caps alone. A falling-factorial filter and a highest-shell identity recover the nonzero coefficient despite the change of chart. The needed small cap lift remains open.

[Smaller regular samples and true marker obstruction](notes/polylog-friable-energy-regular-marker-sampling.md) (16 December, 21:00 UTC): the simultaneous height obstruction needs only \(k\asymp(\log h)^\alpha\) for any \(\alpha>1/2\). Other genuine two-clump samples, satisfying the same sign regularity, force every hard-deletion trade to vanish at the desired anchor even over the reals. Small integral lifts with a prescribed nonzero coordinate remain open.

[Full residue-tree bound](notes/polylog-friable-energy-bracket-residue-tree.md) (16 December, 20:40 UTC): every residue branch at one prime now contributes simultaneously to the coefficient valuation, not only the branches on an ordered path. Integral noncrossing matching straightening works even at small primes. The stronger matching coefficients depend on the prime-specific ordering, so no global height contradiction is asserted.

[Nested prime layers on a bracket jet](notes/polylog-friable-energy-bracket-profile-path.md) (16 December, 20:29 UTC): a single exchange pays the discrepancies of every crossed level in an ordered valuation profile. This gives simultaneous opposite-shore and prime-power coefficient divisibility, with an analogue for real gaps. It neither produces a nonzero coefficient at a prescribed cut nor rules out the large row.

[Fixed-depth exponential rectangles](notes/polylog-friable-energy-rectangular-log-determinant.md) (16 December, 20:11 UTC): for every fixed positive integer \(A\), at depth \(36(A+1)\) no unit-affine interval of length \(h^A\) contains \(12(A+1)\) true addresses. This supersedes the lcm-dependent local exclusion below. The result does not require smoothness and is not by itself global concentration.

[Centered Gram and ordinary score lattices](notes/polylog-friable-energy-centered-score-lattice.md) (16 December, 19:55 UTC): centering the quadratic Gram first removes a spurious diagonal power. A rank split, including short vectors with zero entries, bounds the smooth-root/score difference correlation by \(X^{o(1)}K^{5/6}T^{.9791}\) when \(.75\le\nu\le.754\). The bare envelope \(K\) and the actual signed trace remain open.

[Scalar logarithmic lift and automatic nonvanishing](notes/polylog-friable-energy-scalar-log-lift.md) (16 December, 19:44 UTC): at depth \(R\asymp\sqrt{\log h}\) chosen above the private-row lcm budget, no interval of length \(h^{1/8}\) contains \(3R\) true addresses after any invertible affine change modulo \(h^R\). The two reciprocal poles and a factorial interpolation argument certify a nonzero determinant. The ambient modulus is much larger than \(h\); a concentration argument is still missing.

[Collective CRT overlap and smaller smooth gates](notes/polylog-friable-energy-shifted-shells.md) (16 December, 19:24 UTC): in any interval of length \(J\), two numbers separated by a fixed nonzero shift and each carrying a smooth divisor at least \(D\) give at most \(X^{o(1)}(J^{1/3}+J/D)\) pairs. Averaging with the actual common-divisor record now permits a root gate as small as \(T^{.27}\) in the signed score window. The genuine paired upper remains open.

[Two-spoke reciprocal recovery](notes/polylog-friable-energy-reciprocal-stars.md) (16 December, 19:13 UTC): the nontrivial fourth reciprocal moment on any polynomial-height stock of size \(N\) is at most \(X^{o(1)}N^{3/2}\), down from \(N^{8/5}\); the sixth-order error drops to \(X^{o(1)}N^{13/5}\). This applies to genuine sum-row ratios, not untransformed root energy.

[Smooth-shell signed bands](notes/polylog-friable-energy-smooth-shell-window.md) (16 December, 18:46 UTC): the ordinary quotient trace survives **every** frequency band of width \(T^{-.055}\) after a genuine square-root smooth-divisor gate on the root difference. An absolute false-term bound removes the auxiliary averaging prime; the gate is an exact Möbius sum of root squares. The signed paired upper remains open.

[Arbitrary-depth reciprocal lift](notes/polylog-friable-energy-reciprocal-plane.md) (16 December, 18:34 UTC): every genuine primitive sum row has an integral reciprocal approximation modulo \(h^R\) in a family with only \(d+2\) parameters for \(d\) independent prime-profile differences. The resulting symbolic-jet and determinant restrictions have no discarded subsets. Nonvanishing at a sufficiently rich true row is still missing.

[Adaptive native packets](notes/polylog-friable-energy-adaptive-native-packets.md) (16 December, 18:22 UTC): on every actual diffuse CRT row, conditional entropy and pruning give short additive frequency sets with a power gain in their volume. Even deep prime-power digits admit genuine characters; on the top squarefree bank one gets actual small divisors. The coherent diagonal remains unbounded by this signed side estimate.

[Exact prime-profile pins](notes/polylog-friable-energy-exact-profile-pins.md) (16 December, 18:12 UTC): at \(k\asymp(\log T)^\alpha\) with \(\alpha>7/2\), a variable interpolation budget now reaches all distinct actual products, not just an initial interval of powers. The resulting high-order vanishing holds within every genuine profile of each short vector; a dimension count alone still gives no contradiction.

[Smooth-cell and signed-score checkpoint](checkpoints/polylog-friable-energy-2026-12-16-mixed-cell-ap.md) (16 December): the [absolute dilation Gram](notes/polylog-friable-energy-absolute-dilation-gram.md) pays the whole separated rational receiver relative to the strict envelope. The [mixed-cell estimate](notes/polylog-friable-energy-mixed-cell-ap.md) passes the square-root AP crossover, and the [repeated-prefix estimate](notes/polylog-friable-energy-prefix-plucker-average.md) saves at the endpoint \(s=15/16\). [Reciprocal entropy](notes/polylog-friable-energy-reciprocal-entropy.md) and [adaptive Mellin samples](notes/polylog-friable-energy-hybrid-reciprocal-window.md) control one genuine score shore, not its pairing with the root differences. These are partial results; the main bound is open.

[Current resume checkpoint](checkpoints/polylog-friable-energy-2026-12-15-native-moments.md) (07:37 UTC, 16 December): asymmetric same-axis strict/owner envelope and a small cross-label sector. Macromark transport no longer needs projected comparisons in the aligned chart, but actual low-overlap aligned input supply remains unpaid.

[High-overlap product-pair and lattice inverse](notes/polylog-friable-energy-overlap-lattice.md): the genuine weighted sector at (J\gtrsim T) and additional retained-score slices are paid without any tagged-neighbor assumption. [Rough-shape transports](notes/polylog-friable-energy-rough-shape-transports.md) give separate actual fixed-cofactor and short-mismatch sectors.

[Strict macro promotion](notes/polylog-friable-energy-strict-macromark.md): same-source score labels survive the true factorized comparisons, diagonal traces pay in the one-label parameters, and outside-score divisor availability pays. No rich input-class supply is asserted. [Synthetic weighted tail](notes/polylog-friable-energy-synthetic-tagged-mass.md) separates absolute and relative bars.

The [full native unit-core comparison](notes/polylog-friable-energy-strict-macromark.md#8-the-genuine-cross-axis-sector-from-the-full-native-unit-core) now pays a larger genuine crossed-label sector across all normalized row degrees, including rough cores with larger owner products. It remains relative to the strict single-score envelope, not a closed induction on all old marks.

The [rich crossed-address receiver](notes/polylog-friable-energy-strict-macromark.md#9-a-genuinely-rich-crossed-address-can-promote-itself) now pays a genuine larger-label sector by creating a same-axis strict label plus a real owner inside each already-rich normalized address. It does not manufacture that richness on the surviving sparse address rows.

The [small-owner full profile bound](notes/polylog-friable-energy-strict-macromark.md#10-small-owners-the-absolute-low-address-budget-closes-the-split) now pays low genuine address rows absolutely and the surviving rich rows relatively, covering another crossed-label domain without an address-degree hypothesis. The [genuine integer lattice shadow](notes/polylog-friable-energy-crossed-lattice-shadow.md) calibrates the bare AP/product baseline, not the fully friable bound.

The [restricted true-label trace](notes/polylog-friable-energy-restricted-label-trace.md) handles weights .334 above the unrestricted trace crossover on actual sparse label families, including large repeated-power content, appreciable lower-cutoff content, or fixed thin top-prime palettes. Short aliases keep the same actual label and need not have their full smooth score in that family. The unrestricted top-squarefree bank remains unpaid.

A [true marked-cycle supplier](notes/polylog-friable-energy-trace-marked-cycles.md) shows that a medium-bank failure of the higher pair trace produces genuine primitive 24-cycles whose labels contribute a fixed new prime mass against a whole half-path, not just against one neighboring label. The actual lcm is large, but the distinct edge congruences cannot be combined into one scalar reading without a new argument.

The [genuine rough ordinary factor](notes/polylog-friable-energy-trace-marked-cycles.md#on-the-low-rows-a-uniform-genuinely-rough-ordinary-carrier) is now forced on the same surviving medium trace edges: the short-quotient sectors and powerful/low-palette tails are paid, leaving a coprime valuation-one rough component of size (>T^{.02}). The bipartite cycle count preserves the original edge normalization, and the actual full low-union cycles are separately paid. No common ordinary residue across trace rows follows.

The [sharp actual score-menu count](notes/polylog-friable-energy-trace-marked-cycles.md#on-the-low-rows-a-uniform-genuinely-rough-ordinary-carrier) pays the top end of the medium band directly and jointly trims the small-prime plus powerful quotient part, forcing the stronger (q>T^{.24}), (j<T^{.091}) real two-factor decomposition on every remaining excess edge. The formal native-plus-ordinary-square residue has no physical wrap, but the complete signed trace still lacks the same-stock cancellation.



An [actual layered Mellin contour](notes/polylog-friable-energy-layered-mellin-short-ap.md) strengthens the genuine uniform smooth interval/AP cap over its whole polynomial index range above the square-root scale with a fixed margin. Both the product height and its Markov cost use the same factor length, and every layer pays its true bad-set width. This is not a whole-angle energy bound.

The [large paired real Mellin bound](notes/polylog-friable-energy-large-paired-mellin.md) transports those layers to a genuine two-root logarithmic sum or difference. Its normalized L² saves throughout the effective smaller-stock drift range below exponent 2/3 by a fixed margin, with precise split-height and near-cancellation rescalings. True equality-resolution frequencies are still outside this bound.








[Genuine tagged singleton and native owner transport](notes/polylog-friable-energy-tagged-singleton-transport.md): at the actual cutoff (p=23) every chart is a tagged singleton even in the full permitted stock, with strictly unit score labels alone. Two crossed proper comparisons on the same true class recover their full divisor history exactly.

[Literal physical score transport](notes/polylog-friable-energy-physical-row-transport.md): true same-row primitive replacements preserve selected CRT labels, and a joint owner/unit kernel removes the unmarked trace without removing any proper entry. The marked singleton-carrier tail is not paid.

[Actual residual score stars](notes/polylog-friable-energy-score-graph-stars.md): real common-neighbor inverse counts and smooth prefixes pay both-low bare source relative to the residual envelope. The one-sided degree-one branch is counted separately, not treated as having a fake neighbor.

[Real score singleton bounds](notes/polylog-friable-energy-score-singletons.md): all profiles paid for primary \(G\ge T^{.78}\) in the unit-tilted potential, native smooth quotient low rows paid, and real literal-cutoff erased-owner witnesses and compatible two-neighbor stars.

[Finite padded score window](notes/polylog-friable-energy-finite-score-window.md): a common positive primitive height cutoff with hard support and subpower buffer, a separate fast strict-unit variant, and a stronger low-private power bound from both enumeration orders.

[Primitive normalized scores](notes/polylog-friable-energy-primitive-score.md): exact true-max homogeneous kernel, a genuine non-PSD sharp-height counterexample, a finite bound on the very-high-primary sector for the unit-score tilt, and an invertible two-secondary-edge comparison on rich rows.

[Finite owner-pose tilt](notes/polylog-friable-energy-owner-tilt.md): the desired weighted cross first moment is exact with both physical diagonals retained. The low-private imbalanced sector is below the target by a separate binary powerful count. The exact full smooth singleton fixture rules out deleting the tilted comparator diagonal.

[True two-fresh-prime comparison](notes/polylog-friable-energy-bernoulli-second-variation.md): separates private source marks from repeated-pair output marks with an exact finite radial kernel. Real polylog-width AP sparsity and short residual shape maps are available; the relative repeated-gcd moment is still unpaid.

[Ordinary prime-power arch gate](notes/polylog-friable-energy-primepower-arch-gate.md): a true ordinary gap gate and deep unit probe give sub-target exact offeq RMS with no real window. The completed gate has a low-total-conductor Gauss tensor, not an upper on actual nonprincipal old characters.

[Protected real-window scalar](notes/polylog-friable-energy-windowed-moderate-retune.md): removes one mixed residue gate, uses genuine fixed-numerator smooth auxiliary probes with offeq RMS below target, and exactly notches the common-drift product resonance. The true literal zero still has no independent global upper.

[Compensated one-shore tangent](notes/polylog-friable-energy-compensated-tangent-gram.md): the highest old Fourier key reads only the next total-score digit; a genuinely deeper quadratic gate has an exact primitive average and an explicit coarse same-score floor for arbitrary joint restrictions. Its full weighted mark ledger is still above the target exponent.

[Different-score inverse and direct residuals, shifted cyclic cells, and genuine rank-two triples](notes/polylog-friable-energy-inverse-score-cyclic-rank.md): exact $X^{2/3+o(1)}$ off-equality noise, true smooth cyclic occupancy, and a sub-target bound for the repeated-short-triple sector. The signed global transfer and the singleton sector remain open.

[One natural scalar line](notes/polylog-friable-energy-scalar-mellin-line.md): a genuine untrimmed integer-time carrier has optimal off-equality squared noise for every fixed pure power and a bounded-degree polynomial family. The plus/mixed signs and completed Mellin geometry do not yet give a signed sparse upper. [All-four-odd carrier](notes/polylog-friable-energy-four-odd-carrier.md) is an independently exact algebraic alternative with an explicit local-to-large-phase alias barrier.

[Actual fourth cofactor and unpaid angular cells](notes/polylog-friable-energy-actual-fourth-cofactor-arcs.md): sharper full-modulus pivoting in the repeated-short-triple estimate, a literal $w$-divisibility projection, and an improved combined progression/rotation cap. This still lacks positive common-long-frame supply.

[Two rooted late-weight orientations](notes/polylog-friable-energy-rooted-late-sum.md): an exact crossed-sum realignment, with a signed square-root degree bound on balanced blocks, complements the existing difference graph. [Actual fourth cofactor §5](notes/polylog-friable-energy-actual-fourth-cofactor-arcs.md#5-pay-the-whole-same-w-frame-comparison-by-using-both-moving-roots) pays every same-$w$, same-long-frame cross-$q$ comparison by the true two-coordinate affine bound. Neither produces the missing source.

[Balanced rational planes](notes/polylog-friable-energy-balanced-plane-height.md) pay low-height private kernel planes, very high primitive rank-two planes, and genuine supporting or shallow rows. [Growing balanced reallocations](notes/polylog-friable-energy-growing-balanced-collisions.md) show that actual product matching at order near $\sqrt{\log T}$ must use giant mostly distinct-root balanced components; there is no exclusion of those components. [Literal top-prime norm obstruction](notes/polylog-friable-energy-top-prime-autocorrelation-obstruction.md) matches true integer autocorrelation, AP caps and even polynomial private top-bank factors, but not full smooth root cofactors or the extremal law.

[One-prime cutoff increments](notes/polylog-friable-energy-one-prime-increment.md): all terms with two marked roots or a squared newly added prime are paid by ordinary fourth-norm Hölder. A small signed gain on the exact unbalanced single-new-prime term would suffice via the cutoff recursion. A literal nonsmooth affine model even preserves a genuine $p$-insertion and actual maximizing height but not smaller-cutoff smooth closure.

[Literal short-pair gcd mixed receiver](notes/polylog-friable-energy-gcd-mixed-receiver.md): a true contemporaneous primitive donor pays the short-pair coprime and small-gcd comparison sectors. The honest cross-weight is the joint two-donor shared-prime fraction on the same physical gap; clean long pairs lift injectively, contaminated ones are untreated. Exact finite prefix and dyadic ledgers are separately reproduced.

[Two-axis dormant box potential](notes/polylog-friable-energy-dormant-box-potential.md): the new (p)-divisibility sits on an actually weighted gap, giving a real negative cutoff debit. Diagonal inflation is reduced to quantitatively unpaid authentic matching rows; a pure off-diagonal inequality is false.

[True Gram paths and rainbow cycles](notes/polylog-friable-energy-true-gram-paths.md): a joint extremal envelope, row-adaptive gcd trimming even on the same masked trace, and fixed-length private Perron paths with an exact multiplicatively twisted receiver. No transfer from the honest preserved PC source to a signed sparse upper.

[True affine squareclasses](notes/polylog-friable-energy-affine-squareclasses.md) pay each fixed mixed class at the product-diagonal scale and exclude the obvious elliptic orbit as a new large genuine source. [Native dilation and two-high-mark receivers](notes/polylog-friable-energy-dilation-alias-receivers.md) pay exact physical dilation aliases, leave only signed nonzero aliases on the same high-conductor term, and derive a second near-unwrapped two-mark chart. Neither closes the original energy target.

[Powered two-root reciprocal carrier](notes/polylog-friable-energy-powered-two-root-carrier.md) preserves the same positive inner gap square and the exact original zero term. All fixed rational noise moments now have near \(T^{1/3}\sqrt E\) norm, and one common retune pays RMS aliases on substantially smaller ordinary-prime banks. The signed upper on that protected term is still open.

**Proved partial bound:** $E^+(\mathcal S(X;(\log X)^{3/2}))\ll X^{1-\eta}$ for one fixed $\eta>0$, using Bourgain's arbitrary-modulus product estimate and true fourth-root markers. The requested exponent $3/4-\delta$ is still open. See the [current checkpoint](checkpoints/polylog-friable-energy-bourgain-fixed-power.md) and the [primitive reduction](checkpoints/polylog-friable-energy-primitive-envelope.md).

[Real arc reduction](notes/polylog-friable-energy-real-ramanujan-arcs.md): all ordinary \(q\le X^{5/12-\epsilon}\) at width \(X^{-1}\) are paid. A hyperbolic cutoff leaves \(q\asymp X^{7/12+\eta}\) with negligible real offsets, and can discard sufficiently small fixed-density sets of those moduli. A [positive covariance receiver](notes/polylog-friable-energy-positive-covariance.md) independently pays the large common-divisor and low-multiplicity parts of genuine filtered cofactor gaps. The remaining estimates are open.

[Reciprocal readings](notes/polylog-friable-energy-simultaneous-inverse.md) now include actual multi-prime boxes and a same-prime incidence saving. [Ordinary-prime dispersion](notes/polylog-friable-energy-inverse-prime-dispersion.md) pays simultaneous short inverse readings for the same real smooth pair, even with prime powers in its primitive denominator. Neither result establishes that excess additive energy supplies those readings. The [Vojta audit](notes/polylog-friable-energy-unit-geometry-audit.md) gives a conditional degree threshold and a complementary lower bound, not an unconditional shortcut.

The [fixed-cutoff moment estimate](notes/polylog-friable-energy-general-cutoff.md#5-sharp-native-height-margin-with-the-same-weighted-transfer) now retains the full external decay on its maximal proved native-height range. The [larger-cutoff arithmetic countermodel](notes/polylog-friable-energy-inverse-balanced-countermodel.md) shows why neither synchronized reciprocal separation nor genuine individual original-cutoff marks just below the principal benchmark can replace control of the full original root stock. The global estimate still needs a new weighted arithmetic input.

[Exact multiplicative transportation](notes/polylog-friable-energy-transport-max-cut.md) gives near-Sidon moments on fixed literal sums and gaps, positive palette receivers on the same true words, and stronger fixed-order moment estimates for full primitive rectangles. The [native long-mark receiver](notes/polylog-friable-energy-native-second-readings.md#5-on-very-long-original-marks-the-genuine-cofactor-row-is-unique) pays repeated short cofactor rows; a distinct-row supply is not proved. The larger-cutoff countermodel also works with four actual private short marks.

The [deep signed Gram](notes/polylog-friable-energy-deep-signed-gram.md) gives exact prime-power root-number differences, cancellation below half-depth tangent contact, and full-depth projective cancellation at the true universal origin. The [fixed-cutoff auxiliary receivers](notes/polylog-friable-energy-fixed-cutoff-receivers.md) also give diagonal-order fixed moments at height extremality, small prime-palette sector bounds and an actual short-mark reuse supplier below the paid long-mark threshold. No unrestricted arithmetic payoff is inferred.

For the completed linked covariance, the [joint translation gate](notes/polylog-friable-energy-joint-tangencies.md) shows rank two on the opposite smooth dual-contact components and cancels regular nonorigin primitive differences outside a proper twist set. This is not an estimate for the original coefficient-dependent weak weights.

The [true gap-pair inverse bound](notes/polylog-friable-energy-smooth-gap-pairs.md) proves a fixed power below \(T^{2/3}\) for nonzero pairs with a polynomial smooth divisor, using genuine CRT fibers and the prior fixed-power fourth moment. The [paired-shift supplier](notes/polylog-friable-energy-paired-shift-supplier.md) supplies nonzero same-gap data below the marked diagonal threshold, including a native-plus-ordinary common mark. The [mixed-depth Gram](notes/polylog-friable-energy-mixed-conductor.md) compares these native layers without pretending the descended root is a full-conductor unit. None of these results yields the required global weighted receiver.

The true gap-pair saving also gives a [uniform bound for each literal nonzero gap, fixed affine reading and short-cofactor algebraic curve](notes/polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts). The same physical pair has [two measurable local charts](notes/polylog-friable-energy-paired-shift-supplier.md#4-anti-origin-and-origin-for-a-true-same-gap-pair), with a nonnegative anti-origin and a delayed reading of its real pair difference. Three actual unit masks at a long native mixed conductor [preserve the exact zero shift and suppress the genuine macro replacement](notes/polylog-friable-energy-mixed-conductor.md#5-three-actual-unit-masks-at-deep-mixed-conductor). These are proven partial receivers and local signals, not a transfer of original excess to the required globally normalized comparison.

Feeding the actual smoothed gap-pair saving back through the complete second moment now [strictly amplifies the original unconditional direct fourth-moment exponent](notes/polylog-friable-energy-inverse-bootstrap.md), for the same external constants. The amplified bound is still short of the frozen \(3/4-\delta\) target.

The [weighted smooth-divisor inverse](notes/polylog-friable-energy-weighted-shift-inverse.md) now rules out near-saturation of genuine nonzero shifts of any fixed higher even moment, at all polynomial smooth divisor scales. A [primitive signed same-gap sideband](notes/polylog-friable-energy-paired-shift-supplier.md#6-synchronized-primitive-real-sidebands-without-pmid-h) can also be transferred to synchronized distinct, almost-coprime ordinary denominators and an exact short row between them. Neither gives the missing upper bound on the original unrestricted energy.

The [native-plus-ordinary character receiver](notes/polylog-friable-energy-native-ordinary-character-trace.md) retains the literal fourth cofactor and gives a principal term below the target at an explicit mixed scale. There is actual fixed-power cancellation in the associated primitive trace, but not the signed nonprincipal estimate of the required strength.

The [quadratic transport receiver](notes/polylog-friable-energy-same-gap-quadratic-transport.md) proves fixed-power true mixed-twist cancellation even with an actual reciprocal shift, and tracks the exact physical alias on which the quadratic phase disappears. The synchronized ordinary denominator fan contains polynomially many above-root-amplitude neighbors on the selected parity stock; no matching global upper is presently proved.

The affine-pair upper now saves below the **actual progression occupancy** for small fixed steps, and in aggregate for longer genuine smooth step banks. This also sharpens smooth kernel-plane counts at small projected index; it does not supply the missing long-gap correlation.

A [same-word Kloosterman chirp](notes/polylog-friable-energy-unmasked-kloosterman-sideband.md) supplies positive genuine nonzero shifted mass **without adaptive parity slicing**. The exact cubic Gram and a simpler shared-owner signed Gram expose the missing all-owner covariance rather than pricing it.

The [linked two-orientation square](notes/polylog-friable-energy-linked-squared-sideband.md) supplies a signed coefficient on the same true words after removing both fixed axes and its moving annihilator. Subtracting the actual frequency diagonal permits removal of \(o(\sqrt p)\) arbitrary adaptive affine lines; the whole centered norm remains at its usual scale. At even ordinary prime-power depth the complete primitive simple-lag coefficient cancels exactly, while incomplete shells require genuine Hensel-lift discrepancy and their slopes provably cannot all fit a short menu. Removing a paid set of rational-slope words strengthens the crossed slope ledger to near-injectivity across independent ordinary primes. On genuine private squarefree marks a separate single-frequency primitive completion now leaves the literal uncompensated replacement phase; a common short numerator handles two separate true replacements at subpower cost. None of the suppliers yet has a globally sufficient receiver. [Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49609499563/job/152774589904).


[Selection evidence](checkpoints/2026-12-15-upstream-selection.md) is
historical. No external claim or submission was made.

[Latest actual signed carriers](notes/polylog-friable-energy-ordinary-squarefree-source.md) remove the ordinary squares and all wild restrictions without changing the true score stock. A [single-prime interval carrier](notes/polylog-friable-energy-ordinary-prime-interval-source.md) restores the whole ordinary quotient interval, and a [real arch-window carrier](notes/polylog-friable-energy-ordinary-arch-window.md) decreases the prime scale further on the upper band. The [literal paired Mellin estimate](notes/polylog-friable-energy-layered-close-pairs.md) improves both the root's and factored score's near-window budgets. These are signed source and false-alias improvements, not a signed upper on the surviving true term. [Exact regressions](https://github.com/Su-long-ai/math/actions/runs/49849573523) cover the phase and arithmetic margins, not the analytic proofs.


The [mixed integer Mellin window](notes/polylog-friable-energy-ordinary-mixed-window.md) sharpens the positive score moment without a separate ordinary time average. It preserves the full marked excess on polynomial real windows at a single ordinary prime of size $T^{.26}$ (window $T^{.01}$) or $T^{.29}$ (window $T^{.10}$) throughout the medium band. A genuine signed local opposite-weight vector is still uncontracted, so this does not settle the true root/score interaction.


The independent [large-prefix pencil route](notes/polylog-friable-energy-large-prefix-pencils.md) pays all actual multiple-witness books above $s=893/936$. The [genuine dissociated cofactor reduction](notes/polylog-friable-energy-prefix-cofactor-dispersion.md) pays a concrete short relation menu on singleton books. Its [common-rational receiver](notes/polylog-friable-energy-prefix-common-arcs.md) uses actual reduced numerators with independent true short-factor palettes. The [root-weighted high multiplier](notes/polylog-friable-energy-prefix-high-multiplier.md) and [actual small gcd frames](notes/polylog-friable-energy-prefix-high-multiplier-nonunit.md) pay genuine signed high spectra, while the [rational filtering identity](notes/polylog-friable-energy-prefix-rational-filter.md) records a real positivity mechanism and its cost. Four low multipliers on the same ordinary core remain open. [Real prefix regression](https://github.com/Su-long-ai/math/actions/runs/49853985099) and [common arc regression](https://github.com/Su-long-ai/math/actions/runs/49855245597) passed; neither checks the target theorem.

## Read order

1. This file for the current selection and status.
2. [TASK_BOARD.md](TASK_BOARD.md) for the queue; [AGENT_TASK_POOL.md](AGENT_TASK_POOL.md)
   for the handoff rules.
3. [Proof notes](notes/original-cubic-upstream-exact.md) and
   [historical ledgers](HANDOFF.md) for reusable details, not current assignments.

A path missing from GitHub main is not a proof of openness. Check the
official task's exact statement and claim/verification state, then check
accepted equivalents and the pinned upstream sources separately.

The [deep native stencil](notes/polylog-friable-energy-deep-native-stencils.md) produces a genuine higher reciprocal phase and one-read reconstruction at sufficient native precision. It also proves exact orthogonality to fixed-degree ordinary additive weights and pays independent short second relations. The [fine-minus-coarse crossed kernel](notes/polylog-friable-energy-fine-crossed-native.md) supplies actual off-diagonal mass in rich native rows, but identifies the exact induced principal floor in digit masking and the natural unit floor in its unmasked fixed-pair version. [Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49612089107/job/152783886017). These sharpen the missing shared centered response, not the target bound.

The [ordinary-denominator absolute reciprocal receiver](notes/polylog-friable-energy-ordinary-absolute-reciprocal.md) gives a fixed-power signed upper above the threshold \(\beta_E>3\gamma/(3\gamma+1)\), with \(3\gamma/(3\gamma+1)<3/4\), on its actual uncanceled carrier. It separates a genuine linked positive cross from that upper. The [full reciprocal quartet transform](notes/polylog-friable-energy-full-reciprocal-quartet.md) instead gives the exact original equality term with off-equality RMS \(T^{17/24+o(1)}\) and every fixed even moment below the target scale, also at one fixed literal numerator on large ordinary-prime banks. These are different carriers. The [rooted deep-read matrix receiver](notes/polylog-friable-energy-rooted-matrix-lambda.md) handles arbitrary frequency-adaptive masks on early \(k\) and one late physical root, but not arbitrary both-late masks on the sparse parallel-intersection sector. No global matching lower/upper is claimed. [Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49615868801/job/152797500324).

[Primitive repeated cofactor planes](notes/polylog-friable-energy-repeated-cofactor-planes.md) pay all nonsingleton genuine primitive four-mark fibres when `beta > 15/16`; singleton labels are not counted by this argument.

[Reciprocal carrier stability](notes/polylog-friable-energy-carrier-stability.md) makes the below-target **noise**, not the full energy, uniformly small across bounded-height common rational numerator searches; the active unrelated leg also tolerates true real drift.

[Genuine smooth lower bounds](notes/polylog-friable-energy-true-lower-bounds.md) calibrate the diagonal and a four-distinct large-dilation sector, without threatening the requested fixed exponent. The carrier note also records the exact coherent full-CRT class obstruction.

[Microscopic weighted projection obstruction](notes/polylog-friable-energy-weighted-microscopic-countermodel.md): simultaneous reduced marginals, local progression caps and long-gap separation alone do not imply the needed weighted decay. This is a synthetic stock and does not use true smooth cofactors.

[Literal pair-sum tags](notes/polylog-friable-energy-literal-pair-tags.md) give a below-target **error** on much smaller ordinary primes, and full product tags remove the ordinary average entirely. The exact positive pair-projection lower explains why the standard operator bound cannot close the target.

[Signed complete product-tag kernels](notes/polylog-friable-energy-signed-product-kernel.md) give an exact prime-power stationary-phase bound on nonresonant common twists and mixed twists, including empty prime-power modes. This is complete arithmetic cancellation; transfer to the true smooth stock at the same accurate real angle is not established.

[Complementary shared-gcd edges](notes/polylog-friable-energy-complementary-edges.md) pay the actual sector `g²G ≥ X^(3/4−η₀)` for some fixed `η₀>0`, by the primitive CRT edge count and a positive actual affine average. This leaves low-sharing words, which do occur in the exact cutoff. The [common stationary projection](notes/polylog-friable-energy-signed-product-kernel.md#4-exact-sparse-transfer-of-the-common-stationary-block) exactly contains the entire true equality coefficient: deleting it to use only mixed-mode bounds is not a valid transfer.

[Exact-cutoff Fermat quotient supply](notes/polylog-friable-energy-fermat-quotient-supply.md) rules out one or boundedly many wild cosets for most ordinary primes, also in fixed true private color palettes in the relevant ranges. The [multiplicative character kernel](notes/polylog-friable-energy-character-stationarity.md) completes every genuinely nonresonant signed mode at prime-square depth, with a precise partial-completion cost barrier. Neither result gives weighted sparse residue flattening or the missing low carrier.

[Distinct genuine dilates](notes/polylog-friable-energy-distinct-dilates.md) now remove all dependent outer multiplier gcds and the small-determinant pair Gram layer. A calibrated synthetic stock saturates the absolute covariance but its actual product energy saves a fixed power, so the remaining target must retain independent signed pair correlations or use full smoothness of the short stock.

[Determinantal product tag](notes/polylog-friable-energy-determinant-product-tag.md) gives a true real reference on the well-separated multiplier Gram, identically zero joint complete nonresonant kernels, and allows independent finite probe selection by actual early pair. The exact physical gauge projection is itself the equality mass plus small noise. No independent low sparse-stock upper is inferred from complete or local bounds.

[Actual noncommon source twists](notes/polylog-friable-energy-actual-noncommon-source.md) now follow from the small true outer fibre rank at each fixed late word, with an admissible mod-prime stable rule. They preserve the whole true reference and give exact completed cancellation at every ordinary modular retune, plus high Newton-moment precision. The remaining condition is a weighted short/late smooth transfer, not a missing transverse coefficient.

[Actual high-digit smooth cancellation](notes/polylog-friable-energy-local-smooth-high-digits.md) transfers the signed kernel to four genuine weighted late stocks at small normalized real drift, below the target even after true palette capture. This gives a real local bound, not a whole-angle bound: the same phase can cancel a larger exact equality coefficient on that local band.

[Balanced pair lattices and rational cross-ratios](notes/polylog-friable-energy-balanced-pair-lattices.md) pay all genuine nontrivial common-lattice words and, more generally, every word with a nontrivial scalar denominator ≤B by T^(2/3+o)B, with no numerator/gcd bound. Genuine smooth rational reads further pay T^(2/3+o)√B, also without gcd trim. The remaining untreated words have no proved short rational-retune supply.

[Paired polynomial-drift Mellin cancellation](notes/polylog-friable-energy-polynomial-paired-mellin.md) uses the actual nonzero-gap theorem to beat the bad-time one-third barrier and gives a genuine fixed-power upper for weighted paired drifts on a small polynomial range. It also improves the short-interval occupancy cap for actual long smooth roots in this range. It is separate from exact whole-angle energy extraction.

[Top-prime logarithmic contraction](notes/polylog-friable-energy-top-prime-log-contraction.md) reduces a fixed-power global target to the true unit, squarefree-extension same-gap covariance, with nonunit and repeated-prime extensions paid at logarithmic scales. It identifies the exact remaining norm; random independent divisor marginals alone have no strict budget.

[Amplified true prime-removal inverse](notes/polylog-friable-energy-amplified-top-prime-inverse.md) gives disjoint near-full-order unit prime substitutions on the same genuine gap if the top-prime norm fails. Chosen primitive characters give a compatible strictly smaller local real trace, while global averaging keeps a genuine two-edge gate. No upper for the untreated full-circle covariance follows.

[Uniform full-angle long-label characters](notes/polylog-friable-energy-full-angle-long-label-characters.md) give a genuine absolute saving N_Q Q^{-γ} for almost every primitive character of each amplified label, using exact short product moments and true cofactor deletion. The induced fourth estimate still uses N_Q³ instead of the actual near-target energy; no relative contraction is claimed.

[True fixed-gap ratio moments](notes/polylog-friable-energy-fixed-gap-ratio-moments.md) give diagonal-order weighted multiplicative moments even for different literal gaps and a strict long-area fixed-rectangle receiver. A high-energy nonsmooth tensor comparison shows that neither the AP cap nor the energy exponent can force large two-gap cells.

[Native-gap conic retunes](notes/polylog-friable-energy-native-gap-retunes.md) identify a genuine complementary third-factor-gap supplier and verify a nontrivial integer reading at three true bank primes. Four anchor congruences are only one at the native gap; short label retunes alone cannot manufacture that supplier.

[Factorized conductor second moments](notes/polylog-friable-energy-factorized-conductor-second-moment.md) give an explicit improved unconditional fixed-power recurrence via positive product inventories and true gcd peeling, without replacing the original signed numerator. The new global bound is still short of the target.

[Strict energy-bearing ratio rows](notes/polylog-friable-energy-fixed-gap-ratio-moments.md#5-strictly-small-non-diagonal-moments-on-nearly-all) remove nontrivial fixed-order multiplicative collisions by a genuine power on the surviving real high-energy source: cubic heavy components either have a larger induced forest or pay their (K_4) through literal large pair gcds. This proves a signed/multiplicative estimate on actual one-gap rows, not a bound on their additive mass.

[Centered two-factor CRT receiver](notes/polylog-friable-energy-centered-crt-receiver.md) gives an explicit below-target signed cubic budget from a genuine centered eight-cycle bound, and pays low smooth gap radicals and low multiplicative conductors in the auxiliary second moment. The required arithmetic centered covariance or middle-amplitude tail remains open.

[Whole-word ratio moments](notes/polylog-friable-energy-whole-word-ratio-moments.md) pay the strictly non-diagonal part of every fixed rational moment on a true private-paletted stock carrying a subpower part of the original additive energy. Moderate edges use sequential tensor operator contraction; near-total shared pairs use two literal linear rows. This is a stronger source-compatible multiplicative estimate, not a growing-order or additive upper.

[Native rare-character gaps](notes/polylog-friable-energy-native-rare-character-gaps.md) break the q^(2/3) prime-polynomial exceptional count on each actual modulus via a literal beyond-wrap gap budget. Exact low-Mellin projection and signed root-versus-gap coefficients narrow the conditional cubic deficit; the needed centered real gap norm and final transfer remain open. A fixed smooth prime-pattern stock also excludes a universal primitive CRT eight-cycle claim.

[Separable true two-root readings](notes/polylog-friable-energy-separable-carrier.md) now have lossless exact scalar and unique two-axis decoders. The genuine same-stock cosine difference retains the positive energy and has no protected gap-zero coefficient; ideal common-row mixing is explicitly insufficient for an independent signed upper.

[A fixed genuine native-substock obstruction](notes/polylog-friable-energy-native-fixed-substock-obstruction.md) now shows that arbitrary fixed actual substocks can violate the all-conductor variance threshold through one imprimitive core, even while that core is paid by the direct signed cubic. This narrows which signed estimate is actually needed; it is not a counterexample to the frozen smooth-energy task.

[Genuine packed symplectic and triple-edge carriers](notes/polylog-friable-energy-symplectic-carrier.md) retain the original zero term and pay off-equality noise at the (n^2) norm scale for every fixed order. Complete fields retain a coherent same-gap component; the sign-flipped modular trace is not the positive source. A signed upper on a paid phase region is still missing.

[True private coverage and the primitive literal matrix](notes/polylog-friable-energy-native-literal-primitive-matrix.md) now justify the actual unit/cofactor cover without assuming squarefree roots, pay large opposing gcd products and deep marked gaps, and isolate the remaining signed matrix criterion with its real determinant aliases.

The primitive mixed receiver now also records the exact typed (p^3) lift. Its actual vector loads reach the diagonal order through the paid depth sector; the signed bilinear pairing and the coherent physical same-score term are still the missing upper, not an ordinary interval character-sum theorem.

[Primitive Mellin lift](notes/polylog-friable-energy-primitive-mellin-lift.md) now has a same-source exact all-primitive four-factor expansion and a signed (p^{-7/52+o(1)}) local Heilbronn contraction. The remaining stationary-context cost is not paid by this local saving; it is not a new global exponent.

[Higher-depth stationary support](notes/polylog-friable-energy-native-high-depth-context.md) sharpens the normalized local high convolution to (p^{-1}) on at most (p^2) keys. The apparent high-digit filters and completed raw contexts overlap; the true cross-context matrix is not yet bounded.
