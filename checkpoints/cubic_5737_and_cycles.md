# Continuation after finding the quantitative #5737

Main pure-cubic moment, fixed integral cubic extension, and exact private residual: **OPEN**. This checkpoint supersedes older statements that #5737 could not be found, not the results in those earlier notes. Its public source is [Discussion #5737](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/5737); the private Lean file with the reported remaining `sorry` is not in the checkout.

## Verified and new

- [Support rectangle audit](../notes/5737-matrix-transfer-audit.md): overlap $O(n^5)$, all but at most five roots collapsed gives $O(n^4)$, and the matrix threshold is reduced from a $17/3$ to an $11/2$ underpopulated term. The direct full-goal exponent cannot follow from the unfiltered $Q(V)$ alone.
- [Endpoint-disjoint long cycles](../notes/quantitative-disjoint-cycle-transfer.md): in any genuine four-distinct block stratum, vertex splitting preserves edge count and uses relative original-root conflicts to avoid clone duplicates when extracting many cycles. This removes the fixed graph floor in the limit of fixed $k$ chosen large. The positive-root mixed-sign witness at score 442 is checked in Python and Lean; it establishes only nonemptiness.
- [Short individual chords](../notes/direct-energy-bridge.md), [selected affine marked frequencies](../notes/marked-affine-frequency-cuts.md), and [regularity obstructions](../notes/square-root-regularity-obstructions.md) are separate from the graph argument. Retain actual endpoint weights for marked phases.
- The [source details](../notes/source-5737-audit.md) include the $sigma$ exponent claimed at $n\asymp\sqrt M$, an independent elementary proof in the interval-regular branch, verification of the source's overlap bound, and the formal signed-three tool. They do not claim an independent general proof of the source's short-chord square-sieve estimate.

## Executable successors

1. **Critical-line intermediate milestone.** Work directly with the K4 form values, splitting by sharing a large divisor, short marked chords, and the remaining pairwise primitive long configurations. In the primitive case keep the distributed root labels; look for an inverse statement producing either a genuinely sparse scalar progression cover or one of the existing bounded-degree defect cuts. A generic BSG conclusion is about scalar values, not the planar lift required by Lai–Wu. A power bound $O(M^\eta n^{6-\rho})$ for the remaining actual support rectangles would be an intermediate gain, not completion.
2. **Target-scale graph route.** Start with the even-cycle note's two exact seed differences, corresponding to the two parity strings. A uniform $Z_k\ll M^\eta n^3$ for arbitrarily large fixed $k$ would be sufficient, whereas a bound $o(n^{2k+2})$ with power saving would already improve the critical line. Count only genuine propagation back into $A$, not all alternating label identities. Compare independent input from integer height, modulus distributions and subprogression concentration.
3. **Target-scale signed route.** In the [marked endpoint comparison](../notes/marked-length-modular-test.md), primitive near-maximal denominator modes not covered by the affine selection remain open. Keep their full signed phase or change to a new argument; magnitude-only estimates and single-modulus shortcuts have explicit obstructions. The exact actual-endpoint average is still valid.
4. **Look for a signed-three relation, not a long proof rehash.** The related public Lean bound allows different ordinary signed sums prescribed by arbitrary functions of five fixed endpoints. Seek a new arithmetic reason making one such relation predictable up to $M^{o(1)}$ choices in a high-contribution stratum. Do not assume that the original cubic equality supplies it.

All proofs and barriers are scoped. Do not mark the main theorem complete from any transfer, witness, special class, or asymptotic heuristic.

## Follow-on: near-coprime long lengths

* [Length-band energy](../notes/cubic-length-band-energy.md) uses arbitrary root sets. At the critical scale one short chord or one narrow off-zero band is removable at a fixed power below $n^6$ in the rectangle count. This also gives a stronger direct width-$n$ removal for the target $n^5$ mixed-energy budget.
* [Composite gcd savings](../notes/5737-structure-audit.md) allow us to impose $\gcd(v_i,v_j)<M^\delta$ for every pair and $\gcd(a_i,b_i)<M^{\delta/8}$ for every indicated endpoint pair. This is a proven subcount bound for every fixed positive $\delta$, not an implication that such gcds are always small on a particular configuration. The constructive long pure-prime-complement example is still captured by the stronger composite cut.
* In the remaining long configurations, take the six horizontal lengths and allocate each prime power to only one edge, obtaining coprime divisors $m_{ij}>M^{1-\sigma-5\delta}$. The K4 edge lattice has exact index $\prod m_{ij}$. Every two-dimensional minor of lattice vectors is divisible by the three moduli of the corresponding anchored triangle. The resulting $M^{3+O(\sigma+\delta)}$ fixed-modulus candidate count in the ambient vertical box is not a bound after moduli are forgotten.
* New structured cuts: [scalar arithmetic progressions](../notes/cubic-scalar-progression-cuts.md) and [thin-row higher-rank geometry](../notes/rank-two-cubic-progression-intersections.md). The latter refutes a natural barrier example as a candidate *cubic* concentration, but does not establish a BSG extraction into that shape.

**Continue on the genuine new residual:** relate those six near-full, independent moduli to their actual cubic center-square conditions. Try treating three of the moduli as falling out of the chosen basis values and the other three as divisors of their linear combinations, rather than paying for six independent choices. Distinguish any available saving with one preassigned modulus, a two-triangle weighted aggregate, and the full sum over $A$. For an independent option, ask whether an excessively high rectangle count forces not merely a scalar small-doubling set but also some low-rank coordinate with thin physical rows, now that such rows can be ruled out. At main-target scale continue the endpoint-disjoint higher cycles and genuine marked signed modes; none of the fixed-saving rectangle cuts alone gives $n^5$.

[Finite regression](../experiments/length_band_and_primitive_checks.py) verifies the elementary residue cover, bin degrees, one actual six-chord witness and a toy CRT lattice. It is not used to justify the bounds.

## Follow-on: primitive witnesses and signed triangle cuts

[Binary identity and exact arithmetic certificate](../notes/primitive-k4-affine-witness.md): the six vertical and horizontal edge forms are separately pairwise coprime as polynomials, hence have uniformly bounded pairwise integer gcds along positive primitive parameters. All lengths are macroscopic and all twelve roles distinct. The [packing and triangle note](../notes/primitive-rectangle-packing-and-planar-cut.md) reaches $\gg n^2$ genuinely different $Q$ supports in an expanding critical-density set; it also proves the upper bound $M^\eta D_1D_2 n^4$ for two predictable ordinary triangle defects. The exhibited binary family is exact planar glue, covered by that cut. A separate finite $M=120$ example has all four ordinary defects nonzero, each chord primitive, pairwise vertical gcd at most two, and no three simultaneous short re-pairings at $M^{2/3}$. Its simple dilation is not a primitive infinite family.

New exact [unit square-root congruence predictor](../notes/signed-triple-square-residue-cut.md): after three unknown roots share a unit square class mod $d$ outside $2,3,5$, their common prescribed signed cube sum determines their signed ordinary sum modulo $d^2$ in divisor-many classes. One can determine candidates for $d$ from the square difference of two visible roots. This controls genuine moving ordinary defects, including two triangle cases and a target-exponent eight-point stratum at $d\ge\sqrt M$; no theorem asserts these root-square conditions always occur. The [normalized divisor comparison](../notes/normalized-composite-mixed-absorption.md) keeps the same true common original modulus in the mixed count even with different scales on the two chords.

**Resume here.** For a new route to generic primitive long rectangles, try a modulus-sensitive average for the two *unknown signed triples* obtained after choosing three first roots and one extra root: their cubic sums are known exactly, and one has two independent residual ordinary sums. The factorization of each unknown triple makes the issue an average of three integer factors of $s^3-C$ with specified sum $2s$ and endpoints in $A$, not a uniform bound on four-variable fixed $(\ell,h)$ fibres. Try selecting coprime divisors from the genuine lengths as in the CRT self-contained branch, and determine whether either signed ordinary sum becomes predictable from such data without summing over $M$ unconstrained moduli. The other concrete successors remain the exact marked signed-frequency comparison and restricted longer cycles; the full target is not proved by a saving in a single rectangle stratum.

Verification commands: `python experiments/primitive_k4_affine_witness.py`, `python experiments/primitive_rectangle_packing_checks.py`, `python experiments/signed_triple_square_residues.py`. Lean statements under `GoldbachResearch/PrimitiveRectangleWitness.lean` formally check the homogeneous identities, chosen specialization, ordering and a small common-gcd identity, not the analytic estimates or every polynomial resultant.

## Follow-on: weighted triples and oblique frequency

After the primitive examples, we now have three classes of predictable signed triple data: [common unit root squares](../notes/signed-triple-square-residue-cut.md), [weighted square ratios including effective nonunit modulus](../notes/weighted-signed-triple-predictors.md), and [product/pair-sum divisibility](../notes/triple-product-and-normalized-resultant-cuts.md). They can be used independently for two triangles, without identifying their ordinary defects. The latter note also gives a genuine exact-energy cut in the normalized resultant $R/h$. See [the joint affine-plane determinant route](../notes/joint-shift-affine-plane-cut.md) for uniform large-shift anchors without an ordinary-defect cut.

For the marked Fourier route, apply [oblique CRT estimates](../notes/marked-oblique-modes-and-arc-packing.md) to conditional signed sums and retain their exact density share. Published [#6162](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/6162) only controls narrow major arcs. Its pairwise good-difference prerequisite covers atomic mass at most $M^{-1/2+o(1)}$ in the corresponding critical one-prime marked set, already saved trivially. Windows of constant slope away from the physical angle have a signed subtraction at target scale; windows in the physical angle can encode conjecturally large shifted eighth moments. Multipliers in the mark phase $e(cv/q)$ give a finite band of true scaled comparisons $m=\kappa v$ at macroscopic length, but the $m=0$ level is a real sixth moment and cannot be silently removed while applying positivity.

**Next executable passes.**
1. In the genuinely primitive long rectangle after choosing two opposite edge values and one known root, test whether one can get two independent affine constraints on the companion pairs from their modular centers and the actual root membership, without explicitly summing their lengths as new free labels. The joint-plane theorem provides fixed saving if the list per anchor has size $o(n^{1/3})$ by a power. An automatic plane for each individual completed tuple is not a reduction.
2. For the global signed route, keep the oriented/bivariate Fourier kernel and look for cancellation in the **physical** direction (or for a direct marked count known to be sparse, independent of the unknown density-weighted exact share). Consider conditioning on a joint lower-degree span before applying the $m=0$ centering. It is not enough to cover more pairwise-major difference sets or to quote a bound on the uncentered sixth moment.
3. The [small-doubling common spectrum lemma](../notes/structured-chord-spectrum-inverse.md) suggests bounding large frequencies common to a genuinely extracted chord set and $A^3$, not just arbitrary cubic large values. A near-maximal scalar energy premise already implies many near-maximal amplitudes, so prove additional arithmetic restrictions on the **common** frequencies. If using rank-two geometry, first verify an actual short physical combination of steps; generic dense Sidon graph data alone cannot force it.

Verify again with `python experiments/weighted_triple_algebra_checks.py`. The weighted Lean module was independently compiled with Lean 4.36.0 and audited without `sorryAx`. No external submission, private certificate, or claimed closure is implied.

## Follow-on: scalar bands and phase variation

[Scalar band cut](../notes/cubic-scalar-band-localization.md) works in the value of one actual chord, not its ordinary length. The height-bin adjacency has bounded degree even when the two endpoint bins use different scales. [Actual-mark conditional phase](../notes/marked-phase-conditional-equidistribution.md) removes the error for first-angle variation in windows with Fourier envelopes, including windows whose phase angle is multiplied by the mark $v$. It leaves the genuinely physical zero-angle marginal instead of assuming all resonance aliases are false. [Affine residue adaptation](../notes/mixed-affine-residue-classes.md) permits small different nonzero classes without fixed modulus across the common cubic levels.

**Continue without redoing the cuts.** For the signed approach, seek a positivity-preserving replacement that bounds the actual sixth zero level on the mark selection *or* estimates the first real harmonic of the pure marked-phase marginal directly, rather than using zero first-coordinate mean to claim full control. A basic half-circle sign window does introduce its genuine sixth moment as the constant angular contribution. For the structural approach, if a candidate small-doubling extracted set of chord values lies in subpower many bands of the proved scalar widths, use endpoint membership and mixed absorption; otherwise retain separated rows and test whether multirow cancellations yield a new independent restriction on its common minor-arc spectrum. The remaining joint affine-plane / weighted-ordinary-defect cuts still require a genuinely forced bounded family, not an a posteriori fitted plane for every individual configuration.

[Finite CRT/bin-degree checks](../experiments/phase_and_scalar_band_checks.py) verify exact bookkeeping and example degrees, not the asymptotic statements.

## Follow-on: simultaneous disjoint grids

For an independent structure input, the [dense level extraction](../notes/high-density-disjoint-cubic-grids.md) now proves that a near-maximal eighth moment forces simultaneous labelled full grids, not just short disjoint cycles. A power saving against the $n^8$ baseline for the genuine $K_{3,3}$ gives a weak global moment improvement; it does not reach the original $n^5$ target. The two-cell companion-length ratio cut controls every supplied ratio, including the resonant case, and repeated absolute lengths cost only $n^6$ up to subpowers.

[Joint CRT](../notes/cubic-grid-aggregated-crt.md) controls known-divisor vectors from outer offset differences, nontrivial mask determinants, and genuine outer/inner lengths. [Power classes](../notes/k33-vertical-powerclass-cuts.md) control dependencies and bound marked classes via Eisenstein factorization and uniform binary-form counts. With powers fixed, the remaining independent primitive grids each have large private disjoint factors, but these come from the *unknown* chord roots. In particular CRT uniqueness given the factors is not a count when the factors themselves have not been supplied by a bounded list.

**Resume on the generic grid or the target-scale routes.** Keep all nine actual congruences and center-square conditions at once. Compare two enumeration orders: choose the known outer roots first, versus sample one row/column of actual companion endpoints and determine the remaining outer cubic shifts. Do not enlarge the unknown factors to independent free integers after claiming their CRT product is large. Attempts solely bounding individual shifted four-cube equations in the ambient interval do not provide savings at $n\asymp\sqrt M$; either preserve a joint sparse-set feature or impose a proved condition that rules out the unrestricted geometry. Independently pursue a new structural input for the actual marked Fourier marginal and the higher disjoint cycles. These objectives are separate, and none of the grid cuts claims the final residual is closed.

## Follow-on: moving discriminants and multilevel boxes

[Weighted scalar sieve](../notes/bilinear-power-class-sieve.md): complete Gauss operators, or the centered cubic root-count detector, are inserted between the actual sparse residue weights. Averaging only equality collisions of scalar values by prime divisibility retains all membership and saves a factor $n$ on six independent signed-cubic inputs with a prescribed class. The class may be a product of independently chosen labels on the two groups, including variation within coincident scalar values. This gives target-scale cuts without assuming an interval weight.

[Moving-length sieve](../notes/moving-horizontal-power-sieve.md): the two-dimensional Fourier kernel has $O(p)$ complete multipliers and controls the actual discriminant for length predicted as a sum, product or ratio of two independent horizontal labels. A target proof is available when the two integer label-vector energies satisfy (3); the looser residue-fibre hypothesis gives $n^{23/4}$. Neither proof makes an arbitrary actual length separable. Iterating the previous one-coordinate sieve through every candidate length silently reintroduces the entire $n^6$ budget; do not do that.

[Multilevel box transfer](../notes/multilevel-cubic-score-boxes.md) uses many levels instead of repeatedly using one level. [Booker--Browning plus elementary local lifting](../notes/cubic-grid-local-primitive-barrier.md) exhibit the limits of enforcing earlier gcd and power conditions from a numerical grid, even with all local and real lifts. A true integer bound needs the finite endpoint membership or integer-height geometry, not an additional local-only heuristic. [Sixth-moment inverse](../notes/sixth-moment-inverse-and-triple-curves.md) retains much of the actual (translated) cube set inside the small-doubling output and adds uniform bounded-degree symmetric cuts at every positive level, including the rational-conic exception.

**Executable successors.** First look for a forced additive/product/ratio label relation on the still-separated original blocks by using resultants and the genuine signs, or for a new average controlling dependence of the actual label length on the completed roots at the correct scale. Parameter sweeps over all $h$ alone do not supply such a statement. Second, for the generic sixth-moment extraction and true boxes, compare inverse-sieve / integer-height geometry on the *same* extracted cube vertices rather than merely residues of the labels; the local primitive obstruction explicitly separates these. For any putative projection to a bounded-degree curve family, check the number of curves before dropping the actual root membership. The original $n^5$ claim and the general nondegenerate fibre remain open.

Reproduce the finite checks with `python experiments/bilinear_power_and_score_box_checks.py`: these compare the cubic root-count detector with its diagonal/conic decomposition, the weighted separable CRT kernel with its matrix form, the combinatorial box Jensen bound, and the two-coordinate Fourier cap. They do not prove the asymptotic results.

## Follow-on: fixed-level affine-line loci

[The fixed-fibre line theorem](../notes/affine-line-cubic-fibre-cut.md) supplies an actual $M^\eta n$ pointwise bound on the rational-line stratum at every nonzero pure-cubic level. It covers all primes of the primitive line direction, including at shared slope factors and nonunit observations. It uses the fully verified input [uniform diagonal cubic curves](https://arxiv.org/abs/2601.07817) (alternatively its 3-descent rank bound plus [Tran](https://arxiv.org/abs/1605.07856)). The weighted directional cube sieve separately handles all fixed-general-cubic affine-line pairs at the global target. The mod-11 $-30$ point is a **non-line witness**, so the open question still genuinely needs non-line arithmetic.

[Finite actual grid search](../notes/genuine-integer-score-grid-experiment.md) distinguishes the existence of 24-distinct genuine grids from the local primitive construction. The checked hitting grid is arithmetically structured, and no asymptotic primitive lower bound follows. [Lean](../GoldbachResearch/PowerSieveAlgebra.lean) checks fourteen algebraic prerequisites and exact line formulas, not distributional estimates or the unresolved residual. Commands: `python experiments/affine_line_and_integer_grid_witness.py` and the three C++ scans in the experiment note.

**Next executable mathematical work.** Count a genuinely non-line global structure rather than trying to cover every point by a rational line. As a first concrete step, eliminate the tangent conic and cubic direction equations at a positive integer block to get the degree-six direction scheme, then compare the arithmetic discriminant and ramification to the known level, resultant, and pair sums. This may reveal whether nonrational directions of degree 2 can be counted through rational conics with bounded factor data. A point with no rational direction is not a counterexample to such a new non-line cut. Independently pursue label-vector methods enabling the real all-length signed moment sum, or a true sparse arithmetic saving in the multi-level boxes; the fixed-level line theorem by itself gives neither. Do not count property changes of coefficients or approximate frequencies as exact integral closure.

## Follow-on: conjugate directions, conics, and tangency

[Quadratic-direction and conic note](../notes/quadratic-directions-in-cubic-fibres.md): rational lines of polynomial height can now be counted uniformly even without any integral point. At a prime of a denominator, the exact row products force the four ratios into two pairs, with three complementary normalized valuations $(u+2s,-s,-s)$; the two nontrivial factors are absorbed in a primitive diagonal cubic. Two conjugate directions at an actual point define one rational residual line; its rank-two node locus is a degree-three map of a plane quintic, giving a direct $O(n)$ integer intersection at each fixed line. An ordinary secant with a third point in this locus can use its quadratic secant map of the component, again contributing only $O(n)$ per first block and line. A genuine common rational conic pair also reaches the target without first choosing a third actual integer point.

[The tangent result](../notes/tangent-eight-collision-resultant.md) applies to an actual secant tangent at one end, including all four primitive lengths and arbitrary missing length. Fix five of six visible endpoints; its missing length divides an integer resultant and its square divides the cubic cutoff for the sixth. Separately enumerate complex vanishing-resultant cases via the bounded vector fibres. The resulting weak global stratum exponent is $29/5$ on the critical line, and the regular lift with effective modulus at least $M$ reaches $n^5$ there.

**Next executable directions.**
1. For tangent levels, use that each missing-length prime not common to all four lengths has at least two other paired lengths nonzero modulo the prime (otherwise both known vector sums could not vanish). Varying the first or second coordinate according to the derivative may allow stronger effective moduli, but using a different partial projection at each prime changes which five coordinates are exposed; this must be accounted for. Keep the full $d^2$ congruence and distinguish very long regular, shared primes and small lengths. The exact $n^5$ for all tangents is open.
2. For nontangent secants with a high-degree direction at the third point, test whether the particular sextic coefficient combinations or their ramification give a new scalar constraint on the original integer endpoints. One true level point has full $S_6$ and there are endpoint-disjoint equal-level blocks with no common rational conic; an invariant pairing or universal rational line cannot solve the generic case. The fixed-degree/height field variation is the next genuine arithmetic issue if using normalized algebraic line factors.
3. Continue the independent genuine box and all-length signed routes if neither geometric cut applies. Do not conflate any of the above exceptional families with absence or exhaustion of the generic residual.

Test: `python experiments/cubic_direction_degree_checks.py` (SymPy), which checks a rational line with no integer points and a nontrivial denominator pattern, the degree-six/Galois pattern, and the common-conic counterexample. All statements are scoped; the main theorem has not been proved.

## Follow-on: adaptive secant curves and joint prime grids

Completed in actual sparse integer configurations: every fixed bounded-degree curve in the secant coefficient plane gives \(M^\eta n^5\) for any fixed integral cubic; for pure cubes the curve can be selected independently after two full pairs, including through their partial coefficients. An affine line may depend also on the fifth exposed endpoint. This closes all true tangents, infinity and fixed finite third parameters, but says nothing about coverage of unrestricted secants. See [proof](../notes/algebraic-secant-coefficient-cuts.md) and [finite checks](../experiments/secant_coefficient_resultant_checks.py). Fixed-R large-denominator rigidity limits multiplicity only; a typical high-height point may encode rather than compress its unique secant. Independent large-base, thick rank-two, and modular grid cuts are recorded in the paired notes.

Resume the main target via **either** of these executable successors, not by repeating the closed tangent count:

1. From actual fixed-level or grid arithmetic, derive a subpower list of bounded-degree \((B,C)\) relations from the first four (or affine relations from the first five) endpoints. Candidate templates include aggregate ordinary and square defects, CRT constraints shared by true rank-one secant matrices across scores, and independent rational predictors of the moving third parameter. Verify that they are not identities after substituting the known anchors and that they constrain the missing actual chord, not just a fake modular lift. The general high-denominator branch has no known selector.
2. Apply two primes **to the same set of concrete chord witnesses** and seek a saving below \(n^8\) in the resulting \(K_{3,3}\) count on good prime pairs. The [single-prime obstruction](../notes/cubic-grid-modular-flatness-and-crt.md) holds simultaneously for one \(A\) and every prime near \(M\), even when the exact count is zero; comparing separately rich local grids loses. Modulo \(pq\), accidental aliases cost only \(M^\eta n^6\) on average. The target is a joint upper bound on the true signed, weighted CRT graph, not another bound on false tuples.
3. Outside the observer and short lattice-vector cuts, the remaining thick GAP must be both arithmetically exceptional and well conditioned in its length-index lattice. Retain the actual quadratic center condition per candidate length and seek cross-length cancellation. Generic coefficient probabilistic controls cannot be applied to the progression selected by additive inverse theorems.

No new unconditional general-density exponent or upstream theorem status is asserted. Continue searching independent structure if any of these inputs fails.

## Follow-on: true length hypersurfaces and same-view spread

The following cuts count actual roots, not arbitrary modular chords: bounded-degree relations in true unknown lengths, selected from the first four roots; fixed joint tests in both ordinary defects and both secant coefficients; five-anchor Möbius-in-\(Y\) selectors; five-anchor arbitrary conics at critical \(n^{16/3+\eta}\) (primitive branch \(n^{5+\eta}\)). The same-view comparison gives a concrete condition on any nearly maximal eighth moment: after keeping a shared outer root in graphed heavy levels, the spectra must escape short degree-bounded lists in both coefficient curves and relative ordinary directions. See [length proof](../notes/algebraic-length-hypersurface-cuts.md), [moving ratio and conic proof](../notes/moving-secants-five-anchor-degree-two.md), and [transfer](../notes/same-view-secant-spread.md).

Concrete continuation without restarting any closed slice:
1. Keep both row and column direction data together in the actual \(K_{3,3}\). The within-column slopes alone have independent complex Jacobian, so do not spend another round eliminating scalar score in hopes of one relation on just those nine. Test the coupled direction-matrix rank relations after projecting enough *actual* endpoint pairs to supply an adaptive length or Möbius test. A valid selector must be specified before the endpoint that it controls, and must still leave a saving after its witnessed multiplicity.
2. For an extracted thick GAP \(P\) carrying many real chords, use the fact that one and the same \(P\) must support many shifts \(P+y^3\) over actual \(y\in A\), not only one rich translate. In the power sieve the off-diagonal acquires the actual sparse cubic Fourier factor at the dual GAP frequencies. Prove a signed estimate for this shared shift family or prove a deterministic score bound in its well-conditioned length lattices; compact-axis cutting and prime-only Burgess do not beat the central square-root barrier. See [exact composite comparison and score constraints](../notes/rank-two-power-sieve-and-score-lattice.md).
3. On the two-prime grid route, preserve the exact same raw endpoint tuple in both prime factors. Compare to [the true/false CRT partition](../notes/cubic-grid-modular-flatness-and-crt.md); a restriction estimate on individually chosen prime witness pools is defeated by the already rigorous random sparse obstruction.

The full residual remains open. All preceding same-level equal-resultant, line/conic and true-tangent closures stay in force.

## Follow-on: root-cover spectral savings and cross-column cuts

A direct unconditional \(n^{6-\delta}\) bound holds for the whole critical pure-cube eighth moment on efficient disjoint root AP covers with blocks of length \(\ge n^{1/3+\nu}\). Both small and large per-block gcds are treated, and blocks need not have distinct reduced steps. The phase calculation is signed on near pairs; it would lose to replace each grouped Fourier polynomial by a sum of magnitudes. For a fixed depressed non-pure cubic the safe threshold is \(n^{2/5+\nu}\). See [full proof](../notes/root-ap-cover-three-phase-saving.md) and [exact finite phase checks](../experiments/three_phase_cover_checks.py).

Next:
1. Do not assume such a root cover from small scalar doubling. Seek an actual inverse statement that either produces efficient root AP pieces carrying the excessive energy, or supplies signed sparse cubic cancellation directly on divisor-matched dual frequencies. The [translated power sieve](../notes/translated-cube-sieve-ap-cover.md) has an explicit weighted translate structure and a general-rank modular comparison. Its separate stretched bound uses a maximum cubic-difference multiplicity assumption; removing that would require weighted energy extraction or an arithmetic control of high-multiplicity scores.
2. In a genuine \(K_{3,3}\) count, try to force a frequent cross-column relation between direction **classes**, not just algebraic elimination of fixed score: the latter cannot force a polynomial in the nine within-column slopes. Equal directions, one square-class condition or coupled class conditions, and bounded-degree predictors of an actual label in the unexposed third column have rigorous independent savings; see [their counts](../notes/cross-column-direction-and-curve-cuts.md). Any selector must be established before revealing the dependent endpoints.
3. Continue to keep the paired-prime CRT comparison exact if using modular graphs. Mere single-prime density can be saturated on a fixed sparse input without any exact fully distinct grid.

These are advances on strict subfamilies. The unrestricted separated-resultant and long primitive signed remainder is not proved.

## Follow-on: prime strides and dispersed spectral peaks

In the critical pure case, the same exact integer level has many disjoint representatives in independently labelled congruence-restricted chord sets, not just many modular aliases. High prime strides can enforce \(v_p(t)=1\) and a private prime for each chord. Averaging the genuine mixed sum also produces near-maximum energy on many individual normalized supports of cardinality about \(n^2/P\), each admitting a small-doubling subset. Read [the signed stride and compressed BSG proofs](../notes/independent-prime-stride-inverse.md). A positive same-level test with additional strides stops at product \(n^{2-o(1)}\) because of the zero-level diagonal; \(t=0\) cannot be discarded simply by a nonzero divisor bound.

Separately the [actual determinant/Fejér estimate](../notes/modular-AP-determinant-Fejer.md) rules out concentrated arithmetic frequency strings and some parallel covers for almost all primes. Its \(1/Q\) improvement counts **primes**, not all dilation pairs. It does not force a rank-one string from the many large individual frequencies implied by near-maximal energy. [Parametric obstructions](../notes/fixed-level-parametric-audit.md) and [the AP-cover boundary](../notes/near-fifth-energy-without-short-ap-cover.md) delimit structural claims but do not address arbitrary nongeneric integer sets.

Next, preserve the same actual \(A\) across prime labels. Try to derive useful arithmetic cancellation from the stride-compressed two-digit relation \((x^3-y^3)/p\), or exploit a genuinely additional ordinary-defect congruence that does not follow from centre/length divisibility. Modulus-by-modulus equidistribution and rank-one structure cannot be assumed for an extracted small-doubling set. Independently test determinant witnesses in projected rank-two spectral/score models or try to count the remaining long-digit off-diagonal in an actual well-separated root grid. Do not infer the full exponent from any one exceptional subfamily.

The finite experiment is reproducible with `c++ -O3 -std=c++17 -Wall -Wextra experiments/adversarial_cubic_eighth_energy.cpp -o /tmp/cube-e8 && /tmp/cube-e8 1800`. The exact padding formulas explain why maximizing the total energy may mostly optimize already controlled configurations.

## Follow-on: separated root boxes and coupled nonvertical slopes

The full pure \(M^\eta n^5\) moment is proved inside [near-full separated rank-two root boxes](../notes/fiber-rank-two-gap-carry-and-energy.md), not for arbitrary \(A\). At fixed mixed digit coefficients all aspects now have the \(UV\) size bound: nonzero leading digit score uses CKMS \(V^{11/6+o(1)}\) and generic smooth degree six \(U^{1/6+o(1)}\); lines, singular curves and zero leading score have separate proofs. Common rational translation of pinned lower digit coordinates preserves the estimate; arbitrary carries for translated physical roots are not covered. The bounded coefficient-lift factor is explicit and whole balanced unshifted boxes already give \(n^{23/4+\eta}\) even with many carries. The distinction between a box of **roots** and an additive box of **vertical scores** is essential: no implication from the latter to the former is proved.

The [new nonvertical tests](../notes/nonvertical-cubic-slope-inverse.md) strengthen the prime-stride inverse. A near-maximal moment forces many exact levels supporting vertical representations for a single divisor prime and also nonvertical representations at independent inert primes not dividing the level. Separately a near-maximal moment at medium prime scales forces many four-chord collisions with common norm residue, all true lengths units, and nonzero ordinary total divisible by that prime. This extracts real sparse residue-triangle components. It is not a proof that their weighted exact energies are small. The [mod-\(p^2\) obstruction](../notes/compressed-prime-cubic-modular-obstruction.md) rules out individual-prime uniformity even at the precise vertical step/injectivity hypotheses; it does not show that one fixed \(A\) can concentrate for many primes.

Next executable directions:
1. Try a strict average saving on the common-slope collisions in the norm graph, rather than simply counting all points on a completed modular conic. For the exact sum \(\sum_i h_i Q_i=0\) on the generic slope family, the exact ordinary \(H\) is simultaneously nonzero and divisible by \(p\), and some \(Q_i-Q_j\) is nonzero. Preserve at least both constraints. The sparse root partition and shared exact level between vertical and nonvertical witnesses are independent inputs.
2. Seek same-input average control of the compressed vertical scores for different primes or combine the new nonvertical families with an independent score-box / phase cut. Do not infer mod-\(p^2\) uniformity from light root residues; stronger arithmetic or phase coupling is required.
3. On genuine rank-two root grids with many possible carries, do not multiply a worst-case exact digit fibre by every possible label if there is an additional height relation. Track the same nonzero scalar score while varying the leading digit score. A subpower or smaller carry cost would extend the full target; an arbitrary sparse set need not admit this root-box model.

Finite tests: `python experiments/separated_rank_two_fibre_checks.py`, `python experiments/nonvertical_prime_slope_checks.py`. These check identities and finite representative counts, not asymptotic estimates.

## Follow-on: all-rank tensors and real carries

[The pinned tensor result](../notes/pinned-cubic-tensor-root-boxes.md) counts all actual digit lifts at a nonzero cubic tensor on an arbitrary **fixed** number of root axes, with no squareness assumption. A finite positive triangular projection to the two largest axes preserves the ratios of distinct directions, and Vandermonde recovers each lower coordinate apart from one bounded free choice. One or two direction groups are recovered by the tensor's image; the only admissible zero-top-tensor case with nonzero scalar value is one direction detected by a lower tensor. Small carry count then proves the same whole-moment exponent on near-full fixed-rank root boxes, not input sets with no box representation.

[Balanced polynomial carries](../notes/fiber-rank-two-gap-degree-six-projection.md) retain the actual fixed scalar value while multiple mixed labels vary. The proof uses the kernel lattice of the first linear moment, a birational degree-six projection with at most two preimages at any infinity point, and the lopsided affine count. See also the [all-carry line budget](../notes/fiber-rank-two-gap-polynomial-carries.md). The target holds for \(K=1+L^3/h\ll L^{1/27}\); the generic aggregate when more carries occur is still open.

[Cross-residue pruning](../notes/stride-cross-residue-averages.md) gives independent exact-valuation primes for a genuine shared level and a distinct norm difference, supports adaptive two-prime selectors via original-root CRT injection, and excludes globally shared compressed cube bins for most moduli by a derivative mean of the same unaltered input. Per-slope extraction itself is not at the normalized near-maximum because the number of nonvertical labels is \(O(P^2)\); see the corrected aggregate-to-label bound. All shared matches remain on true integers.

Next keep the same level and actual roots across surfaces: try to use the independently prescribed \(p\)- and \(q\)-valuation strata plus cross-row CRT conditions to control a sparse sum beyond the already pruned curves. A derivative mean on all moduli cannot be transferred unchanged to actual stride polynomials with \(p\mid a-b\); the pairing thus far leaves row-dependent bins. For real carry-heavy root grids, look for a savings in the number of *realizable* mixed labels (or in their weighted fibre sum) instead of multiplying a per-label maximum by all possible congruence lifts. None of these advances settles the unrestricted off-diagonal or the original formal theorem.

The new finite tensor check is `python experiments/pinned_cubic_tensor_checks.py`; it checks projection ranks and tags, not a generic arithmetic bound.

## Follow-on: weighted carries and primitive triangles

The [explicit smooth/non-line carry family](../notes/line-free-smooth-carry-obstruction.md) makes the exact tensor labels differ on \(\gg L^{3/4}\) solutions of one fixed nonzero scalar level. Its primitive actual tuples have no affine rational-line directions modulo \(13\), all four leading digits are distinct, and singular digit curves are removed by their seven fixed-weight polynomial equations plus a prime congruence on any linear component. Hence simply bounding how many labels are realized, even after those geometric exclusions, is the wrong target. The examples do not violate \(M^\eta L^2\) fibre size or exhibit a generic asymptotic moment failure.

The [four-different norm-triangle identity](../notes/primitive-norm-triangle-collisions.md) survives all modular slope unit conditions simultaneously for one \(A\) and every inert prime at a selected scale. Positive selection across primes still retains plenty of genuine possibilities. Cosine projection on the ordinary pair sums forces opposite pairs in the norm circle over \(\mathbb F_{p^2}\), enabling actual signed vertical re-pairing and a separate zero-defect budget. This selected route pays \(1/P\), and the complete pointwise model shows why an amplitude-only argument cannot automatically recover it. See also the [new row-dependent phase bound](../notes/stride-cross-residue-averages.md), which covers low-degree small-coefficient predictors at most moduli, but not arbitrary row phases.

Concrete successors:
1. For thick boxes seek a **weighted** bound on the sum over mixed tensors at one true scalar score. Near small-carry ranges a first possible test is count short reduced rational planes \(\mathrm{span}(x,y)\) by their lattice determinant and use a coefficient-uniform binary cubic method on \(\ell\). The smooth realizability example means one must control weighted lift multiplicities and handle well-conditioned long plane ranges, not exclude almost all tensor labels a priori.
2. For the cosine/vertical route retain the actual signed endpoint tuple and the row-pair norm relation through the last missing chord. Direct three-chord allocation pays one factor \(P\) too much. Try a phase estimate for actual last-chord residues averaged over primes, or an independent norm-row label constraint with normalization verified. The explicit four-triangle witness rules out a deterministic same-component or resultant-unit contradiction.
3. Use the signed many-modulus estimate only while retaining genuine cancellation from the same \(A\); imposing \(p\mid a-b\) leaves each individual pair at boundedly many moduli and does not allow the unrestricted derivative proof by itself. Test arbitrary row phases or alternative exact level statistics instead.

Checks: `python experiments/line_free_smooth_carry_checks.py` and `python experiments/primitive_norm_triangle_collision.py`. The full residual still needs an independent upper bound for generic arbitrary input \(A\).

## Follow-on: two-cut spectral and shift-kernel routes

[Independent exact horizontal equations](../notes/two-independent-horizontal-cuts.md) can use arbitrary bounded-height polynomial labels and may be chosen following two actual endpoints. On eight roots a fixed pair of suitable linear aggregate equations costs \(M^\eta n^4\); on the six remaining roots after two anchors it costs \(M^\eta n^3\), uniformly in the scalar target. Each chosen pair of endpoint columns must span the two-dimensional constraint space; arbitrary congruences do not substitute for the exact targets. When merely one weighted quadratic target is available, [the actual sparse shift-kernel method](../notes/quadratic-cubic-cut-small-doubling.md) gives \(M^\eta K^{10}n^4\), or the better displayed formula involving \(|A+Z|\) and genuine \(|H|\). An adaptive law \(D_2=aD_1^2+bD_1\) is handled in one Fourier sum if the third moment is prescribed by the cubic equation; its shifted fourth kernel is counted by a product divisor even without a fixed \(D_1\). Filling in arbitrary second moments instead has an elementary volume obstruction.

[Hybrid sample amplification](../notes/hybrid-stride-level-window.md) explains what an arbitrary row-bin explanation for the true level-window mass would require. Preserve the same actual \(A\) and exact level. After removing the short initial root interval via Hughes–Wooley, the global fixed-input bin discrepancy has a power independent of how close \(P\) is to \(n\). This makes both \(u\) and \(b\) genuinely numerous, and obtains \(R\gg n\) separated actual large values if the near-maximal windowed contribution occurs. Completing the root sums and taking absolute values of all Gram entries remains at the \(n=M^{1/2}\) boundary, even if every individual entry has a square-root upper bound. Seeking signed inter-prime cancellation, or using same-input prime/ordinary labels to force two exact equations, is the concrete next analytic task. No window concentration is yet forced for the generic mixed sum, so keep the unwindowed successor too.

Lean verifies the algebra behind the carry, norm-circle and fixed-tensor results. Reproduce independently with `lake build` on the pinned toolchain; use `python experiments/two_anchor_horizontal_checks.py` for finite mixed-label identities and exact counts. Neither check proves the general eighth moment.


## Follow-on: magnetic CRT eight-root classification

The long-trace and cyclically nonbacktracking inverse notes use the actual same-input CRT graph, after all root deletions, and retain exact integer cubic score. At \(1/3<\kappa<1/2\) the magnetic eight-trace, modular fourth orbit saturation, and divisor pruning force an octagon or two squares with one common vertex; across prime pairs the lower bound is \(n^{2+4\kappa-O(\delta)}\), up to prime logs. No independent choice of modulo-\(p\) and modulo-\(q\) witnesses is used. A bipartite square has separate ordinary defect in \(pq\mathbb Z\); on the remaining figure-eight, the two ordinary defects need not be fixed or opposite. Fixing one such actual defect and its nonzero cubic score is a cheap branch, not a solution for their full range.

* For two squares sharing one vertex: estimate exact signed square-score collisions in the actual rooted-neighborhood graph. The elementary possible count \(P\Delta^5\) still exceeds \(n^{6\kappa-O(\delta)}\) for every allowed \(\kappa\); improving the power by a fixed amount as \(\kappa\to1/2\) would matter. Equal exact norms, equal exact horizontal differences, or a short predicted list of ordinary levels are separate controlled branches.
* For a simple octagon: split it into two opposite length-four paths with the same pair of residue endpoints. Study exact path-score equality on the same actual lift. A genuine extra mixed invariant or a relative estimate in the endpoint class is needed. Merely summing over \(\ll M/(pq)\) possible total ordinary defects, assuming independent graph edges, or applying an average to arbitrary complete-grid lifts is not sufficient.
* Independently, the long trace allows exact lower moments, low-height CRT quotient flags, and a bounded circuit-rank relation. The finite 16-root construction demonstrates that several nonzero simple-cycle scores can cancel in a single active walk, even with all first three signed moments zero. Do not infer individual zero scores.

The unrestricted theorem and exact private residual remain open. Formal Lean build evidence in the preceding checkpoint is unchanged.


## Follow-on: weighted octagons and three-prime boxes

The weighted PSD trace removes both short returns and two-square articulations without requiring a single root per CRT cell. Choose \(a>5/6\) fixed and \(b>0\) arbitrarily small with \(a+b<1\). Per good pair \((p,q)\), there are \(n^{6-3(a+b)-O(\delta)}\) genuinely simple eight-root cubic collisions, while the connected-path plus binary-divisor upper is \(n^{6-3a-2b+O(\delta+\eta)}\): the gap is now the **smaller prime's scale**. The root set can be chosen injective modulo \(p^2\), leaving no affine-line pair of matching four-paths and allowing adaptive compressed residue exclusions before the final exact divisibility. Ordinary defect zero and sufficiently narrow actual ordinary bands can also be cut via the independent path length-resultant argument. The generic, large-defect upper remains open; neither an inverse theorem nor small-\(b\) extrapolation proves a fixed saving on its own.

* Try to save a fixed power depending only on the large \(p\)-scale (rather than \(b\)) in the true count: exploit four distinct \(p\)-rows and their prime-square injected, nonzero, signed compressed chord scores. Actual connected-path readout is mandatory. Any new averaged prime estimate can be combined with a sufficiently small fixed \(b>0\).
* Arbitrarily assigning one length/ordinary label per completed partner would make the qualified resultant cuts tautological. Preselect the list from already exposed roots; to handle the remaining ordinary band, derive a structural cover or retain the true distribution of these labels.
* The three-prime tensor route forces different linked residue partitions on the same eight roots, with a simple factor-\(R\) remaining upper gap. An actual nonzero-defect proper box was constructed. Separate low flag entropy, genuine weighted carry bounds, or extra independent mixed labels are needed; the periodic gauge alone cannot remove all carries.
* Projected carry width and joint exact moments have proved useful for local exclusions, but the recorded graph examples show that small quotient flags and global high spectral value alone do not imply a low-height additive-separable lift.

Main proof and exact private residual remain open. The new finite matrix and CRT box checks are reproducibility aids, not claims about the asymptotic estimate.


## Follow-on: noncommuting matchings and actual resultant off-diagonals

The partial-transpose route chooses \(p\asymp n^a\) and two independently ranged small primes \(q\asymp n^b,r\asymp n^c\) on the **same eight actual roots**. The partner permutations at \(q,r\) are inverses, so their union splits into two actual four-point blocks. At equality of exact scalar cubic sums these blocks share one nonzero exact \(t\), carry \((qr)^2\) in each nonzero resultant, and have the same sidewise residues modulo \(p\). By summing \(p\) before cutting equal or shortlisted resultants, one keeps many actual \(R\ne R'\) pairs even at \(a>5/6\). Small reduced cofactors are also negligible. This is a necessary-structure inverse, not a replacement for a target-scale estimate. The private original theorem is still unresolved.

* Reuse the \(q^2r^2\) gradient identity with actual plus roots, the exact shape-factorization at \((t,R)\), and the adaptive \((H,Q)\bmod p^2\) hidden-row test. The missing ingredient is to cover or bound the fully spread labelled off-diagonal. Do not assume independence across \(p,q,r\) among already chosen local witnesses, or claim a higher-congruence identity from the dominant \(p\) shell alone (it has local Hensel freedom).
* For the generic simple octagon count the smaller prime gap is still the target. Try a true same-input normalized chord spectrum or actual length-coordinate average whose saving depends on the large \(p\) scale, rather than obtaining another positivity inverse. The two- and three-prime taxicab examples rule out deterministic emptiness, even with prime-square injection and genuine nonzero resultant differences.
* Several independent directions remain runnable mathematically: a true bound for averaged path-score energy, additive/square-defect distribution at the same exact \(t\), or a global comparison of the many three-prime high-score families. None follows merely from local norm equality. Exact finite tests are reproducible in the new experiments.


## Follow-on: exact statement and complement

The exact public task has the density gate \(n>M^{\varepsilon/3}\), eight distinct roots, no marked equality of an ordinary or square pair-sum across signs, nonzero whole ordinary defect, and a forbidden representation of the first positive triple by any one \(P\)-value in \([1,M]\). All excluded strata are target-sized on the fixed-cubic monotone tail, and the sparse side of the gate follows from the trivial \(M^\eta n^6\) estimate. The equivalence to the all-tuples \(M^\eta n^5\) moment is now exact; it does not conflate the reported private `sorry` or the weaker #5737 public transfer with a proof.

Do not spend another round on the fixed-resultant diagonal or the excluded representable triple. For an unrestricted inverse with exponents \(a+b<1/2\), the complement count cannot explain its aggregate. At the large dominant-prime scale, use CRT-capped anchors when subcontracting exclusion counts; a direct aggregate subtraction is too costly. The small-prime derivative congruence on the paired resultants is a Newton consequence, not an additional non-tautological selector. The Lean algebra confirms this and the hidden-row uniqueness; it does not establish the missing global same-input energy bound.


## Follow-on: long-gap selectors and compressed partner averages

A new exact five-anchor argument uses the cross-gap **inside the block containing two unexposed roots**, not the hidden p-chord. It handles a prescribed resultant difference even though eliminating the hidden-row stride variables directly could give a tautological resultant. The reducible scalar \(P(Y)-W\) case is negligible by a two-cubic divisor bound or a saved dominant residue label. The true surviving long-gap fibre can avoid every specified affine/conic selector, every short adaptive list of resultant differences, and all short physical gaps. A derivative-divisor coloring made the vertical-selector bound uniform for each fixed \(P\), rather than relying on primitive roots.

* For the generic fully spread five-anchor fibre: test a global common-label or spectral input, not purely local lift uniqueness. The exact cubic/resultant equations provably allow locally open \((u,v)\) projections and the recorded finite witnesses survive the dissipative cuts.
* In the same-prime BSG branch, use true normalized chord values, not uncompressed generic cube residues. Small normalized-span GAPs are excluded even in arbitrary rank; the balanced thick rank-two bound remains one \(P\) too large in the genuine double-shift witness graph. A same-input overlap bound across row starts or a signed mean is a concrete successor.
* At fixed \(t\), compare associated block directions only when actual p-corresponding displacements are short; the average \(K^4+n\) does not estimate complete long families. Do not infer that the bound or any own-layer inverse proves even a generic fixed power saving below \(n^6\).


## Follow-on: frequency combs and typical Bohr periods

A near-maximal actual fixed-cubic high-value set has nonconcentration in real frequency intervals at about \(M^{-2}\), and cannot live on any single thin comb. The fixed-\(A\) composite-modulus determinant removes typical balanced two-period boxes; a three-period analogue uses a genuine two-dimensional dual index projection and an actual noncoplanar determinant, with a separate vertical-plane occupancy cut. These are proved model exclusions, not a statement that all high-value sets admit those models. The fully diffuse spectral case and adaptive atypical moduli remain open. The output \(\ll n^5 M^\eta\) is not obtained.

* A concrete next step is to relate the near-maximal same-input \(p\)-stride BSG or the Fourier restriction \(TT^*\) defect to these excluded real models. A small modular common-score alias set alone is not independent spectral structure, and periods chosen from the same data might be exceptional.
* An artificial scaled Sidon spectrum has the same coarse frequency spacing and fourth moment but eighth moment \(\gg n^6\). The needed power cannot follow from coarse interval density or an arbitrary porous-set statement alone. Keep the actual polynomial root congruences.
* Finite verification covers effective cubic fibre periods, exact deck translations and the artificial Sidon example. Use the formal Lean algebra only for its precise local identities.



## Follow-on: fine-grid dual rank and sharp interval spread

Near-maximal eighth moment leads to high additive energy of the actual high-phase set on a translated sufficiently fine prime grid. A proper carrier GAP of volume comparable to the high-set size yields many actual cubic differences inside a lifted dual lattice box. The volume-to-determinant ratio is much too small at the fine scale unless that box is lower rank. Rank one contradicts the cubic AP cap. In every fixed balanced rank, the short polar vector has no possible nonzero generator coordinate, giving an unconditional exclusion of that model. No theorem forces such a carrier.

At \(M\asymp n^2\), remove actual heavy short root intervals at the eighth-moment scale and use their neighborhood density in the Fourier transform of a squared sinc majorant. The genuine high set cannot concentrate on \(n^{4-\rho}\) arbitrary physical intervals of total length \(n^{-2+o(1)}\). For rank two the unbalanced dual relation leaves one rational deck, whose modulus must be subpower in the inverse loss limits. The remaining long step creates a genuine phase progression of \(n^{4\pm o(1)}\) positions, and Fejér pins real cube-polynomial phases to width \(n^{-4+o(1)}\).

* Continue by treating the near-critical steps with a rational approximation or planar dual lattice. For an integer modulus \(k\) and reduced approximant \(a/k\), the true modular score window length is \(O(k/L+k|\omega-a/k|M^3)\) where \(L\) is the phase-progression length. Prime-power multiplicity profiles and prior removal of heavy true residue classes are useful when this length is below \(n\). At \(k\asymp n^5\), a paired approximation can leave a genuine window of length \(n\); at that threshold neither multiplicity cap nor one-coordinate volume saves by itself. A complementary route is to prove that an efficient true spectral carrier (beyond small doubling) must exist.
* A single narrow phase arc cannot force small root occupancy: \(A=s[1,n]\) has an arc centered at zero at steps approaching \(1/s^3\), and analogous obstructions at arbitrary polynomial height arise by pigeonholing. This does not construct a near-maximal time interval thickened carrier. Keep the actual joint phase progression and measure requirements.
* Exact local matching identities and moment-preserving trimming from prior checkpoints still apply; none gives the target \(M^\eta n^5\) by itself. Finite experiment checks the multi-coordinate Fejér/Parseval and deck identities, not the asymptotic conclusion.



## Follow-on: balanced denominators and local determinants

For the rank-two unbalanced physical carrier at the critical \(M\asymp n^2\) density, thin-comb exclusion and a uniform rational-window root bound force a convergent denominator \(q_1\in[n^{5-\rho},n^{5+\rho}]\) for any fixed small \(\rho>0\), if the inverse losses are small enough. Then an exact integer \(k\) for each actual root satisfies both a true congruence \(a_0P(x)+k\equiv0\bmod q_0\) for the preceding denominator and a distinct small real approximation. Weighted monomial determinants are divisible by \(q_0^{\sum j}\) but are too small on physical root boxes of side \(n^{4/3-\gamma}\). On the resulting low-degree curves, unequal-box counting handles high coordinate degree and exact resultant congruences handle the other components, including bounded resultant-content loss at the finitely many bad primes. Root subboxes push the uniform predecessor exclusion up to \(q_0\le n^{9/2+1/300}\). Both cuts are mathematically strict and concern only this carrier shape. The cubic \(M^\eta n^5\) target remains open.

* For the remaining \(q_0>n^{9/2+1/300}\) branch: the two true convergent index coordinates obey \(q_1k_0-q_0k_1=\pm P(x)\). A determinant that merely augments the monomials with both indices and vanishes because of this identity supplies **no** new selector. Look for an independent form (for example an actual difference-of-root construction) or an averaged cross-input argument, rather than treating the two errors of the same real phase as independent.
* The pure-cube norm/square example rules out a fixed saving from only an \(M^{o(1)}\) aggregate modulus of independent square tests on a fixed residue fiber. These are geometric candidates, not an obstruction to a true estimate. The next inverse needs exact square correlation or a combined prime range. For the common-set modular window, arbitrary admissible dilation is rigid, but its exceptional denominator cannot be declared typical.
* A distinct open task is to derive a controlled spectral carrier at all from the large additive energy of actual high phases. Pursue this in parallel with the balanced denominator branch; the fine-grid proper GAP cuts are not a Freiman theorem nor a generic fixed-power moment improvement.

**Sharper endpoint.** The uniform bound now reaches \(q_0\le n^{41/9-\tau}\) for fixed \(\tau>0\). The exact graph \(x=R(k)/D\) yields its congruence modulo \(D^3q_0\), giving \(k\)-pitch \(D^{1/\deg R}q_0^{1/(3\deg R)}\) and a root pitch through the real polynomial leading coefficient. A nonconstant denominator on a linear-in-\(x\) factor is cut by an ordinary nonzero resultant and divisibility. Degree-two factors combine their exact resultant progression with unequal-box counting. At the endpoint the degree-three auxiliary factors attain the counting budget, and such a factor can follow the cubic congruence modulo a variable prime power. A second representation of the same convergent errors is tautological, so a new independent input is needed for that branch.



## Follow-on: two balanced convergents and direct cube classes

The critical rank-two real carrier has two consecutive denominators both about \(n^5\) in power scale. A wider index box \(L=n^{1-w}\) with root side \(X=n^{4/3-w/6}\), \(w=5-\log_n q_0\), lets the exact congruence alone force a bounded-degree curve while its roots fit only \(n^{2/3-5w/6+o(1)}\) boxes per index bin. The weighted shape count excludes every fixed \(w>0\). At the truly balanced endpoint the short list of potentially rich shapes has \(d_x=3,d_k=2,3,4\), all monomials obey \(4i/3+j\le4\), and the actual composition \(Q(x,-a_0P(x))\) has large common coefficient content with \(q_0\). An index-linear factor with enough actual points creates a short-denominator rational approximation to the same phase, so it contradicts the proved earlier-predecessor cut. The exactly shared convergent equation \(q_1k_0-q_0k_1=\pm P(x)\) is not a second independent small error.

* For the high-content curve shapes, investigate their normalization/arithmetic rather than summing a generic Bombieri–Pila upper at equality. Coefficients are polynomial height from fixed-size evaluation minors; genuinely rational models can be attacked via denominator resultants and congruence-lifted polynomial leading coefficients. For positive genus the usual square-box elliptic improvement does not automatically transfer at the required anisotropic exponents, and generic uniform bounds cannot be presumed.
* On the direct scalar side, the signed triple pair product \(D=(X+Y)(Y+Z)(Z+X)\) obeys \(S^3-3D=t\). For a prescribed cube class and exact nonzero level, the pure cubic field norm controls all lifts by \(M^\eta\) with a uniform unit separation; this costs the target across five actual anchors. Equal and small reduced cofactor cube classes are allowed to be selected from the actual two triples. Unequal-box and monic elliptic estimates yield a square-class saving below the critical bound. A general fixed cubic has the extra depressed \(kS\), for which the exact cube-class result has not been established. No assumption puts the generic collision on a short power-class list.
* Exact same-five-anchor rational secants realize arbitrarily large logarithmic lists of admissible integer completions and disprove any constant algebraic selector. This is no obstruction at the \(M^\eta\) scale. Do not replace generic average work by proving one finite local selector. The planar weighted graph method also cannot be projected into a scalar martingale identity without a new frequency input.

**Genus-zero exit.** The normalized rational factors now have a proved subpower count at each balanced box: for at least two poles use the denominator resultant divisibility and Thue/norm count of primitive parameters; for one pole use the strengthened product modulus on the polynomial parametrization, which gives leading coefficient \(\gg q_0^{1/3}\) after progression lifting. Polynomial height of normalized maps follows by fixing three smooth actual points and bounded-degree elimination. Thus the genuinely balanced high-content branch can be restricted to positive geometric genus. Do not cite a square-box elliptic bound as the missing general rectangular estimate.



## Follow-on: complete critical rank-two exclusion

The unbalanced predecessor argument left two consecutive convergent denominators about \(n^5\), and the true balanced local factors could have large effective resultant content. The top-form coefficient-sensitive count first rules out every mixed cubic term and the quartic top. In the remaining Weierstrass-type shape, the true modular roots occupy \(x\)-progressions of pitch \((q_0/g)^{1/6}\) and the quadratic index coefficient retains the large \(g\) factor after making the polynomial primitive. Writing the new root variable as \(t\) and using \(w=tk\) for \(k\ne0\) makes the large quadratic coefficient the *sole* degree-five top term. The per-box count has exponent at most \(3/10-(\log_n g)/150+o(1)\), below \(1/3\). Complete summation beats the number of boxes. The rational factor proof is an independent cut, not a genus assumption of this closure.

* Thus the real phase in a true near-full critical Bohr arc of width \(n^{-4+o(1)}\) either lies at a small rational terminal denominator or has the large jump described in the rational-window note. The latter requires a new next denominator beyond \(n^{7-o(1)}\). For a terminal rational phase of denominator between \(n^{4-o(1)}\) and \(O(n^6)\), no such arc can contain near-linearly many actual high roots. For an unbalanced fine-grid rank-two spectral carrier the potentially huge jump is instead cut by the uniform thin-comb exclusion.
* Every integer rank-two progression of volume \(n^{2+o(1)}\) is now excluded as a container of near-linearly many genuine \(P(x)\)'s at \(M\asymp n^2\), without a typical-period hypothesis. Bounded physical generators follow by cutting the genuine coefficient rectangle by the score range strip and using a two-dimensional reduced basis. A large common gcd or a narrow root span costs an eighth-moment power by actual root trimming; the remaining modular inverse supplies the terminal phase above.
* For a fixed-rank proper spectral carrier the true lifted dual points project to an integer score progression with volume \(n^{2+o(1)}\), and a true anchor puts near-linearly many roots there. Their active rank must be at least three and the extra slice count polynomial, not merely a formally bigger rank. BSG applied to the phase set still does not imply a sufficiently efficient bounded-rank carrier, and the active rank-three (or greater) arithmetic remains a genuine next structure question. None of these inverse exclusions proves the \(n^5M^\eta\) target, or addresses all sparse \(M\gg n^2\) regimes.
* The independent rectangular coefficient-height lemma from the scaled vanishing lattice may be useful on future unequal-box curve slices. Multivariate congruence constraints should not be counted as independent if they come from two witnesses for one identical phase.

* An elementary zero-residue bound now controls nonzero actual pairs satisfying \(d\mid P(x)-P(y)\) by \(M^\eta(1+M^3/d)^{2/3}\), by counting the ordinary gap and the Eisenstein norm in two ways. Apply it to long coefficient axes only after subtracting the \(K\) diagonal pairs from the fiber lower \(K^2L_i/W\); balanced high-rank fibers may otherwise consist of singletons. Freezing one coordinate in rank three supplies genuine dense rank-two *difference* structure, not a near-full rank-two root progression. The nonzero translated residue problem for actual chords remains the concrete next use.


## Follow-on: true rank-three slices and residue trees

At critical density, freezing one coordinate of a balanced three-direction score box gives a dense centered rank-two box of genuine nonzero differences. Do not try to freeze two axes by counting the diagonal: the no-axis witness in the slice note is legitimate as a combinatorial model, not a cubic construction. The exact long-gap congruence forces a single primitive coefficient ray per true gap when the steps have small gcd, but generic sets have enough differences to populate the indicated number of rays. Derivative-gcd trimming cuts every large shared divisor \(g\ge n^{5/3+\rho}\) of two unfrozen steps. The strengthened zero-residue bound does not control arbitrary nonzero score residues.

* In the coprime-like range \(d_1,d_2\asymp M^{8/3}\), \(L\asymp M^{1/3}\), the genuine occupation to beat is \(M^{2/3-o(1)}\). An aggregate local-square test of size \(M^{o(1)}\), even jointly over the centered coefficient box and with a true Eisenstein norm candidate, permits this order. The actual generator average strongly separates genuine chords from the relaxation, but cannot reject the adaptive exceptional generator. A new input must retain the actual square or the joint incidence of several chords at shared true roots.
* The large-branching alternative is not solved by more generic small-doubling work. An integer growing-rank digital score sample meets the earlier real Fourier and interval-dispersion requirements without a bounded-rank full carrier. Those scores are **not cubic**. Tree counting eliminates separated digit boxes of low branch dimension via the actual polynomial map, uniformly through critical \(p\)-adic branches. It can also remove one actual marked chord at target scale by mixed Hölder absorption with \(\theta=1/3\). Do not assume arbitrary progressing sets or a BSG extraction impose this digital hypothesis.
* Two convergent coordinates for the same scalar phase satisfy an exact score relation; counting them as independent is tautological. A possible structural successor is to retain two truly independent forms from different actual chord incidences and exploit the resulting two exact congruences in one determinant or signed square average. At the target scale \(n^5\), independently investigate an average across actual different signed-triple classes or another method that does not depend on a near-maximal \(n^6\) inverse.


## Follow-on: true weighted triple means and affine cube classes

The corrected depressed triple product \(E=3D-kS=S^3-t\) handles actual affine and rational comparisons of cube classes at the genuine \(M^\eta n^5\) scale for any fixed cubic. Two branch points in a fixed field give a different target-scale selector via fractional ideal cube classes, not via the false claim that a nonhomogeneous cubic is a homogeneous binary Thue equation. For the original product label, allowing the branch field to vary brings back its \(3\)-torsion multiplier.

* Young and Cauchy convert the actual same-original-class eight-root sum, including both leftover anchors, to weighted equal-score six-root sums over class labels. We now have the target-scale bound for the whole small radical range up to \(M^{1/2}\) at \(n\asymp\sqrt M\), for near-full effective modulus, and for the marked large-prime branches in the note. The small radical estimate uses the total number of actual possible \(D=dV^3\) values and the \(S\)-stride rectangular curve bound. A single rare pointwise bound or a generic class-group mean does not estimate the outstanding actual weighted sum.
* A true fixed-five parameterized family shows at least \(n^{2/3-o(1)}\) distinct affine comparison classes even with a noncube remaining signed score and every signed triple of distinct roots nonrepresentable by a cube. The pointwise uniqueness of an adaptive short list is thus genuinely false; the obstruction is local and nowhere approaches an \(n^5\) counterexample. The fixed score surface is geometrically integral over its ordinary-sum field; introducing all its unknown coordinates or independent one-known-root triangles cannot provide a new nonresonant rational cube identity.
* Concrete next work: in the intermediate radical band, use the common *actual* ordinary pair sums and corresponding endpoint residue branches of two equal-score triples. For one large prime the exact fixed-pair-sum binary norm argument already pays the target. A distributed product of medium prime factors requires a coupled allocation and no double counting; generic codegree axioms permit excessive weighted energy. Independently work on collisions with two different original classes via a true averaged comparison, rather than force these actual partners into the disproved pointwise short lists.
* The random-generator artificial model also passes the low-prime residue-tree exclusions, while remaining arithmetically artificial. This rules out promoting the thin-tree cut to an abstract inverse solely from generic moment/doubling and real interval spread.


## Follow-on: composite mixed moments and two true score norms

The unshifted original same-class mean now has a new mixed three-cube input. The pair sums \(u_i=e_i t_i^3\) retain at least one true root through a weighted Cauchy bound. Group exact phases by denominators of a clean cube-free divisor \(q\mid e_3\) coprime to \(e_1e_2\), complete at the small denominators, and use the cubic Weyl inequality at the large denominators. A complete second-moment estimate holds uniformly even at nonunit roots of cube-free moduli. The entire small-cancellation branch \(e_1e_2e_3=dc^3\), \(c=M^{o(1)}\), reaches \(n^3M^\eta\) weighted-six energy for \(\operatorname{rad}(d)\le M^{11/14}\), with \(M^{5/6}\) for the regular full-pitch bounded-largest-class stratum. Separately, compression by the actual gcd combined with Minkowski cuts \(g\ge M/n^{3/2}\) at the true \(n^5\) scale for the marked eighth moment.

* For large cancellation \(c\), the congruence \(F(S)-L\equiv0\bmod dc^3\) is exact and gives enhanced Hensel pitch on regular roots, but both triples in \(\sum_{d,L}r_d(L)^2\) can have different \(c\)'s. Paying the whole number of \(c\)'s by Cauchy can lose the gain once the pitch reaches \(M\). Away from the all-root gcd, at an odd prime shared by exactly two signed pair sums, the actual roots lie in unit \(\pm r\) residue classes. A next step is to combine the two actual-root congruences and preserve true memberships without replacing them by independent ambient residue counts. In the latest aggregate cut a single exposed pair bounds the entire prime support by its true sum and difference; retaining two squared-edge endpoints on average gives pitch \(cC_0^{2/3}\) across all orientations. Intermediate cancellation remains.
* A separate two-score norm pins both true signed triple scores, or both true residual pair scores after two extra anchors, when a short list of their power-class ratios or suitable rational classes is given. Cost \(M^\eta(1+J)n^4\), not \(n^5 J\). This does not bound the generic off-class contribution; at fixed four actual anchors there can already be \(\Omega(n)\) true ratios even with all signed three-cube representability exclusions. The bare anchored average is exactly \(\sum_\delta D(\delta)^2=T\).
* Keep the signed resultant off-diagonal and actual long-chord geometry as independent frontiers. No result here reduces arbitrary eight-tuples to equal original classes, small cancellation, or these marks. Unweighted means, finite residue witnesses, and high-energy inverse exclusions are not the missing weighted theorem.


## Follow-on: nonunit moduli, actual gcd, and cancellation primes

The full normalized cube-free modulus does not need coprimality with the other two coefficients: at each reduced denominator their common parts are disjoint after the triple gcd is removed, and the potentially expensive single nonunit term is absorbed by the actual ordering of coefficient size and cube-side length. Choose the smallest or middle coefficient as the exact congruence modulus when it reduces the Weyl cost.

For a general fixed depressed \(k\ne0\), exact gcd \(g\) divides a nonzero actual score. Weighted energy may therefore be split by \(g\) with a subpower factor inside each \((d,L)\) label. The linear term gives \(kS_0\equiv L/g\bmod g^2\), sharpening the normalized side from \(M/g\) to \(M/g^3\) while the cube parameter still has side \(M/g\). This cuts all \(g\ge M^{1/18}\) at critical density. Below this cutoff the normalized coefficient triple has bounded common gcd; its carry can increase only by a factor supported on the part of the original cube-free label divisible by \(g\). Carry-aware dyadic summation with the true \(\sum_g n_g\) gives the complete branch \(1/2\le\rho\le4/5,\ c\le M^{5/6-\rho}\), with no restriction on \(r\).

* At \(\rho=3/4\), one regular cancellation prime of size \(M^{1/12+\xi}\) is removable using true residue cells, full Hensel pitch \(p^{3+v_p(d)}\), and a sixfold heavy-cell packing bound. Any product \(q\ge M^{1/14}\) of critical cancellation primes is removable, even completely smooth, since \(q\mid\Delta_L\) restricts the modulus labels per actual score and all three true roots have their derivatives divisible by \(q\). Critical lifts still give pitch \(q^2\), via a genuine quadratic at each odd prime.
* Remaining same-class bottleneck near the critical radical: intermediate predominantly regular cancellation, spread among small primes, with overlapping composite squared residue cells or differing squared-edge orientations. The known light-cell argument works for a jointly supported squarefree divisor \(q\); a bounded-overlap family would also work by heavy-cell packing. Arbitrary overlap cannot simply be treated as independent, and the pair divisor bound for heavy cells alone loses \(n/K\). Seek either an actual-weighted clustering argument using common prime support or a different incidence preserving more than one true endpoint.
* The generic unequal-original-class, resultant-off-diagonal and target-scale scalar long-chord estimates remain independent and unresolved. No bounded list of classes, generic low-rank carrier, or complete ambient residue test is a substitute for a genuine average on those actual pairs.

## Follow-on: closure of the full marked original class mean

For a general fixed cubic, [the new weighted proof](../notes/weighted-original-cube-class-closure.md) proves \(\sum_{d,L}r_d(L)^2\ll M^\eta(n^3+\sqrt M n^2)\), hence the marked eight-root \(n^5M^\eta\) bound at critical and higher density. This closes the earlier bottleneck about arbitrary overlaps of composite squared residue cells. Two large-cell incidences are charged differently: at fixed score each active large cell is charged to nonexceptional actual magnitudes dividing a nonzero \(F(x)^2-L^2\); globally the cell-normalized weight is charged to actual distinct pairs dividing a nonzero \(x^2-z^2\). The third cell is no larger than the marked one by construction. No circular heavy-cell packing is required.

In the smaller-pitch part, decompose all-root and critical supports by divisors of actual score and its discriminant. In each remaining dyadic piece the allocation count is \(J\ll M^{\rho+\gamma+\eta}\), but the actual shared-root second moment is only \(M^\eta n_*^3\): one true common root and distinct actual endpoints determine a binary pure-cubic norm, then the third partner is again a divisor fibre. The true mass bound \(n_*^2\sqrt J\), not an unweighted mixed ambient moment, combines with radical pitch to give exponent at most \(1/2\). Both triples may allocate their classes and carries independently. Finite exceptions and all-zero pair score are treated separately, not divided by.

The bound extends unchanged at target scale to subpower-degree graphs on original classes by Cauchy, but no result recovers such a graph from the scalar equality. This is not the unrestricted target. Next pursue (i) actual resultant off-diagonal through genuine matched cross-gap product classes, then the missing adjacent cancellation across matchings, and (ii) an independent \(n^{5+\delta}\)-scale weighted off-class/long-chord argument retaining an exact nonzero actual-root difference. Avoid near-\(n^6\) inverse hypotheses and pointwise short lists already contradicted. Do not change the primary task before the exact unrestricted public bound is proved and checked.

## Follow-on: actual complementary gap classes and side-only banks

In the true fixed-level four-block split, preserving the common product class of two independent cross gaps gives the target \(M^\eta n^5\) by a new product-character argument: sharing an actual endpoint in an auxiliary power-class moment enforces a nonzero difference of powers. The actual chord score fibres are divisor-sized. Together these give class-frequency sup \(n^3M^\eta\), mean \(n^2M^\eta\); noise tensorization on independent auxiliary prime coordinates has subpower cost because a polynomial-height integer has sublogarithmically many distinct prime factors. Whole resultant support reduces to this matching estimate when the missing adjacent cancellation support is known, when it is suitably compared, or over certain orientations by a nontrivial two-/three-anchor weighted residue-cell incidence. All power-class restrictions are on actual signed gaps, not artificial ambient values.

A separate reflected root \(t=c+d-a\), retaining the actual isolated root, yields the exact congruence \(F(t)\equiv F(b)-\ell\) at enhanced regular pitch and at the genuine critical square or cube pitches. Assigning a maximal actual cell and weighting by its population handles arbitrary overlaps in one center. Large summed incident depths also bound the mass of one block at target scale without comparison against its partner. This supplies useful paths into \(R\ne R'\), but no premise forces even one of these conditions on the unrestricted scalar fibre.

The actual ordinary pair label sits under a true mixed operator bound, since a nonzero same-row four-root score is a product of three integer factors. It allows independent per-own-outer-pair lists and a nonlinear exact bank combining the ordinary pair label with the square of the complementary pair's scalar score. One can subtract all sufficiently popular ordinary pair labels in a hypothetical \(n^{5+\delta}\) violation. The obvious modular promotion incurs real \(E_{12}/p\) aliases; separate sixth norms are insufficient. Try a joint-in-phase estimate preserving the shared scalar score or a new high-level cycle bound, not the average of the two independent modular tests.

The exact two-parameter family has two different, fixed nonzero-score ordinary defects; all scalar collisions between them are genuine before the divisor-small public exclusions. Each numerical resultant has squarefree varying part outside a fixed set of primes, which gives many truly distinct quotient classes at one first actual block. Both reduced cofactors are \(\gg M\) and no cross gap divides the other block's resultant after removing divisor-small slices. This does not contradict the desired weighted bound. The generic across-class problem and the mixed support case after these cuts are open. Persist the exact unrestricted main statement; no successor problem is selected before it is solved.

## Follow-on: actual square rows, critical divisibility and high-phase transfer

There is a new divisor identity for equal signed-square rows at a nonzero scalar difference. For sums, the ordinary-sum difference divides the prescribed score difference, then the unknown gap and the other ordinary sum have a fixed nonzero difference of squares. For difference pairs, write their ordinary gaps as \(gu,gv\) with primitive \((u,v)\); the shared quadratic label forces the ordinary midpoints into the opposite coefficient roles. The fixed difference determines \(u-v\) up to divisors, then \(uv(g^2-w^2)\). The apparent zero norms contradict the simultaneous strict midpoint inequalities within a fixed actual sign pattern. This supplies unrestricted real-phase square averages for the ordinary/square/cofactor mixed comparison tools, but no surviving scalar configuration is assumed to carry an auxiliary relation.

To remove a large smooth common cubic value divisor for \(k\ne0\), split at a new common derivative-related divisor of the actual pair. At a good prime a critical root can share a score either with its own quadratic critical disk or with the simple root at its reflected residue \(-2X\), which explains the second quadratic factor \(3Y^2+4k\). In the remaining bounded-depth cells, the true progression and derivative gcd force only constantly many ordinary defects at the required threshold. Critical prime powers, including fixed bad primes, use an honest quadratic local isometry and bounded precision losses. For pure cubes this second factor degenerates; retain the previous root-scale normalization, not this bound.

The exact Fourier coefficients of the real eighth mass are nonnegative counts of actual defects. Away from zero, divisor averaging against shifted rational grids and Ramanujan sums gives an explicit fifth-scale transfer; the same machinery with a lower even power of the scalar sum cuts wider arcs at controlled amplitudes. The modular parabolic bank has a strong joint upper bound on the large true scalar spectrum: its nonzero outer quadratic kernel is a scaled Fourier matrix, while the inner ordinary row follows Montgomery–Vaughan and the true \(\int S(\beta)|F(\beta)|^4\) bound. Its zero mode is still the exact (T_8) term, and cannot be dominated from below by the centered modes (a genuine scaled cubic interval exhibits a local obstruction). Continue on the complement and preserve the exact equalities; do not claim a solution from equidistribution on denominator masks alone.

Generic different original/resultant classes and admissible long-chord cycles are still unresolved. Existing ambient asymmetric fixed-level bounds, even the pure-cube \(M^{11/6+\eta}\) estimate in [Chen–Kerr–Maynard–Shparlinski, Lemma 3.12](https://arxiv.org/pdf/2011.09306), are weaker than the elementary actual \(n^2M^\eta\) fibre at \(n\asymp\sqrt M\); no support-sensitive analogue is assumed. Concrete next input: exploit true square/cofactor row information in a joint signed chord detector, or get new nonzero cross-level correlations in endpoint-disjoint cycles. The all-distinct, nonresonant exact target must still be proved before selecting any new project problem.

## Follow-on: extremal affine compression and linear score transversality

The target-scale extremal function over an affine-closed polynomial family gives an unconditional structural reduction on any unbounded record sequence. A polynomial-height representative of a maximizing cubic may be chosen by rank zero/one/two on the actual ordinary/square defects. For affine cubes one rational shift from a nonzero recorded quadratic suffices. Any short actual root interval or progression gains its index-height ratio raised to \(\epsilon\); this is a relative estimate against the maximizing \(T\), not absolute pointwise control on every set. Primitive cubic fibres modulo \(g\) fit \(3^{\omega(g)}\) progressions of pitch \(\prod p^{\lceil e/3\rceil}\) by Lagrange interpolation. Grouping actual same-residue chords, then summing at nonzero two-chord levels by divisors (handling zero separately), makes every disjoint pair with common score divisor \(\ge M^\kappa\) negligible. All coefficients and denominator losses used in this reduction are uniform.

The fixed scalar band removal can be transferred to an additional fixed integer linear score form on any of the eight roots. For the Fejér detector after exact orthogonality, group shifted root phases by their coefficient. Multiplicity seven leaves one actual root as a scalar band. Otherwise the exponents lie in the convex hull of the \(6+2\) pairs at distinct shifts, so positive-kernel AMGM transfers to \(|F|^6\) times a short chord selected in the \(|F|^2\) factor. This handles near-opposite cancellation as well as near-same-score collisions. It also verifies any bounded list of subtotal windows with arbitrary centers, but not tuple-dependent forms or a polynomial menu of centers. Public-predicate exclusions are uniformly cheap here: use the genuine two-label square mean for equal ordinary defect even when the depressed triple product vanishes, and separate zero scores in the representable-triple excluded branch.

Off-diagonal continuation: after these removals, all genuine chords are long, their distinct absolute scores separated, and their proper signed subtotals large; any two disjoint scores have no shared positive-power divisor in the extremal scale. Apply a new joint weighted estimate to the remaining large-denominator signed square sieve, preserving actual root membership and the simultaneous quadratic carry. A worthwhile concrete input is average occupation of the nonaligned prime-cube fibers of the true six-anchor weights, not a fixed-prime local cap. Neither (3) alone nor thickening the complete true score support closes that average. The original exact public theorem is still OPEN, so no new source problem is selected.

## Follow-on: discrete positive filters and cross-prime low-digit spread

The Fejér/AMGM score-form proof works with the positive uniform measure on the exact finite cyclic subgroup of a given modulus. A distinct pair of coefficient shifts \(c,d\) transfers an extra congruence to one true chord divisible by \(q/\gcd(q,c-d)\); an outlier with seven common coefficients transfers to an actual root cell. The affine extremal height gain removes any independently prescribed large quotient modulus, even for physically dispersed score levels. An absolute fixed-step progression cut, separately, retains the true pinned-root congruence and real interval and depends on the number of allowed terms rather than their span.

The defect-plane restriction is uniform even for accumulating or migrating coefficient vectors. Wooley's nonsingular prime-power congruence theorem and the polylog prime covering in §12 supply the weighted sixth moment for the cubic and an arbitrary independent degree-one or degree-two phase of polynomial height. Thus a whole affine line in the exact moment defect plane costs \(n^5\), and one point costs \(n^4\) by three-monomial restriction. Scaling the three coordinate defects by \(M,M^2,M^3\) gives lattice covolume \(\mathcal H/M^6\); Minkowski yields a useful large-dual-height cutoff. The remaining fixed-cube plane is not treated by that cutoff.

At \(M\asymp n^2\), choosing one unit lift per residue to annul the middle digit of its cube modulo \(p^2\) makes a true input with modular energy at least \(n^6\) modulo \(p^3\) for that individual \(p\). Every nonzero chord is a unit modulo \(p\), so mere primitive local fibres are not enough. Derivative averaging shows the same specific coherent low digits cannot persist at most independently chosen comparable primes for one fixed actual \(A\), even with moving intervals. Treat a finite union of cores carefully: it can corrupt more than one preselected prime using different actual roots. The missing input is to bound all nonaligned jointly weighted configurations, not to assume one-prime square flatness follows from injective root residues. Continue on the exact public residual, which is still OPEN.

## Follow-on: adaptive separable and moving modular defect cuts

* Exact slot-specific equations: from six unknowns after two actual anchors, a single nonredundant separable polynomial equation supplies \(M^\eta n^3\), even with five primary-parallel slots. Genuine vertex-cover-two algebraic cuts and adaptively chosen nonsingular binary norms of two separable labels therefore cost \(M^\eta n^5\).
* Prime average: with forms fixed across primes of size \(n\), even shallow moduli \(p^2\gtrsim M\) with moving offsets give the target on average. Arbitrarily moving homogeneous slopes in two genuine defect axes are also allowed using distinct prime products of cardinality \(n^{2-o(1)}\) and a nonzero determinant argument. Separately, slope polynomials evaluated at arbitrary finite-field roots of a fixed algebraic tag have an exact nonzero-resultant / low-degree rational branch split.
* A pointwise AP selector after the same two actual anchors is false under the basic public/long/primitive predicates: verify the exact fixed-anchor line and proof that the displayed \(n\) levels need polynomially many progressions of length \(O(M^2)\). It only contributes \(O(n)\) and can be removed by other constraints.
* Next arithmetic step: retain the exact scalar phase through every local stage of efficient congruencing, derive the mixed sixth estimate at depth \(q\gtrsim M\) independently of terminal residue occupancy, and assess whether the full signed candidate weight produces one of the now-bounded two-anchor congruence sectors. For an averaging argument, explicit coverage (not one modulus per tuple) is still needed. The full fixed-cubic moment is not proved.

## Follow-on: keep the exact primary phase at deep moduli

* Retaining every original phase in the population-weighted form of Wooley's localization eliminates the final maximum-occupancy loss. At deep \(g=\prod p^b\), the true scalar phase plus one supplementary congruence has sixth moment \(M^\eta(1+M/g)n^3\) on regular roots, even with composite deep moduli and moving anchor-selected auxiliary polynomials.
* Moderate Wronskian valuations give explicit \(R^3(1+MR^2/g)\) loss. For a fixed global polynomial whose rank coefficients are primitive at the modulus primes, large valuations in the affine extremal model are localized by coarse interpolation. Then the remaining profile sum at \(g\ge M\) is \(o(T)\), without restricting the retained collision to regular roots. The heterogeneous version uses strong Hensel when a group has a sole outlier.
* Successor: the hard native \(p^2\) fixed quadratic selector remains separate (depth cannot be hidden), and the more important generic scalar obstruction is **coverage**: determine which actual primitive candidate weights yield these extra phases. A weighted signed character calculation must retain actual prior roots, same row \(p\) and the exact polynomial conditions; do not use global uniform residue population or a synthetic root set. Continue original theorem without switching.

## Follow-on: a target-threshold CRT inverse and native reflection connection

* Degree-normalized magnetic adjacency gives a true spectral inverse at \(T\ge n^{5+\delta}\), no near-\(n^6\) premise. In the small-prime actual multigraph it produces eight distinct root edges and exact scalar equality, normalized to \(T n^{-4(a+b)}\) per prime pair, for \(4(a+b)<\delta\). Vertex-color trace at large primes gives long vertex-simple cycles; its signed local score discrepancy removes the universal origin contribution.
* The real six-endpoint divisor-square weights with one native reflection mark are now bounded at the target regardless of actual fourth lift. After ruling out \(H=0\), the exact mark implies \(H\mid D\). Five exposed roots then produce a fixed divisor, with a separate bounded-degree exceptional count. A four-anchor ordinary/square pencil and algebraic tags give further valid marked sectors, but are not formal identities of a generic completed cube tuple.
* The actual short CRT pattern forces both missing-form moment congruences and therefore native reflection modulo the two primes. The exact reflection branch is negligible at the desired scale, but only a nonzero-polynomial divisor estimate is known in the modular remainder. Its bound \(n^{6-a-b}\) does not compete with \(T n^{-4(a+b)}\). Future work must exploit the two actual turn structures jointly, not just lower-moment divisibility counted separately. Equivalently a centered score bound above the origin-free filter would supply a new analytic input. Do not switch away: the original \(n^5\) bound remains open.

## Follow-on: six-root CRT hexagons and Vandermonde classes

* For \(T_6\ge n^{3+\delta}\), degree-normalized weighted trace yields many genuine six-root hexagons with two different cyclic matchings, retaining all actual edges in the CRT multigraph. To make the sixth-power spectral error small, use the nonreal Jordan-space bound \(2n_+(K)\le2N\), valid even unequal weights. Same-score repeats are \(M^\eta n^3\), hence removable.
* The cyclic matching implies equal ordered Vandermonde modulo both primes. Exact equality and, more strongly for affine cubes, equality of its rational cube class are closed. Per fixed positive triple, the negative primitive gap shape uses the uniform diagonal ternary cubic; one shape and scalar shift use uniform Thue. The shared class is the product of actual differences, not the prior product of pair sums. A general depressed linear term leaves the stated irreducible-plane-cubic loss except for special shapes.
* Successor: control the genuinely different Vandermonde classes on the two matched actual residue turns. Prime divisibility of a nonzero tag by itself averages the unrestricted \(n^4\) sixth-moment pool and does not yield \(n^3\). Candidate mechanisms include a mixed trace/score-discrepancy upper tied to the two actual matchings, or a Diophantine count of the primitive normalized gap-shape pairs that uses both moduli jointly. No full proof and no switch of primary theorem.

## Follow-on: primitive projective shapes and exact different-class hexagons

* A true \(p\)-matching preserves the projective gap direction of the known triple, while the \(q\)-matching changes it by the actual order-three rotation. Away from primes where the triple has only one residue, the remaining primitive gap direction lies in a lattice of determinant \(pq\). A shape-height cutoff \(K\lesssim\sqrt{pq}\) meets the sharp sixth scale by uniform Thue and the primitive count. Large shapes remain.
* The explicit positive secant family \(86 st\,U+(201s+674t)(sA+tW)\) gives true all-distinct hexagons at growing prescribed primes dividing \(t\) and \(s\), respectively. Its ordered Vandermondes are congruent modulo the two primes but have different rational cube classes (unit noncube certificate mod \(7\)), bounded common gcd, and large ordinary and square defects. After stripping the two forced factors, all nine cross-chord score polynomials are pairwise coprime. This precludes a pointwise exact-class argument, not a weighted average.
* Continue the genuine large-shape arithmetic. Candidate next input: a weighted estimate on two rotated primitive gap directions in the actual exact-level Thue family, jointly using both residue turns; the larger-sieve estimate based only on nonzero determinant divisors merely charges the \(n^4\) parent pool. No claim of complete proof.

## Follow-on: actual CRT squares at a fixed nonzero outer defect

See [the mixed trace note](../notes/anchored-crt-squares-at-fifth-threshold.md).
If the eighth moment exceeds the fifth-power threshold by a fixed power,
do not replace it by the sharper sixth problem. Multiply the true four-edge
trace by the four unused actual phases. This extracts, for typical small
moduli, exact eight-root relations with all scalar scores distinct and
nonzero square subtotal \(\ell\) fixed by the four actual outer roots. In
the pure cubic model the resultants scale by \((pq)^2\), and the three
defects by \(pq\). An upper on the weighted square completions at actual
outer levels, on the order of \(M^\eta n^5\), would finish the unrestricted
bound. The generic long ordinary defect has not been bounded. Keep parallel
actual edges and distinguish a cycle with four distinct residue vertices
from a nonbacktracking square whose projected residue vertex repeats.

## Follow-on: adaptive two-resultant curves and genuine fixed-corner families

For two blocks of equal exact score and five actual anchors, bounded-degree
curves in their two cross-resultants are an absolute fifth-scale cut as
long as the second resultant degree is at most two, or the explicit norm
and projection tests pass. See [the gap eliminant proof](../notes/two-resultant-curves-from-five-anchors.md).
Use [unpinched positive traces](../notes/positive-crt-traces-and-resultant-difference.md)
to force a true off-diagonal at the actual fifth threshold rather than only
near saturation. Its \(p(qr)^2\)-divisibility and known five-anchor divisor
multiplicity let one remove short adaptive resultant curve lists.

Do **not** aim for a subpower fixed-corner bound without stronger hypotheses:
[the regular construction](../notes/fixed-corner-regular-crt-square-obstruction.md)
gives \(\gg n^{2/3-a-b}\) fully actual completions with the same one inner
and four outer roots, exact prescribed prime valuations, macroscopic
positions, and relative primitive score gcds. These abundance and dispersion
tests remain pointwise or selected-family results, far below an \(n^5\)
counterexample. Next seek a genuine average in \(h/(pq)\) over actual outer
levels, or an independent restriction on joint \((R,R')\) not equivalent to
simply stipulating a short adaptive curve list.

## Follow-on: large-pitch actual-edge-colored fixed-defect squares

The [actual-edge color proof](../notes/edge-colored-crt-squares-beyond-small-moduli.md)
extends extraction to \(2a+b<1+\delta\) for \(a\ge b\), permitting comparable
moduli with \(pq>M^{1/3}\) at critical density. It counts outer repeats
after fixing the entire marked inner square to keep the division by
\((pq)^2\). It applies to an extremal input to allow the light-cell trim.
Do not assert the earlier subpower fixed-corner counterexample at these
higher pitches, and do not infer a generic upper beyond its range.
Next try the residue-constrained shifted three-root cubic surface at the
higher pitch, and/or a joint average preserving exact external levels.

## Follow-on: dominant reflected length pitch

Use [the reflected trace](../notes/reflected-length-trace-with-dominant-modulus.md)
with one small turn prime \(q\) and dominant alignment prime \(p\),
where \(a+b>1\) and \(a+2b<1+\delta\). It forces two genuine
\(q\)-chords with different ordinary lengths, their difference
divisible by \(pq>n\), and their exact cubic subtotal supplied by
four genuine outer roots. Label averaging loses only \(n^b\).
The exact equality of lengths is already removed at the fourth scale.
The next estimate must use the real joint weights on the nonzero
length discrepancy and outer score, not a union bound on a sublinear
list alone. This trace does not force the two ordinary CRT matchings
at dominant pitch.

## Follow-on: reflected row distribution and arithmetic cuts

The [dominant reflected-row argument](../notes/reflected-pair-rows-and-dominant-moduli.md)
now works without extremality; it supplies independent ordinary, squared
and scalar score discrepancy congruences and exact \(M^\eta n^4\) fixed
discrepancy cuts. When averaging the ordinary discrepancy over dominant
primes, separate the shared zero mode precisely. The remaining average
really has large-sieve error \(O(M^\eta(M+P_0^2)n^4/P_0)\), but its main
term is already the harmonic fraction of the true eighth mass. This is
not an upper bound for that mass.

A real fixed corner and real outer level still do not determine the
nonzero normalized discrepancy. All score resonances just listed are
removed on the correct normalized scales. The known symmetric one-place
cubic family is [negligible among the high-pitch ordinary squares](../notes/fixed-corner-fermat-rational-curves.md).
The [vertex pointwise obstruction](../notes/true-phase-vertex-square-trace-obstruction.md)
prevents gaining a proof just by changing the required chronology to
four distinct residue vertices. Next seek a new structured selector or
joint score-discrepancy cancellation after the true outer weights are
retained, or a wholly different approach to the eighth moment.

## Follow-on: adaptive cofactor weights and heavy-score structures

The [signed cofactor shear](../notes/cofactor-score-psd-and-signed-banks.md)
now truly keeps the actual third chord. The fake diagonal from a positive
bank is canceled by using its signed difference, and the exact-zero term
is already closed by the joint cubic/cofactor triangle divisor. A signed
nonzero-mode estimate, not pointwise positivity, is required.

The [heavy-level dual route](../notes/heavy-score-dual-and-penalized-carriers.md)
gives a useful independent plan: rank-one or thin-transverse carriers
at large pitch cannot support representative heavy scores on the relevant
pure-cube extremizer, including all prime powers. Balanced higher rank
would force concentration of actual pair scores along a transverse axis.
A narrow root packet has an exact Taylor/divisor upper that excludes this
concentration; a proof for arbitrary spanning roots is still missing.
Do not infer rank-one structure from the Balog--Szemerédi--Gowers step.


## Follow-on: signed actual-gap mean and independent cofactor phases

The [ordinary-gap profiles](../notes/dominant-prime-actual-gap-profile-mean.md)
each have an exact fourth-scale squared norm and the centered additive
large sieve removes the shared zero angle. The resulting signed lower
is unconditional for the *ordinary* tag \(d-h_1h_s\). It allows any
bounded-degree bipartite graph on the two true ordinary residue labels
at fixed exact scalar difference \(d\), including adaptable permutations.
The positive cofactor grid on each of the two true two-chord blocks
can be composed with this signed test; all three tags are genuinely
nonzero and their independently marked configurations retain mass
\(T/(\log n)^3\) when \(\kappa+(b+c)/2<\delta\). This is not a product
divisibility statement on any one tag. Continue with an **upper**
using compatibility of \(q_1\mid C_1-C_2\), \(q_2\mid C_4-C_s\),
and \(p\mid d-h_1h_s\), keeping the exact score and actual anchors.
The new [adaptive cofactor cut](../notes/adaptive-gap-cofactor-hypersurface.md)
can close supplied exact cofactor curves but does not currently force them.

The [reflected cofactor deficit](../notes/signed-cofactor-prime-deficit.md)
explains the precise current difference between this and the actual
synchronized cofactor tag \(d-h_s\Delta C\). Keep the true \(d,L,H\)
profiles. A prime average of the modular cofactor *off-diagonal* is
already bounded by \(T\), and the outer profile is at the fourth scale.
An exact fourth-scale bound on the inner joint energy in \((d,\Delta C)\),
or a one-sided lower-tail substitute, is still unproved. Higher-order
rank two is real; same-pair rank-two coincidence at a clean dominant
inert prime is [provably only a diagonal](../notes/inert-joint-cofactor-score-rank.md).

The [shared-root contraction](../notes/contracted-carrier-chord-stars.md)
is an independent successor: it forces true single chords inside
any contracted box, and the three-point determinant excludes a thin
transverse carrier even at a lower score multiplicity. It needs a
proof of physical transverse structure or a new argument for arbitrary
thick or high-rank carriers. An order-preserving Freiman interval model
does not preserve cubic metric differences. Do not claim that any of
these partial results close the public scalar bound.

## Follow-on: norm tags and small-prime restrictions

The [short actual-gap shear](../notes/short-shear-cofactor-prime-mean.md)
retains both true inner labels before projecting them. Its full finite
slope variance plus its exact joint diagonal yields a positive signed
average on most slopes in a sublinear integer family. A single tiny
rational shear suffices if polynomial-height denominators are allowed;
a [fixed algebraic slope](../notes/gaussian-cofactor-singleton.md) has
the same variance property. A supplied Gaussian or encoded tag supplies
two real integer coordinates and gives \(M^\eta n^2\) after an absolute
fourth-scale same-gap pruning. It does not follow that the unperturbed
cofactor slope has a good signed average; metric closeness of a rational
slope has no such implication modulo a prime. No short list of true
norms/encoded tags has been forced.

Use the new [paired discriminants](../notes/three-tag-paired-discriminant-cuts.md)
before conflating two independent local cofactor tests with two short
additional global integer labels. Their local center roots admit full
Hensel lifts, and the actual primitive long line has all three designated
marks without large common divisibility. A supplied global ratio class
is nevertheless a real fourth-scale cut. The [primitive cube-norm cut](../notes/primitive-discriminant-cube-norm-cut.md)
reduces a *supplied* exact tag to first-scale count when the outer
discriminant is in an admissible imaginary quadratic square class and
\(\gcd(C_s,d)=1\). Genuine next step: force a sufficiently short
joint list, or prove an actual average over these square-class/norm
constraints retaining the arithmetic dependence of both genuine blocks.

The [higher-moment fixed-defect masks](../notes/fixed-defect-weighted-sieve-masks.md)
are effective at much smaller primes. Use them if a structure theorem
can turn a heavy thick score carrier into narrow ordinary residue patches
or a logarithmically short list of possible actual scores modulo many
smaller primes. Its converse obstacle matters: \(O(\log p)\) scalar
scores can already cover every ordinary residue over one inert prime.
No general link from a thick carrier to such an ordinary restriction
is yet proved. Continue searching for new inputs rather than treating
one blocked route as a completed proof.

## Follow-on: crossed norm and true resultants

The [crossed-norm curve theorem](../notes/cross-norm-adaptive-resultant-curves.md)
is a direct new interface with the original \(R\ne R'\) residual.
Its actual Gaussian real coordinate is \(U=D-H(C_1+C_s)\);
the other coordinate \(W=LH\) really divides the first resultant.
At fixed \(N=U^2+W^2\), a supplied bounded-degree \(R,R'\) curve
costs \(M^\eta n\). Both the zero elimination resultant and the
zero binary norm were treated; on an identified norm line or
parabola the apparent free center occurs for only boundedly
many first anchors. There is a genuine distinct-root public
family attaining this linear count on one such parabolic fibre.

The [crossed banks](../notes/crossed-norm-and-resultant-prime-bank.md)
preserve the original positive \(q\mid R-R'\) phase even though
the signed dominant norm phase uses the alternate exact subtotal.
The residue compatibility operates on the true four endpoints:
its norm is \(O(q^2)\) when the exact crossed subtotal is a unit
modulo \(q\), and a typical-\(q\) variance gain covers its larger
nonunit rows. Thus the joint lower survives for \(\kappa+6b<\delta\).
The quotient \((R-R')/q\) is not yet in a short list. Continue by
reconciling the actual \(N\) and resultant quotient profiles at
these measures, or seek a new independent route; no assertion
that the unrestricted off-diagonal is now bounded.

## Follow-on: global adaptive and primitive crossed cuts

[Global adaptive hypersurfaces](../notes/global-cross-norm-resultant-hypersurface.md)
replace exact norm enumeration by a first-actual-chord-dependent
bounded-degree polynomial in \(N,W,R/W,R'\). Their zero divisibility
resultant is non-generic by the fake cubic's independent labels, and
the genuine remaining score curve cannot support a moving algebraic
fourth-gap identity: differentiation along the direction fixing the
other three labels contradicts the actual \(h_s S_s\) coefficient.
All exceptional actual coordinate tuples are counted separately.

[Norm–subtotal cuts](../notes/crossed-norm-subtotal-cuts.md) give
fourth-scale upper on supplied exact curves in \(N,D\) after the
second actual chord and classify the only three-label boundary
generator with \(W\). The actual primitive real direction has
\(m=|W|/\gcd(U,W)>n^\theta\) and
\(a=|U|/\gcd(U,W)>n^{1+\theta}\), after removing negligible
mass at a hypothetical \(T\ge n^{5+\delta}\), for fixed
\(0<\theta<\delta\). This removes the
[actual fixed-norm CRT grid](../notes/fixed-crossed-norm-crt-curve-obstruction.md),
which has bounded \(m\) even though a short resultant curve cover
is false pointwise there. The surviving genuine primitive range
and its necessary high-mass cover remain unproved.
[Shared factor banks](../notes/crossed-norm-shared-factor-banks.md)
mark one or two genuine normalized cross factors per block at
independent primes together with the same dominant crossed norm.

Local Lean 4.36.0 full build passed with 1790 jobs and all eight
new algebra declarations were checked for axioms.
This does not formalize the remaining estimates. Next seek an
actual upper or additional structure for large primitive directions,
not just a new congruence with another free tag.

## Follow-on: exact normalized resultant profiles

For true four-root blocks at subtotal \(d\), now retain the two
actual re-paired lengths \(u,v\) and the normalized label
\(r=-uv=R/(h_1 h_2)\). The [new exact profile](../notes/normalized-resultant-profile-and-signed-mean.md)
removes the zero quadratic norm branch at absolute fourth scale
and bounds each surviving \((d,r)\) by subpower. The per-label
square function is fourth scale even though the ambient interval
of \(r\) has length \(M^2\). The signed projection \(d-Hr\)
uses an actual ordinary factor \(H\) of the other normalized
resultant and no encoding/shear. At critical density
\(M\asymp n^2\), given an excess \(T\ge n^{5+\delta}\), its
true high-frequency divisor marks remain after shared normalized
resultant banks and after deletion of subpower lists of exact curves.

**Continue from the actual lifts, not another unweighted
ambient congruence.** A target-scale cover would follow from at
most \(n^{1+o(1)}\) bounded-degree exact comparison curves per
subtotal (including adaptive exceptional rows handled in the note).
The two signed prime tags are necessary on a retained excess
stratum, but do not give this cover on their own. Find a reason
to couple the moduli to the two factor allocations or to the
nonzero quadratic norm targets in (1). A genuinely different
option is an inverse restriction argument based on the actual
transverse \((d,r)\) table and an ordinary one-factor deck rather
than a full ambient two-dimensional large sieve. Keep the
re-pairing resonance globally pruned; its fixed-label
multiplicity is not subpower before deletion. The main theorem
and original unequal-resultant residual remain open.

## Follow-on: actual center norm divisors and mixed kernels

The [actual positive extraction](../notes/actual-center-norm-positive-extraction.md)
retains a nonzero **true** norm \(N=uS_u^2+vS_v^2\) with a
dominant prime divisor, whereas the earlier synthetic comparison
is \(\Theta=d-Hr\), \(r=-uv\). The actual mark implies a local
square of \(r\) on units, with the squared centers present.
The two marks can coexist at independent prime scales; the
exact same-prime coincidence on the nonsquare synthetic branch
would instead force both centers zero modulo that prime.

The [shifted-product and cubic image tests](../notes/normalized-resultant-jacobi-sieve.md),
[general mixed masks](../notes/normalized-resultant-mixed-polynomial-masks.md),
and [ratio/valuation cuts](../notes/normalized-tag-ratio-class-and-exact-prime-valuation.md)
establish target- or power-saving bounds on the stated classes,
including adaptive true residue cells. Neither a short list of
classes nor a global norm identity for \(\Theta\) is known.

**Continue on the actual norm profile.** For dominant
\(p\asymp n^{1+\kappa}\) the previous exact valuation-one proof
uses that the other *ordinary* label has height \(M<p^2\).
It does not transfer directly to differences of the true
\(L(x,y)=(x-y)(x+y)^2\), whose support has height \(M^3\).
Seek an averaged \(p^2\mid L(e)-L(e')\) saving retaining
actual chord scores and the sparse input, or exploit the fact
that at a common unit \(L\)-residue, \(V\) is the rational
function \(\{L^3 S^{-6}+4k L S^{-2}+3L\}/4\) of the actual
center and has bounded finite-field fibres. Purely complete
operator bounds can lose the available gain at \(p^2\);
do not treat arbitrary upper-digit lifts as random.
In parallel, compare genuinely new cycle/incidence structure
built from this transverse \((V,L)\) relation, not just a
second divisibility of an unrelated free tag. Main target OPEN.

The [length quotient](../notes/normalized-length-cubic-quotient-profile.md)
gives another transverse exact \(J\)-table and preserves a shared
\((J,r)\) modular bank forcing equality of the two *normalized* true
center norms modulo an independent \(q\). It has not supplied a
large exact pitch for each genuine norm simultaneously.

## Follow-on: true center quotients and genuine depth two

We have a third transverse actual row at fixed score \(d\).
With \(N=u S_u^2+v S_v^2\), \(\Gamma=N/(uv)\), \(r=-uv\),
and the true cubic-length quotient \(J\), the exact
relation is \(4d=r(4J-3\Gamma)\).
[Exact true-center rows](../notes/normalized-true-center-quotient.md)
divide a fixed explicit integer in \(s=u+v\), and close
the exceptional \(d\) image at the fifth scale. The exact
other-block positive integer center directions \(a x+b y\)
give a separate fourth-scale squared norm. This supports
a selectable exact \(v_p(N-uvH)=1\) tag, **not**
\(v_p(N)=1\). The new ring derivations have been built
and axioms checked in Lean.

The explicit [primitive genuine depth-two witness](../notes/actual-center-norm-square-prime-obstruction.md)
shows that all macroscopic public gaps, mod-\(p\) root
injectivity, nonzero ordinary defect, and distinct raw
resultants/classes cannot alone exclude \(p^2\mid N\).
The per-true-gap shortest-vector estimate is quantitative
but doesn't supply the average over roots and actual scores.

**Continue with weighted arithmetic, or a new structural
inverse.** Exact subtraction of the \(p^2\)-tag's zero-frequency
term leads to actual \(L(x,y)\) differences at scored chords.
For pure cubes \(L=V+x^2y-xy^2\); after shifting the scalar
phase the parabolic determinant is conjugate to the
cubic convolution in \(x-y\). Complete operator estimates
alone lose too much, and replacing the true \(d=0\)
part by a diagonal from Cauchy incurs \(n^5\) instead of the
true \(n^4\). Seek a weighted prime mean retaining the true
score graph, or a relation involving the almost-independent
primitive denominators rather than another congruence
with freely supplied labels. Main proof not finished.

## Follow-on: full outer gcd and pole ramification

The affine-family record inputs supply a nearly maximal
actual center denominator: after large true score gcd and
mixed length-center gcd removal, \(B_*=\lvert u_0v_0\rvert/g_0\)
with \(g_0\le M^{6\rho}\) and \(B_*\ge M^{2-8\rho}\).
The full moving depressed denominator is
\((|D|/d_0)B_*\). This connects primitive true gap
products to rational heights without freezing the cubic's
coefficients. [Primitive reduction](../notes/true-center-quotient-primitive-denominator.md).

A single actual length also has only small gcd
with any predesignated bounded-height nonzero integer
label from the complete **other** four-root block.
Use Cauchy on the actual one-chord phase times the
unrestricted one-chord phase against the actual labelled
two-chord phase; this gives the correct weighted powers
without imagining independence at a fixed common subtotal.
As a result [outer-adaptive pole cuts](../notes/outer-adaptive-pole-obstruction.md)
force bounded numerical power-free parts of both true
ordinary lengths on fields/curves with the required pole
degree. The gap-graph shared-neighbor bound gives fifth
scale on those branches.

**Continue from these actual constraints.** A viable
closing step would derive a pole/order condition from a
substantial set of true collisions with an auxiliary
rational parameter, or establish a weighted selector
for the generic long primitive off-diagonal. Exact
score equality only gives \(4d=r(4J-3\Gamma)\);
it does not directly produce those auxiliary curves.
The independent \(p^2\) weighted trace remains a separate
concrete bottleneck, with a verified primitive pointwise
witness against local exclusion. Main proof OPEN.

## Follow-on: curved chord energy and the missing projection transfer

One part of the original long-chord question is now sharp,
with a different horizontal coordinate. For every actual
weighted subset of the cubic chord cloud
\((g(h),V)\), \(g(h)=h^3+4kh\), the fourth additive
energy is \(O(M^\eta(\sum w^2)^2)\), uniformly for
arbitrary long chords. It is the same lift as \((V,L)\),
\(L=hS^2\). The multiplier-zero real norm resonance is
controlled by the raw nonzero \(L\)-divisor fibre.
This proves a further exact actual profile
\((d,N\ne0)\) with divisor-sized lifts.
[Proof and regression](../notes/cubic-gap-curved-chord-energy.md).
It does not prove ordinary-horizontal Lai--Wu at arbitrary
length or a bound on its scalar projection.

At representative exact levels, actual primitive center
quotients are near-maximally expanding under fixed-order
exact sums and products. Low-rank rational carriers,
even with arbitrary unknown generators, cannot house
the excess. [Weighted sampling and cycle barrier](../notes/primitive-center-fibre-expansion.md).
Ordinary root-shared cycles do not imply an independent
law for the two primitive denominators, and simple pole
analysis shows no forced ramified rational-function identity
in the freely parametrized first block. The [actual re-pairing
overlap witness](../notes/repaired-center-simple-poles-and-primitive-overlap.md)
limits shortcuts across **adjacent** gaps, not the paired
whole-outer mixed gcd theorem.

**Continue on a transfer using actual root structure.**
Either show that high scalar projection energy forces an
arithmetically restrictive structure in \(L\) or \(g(h)\)
at a scale where the all-subset curved cloud bound can be
invoked, or prove a quantitative weighted bound on the
actual depth-two norm differences. Trying to derive a
universal rational identity from exact score alone is
excluded by the simple pole; arithmetic concentration
or a different operator estimate is needed.
Main theorem remains open.


## Follow-on: target-scale strides and actual projection barriers

**Main theorem OPEN.** For \(n\asymp\sqrt M\) and any fixed
positive power excess over \(n^5\), [the new inverse](../notes/target-scale-prime-stride-inverse.md)
gives genuine simultaneous exact \(p,q\) stride pairs with
\(p,q\asymp n^{1/2+\delta/8}\), above the zero/low level cost,
with many endpoint-disjoint true blocks from both light banks.
One side can be made private for pure cubes. The positive
eighth-mass proof controls deletion of large individual residue
classes without losing the assumed excess, not by assuming a
near-maximal eighth moment. The separate norm reduction (5)
shows that at \(P_0\asymp\sqrt n\), an actual integer averaged
stride fourth energy \(\sum_p E_p\ll M^\eta n^4\) for a
full-order prime subfamily would finish the critical case.
An individual \(W_p^{7/3}\) upper on typical primes suffices;
the usual \(W_p^3\) support bound and bound on the curved
two-label cloud leave a real exponent gap.

[True affine witnesses](../notes/long-affine-cubic-projection-witnesses.md)
rule out cheaply transferring scalar to lifted energy with a
uniform sublinear loss at each level, even on the long
primitive branch. They do not create a superlinear fixed
level. The same note proves that a supplied arbitrary
bounded-degree relation in the two actual signed gaps,
equivalently the ordinary and curved horizontal labels at
fixed score, is target-scale even after exposing the entire
opposite block. [Ordinary chord difference curves](../notes/adaptive-ordinary-chord-difference-curves.md)
and [short clusters](../notes/fixed-level-short-cluster-bounds.md)
provide independent restricted cuts, not a generic selector.

**Next:** work on the new exact prime-stride upper at
\(p\asymp\sqrt n\), not the older near-maximal \(p>n^{5/6}\)
inverse. Use actual light classes, the prime-weighted support
\(p q\mid d\), and the endpoint-disjoint block supply.
A possible route is to decompose the shared-prime exact score
pairing by simultaneous length and true quadratic center
congruences and prove a mean across the primes, retaining
the same \(A\). Replacing exact score by a single expanded
modular bank gives a larger baseline and is not sufficient.
A complementary fixed-level direction is to classify
nonvertical curves selected from one exposed actual root or
prove an incidence estimate against diffuse gap profiles.
Do not assume that a supplied curve, weighted cluster,
or pointwise p-adic uniformity is forced.


## Follow-on: public off-diagonal CRT paths and actual mean

**Main theorem OPEN.** A genuine \(T\ge n^{5+\delta}\)
hypothesis at critical density forces the
[true mixed path](../notes/target-scale-mixed-crt-path.md):
two actual \(p\)-strides and one crossed actual \(q\)-edge
inside the same four-root block, with a nonzero exact
common level on the outer four roots. Counting by the
unrestricted fourth phase gives weight \(T/(P_0\log^2 n)\)
over primes \(p,q\asymp P_0=n^{1/2+\delta/8}\).
All public exclusions and the true equal-resultant
diagonal are negligible using per-path divisor completions.
The open case has \(q\nmid H,d\) and \(q\) in exactly one
crossed factor; the closed case is a true simple CRT
square with both axes squared in \(R\). No exact valuation
one statement in the open case is assumed.

The [popular exact path levels](../notes/popular-exact-levels-of-mixed-crt-paths.md)
give two true internally/mutually disjoint paths and
\(R\ne R'\) at the same exact level, with lower weighted
count \(T/(P_0^2\log^4 n)\). Many levels carry polynomially
many disjoint paths with different raw resultants; on the
closed branch an ordered prime pair can be fixed separately
for each rich level. This does not force distinct prime
axes between the two paths or every public exclusion at
the smaller path-pair weight.

[Joint injectivity](../notes/prime-pair-injective-stride-inverse.md)
and [sparse row rejection](../notes/nondegenerate-prime-stride-row-banks.md)
control actual one-slot deletion in the exact eighth moment,
and signed forbidden row pairs in the weighted bank. The
averaged integer \(n^4\) upper still needed is sharp and
suffices beyond critical density by the
[light regular reduction](../notes/regular-light-stride-reduction-and-sharpness.md).
The [Hensel construction](../notes/critical-stride-hensel-depth-barrier.md)
shows why lightness, exact own-prime valuation one, and actual
ordinary row Sidonicity cannot justify a uniform normalized
\(p^5\) or \(p^6\) modular upper. On one fixed \(A\) a short
list of arbitrary **global** bin centers is excluded at that
threshold by [exact moment averaging](../notes/exact-moment-weighted-prime-power-bin-pruning.md);
independent row centers remain unrestricted.

**Next:** exploit the open/closed exact path arithmetic:
the open third crossed factor has an actual prime not
dividing the subtotal, while the closed branch has two
true differing matchings in the same part (diagonal only if
separately shown). Control the exact path fibres in mean or
show a further independent smaller stride on the partner,
retaining all real endpoints. A direct large-prime outer
bank has too large a zero-level diagonal. The optional
[one-root adaptive conic](../notes/one-root-adaptive-pinned-gap-curves.md)
is available only when a genuine selector and its trim
are justified. The proof has not reached the unrestricted
\(M^\eta n^5\) upper.


## Follow-on: independent and coherent outer strides

**Main theorem OPEN.** The [third independent axis](../notes/mixed-crt-path-with-independent-stride.md)
gives a second actual two-chord block at the same nonzero
\(d\) as the first true \(p,p,q\) path, with an independently
selected smaller ordinary stride \(m\) on both outer chords.
Its lower mass is \(T/(P_1R_0)\) up to logs;
the repeated-top nonzero part is governed by the genuine
three-chord \(T_6\le\sqrt{B T}\) and the zero part has its own
count. This retains the full public predicate and actual
\(R\ne R'\). Asymmetric prime scales allow \(m\asymp n^\kappa\)
for every fixed \(\kappa<\delta\). The proof works at all
polynomial densities and for polynomial-height cubic
coefficients after a finite one-sign/injective partition.
A prescribed outer modulus rather than an average costs
\(m^2\), with the separately stated margins.

The [coherent extension](../notes/coherent-third-modulus-crt-path.md)
closes the true crossed inner contacts at this same \(m\):
it partitions first-pair top roots by \(qm\), and uses the
outer \(m\)-stride positive bank. Pure cube plus \(m\) a
squarefree product of inert primes gives actual divisibility
of both crossed gaps; sharing the linear and square defect
divisors with the scalar subtotal does **not** mean those
defects agree across blocks. In particular both \(m\)-axes
are not asserted to have distinct columns. Its lower is
\(T/(P_1R_0^2)\) up to logs after averaging, and the
\(q\)-edge is still either one actual open cross edge at a
prime not dividing \(d,H\), or a genuine closed square.

For the closed case, the [actual row-pair diversity bound](../notes/closed-crt-square-actual-length-diversity.md)
has a scalar fourth moment estimate at any fixed **actual**
length and records the effective spread of lengths needed
if the closed component carries a fixed fraction of the
lower. It does not bound generic diverse rows, and a
purely modal matrix count does not replace true cubic lifts.

**Next:** the positive extraction already supplies exact
same-score constraints and several real divisor axes.
Try using the coherent outer \(m\) to eliminate numbers of
actual signed gap/center choices in the open \(q\) case, or
derive a generic scalar row-pair norm gain for the closed
case. A direct congruence count at one level, a copy of
Lai--Wu's horizontal lift, and a small fixed-level
parametrized exceptional family are not the missing upper.


## Follow-on: line-free actual CRT paths

**Main theorem OPEN.** For pure cubes, the
[rational-affine-line count](../notes/rational-affine-cubic-line-square-mean.md)
has absolute fourth-scale **square mean**. At nonzero
score, for two actual blocks on a single rational line,
choose two signed coordinate slopes with the same sign.
The observed projected point pair constrains the integer
projection step to a divisor of its coordinate gcd.
Then the nonzero sum of the two other signed slope cubes
fixes them up to divisors, and the linear and quadratic
stationary coefficient equations leave at most two lifts.
The earlier uniform cap on rational lines per exact
nonzero level now converts this to
\(\sum_d L(d)^2\ll M^\eta n^4\), not merely
\(L(d)\ll M^\eta n\). The asymptotic proof is separate
from its finite regression and additional Lean identity.

This rules out the entire line stratum in each block
of the balanced pure-cube forced path, including the
independent/coherent smaller \(m\) versions in their
stated margins and the two-actual-path exact-level
conclusion. In particular the
[real fixed-label open-path witness](../notes/open-coherent-crt-fixed-label-obstruction.md)
defeats a uniform fixed-label upper on *all* paths but
not on the current forced **line-free** part. It has
only a fixed outer block at one exact score, despite
true distinct \(m\)-columns and unit/valuation checks.

The [closed polynomial root chart](../notes/closed-crt-polynomial-root-chart-paucity.md)
proves a true nonzero scalar fixed-level cut under a
bounded-degree polynomial chart on all four actual
CRT cells. The [open-ended artificial matrix obstruction](../notes/closed-crt-matrix-sidon-obstruction.md)
rules out replacing this by arbitrary residue-compatible
score matrices even when their nonzero binary differences
are perfectly Sidon. There is also a genuine real-root
variant with large modular energy on \(p^2q^2\); its high
integer digits are not controlled.

**Next:** attack the coherent third-axis exact open case
after pruning all affine lines, or show a real multivariate
chart/mean saving on the remaining diverse closed-square
banks. A curve can have varying ordinary defect even at
one nonzero level, and modular/tangent labels do not give
integer count bounds by themselves. The square-mean line
proof uses the uniform count per scalar level for pure
cubes; its two-point lift alone needs a separate
fixed-level line cap for general shifted cubics.


## Follow-on: line-free pointwise obstruction versus global mean

The pure-cube branch at nonzero levels now has a strict distinction:
[actual fully public open paths](../notes/line-free-coherent-open-path-varying-q.md)
refute the fixed-outer \(M^\eta n/p\) estimate after varying \(q\)
even when both blocks avoid all affine lines. Their \(m\) is
fixed, not polynomially growing, each \(q\) separately has only
\(O(n^\theta)\) selected paths, and \(v_p(d)=9\). The
[exact regression](../experiments/line_free_coherent_open_path_checks.py)
verifies 81 disjoint real paths across 16 \(q\), not a violation
of the proposed total mean. A second explicit line-free chart
varies ordinary defect at one score and has its own exact
regression.

[The global chart estimate](../notes/global-algebraic-cubic-fibre-square-mean.md)
does give an independent upper: a fixed degree-bounded
\(k\)-dimensional chart with varying score costs
\(O(n^{2k-1})\) in square mean by two actual Cartesian-grid
Bézout counts. It removes **all** dilations and divisor labels
of either explicit template. The pure-cube balanced coherent
inverse survives removing up to \(n^{1/2}\) supplied global
varying-score surfaces in its strict range, but no such
structure theorem for the whole residual is proved.

**Next:** do not try to bound the line-free open branch by
summing the varying \(q\) for each fixed outer block. Seek an
upper on the coupled exact-level average over both blocks,
or try using the true \(pq\)-injective grid and rigid actual lift
rather than arbitrary score matrices for the closed branch.
For the deep-level cut, test whether additional actual
p-adic height/occupancy information can reach \(v_p(d)=9\);
the simple divisor count only removes substantially deeper
levels at the balanced scale. The general fixed-level
linear bound and the exact eighth-moment target remain OPEN.


## Follow-on: exact separated closed pairs and low-depth open paths

The [same-label closed-square Cauchy lower](../notes/two-closed-crt-squares-separation.md)
is conditional on the closed coherent branch carrying its mixed
mass. It is a lower on actual squared profiles at \(d\ne0\)
on the same \(p,q,m\), not a modular moment. The common light
fine \(qm\)-cap follows by weighted actual-root deletion.
Adaptive lists of rows, actual roots, and ordinary carries of
the second square now have a target-scale upper. In the
balanced coherent parameter range, one can remove up to
\(n^{3\delta/4-4\kappa-\xi}\) prescribed normalized carry
values per first square. The remaining actual squares have
four distinct rows and columns, separated actual ranks,
and widely separated ordinary carries. The same fourth
scale excludes a common rational conic or a nontangent
third secant point with a rational or quadratic line direction.

The [true parabolic cut](../notes/closed-crt-parabolic-infinity-cut.md)
gives \(M^\eta(1+\sqrt{M/(pqm)})\) actual completions on
all indicated line-free parabolas with each supplied
bounded-height infinity direction at fixed \(d\). Its
height gain comes from exact integrality over progressions:
a genuinely constraining axis shortens the parameter
by its full modulus, and an automatic axis divides the
quadratic scale or nonzero leading ordinary defect,
giving at least its square-root gain. It does not force
a supplied direction or cover the general all-automatic
zero-leading case. Binary closed profiles also allow
a direct small list of arbitrary directions, without
using transversality.

The [depth-six open obstruction](../notes/low-depth-line-free-coherent-open-path.md)
retains genuine actual line-free points in both blocks,
same exact score and public exclusions, comparing to one
fixed real outer and \(m=11\). Thus the previous lower
\(p\)-valuation candidate cannot rescue a pointwise upper
after summing \(q\) merely by deleting levels of valuation
seven and higher. The \(\gg n/\log n\) paths still pose
no global-energy obstruction, and the same natural global
surface family is negligible by the previously proved
varying-score chart mean.

**Next:** after these proved removals, try a fixed-level
joint estimate for vertex-disjoint closed squares with
distinct carries which have no shared rational conic;
or use fresh integer arithmetic on the open nonhomothetic
average. The parabolic degeneration with one exact
parallel axis and linear varying ordinary defect is only
a subproblem. Do not replace the remaining generic
statement by a bound for prescribed charts, modular
banks, or pointwise tests at one score.


## Follow-on: uniform parabolic strata and Galois limitations

The [constant-ordinary-defect parabolic theorem](../notes/constant-ordinary-defect-parabolic-square-mean.md)
removes an entire family at once, without an externally
supplied direction or choice of curve. For every fixed
integral cubic its true square mean is \(O(M^\eta n^4)\).
At a nonzero level, the quadratic coefficient comparison
gives either an absolute Pell chord bank or a resonant
constant-center label whose fixed-score choices are signed
divisors. This removes either block of the coherent
marked count within the strict balanced margin. In
particular the inner block of the earlier depth-six
open obstruction is on this now-removable entire
constant-defect stratum. The moving-slope special-family
proof and the separate Lean identities do not establish
any upper outside the stated strata.

The [linearly varying pure-cube parabolas](../notes/matched-parabola-variable-defect-directions.md)
have polynomial-height matched infinity directions
by a nonzero resultant in the genuine actual coordinates
at one point. Bounded-height rational residual lines
then give \(O(M^\eta n)\) actual points per exact
level, uniformly across those conics. In the closed
branch the raw real square total is \(O(M^\eta n^3)\):
thus the relevant mean is \(O(M^\eta n^4)\) even with
automatic CRT lanes. In the open branch only the
nonautomatic-\(p\) lanes have the target-normalized
upper after summing \(q\). A [local automatic-axis form](../notes/automatic-q-parabolic-square-lift.md)
uses squared CRT injection and shows that higher score
depth can still correspond to true gaps of depth one.

A [genuine two-square secant obstruction](../notes/closed-crt-square-secant-galois-obstruction.md)
achieves an exact common nonzero score and physically
macroscopic disjoint roots for actual \(p,q,m\) in
their critical bands; the endpoint directions and the
nontangent third point have no rational or quadratic
line by a reproducible residue certificate. This is a
pointwise obstruction **only for ordinary disjoint vertex
sets**. Its symmetric squares have opposite row sets
and identical squared cells across blocks; the already
available optional signed-row/squared-cell pruning
removes it. A witness surviving that finer pruning is
not established by this construction.

**Next:** in the open branch, determine whether automatic
own-prime lanes with linearly moving defect can carry the
forced mean; keep their exact depth and the shared actual
input, not independent congruence models. In the closed
branch use fully separated true integer scores after
excluding both kinds of zero-leading parabolas, or find
another arithmetic input for their pair mean. None of
the geometric pruning implies a generic conic covering
or resolves the unrestricted main inequality.


## Follow-on: independent crossed axes and true four-contact residual

The [four-contact inverse](../notes/independent-cross-prime-four-contact-inverse.md)
applies to the genuine target-scale pure-cube residual
and not only to any supplied chart. Each surviving
inner block has two actual \(p\)-strides and independent
crossed \(q\)- and \(s\)-strides. The common exact \(d\ne0\)
is a \(p\)-multiple, while \(q,s\) may each be open.
Moderate bands \(b=c=1/4+\delta/16\), \(a=1/2+\delta/8\)
work because \(pqs>n^{1+\xi}\) allows joint squared
cell injection yet \(PQS<n^{1+\delta-\xi}\) is enough
to deduct the genuine zero coefficient. Distinct-root
and full public pruning are done after the nonnegative
Fourier coefficient count, giving \(T/P\) up to logs
on true unequal-resultant comparisons.

The extra independent outer \(m\)-strides cost their
own factor, not a fictitious inner coherence condition.
The exact Cauchy transfer keeps actual \(p,d\), and
a closed \(q\) or \(s\) label can be retained too by
divisor counts on \(d\). The same true four-contact
mixed lower is compatible with deleting pairs that
share a root or meet small adaptive root-rank
neighbourhoods. When both crossed labels close, use
the actual simple \(p\times qs\) rectangle. When
only one closes the fourth true root already lies
in a pinned \(pqs\)-cell, but the second neighbour
count is not a closed-grid mean. Neither assumption
is forced for the both-open alternative.

A separate [exact valuation filter](../notes/automatic-p-matched-parabola-depth-filter.md)
for the variable ordinary-defect automatic own-\(p\)
parabolic branch rules out \(p\)-depths 2, 4 and 5 precisely
in the regular unit sector and bounds the coherent
depth-at-least-ten terminal mean. Depth one has a true
\(p\)-adic lift, not an actual integer construction,
and the other finite depths are not closed.

**Next:** use both genuinely nonzero crossed lengths
with two different prime carriers after actual
integer score equality. In the both-open case the
prime tags have opposite positions and need not
appear in \(d\); they cannot be retained in the
Cauchy index for free. Examine whether a coupled
divisor or true cofactor average can win from these
two positions across the same \(A\), or use an
independent approach rather than reiterating
one-modulus projection. The generic upper remains
open, even on this four-contact family.


## Follow-on: full linear-defect mean and fully locked separated cells

The [uniform homothetic cone lemma](../notes/uniform-matched-parabola-homothety-mean.md)
improves the actual global mass of a fixed rational
nonzero-score parabola and **all** its scalings from
\(n^2\) to \(M^\eta n\). A single genuine coordinate
of the associated homogeneous quadratics must have
nonzero discriminant: all-square coordinates would
make an impossible cancellation among at most five
binary sixth powers. Fix one actual value, use
homogeneous Bézout to bound the common divisor, and
then count true norm solutions. With the
[Legendre quotient and uniform elliptic count](../notes/variable-defect-parabola-elliptic-menu.md)
each moving ratio contributes square mean only
\(M^\eta n^2\). Fixed nonzero \(d\) has subpower
many actual ratios, so ratio-height interpolation
with the actual integer lane width proves
\(M^\eta n^{22/5}/P^{4/5}\). This closes the previously
open automatic-\(p\) lanes for all linearly varying
ordinary defects in the balanced coherent marked
pure-cube branch, up to and including its full
stated strict \(m\)-range. It does not presume all
residual points are on conics or replace the square
mean by a congruence.

The [four-contact inverse with fully locked labels](../notes/independent-cross-prime-four-contact-inverse.md#6-lock-both-crossed-primes-without-losing-all-integer-information)
gives exact Cauchy lower \(T/(P^2QS)\), with a
genuine polynomial gap over the raw first block
total \(n^4/P\). A fixed actual pair or resultant
is a divisor-scale completion. With
\(a=\delta/8,\ b=c=1/2-\delta/32\) the actual
\(qs\)-classes have light cap \(n^{\delta/16+o(1)}\).
A given vertex and the exact score transport its
true crossed mate to a prescribed combined class,
using the two different genuine complementary
congruences. Thus even cross-block shared
combined classes can be removed, not just shared
endpoints. A single exact marked fibre contains
\(\gg n^{13\delta/16-o(1)}\) true blocks with
distinct resultants and pairwise disjoint
occupied \(qs\)-cells (not necessarily four
distinct cells within each block). This strengthens
the necessary concrete integer structure, not
the upper bound.

**Next:** bound this fully separated high-occupancy
actual exact fibre in a joint mean. For the geometry
side, examine parabolas with genuinely quadratic
ordinary defect, especially those with a bounded
height rational residual line. Even a full proof for
all such curves would leave arbitrary generic
points, so keep the true crossed-divisor mean as
an independent primary route. The main cubic bound
and arbitrary nonzero fixed-level linear estimate
remain OPEN.


## Follow-on: forced both-open score transport and the remaining exact mean

The [supercritical crossed product](../notes/forced-both-open-supercritical-crossed-product.md)
avoids having to choose a closure flag. A small own
\(p\)-band leaves enough room to take both crossed prime
bands above \(\sqrt n\), even after subtracting the
zero coefficient. Weighted actual deletion makes
\(P(x)\bmod qs\) injective on the common retained
input. If \(q\mid d\), the real \(s\)-contact would
give two equal combined score cells, impossible;
likewise for \(s\mid d\). This argument does not
depend on cubing being a finite-field permutation
and is valid for each fixed integral cubic in
all fixed polynomial density ranges.

In one exact locked \((p,q,s,d)\), the known vertex
and actual \(d\) now determine the crossed mate's
score cell and therefore at most one actual mate.
Nonzero binary divisor completion deals with the
other crossed pair. This lets the true square mean
retain fully separated blocks (real roots, score
cells, or squared cells) with distinct resultants,
and even exclude a small list of actual crossed
score lifts after the first block. The lower still
forces a power-size family with both axes genuinely
open, not just a large residue-only profile. The
ordinary defect is automatically a unit at \(qs\).

The [bounded-height residual-line theorem](../notes/parabolic-residual-line-uniform-directions.md)
goes past the matched leading directions: for a
bounded-height rational residual \(L\), its possible
rational parabolic directions are controlled by a
smooth genus-three quartic with full \(2\)-torsion
over the fixed Eisenstein field or by explicit
special-degeneration curves. Two actual line-free
integer points bound \(L\), including the sparse
secant intersections. This removes all such
parabolas on the older closed branch, and gives
some genuine marked open cuts even when ordinary
defect varies quadratically. It does not remove the
automatic own / varying crossed case generally,
nor cover integer points without a supplied
bounded-height residual line.

**Next:** use actual score injectivity and the two
independent open complementary score translations
to prove a joint integer energy upper, not another
congruence-only model. After locking the labels
the real top score lies in one CRT class but its
normalized high lift need not be small; a genuine
comparison across different exact scalar levels
or an arithmetic estimate on that lift is still
missing. The original goal \(M^\eta n^5\) and the
generic fixed nonzero fibre estimate remain OPEN.


## Follow-on: all parabolas, record primitivity and common displacement

**Proved scoped result:** At any nonzero fixed pure-cube score \(d\), all rational parabolic conics contribute \(O_\eta(M^\eta n)\) line-free actual points, including singleton high-height residual charts. [Proof](../notes/all-parabolic-fibres-via-fano-and-quartic-height.md): the 30 exceptional Fermat Fano elliptic curves only give low-height contributing residual lines; outside them, twist to the fixed Fano surface over \(\mathbb Q(\zeta_3,\sqrt[3]d)\), use rank \(O(1+\omega(d))\) and uniform Mordell–Lang. To handle any individual residual line, project through it and cut by the integral branch quartic. A small-coefficient degree-four evaluation relation either gives a bounded-degree curve on the complete intersection, or recovers the line as a component of the singular locus of a low-height model. Thus there is no remaining condition of two actual points or of a supplied residual line. The small-\(p\) both-open inverse absorbs both blocks of this parabolic stratum at mixed cost \(O_\eta(M^\eta n^5)\). The general depressed linear-term case and nonparabolic generic points are not covered.

**Conditional structural reduction:** [Long primitive record plus both-open](../notes/record-primitive-both-open-reduction.md) works simultaneously in an affine-closed record example: retain \(\gg T/(P(\log n)^{O(1)})\) true marked mixed mass with \(p\) small, \(q,s\) just above \(\sqrt n\), all roots/spread long (in the stated sense), any two disjoint opposite-sign chords without large common scalar divisors, and the entire original outer block \(qs\)-unit on its crossed factors. In the Cauchy-locked *inner* pair the respective crossed scores necessarily share \(q\) or \(s\); the unweighted record pruning is not strong enough to remove that lower after the extra \(PQS\) loss.

**Immediate arithmetic successor (still open):** [Crossed displacement](../notes/both-open-crossed-displacement-norm.md) uses the actual common difference \(\Delta=U-U'=V'-V\), \(qs\mid\Delta\ne0\). The exact zero-norm, equal own length and bounded supplied-ratio sectors have target-scale saving; a fixed bottom pair and \(\Delta\) can force \(n^{1+\delta-2a-b-o(1)}\) different heavy levels and top length ratios. Investigate a coupled bound on the two genuine displacement banks, with their exact varying lengths and original \(p\)-mate links. Bounding one bank at fixed supplied coefficients, or pruning generic shared divisors in the unweighted original octuples, does not supply it.

**Evidence boundary:** The algebraic projection identities have a local Lean check. The Fano, rank, complete intersection and arithmetic counting arguments are written proofs depending on the cited theorems; there is no Lean formalization of these full results. No resolution of the main task or any new task selection.


## Follow-on: paired both-open hierarchy with four exclusive prime supports

**Conditional reduction at the true threshold.** The positive mixed lower already has no \(d=0\) and no missing inner contact. Sum the two large crossed labels before Cauchy and keep just the tiny \(p\) and exact \(d\). Because \(p\mid d\ne0\), the squared outer factor costs only \(O(T)\), giving \(\sum_{p,d}K_p(d)^2\gg T/(P^2(\log n)^{O(1)})\). At a record choose \(a\) tiny against the actual long/primitive pruning gain. Genuine label counts per completed pair are bounded, so both marked blocks can be made jointly long and primitive. The four large crossed primes are exclusive to their respective true chords among the four designated crosses and units on all scores of the other block; \(p^2\) is common, but \(\gcd(|R|,|R'|)<M^{16\kappa}\). This avoids taking a product of two unpruned zero coefficients.

[Two-scale strengthening](../notes/paired-both-open-four-exclusive-primes.md#a-hierarchy-many-disjoint-colours-each-itself-a-rich-exact-fibre): before the \(p,d\)-only square, full-label Cauchy shows that one can drop all colours with \(K_{p,q,s}(d)<n^{\gamma-\xi}\) from the original mixed lower, where \(\gamma=1+\delta-a-b-b'\). Then select one high-occupancy \(p,d\) with small bad-pair fraction. Finite averaging gives a power-size hierarchy of different colours \((q,s)\), each with power-many internally vertex-disjoint blocks and exact crossed-score-lift separation. All cross-colour pairs are long and primitive. Thus at this SAME exact \(d\), crossed-score differences within one colour are nonzero multiples of \(qs\), while cross-colour differences are units at the four respective marked primes.

**Next:** leverage the ordinary and quadratic signed carries of the *actual cubic* in this hierarchical family, or obtain a coupled exact displacement estimate with the true p-mate graph. A statement treating one supplied \((q,s)\) ratio, or bounding only the unweighted large-gcd pairs after they were forced onto the smaller locked scale, still cannot finish. [Brandes–Wooley’s affine paucity theorem](https://www.math.purdue.edu/~twooley/publ/20260128paffvin1.pdf) treats simultaneous exact ordinary, square and cubic moments (all three prescribed); it does not control the varying carries across these exact levels. No change to the main open status.


**Checked obstruction, not a counterexample:** [the CRT-only transportation model](../notes/both-open-residue-transport-and-model-barrier.md) keeps actual cubic residues and ordinary marks for one fixed \(p,q,s\), injective squared/score cells and bounded binary difference multiplicity, but its integer score function is not a cubic and it has excessive moment. Neither the same-colour displacement bank nor the heavy levels can be controlled from those abstract ingredients alone. Transport preserving one root on each edge at fixed \(d\bmod qs\) is uniquely determined and cannot change the exact level.


## Follow-on: depressed residual lines and the four-exclusive pointwise barrier

**Proved:** [general depressed \(x^3+kx\) parabolic cuts](../notes/depressed-cubic-parabolic-residual-lines.md). The height-free complete-intersection method needs only the infinity section and works for any supplied residual line. All support-two directions are covered in aggregate: an actual point bounds its parabolic infinity direction on one fixed elliptic curve, and fixing that direction gives a single polynomial-size denominator for the entire stationary binary cubic, now counted by divisors. For matched support-four slope \((A,B,-A,-B)\) at fixed \(d\ne0\), the primitive rational parameter \(t=u/v\) obeys \(4dv^3=(B^2-A^2)u(u^2(B^4+A^2B^2+A^4)+4kv^2)\). Thus each \(B\pm A\) has cube-free part supported on \(6d\), and height-limited directions cost \(M^\eta H^{2/3}\). Every support-four direction has at most six affine lines by its nondegenerate quotient norm and odd score at nonzero \(d\); off the matched lines the low-height count is \(M^\eta H^{4/3}\). These bounds remove the stated low-height ranges in the small-own-prime inverse.

**Conditional reduction, not proved arithmetically:** When \(k\ne0\) there are exactly six Eckardt vertices at infinity, by the rank of the polar quadratic. Their elliptic line families are already covered in aggregate. The Fano Albanese is isogenous to \(E_{k,d}^3\) times an abelian surface, with \(E_{k,d}: Y^2=X^3-12kX^2-432d^2\). Uniform sublogarithmic rank of the two moving factors would transfer the full pure-cube parabola theorem; no such rank bound is assumed. The exact score identities build in Lean, not the full geometric estimates.

**Proved pointwise barrier:** [genuine four-exclusive pair](../notes/genuine-four-exclusive-open-pair.md) and [exact certificate](../experiments/four_exclusive_genuine_pointwise_checks.py). All four independent marked prime contacts are real and depth one, each exclusive among the actual opposite-sign scores, with common small \(p\), primitive remainder, true \(R\ne R'\), public exclusions, and long gaps. The level may satisfy \(d\equiv4\bmod7\). At either \(d=3,4\bmod7\) the mod-7 threefold has no affine lines; furthermore any mod-7 infinity residual line has nonzero binary quadratic coefficients at an actual affine point. Thus neither marked block lies on a rational parabola even after allowing degeneration at 7. The mod-29 version excludes a common rational conic. This is *only a pointwise witness*: each displayed \(A\)-parameter gives a three-dimensional linear chart, so all those charts together cost \(O(P^2n^3)\) even on an arbitrary actual input.

**Next:** try a genuine mean over the large-colour, exact-height hierarchy; neither sufficient pointwise algebraic degeneration nor a CRT-only weighting argument can give it. In the general depressed case the independently usable arithmetic next step is to look for a true small-rank input or a way to bound only the actually contributing high residual *directions*, not all Fano rational lines. Do not promote these subcases to the unrestricted moment.


**Further model limitation:** [One-colour excess with the true residue constraints](../notes/both-open-residue-transport-and-model-barrier.md#3-the-same-abstract-assumptions-cannot-give-a-uniform-single-colour-square-bound) uses an artificial reservoir to give \(N^4/(p^2qs)\) four-distinct both-open blocks with ordinary contacts and bounded binary fibres. Because the fake scores are concentrated in width \(Nqs\) and \(p\mid d\), the exact square profile is \(\gg N^{4-3a-3\epsilon}\), even after removing shared roots. Thus the hoped-for per-colour \(N^{3+o(1)}\) estimate requires more than CRT and divisor multiplicity. The model does **not** obey the true cubic identity or local consistency across every prime in an entire band. The required next bound should exploit either the true archimedean score geometry or the same assignment across simultaneous prime colours.


## Follow-on: labelled off-diagonal frames and inert completion

**Proved cuts and limits.** [The exact row-bank audit](../notes/both-open-row-bank-alias-and-mark-degree.md) keeps \(h,g\) from true own \(p\)-strides and the actual common shift \(u\) of their bases. At \(h=g\) a both-open block is impossible. At fixed \(h\), the quadratic chirp and fixed residue factors are exactly unitary diagonals on the ordinary-base sampling frame; exclusive moduli still have primitive near-aliases from Bézout. The useful supplied tag is \(L=h^3-g^3\ne0\): at exact \(d,L\) one reconstructs \(h,g\) by divisors then bounds the nonzero binary norm. Whole \(L=4d\) is permissible to prune at \(O(M^\eta n^5/P)\) for the \(p,d\)-only square, **not** by comparing this to the smaller fully locked scale. In the ring of the true cubic, the intersection of the four separate crossed-gap ideals is their degree-four product, so a universal lower-degree exact-contact mark cannot come from only these local vanishing conditions.

**A coupled analytic attempt must retain the actual weights.** [Inert complete sums](../notes/exclusive-contact-dual-discriminant-and-inert-cancellation.md) at any raw marked \(q_j\) have coefficient support only on its one opposite pair, producing a \(q_j^{64}\) factor in the dual discriminant of the eight-cube equation. The complete character contribution is nevertheless explicitly small/inert and the primitive unit prime-power sums vanish, given an untwisted coordinate. These are exact algebraic/complete sums and the [finite checks](../experiments/exclusive_contact_dual_inert_checks.py) pass. Unrestricted sparse completion can twist every coordinate, so neither a smooth dual-hyperplane assumption nor the vanishing of the uncompleted weight suffices. Work on the completed frequency correlation across prime labels, or a geometric/arithmetic coupling for the varying true \(h,g\) beyond a supplied ratio bank. The high-level generic target stays open.


## Follow-on: whole-defect classes and polynomial twisted-cubic strata

**Exact arithmetic and tested algebra:** [whole-defect squareclass](../notes/both-open-whole-defect-squareclass.md). With true independent crossed lengths \(u,v\) and whole \(H\), the same \(N=H(4d-H^3)/3\) is a nonzero square at \(q\) and \(s\), and \(N-Q^2=uv((S-W)^2-H^2)\). At fixed exact \(d\) and class \(e\), factor \(H\) and \(4d-H^3\); their gcd divides \(4d\), and their remaining squarefree parts lie under \(6de\). The nonzero binary norm gives divisor-many \(H\)'s. This eliminates equal-class pairs by the joint planar moment, and subpower-size adaptive menus at the stated margins, legitimately using Lai–Wu at critical density. Fixed \((d,H)\) also allows actual enumeration over labels at \(O(M^\eta(n+n^2/\max(Q,S)))\). A pure local signed Weil estimate for \(\chi_q(N)\) is available, but applying it to already contact-marked counts would just replace a known \(+1\); direct unmarked bounds do not reach the exact mixed scale.

**Stronger necessary generic classes:** high \(p,d\) fibres can be chosen to have not only few bad record pairs but also power-small maximum exact class fraction, by the same square weights and the joint upper. Cluster sampling then avoids every square relation involving at most any fixed number of classes from distinct rich colours. The [auxiliary signed divisor pruning](../notes/auxiliary-score-divisor-record-cuts.md) uses record (5) plus a controlled zero-coefficient term, after an exact finite-root Cauchy argument for arbitrary two properly unit-weighted auxiliary pairs. It permits any fixed collection of additional pairwise square-cell exclusions at the designated large primes, including pairs on the same original sign. Neither cut proves that the surviving varied class family is small.

**Geometric partial counts:** [polynomial charts](../notes/polynomial-curve-charts-in-cubic-levels.md). A rationally parametrized patch quadratic in one parameter has a fixed line or parabola at fixed exact score: the residual Fano line cannot move in rational parameters, and the genus-positive branch curve then cannot move either. A family of smooth polynomial twisted cubics has fixed span by the rank-four Abel–Jacobi differential. On any single supplied span their actual \(A^4\) points cost \(M^\eta n\) by del Pezzo blowdown and the reduced plane-cubic boundary test; the only infinite exceptional blowdown case is three concurrent lines, giving a fixed signed pair-sum cut. The singular-span proof resolves only the relevant rational infinity point: its possible support-four germs are \(A_1,A_2\) with reduced \(T=0\), and the support-two cone has no twisted curve. For pure cubes the bound without a supplied span works off the theta cosets by Mordell–Lang, and on *all* cosets when the span has polynomial height by elementary fixed-abelian height descent (four actual box points suffice; concurrent spans are automatically low). This does not cover high-height singleton coset charts, plane cubics, higher degrees, or generic points.

**Analytic follow-through:** the [phase-flat windows](../notes/both-open-row-bank-alias-and-mark-degree.md#4-the-explicit-different-length-flat-phases-have-a-negligible-integral-budget) are termwise, not one global union over actual h. Their measure times the genuine before-equality block count makes them negligible at critical density even after an allowed relative-arc expansion. The *remaining* challenge is an actual power-saving coupled mean for sparse nonflat bases and varying length-cube and whole-defect classes, with no forced finite cover. The exact centered mark has a local Lean ring proof and a separate finite regression. Main \(M^\eta n^5\) theorem remains open.


## Follow-on: close the pure-cube polynomial twisted-cubic stratum

**Proved:** [the full pure-cube smooth polynomial twisted-cubic cut](../notes/all-pure-cube-polynomial-twisted-cubics.md) covers all rational spans, including singular, without assuming any height or four actual points. On the fixed Fermat theta divisor \(\Theta=S-S\), the wedge injectivity for the Fano surface gives generically finite projections to all abelian quotients of dimension at least two. Fibre-product dimensions exclude abelian cosets of dimension above two and give only finitely many two-dimensional cosets per fixed direction. Ueno–Kawamata plus uniform Mordell–Lang now splits the remaining rational theta points into finitely many fixed two-dimensional cosets and at most \(M^\eta\) moving elliptic cosets, including arbitrary heights of the latter's bases. The CM rank and ambiguous class-group argument works after a fixed enlargement of the base number field and in all fixed abelian quotients, without assuming rational lifts.

For a supplied elliptic coset, the curve family has dimension at most one after excluding variable concurrent sections (automatically low height on actual input). Its swept surface cannot be rational, because a moving divisor class on a rational resolution has constant AJ in the cubic threefold. A nonrational ruled surface has a unique rational ruling curve through a general point, so the surface determines the coset base for its prescribed direction. Fixed-degree interpolation of actual points gives either a curve cut \(O(n)\), or the actual ideal subspace of the surface at polynomial height, which recovers the base by a fixed finite incidence. Then the actual point and base determine polynomial-height spans outside \(O(1)\) incidence exceptions per elliptic coset. For the fixed two-dimensional cosets the same ruling argument makes evaluation generically finite, with exceptional image of dimension at most one. Global height/rank counting closes the remainder, and the exact-level \(M^\eta n\) bound removes this pure-cube/affine-cube branch at absolute mixed cost \(M^\eta n^5\). The proof is algebraic and arithmetic prose, not a Lean formalization.

**Next:** None of this counts generic exact points or proves they are covered by rational charts. Keep the two-axis actual integer mean and large many-class frontier as the main residual; only use the geometric cut to discard its complete proven chart stratum. If using higher-degree or plane polynomial charts, do not reuse the finite-fibre AJ–Gauss property without proving it there. The arithmetic counterpart still open for general \(k\ne0\) requires input beyond the fixed Fermat CM rank. Main \(M^\eta n^5\) remains open.


## Follow-on: an exact escape from all cubic polynomial charts

**Proved pointwise:** [a mod-seven obstruction](../notes/genuine-mod7-cubic-chart-barrier.md) applies to every degree-at-most-three polynomial map with rational coefficients and a rational parameter at a \(7\)-integral point whose four signed cubes are \(1\bmod 7\). Normalize the parameter by a fractional power of seven in a totally ramified extension with the same residue field; then some nonconstant reduced coefficient is a unit even for an arbitrary original denominator. The finite check groups normalized cubics by their actual plus and zero positions but compares all nine nonconstant polynomial coefficients, not merely their seven values. Python checks 809 unordered pairs and no nonconstant complement, Lean independently checks the 1,484 ordered pair signatures with one finite native decision, and an explicit quartic shows the degree-three test is locally sharp. For a smooth twist chart the unique infinity point and actual point give rational parameters, so the obstruction applies to every such chart through the point. A singular plane cubic with a rational point only at nonrational branches is not asserted to be excluded by this test.

The two genuine crossed-open blocks with four independent marked primes can meet this obstruction **simultaneously** by new fixed mod-\(7\) Segre choices, compatible with the same prime lift conditions. Move the distinguished noncube residue to the independent fixed prime \(13\) and retain the fixed \(29\) secant test. The actual chart is still only \(O(P^2n^3)\) on any input, so this gives a noncoverage proof, not an averaged counterexample.

**An absolute cap and a limit:** at fixed true \(d,H\), expose a signed actual root and apply the exact product-of-pair-sums identity to the remaining triple. All factors are nonzero after the four-distinct pruning, so there are divisor-many completions per first actual root, including the general fixed depressed cubic, and divisor-many eligible true labels. See [the exact-defect cap](../notes/both-open-whole-defect-squareclass.md#3-exact-defect-fibres-after-summing-the-crossed-labels). The actual total is now \(M^\eta n\), but summing variable \(H\)'s at a common \(d\) still costs too much. The required successor is the coupled integer mean over many unequal true \(H\)'s, nonflat archimedean phases, and many independent crossed labels; complete or pointwise local information is not enough. Do not assume a rational low-degree chart through a generic marked point. Main \(M^\eta n^5\) remains open.


## Follow-on: fully locked horizontal polynomial predictors

**Proved at the true full-label scale:** [the polynomial ordinary-defect cut](../notes/fully-locked-horizontal-polynomial-predictors.md). Expose the real first q-chord \((x_1,x_1')\), its own bottom root \(y_1\), and get the actual p label from the nonzero \(x_1-y_1\) gap. A list of \(J\) predictions \(H_2=\Phi(d,H_1)\), bounded degree and polynomial height, induces the actual univariate \(P_0(V)=\Phi(U_1+D_V(y_1),u_1+V)\). Require nonconstant \(P_0\) and unit denominators at s. Since true \(s\mid v_1,v_2\) and \(U_2\equiv U_1\bmod s\), \(u_2\bmod s\) and then at most two squared-centre branches are prescribed, pinning the second true q-edge in \(O(B_s)\) ways by actual squared-qs-cell injection. For equal \(H\) this is the direct true (possibly reflected) residue rectangle. For general \(\Phi\), exact completion requires \((U_1-U_2+D_V(y_1))/(P_0(V)-u_2)\) to be the integer quadratic cofactor of the second actual bottom chord. Reduce the gcd and use the divisor bound for the nonzero resultant unless the denominator divides the monic cubic. Degree-three exact division fixes a positive-definite binary norm; degree two pins the omitted linear factor from the two known leading coefficients and fixes the second true q-score before choosing it, so interchange the \(B_s\) choice with the first bottom mate; degree one gives the signed binary norm (Lean-checked), with zero norm either forbidden by exponent-three Fermat or sharing a root. The true total is \(M^\eta Jn^4\) and covers equal H in particular; the finite checks include a genuine reflected rectangle whose actual top lengths differ.

**New forced internal diversity:** Discard colours with a power-large bad-pair fraction. This costs \(o(T/P)\) of the original mixed mass by the full-label square bound against the \(QS\,T\) outer squared budget, at \(J\le n^{1+\delta-2a-b-b'-\xi}\). The p,d-only global hierarchy can now retain power-size mutually separated actual blocks **inside each** rich q,s colour with different exact H and avoiding any predetermined allowed predictor menu. Include shared-root pairs at their already negligible cost. In pure cubes, \(\sum_H K_{j,H}^2\ll \rho K_j^2\) in these rich colours and the exact same-\((d,e)\) divisorial H-count make the maximum exact whole-defect squareclass fraction power-small **separately in every colour**. Hence the sampler can forbid multiplicative relations of any fixed length among chosen actual classes including several positions in one colour. Each true q,s then simultaneously splits every one of those classes; the primes and classes are adaptive, so this does not allow a Chebotarev independence conclusion by itself.

**Next:** exploit actual aggregate correlations between those many independent *within-colour and cross-colour* quadratic classes and real length/score labels; polynomial predictors only remove supplied relations, they do not prove one is forced. Possible new input to test: a signed paired operation that uses the common \(d\), full polynomial-height H range and the distinct class arrays at many actual q,s labels, not just the individual sign tests at q or s. Explicitly account for the \(P^2QS\) normalization, adaptive selection, and the fake CRT reservoirs when trying a signed completion. The unrestricted scalar eighth moment remains open.


## Follow-on: cross-colour rational and implicit defect predictions

**Proved at the absolute fifth-power scale:** [rational horizontal predictions](../notes/global-horizontal-rational-predictors.md). After both actual top edges and one first bottom endpoint (five anchors), permit a list of \(J\) bounded-degree nonconstant rational \(v_2=P(v_1)\) forecasts of polynomial height. This no longer assumes any shared large prime or unit denominator. Exact integrality of \(P(v_1)=v_2\) handles a variable denominator directly by a nonzero resultant. For a polynomial prediction use the exact integer ratio \(G(v_1)/P(v_1)\); if \(P\mid G\) and degree three the fixed cofactor is a positive-definite norm. If degree one or two, the monic cubic \(G(V)=U_1-U_2+D_V(y_1)\) has an integer root. Expose only the four actual top roots, then enumerate their fixed nonzero binary cubic difference to recover \(y_1\) and the auxiliary integrally shifted root; each has divisor-many choices. Choosing the first actual bottom mate and completing the second score gives \(M^\eta n^5\) for the whole reducible-cubic sector, even when the predictor coefficients depended on the second top edge. Zero top displacement costs only \(M^\eta n^4\).

**Implicit variant with no resonant loss at earlier timing:** supply genuine two-variable relation \(L(v_1,H_2)=0\) over the first top pair and bottom endpoint. If \(\operatorname{Res}(G(V),L(V,u_2))\ne0\), the true \(v_2\) divides it. Otherwise divide \(L(V,u)\) by \(G_0(V)-U\) formally before exposing the second top edge. Since \(L(V,u)\) is independent of \(U\), one remainder coefficient in \(U,u\) is nonzero; its pullback to that actual top edge is a nonzero plane curve, with \(O(n)\) points on \(A^2\). Reverse enumeration then spends \(n\) on the first bottom mate, again \(M^\eta Jn^5\). In particular uniformly in \(k\), this handles \(H_2(4d-H_2^3-4kH_2)=c H_1(4d-H_1^3-4kH_1)\) for supplied \(c\ne0\), with no pure-variable factor after substitution. The exact fixture verifies integer quotient and implicit resonance operations separately. General implicit relations supplied later are only covered with their stated nonresonance restriction.

**Next:** this enlarges the class of predictions which fail in possible high energy at the correct \(p,d\)-only scale, independently of the common-axis internal \(n^4\) theorem. It does not force a bounded-degree relation or bound a generic sequence of adaptive divisors of the changing irreducible monic cubic. Look for an actual averaged arithmetic mechanism on that irreducible, many-defect, many-class complement, with all target-scale weights accounted for. Main unrestricted scalar cubic moment remains open.


## Follow-on: finer implicit forecasts and the general cubic class-field input

**Proved at full labels:** [implicit forecast cuts](../notes/fully-locked-implicit-defect-predictors.md). On any two actual blocks with common \(p,q,s,d\), the reducible monic cubic \(G(V)=U_1-U_2+D_V(y_1)\) sector costs \(M^\eta n^4\), without a forecast. At fixed \(q,s\), \(U_2\equiv U_1\bmod s\) and an actual second top endpoint determine at most three actual mates in its true \(q\) row, by squared \(qs\)-cell injection. This gives \(O(n)\) second top edges after the first, before choosing \(y_1\). The integer auxiliary root of \(G\) then costs divisorially; only the real first bottom \(s\)-row is left. A zero top displacement costs the original \(M^\eta n^4/P\).

**Full implicit \(M^\eta Jn^4\)** from the first three anchors, provided \(L(0,W)\not\equiv0\bmod s\), holds for noncomposed genuinely two-variable irreducible \(L(v_1,H_2)=0\). After the ordinary \(s\) transport, the nonresonant resultant determines \(v_2\). Positive-dimensional resonance forces one full monic cubic fibre inside \(L(V,H)\) over \(\overline{\mathbb Q(H)}\); transitivity of its irreducible polynomial permutes all roots into full fibres, so \(L=\Psi(G_0(V),H)\). For that composed case with lowest homogeneous \(\Psi_m\not\equiv0\bmod q\), true \(U_2=u_2 Q_2\) lets one factor \(u_2^m\), giving \(\Psi_m(Q_2,1)=0\bmod q\). The exact quadratic centre then imposes only boundedly many \(q\) rows, and the existing \(s\) rows pin all actual top pairs. At resonance spend \(B_s\) on the first bottom mate, not both. The true fully locked \(N_2=cN_1\) case follows unconditionally for each supplied nonzero scalar \(c\) with unit denominator at \(s\): high coefficients at the irreducible-cubic resonance pin \(k=-2(y_1-u_1)^2\) and the second exact top score. This is not a small list for arbitrary class ratios. The finite symbolic and fixture checks now include the actual cofactor reduction and high-coefficient computation.

**General cubic squareclass arithmetic:** [the class-field bound](../notes/depressed-whole-defect-class-torsion.md), independently developed by the coupled-class worker. For nonzero \(d\) and \(N=-H(H^3+4kH-4d)/3\) in a supplied rational squareclass \(e\), factor off small prime-support squarefree parts of \(H\) and \(F_d(H)\). Fix a simple root \(\alpha\), so \(\operatorname{ord}_{\mathfrak p}(H-\alpha)\) is even outside the finitely many primes over \(6de\operatorname{Norm}(F'_d(\alpha))\). There are \(M^\eta h_d\) possible classes depending on \(\mathrm{Cl}(K_d)[2]\). For each class, in a field of degree at most twelve, \((\sqrt H+\sqrt{H-\alpha})(\sqrt H-\sqrt{H-\alpha})=\alpha\) is a product of integers. Faithfully count small generators of divisor ideals by the bounded-degree unit logarithm lattice, with no discriminant assumption on the auxiliary square roots. This proves a fixed class has \(M^\eta h_d\) exact \(H\)'s. Reducible \(F_d\) has \(h_d=1\); pure cube has the earlier unconditional divisor bound independent of such torsion. The required transfer for general cubic is a class-group factor times the actual joint energy at each \(d\), not an unweighted average of cubic field torsion. Both steps retain the exact score.

**Next:** the remaining completely unrelated true horizontal defects and squareclasses across all colours at the same exact \(d\) still need an actual averaged gain; an implicit relation has not been derived there. Try a joint lifting/mean that distinguishes exact integer equality from even strong congruence and real-height matches. For general cubic, the independent arithmetic question is whether the weighted \(h_d\) factor can be removed or bounded on the actual heavy score levels without assuming an unavailable thin-family uniform theorem. Main unrestricted scalar eighth moment remains open.

## Follow-on: low degree and high depth bad-denominator resonance

**Proved at \(M^\eta Jn^4\):** [the linear-score composed cut](../notes/linear-score-composed-defect-predictors.md) keeps both actual equations \(U_2=F(u_2)\), \(d=F(u_2+v_2)\) in resonance. For rational \(F=-b/a\) with nonconstant denominator, the denominator at the true length divides the fixed resultant; a polynomial with nonzero constant gives a fixed nonzero divisor of \(u_2\) because \(u_2\mid U_2\). For \(F(0)=0\) and degree at most three, the second bottom centred square after exposing the top is quadratic in the second gap. A nonzero discriminant costs subpower by a uniform integer quadratic norm even when the field varies. Its isolated zero pins the top gap; the only exact identically zero cases are impossible in the common-sign, four-distinct input. At cubic leading coefficient \(1/4\), the exact two scores force coefficient \(q\)-integrality by subtracting the two quotient evaluations at \(u_2\) and \(H_2\) with unit separation \(v_2\). Hence neither marked prime requires a unit denominator for the full low-degree \(F(0)=0\) case. The supplied forecast must still precede the second top edge. Exact Python checks a genuine \(q=11\) bad-denominator irreducible resonance, and the Lean algebra builds.

**Additional conditional cut at the same scale:** for any polynomial \(F(T)=TJ(T)\) with a \(q\)-denominator of depth \(e\), the primitive \(q^eJ(T)\) must have distinct residue roots \(0,H_2\bmod q\). If their reduction multiplicities are \(r_0,r_H\), the corresponding deeper \(q\) lift lies in boundedly many classes modulo \(q^{\lceil e/\min(r_0,r_H)\rceil}\) for at least one of the two true lengths. When its product with \(s\) reaches the exact height range, pin that length and pay \(B_s\) only once. These cuts do not force a small predictor menu or any genuine relation on many-class irreducible fibres.

**Next:** do not extrapolate a received nonlinear forecast. Find an averaged arithmetic input for the exact integral carries or for the actual projected score strings across the adaptive common-level hierarchy. For higher degree, separate a quantitative integer-point input on moving bottom-centre curves from mere qualitative finiteness of separated-variable Diophantine equations. The main unrestricted moment remains open.

## Follow-on: many-colour curves and the missing integer carry

**Actual hierarchy, proved restriction without coefficient supply:** In a genuine fixed-\((p,d)\) extraction with \(r\) disjoint colours and \(m\) root-disjoint blocks each, an adaptively specified set whose projections \((x,u)\) and \((x,v)\) each obey a degree-\(D\) relation has size \(O(rD^2+mD^3)\). Rebuild each relation by minors of the actual integer monomial evaluations with log height \(O(D^3\log(MD))\), divide out the nonvanishing length variables, and reduce in the two marked directions. For at most \(O(D^3)\) colours a specialized integer coefficient loses its entire reduction. In every other colour the actual common root \(x\) is caught in \(D^2\) injective \(qs\)-cells. This applies to the full list of all curves of bounded degree by projection, including arbitrary height and genus. It rules out a short supplied curve cover of the true hierarchy, not the hierarchy itself.

**Two models, kept separate:** [the exact/congruence note](../notes/marked-classes-exact-versus-congruence.md) uses four chosen orientations of a true affine line to get different exact \(H\)'s and independently splitting defect classes across many colours. Per colour it has four exact blocks on the \(p\)-zero row, or two exact blocks with a fixed \(p=433\) and nonzero own rows; neither has generic power size per colour. The distinct near-level real-height model permits power-many blocks per colour on one actual \(A\), common per-colour square/score \(qs\)-cell injection, unit own rows and Hensel readback modulo \(p(qs)^2>M\). Its true cubic values \(F\) need not equal the prescribed \(d\). Fixed lengths \(u,v>0\) and one carry \((F-d)/(p(qs)^2)\) give a binary norm in the two actual centres, hence only \(M^\eta\) lifts, while the constructed locally matching pool has power-many choices and thus power-many integer carries. Its small reproducible example is not a density/moment test.

**Next:** an upper must distinguish the exact zero carry on the actual sparse weights from nominally correct marked digits, or infer a simultaneous low-complexity projected relation from the genuine high-fibre energy. Neither an exact affine chart nor a separate abundance of near-level lifts supplies this. Try a coupled exact lift count retaining both free centre sums and the unmarked length factors, to exploit the cross-colour gcd separation quantitatively. The unrestricted moment and public cut are still OPEN.

## Follow-on: integer secants, area strips and overlapping primitivity

**True composed secants at full labels:** [conics and geometrically singular cubics](../notes/composed-secant-conic-and-singular-cubic.md) now closed at \(M^\eta Jn^4\), with \(s\)-transport but without the good-\(q\) lowest form. Exact resonance and exact prediction put \((U_2,u_2)\) and \((d,H_2)\) on the same supplied curve and the true gap \(v\ne0\) makes their secant \(Q=(d-U_2)/v\) integral. From the second top expose \(O(B_s)\) actual candidate edges. Conic projection gives \(v A_2(Q)=-A_1(Q)\) with coprime numerator and nonconstant denominator unless it is the known polynomial graph. Singular cubic projection gives a degree-one or degree-two squarefree discriminant by the branch formula; use the uniform nonzero binary norm or integral rational-function resultant, respectively. If the linear-discriminant gap parametrization is polynomial, birationality and degree force a linear gap parameter, hence the known cubic polynomial graph. The switch to finite singular top points pays \(B_s\) on the first bottom mate instead. Smooth cubic and generic unsupplied relations remain uncontrolled. Both exact genuinely \(q\)-bad conic and cusp fixtures pass and the algebraic identities build in Lean.

**True determinant-strip count:** [zero-carry area strips](../notes/primitive-length-area-strips.md) use \(\Delta=u_1v_2-v_1u_2\), original short-gcd, long actual first lengths and the genuine lattice \(\Lambda\) of covolume \(D=p\) or \(pqs\). For primitive \(l=l_1/g\), the step \(m_0 l\) in \(\Lambda\) makes the determinant spacing \(gD/m_0\); their product leaves the main area density exact. A width-\(Y\) strip therefore gives \(M^\eta(M^{2\kappa}+M^\kappa Y/D)\) true second blocks, by the exact inhomogeneous fixed-length norm. Actual zero centre norm gives globally only \(M^\eta n^2\) marked blocks from the divisors of one length and its centre. Summing the raw \(n^4/P\) first budget permits \(J M^\kappa Y\le n^{1+\delta-\xi}\) at either mean, with the separate error \(J M^{2\kappa}D_0\le n^{1+\delta-\xi}\). No area near-line cover is inferred.

**New record primitive cut:** [three slots in one large scalar row](../notes/record-overlapping-primitivity.md) cost \(O(TM^{-c})\) for any sign pattern, by a light-row exact signed Fourier coefficient estimate and heavy-row \(|V|^2\le ZW\); divisor support suppresses the nonzero modes and the affine record bounds every actual score row after its coarse progression splitting. Combined with the older disjoint opposite-score proof, this rules out any large repeated divisor on two actual opposite-sign chord scores, even when their roots overlap. The independent [disjoint mixed-sign cut](../notes/record-mixed-sign-disjoint-primitivity.md) uses the opposite pair to make the exact light scalar coefficient divisorial and a two-row positive \(Z_{g,K}Z_{g,L}\) majorant for heavy rows. With both cuts any large marked opposite pair is the only congruent pair among all 28 actual unordered root positions at that prime. This strengthens the true primal condition before original marked locking, not an assertion one can charge unweighted bad pairs after all locks. The two disjoint same-sign-pair intermediate light case is not needed for marked prime exclusivity and remains unproved.

**Next:** target the genuine complement whose two exact length scores are inside no supplied narrow area strips, have pairwise primitive real root contacts and no supplied low-degree horizontal forecast. A useful remaining input would be an average on its two independent actual lifted centre banks, or a way to infer an entire small-complexity predictor from excess energy rather than assuming one. The smooth cubic secant case may be a local input (there is an additional true centre-square constraint), but curing it alone would not bound the generic non-predicted sector. Main unrestricted moment remains open.

## Follow-on: private directions and real-root virtual chords

**Absolute true marked regularity:** [score orbit pruning](../notes/record-absolute-mark-primitivity.md) extends the ordinary mixed/overlapping bounds to \(\{\gamma,-\gamma\}\) orbits of the centered odd integral cubic. Require \(g\) coprime to its score-rescale factor so local height gain stays in the original root variables. The heavy positive majorant uses separate ordinary-row squared phases before combining, so nonzero \(g\mid t\) support survives. After pruning, each of the four q,s labels is exclusive even up to sign of scores and to squared-root coincidences among all 28 actual pairs; the pointwise witness already meets this, so it is not a contradiction.

**Two-bank true direction structure:** [rational slope sieve](../notes/true-length-area-power-classes.md). For \(d\ne0\), a given exact \(u/v\) determines primitive direction; the original signed common multiplier divides original integral \(d\) and fixed lengths give a true nonzero inhomogeneous centre norm with divisor-many solutions. Thus the actual slope energy of each exact bank of size \(K\) is \(O(M^\eta K)\). Weighted Gauss operators applied to two rational banks (CRT coincidences charged to bounded integral cross products) cut any pre-supplied or separably varying \(k\)-class of \(\Delta=u_iv_j-u_jv_i\) at \(M^\eta(K_i\sqrt{K_j}+K_j\sqrt{K_i})\). Multiplicative convolution and the nontrivial ramification of the shifted factors also cut powers of \(\Delta\) times its Eisenstein factor \(E=(u_iv_j)^2+u_iv_ju_jv_i+(u_jv_i)^2\). Fixed-arity sampling forces each edge to have polynomial-size private squarefree factors in both; same-edge coprimality is exact outside 3 and the vertices' lengths. At their product the ratio of the true directions is a cube root of unity (nontrivial on the \(E\) side), making the two pure cube length terms cancel in the exact normalized square-centre difference. No relation of the same quality on an entire growing graph is asserted.

**Actual endpoint cross-test:** [virtual-chord sieve](../notes/virtual-chord-centre-power-sieve.md) for \(G(h,z)=d-f(z)+f(z-h)\). The regular rows of the prime matrix \(\chi(G(h,z))\) are quadratics with simple root sets and distinct root sums. Thus \(TT^*\) off-diagonal has size \(O(\sqrt\ell)\) and the matrix norm is \(O(\ell^{3/4})\). The actual H equality term already has relative power saving and a fixed actual endpoint has divisor-many lifts by true score-cell transport. The sparse CRT average yields a relative power saving for every supplied separable class test. At a fixed directed edge \(i\to j\), \(G(H_i,z_j)\) consequently has a private polynomial-size squarefree factor outside actual vertex tags; its unit square root of \(N_i\) is explicitly \(H_i(2z_j-H_i)\) modulo that factor. The difference of two such polynomials at the four actual roles forces an excluded vertex-only \(d-f(z_j)-f(z_j')\) value whenever two different roles share a prime outside \(3H_i(z_j-z_j')\). This gives four same-direction coprime factors on the same edge, but not automatic coprimality with a different two-variable test or a reverse arrow. The self-value formula and one genuine exact pair are checked in Python and in the algebraic Lean file.

**Next:** these certificates are lower structural consequences of the high moment and upper bounds only for sampled class subcases. The difficult additive relation across different real colours remains. In particular proving that the four local virtual mates share an **integer** root or lift with zero true carry requires a new coupled argument; it is false to infer it just from several private moduli. Try using the exact common-defect constraints on the coincidence of two virtual starting points rather than reusing a single-binary congruence test. No new task chosen; unrestricted scalar moment remains open.

## Follow-on: exact direction discriminant and shared virtual centres

**New true geometric identity for pure cubes:** [marked direction discriminant](../notes/marked-primitive-direction-discriminant.md). On the actual affine Fermat level at signed coordinates \(X\), the conic and cubic equations for directions on \(\sum X_j^2 v_j=0\) give a degree-six scheme. Its discriminant squareclass is \(-\prod_{|I|=2,3}\sum_{j\in I}X_j^3\): nontransversality requires two ratios \(v_i/X_i\), one zero and the other supported on a zero partial sum; every generic proper subset divisor has one simple quadratic smoothing. Coordinate zero is generically étale. At whole sum zero the unique support lifts after adjoining a cube root of the whole sum to two packets of three simple roots, yielding even sign. Constant is checked at \((1,1,1,0)\) and exact characteristic-zero specializations are finite étale by distinctness and Fermat at exponent three. On each true marked q/s axis, exceptional spectator triples \(r^3=\pm d\) are negligible in the original \(p,d\)-mixed projection; the q-adic smoothing of the remaining double direction has discriminant the true signed length times a unit. Odd depth gives an inertia transposition, but the inverse does not ensure odd depth. The high-depth branch would be removable if \(W_2(Q)\le n^{3/2+(\delta-a)/2-\xi}\); the note's actual derivation and critical near-Sidon sufficient hypothesis do not claim this for arbitrary \(A\).

**Genuine common virtual starting points modulo private factors:** [shared chord moduli](../notes/shared-virtual-chord-moduli.md). At true whole defects \(a,b\), put \(c=d/(ab)\), \(z=(a+b+c)/3\). The exact quartic \(D=(ab)^2(a^2+b^2+c^2-ab-ac-bc+3k)\) controls a common local root with all three virtual chord lengths \(a,b,c\). The earlier actual H-bank equality-energy gain and a good-row \(TT^*\) test give power-saving avoidance of supplied classes of \(D\), hence a private large squarefree modulus; division by \(3ab\) is only where their units have been verified. The complementary scores' product invariant \(J_d(H)\) satisfies the exact identity \(27a^3 b^3(J_d(a)-J_d(b))=(a-b)D L\), with quartic \(L\) and compatible single-vertex exclusion tags for the resultant. This supplies coprime local marks \(D,L\) even on the same edge and removes gcd collisions with actual-endpoint moduli via \(J_d(H)-f(z_j)(d-f(z_j))\). On \(D\) both actual \(N\)'s are specified unit squares at a common local root; on good \(L\) the entire complementary score sextic splits as six distinct linear or three distinct quadratic factors, depending on \(N_a\). In pure cubes the \(U=ab(a+b)+d\) part of \(L\) forces squareclass \(-3\) for both \(N\)'s locally and can yield nonsquares at inert primes if present. No inert prime in its private part is guaranteed. The actual exact paired fixture gives the two different local branches at \(1692949\) and \(131\). The formal checked algebra comprises common-centre middle coefficients and both cleared \(J\) identities, not the arithmetic mean or finite-étale proof.

**Next:** try to use the stronger *same-modulus* common-centre/score constraints in an exact height-weighted mean over two **actual** rich banks. In pure cubes a shared exact real centre for distinct real \(a,b\) is impossible, which helps distinguish the remaining integer issue from the verified abundant modular structure; it does not alone force any individual modulus large enough to have an integer lift. Independently, an actual square-divisibility bound for \(W_2(Q)\) at the near-root scales could recover definite odd monodromy and refine what exact class supports can be forced, but no such general bound is presently proved. No final proof or subsequent task selection.

## Follow-on: actual root–colour theta and asymmetric depth one

**A true graph at one high exact level:** [root–colour theta](../notes/exact-root-colour-cycles.md). In a high \(p,d\) fibre retain a common actual four-role partition. Make a bipartite graph with one actual top root and one true full crossed colour \((q,s)\) as the graph endpoints; each genuine edge still carries its other three real roots. Multiplicity per \((x,c)\) is divisor-sized by transport; fixing two actual roots pins a signed binary score, so auxiliary conflicts are locally light. Thin for actual \(U\) spacing in each colour at a controlled exponent loss. With \(QS=n^{1+\epsilon_0}\) and \(\epsilon_0\) tiny, graph density exceeds the fixed Janzer even-cycle threshold by a power. The quantitative bad-walk proportion and independent path sampling give polynomially many internally disjoint paths between one actual root and one full terminal colour. A fixed-size prime-set sunflower leaves paths whose internal full colours each have at least one real private prime; individual primes may still repeat within a path. Each root step is a genuine exact six-root equality and each colour step a true exact scalar difference divisible by \(qs\).

**What is reconstructible:** for the first real mate \(u_\gamma\) on a path, \(x_*\equiv u_\gamma\bmod q_\gamma\) and \(B_*=f(x_*)-d\equiv f(u_\gamma)\bmod s_\gamma\). With enough distinct \(q\)'s or \(s\)'s, their products exceed the respective original \(O(M)\) or polynomial score height, and recover the corresponding integer. If \(d\) is known, either suffices for \(x_*\); if both sets of primes are large enough, recover \(x_*,d\) without a preselected level. With \(B_*\) known, each first-edge bottom score is fixed nonzero and completes divisorially. Named first mates remain actual exposed data; their two labels may alternatively be recovered by divisors from neighbouring full blocks, whose actual roots are then spent. This creates no global upper by itself.

**A conditional and high-excess depth-one window:** [asymmetric depth](../notes/low-sixth-asymmetric-depth-one.md). In critical height, the actual repeated-crossed-root bound for a large \(Q\) is controlled by the full \(nQT_6/T\), not by a substituted high-phase moment. With \(T_6\le n^{3+\delta+\delta/16}\), choose \(Q=n^{1-\delta/8}\) and \(S=n^{\delta/6}\). For the square-gap count \(W_2(Q)\), fixing the positive quotient \(k\) of a gap \(kq^2\) makes common neighbours bounded by the divisors of an actual difference \(k(q^2-r^2)\). This proves \(W_2(Q)\ll M^\eta n^{3/2} M/Q^2\) for any actual \(A\), enough for the exact high-depth mixed subtraction at those exponents. Even the trivial interpolated full \(T_6\le M^\eta n\sqrt T\) suffices in the explicit high-excess window \(\delta>2/3\); it is insufficient near the desired fifth-power threshold. There is one true depth-one branch, not necessarily both. For normalized \(x^3+kx\) the local \(q\)-adic exceptional quartet geometry reduces to an explicit spectator quartic with a uniformly nonzero discriminant leading slice; the exceptional residue polynomial costs a power at this larger \(Q\). One genuine fixture and symbolic local coefficients were checked; no general-cubic global sign formula is asserted.

**Next:** seek an actual weighted upper using the new shared-root paths rather than the earlier disjoint one-level model. In particular the same-root \(q\)-diversity and exact auxiliary six-root completion may be compared with the true \(p,d\) weighted count, not merely with a pointwise existence statement. When \(T_6\) is larger than the asymmetry window, do not replace it by a truncated sixth moment in the actual repeated-slot sums. The main unrestricted target remains open.


## Follow-on: combined quadratic classes and actual double-terminal paths

**Uniformly resolved one class, not all classes.** At \(d\ne0\) put \(V=h^3+4kh-4d\), \(N=-hV/3\) and \(W=(h^3-3kh-d)^2+12kh^4\). For nonzero \(NW\), any one prescribed class \([NW]\) has only \(M^\eta\) integer \(h\)'s with polynomial height. Pairwise gcds of \(h,V,W\) divide explicit eliminant factors; generically \(\operatorname{Res}(V,W)=d^2(27d^2+16k^3)^2\). This bounds the rational squarefree classes of \(h,W\) by divisors, then \(W=F_+F_-\) with \(F_\pm=h(h\pm\sqrt{-3k})^2-d\). Valuation parity and quadratic genus theory give divisor-many realized classes \(\lambda\) of \(F_+\), with a polynomial-size actual representative, not a small ideal-generator assumption. For \(h=\mu u^2\) the remaining inhomogeneous equation \(\mu[u(h+\sqrt{-3k})]^2-\lambda\gamma^2=d\) has a bounded-degree norm factorization and only divisor-many lifts. The singular factor is handled separately and no class-field bound for the old single \(N\) across arbitrary \(k\) is assumed. See [the proof](../notes/combined-mark-quadratic-class-bound.md).

**Both true marked axes survive.** The actual complementary chord supplies \(W/h^2=(3z^2+4k)(3w^2+4k)\). Divisor-weighted missing-tag deletion and finite Legendre sign partitions allow the positive lower to be rebuilt from one common retained root set at each triple; \(N,W\) are both nonzero squares at both primes. Exact equal-class pairs are controlled using the existing exact equal-horizontal mean on the corresponding projection, with no locking-budget substitution. This gives a legitimate general-cubic multi-class starting point. The new ring identities are checked in [Lean](../GoldbachResearch/CrossedNormResultantAlgebra.lean); [the symbolic and finite checks](../experiments/combined_mark_quadratic_class_checks.py) do not prove the uniform arithmetic bound.

**A more genuine two-terminal path.** The [own-\(p\) graph](../notes/axis-diverse-shared-root-theta.md) is on the two actual own-pair endpoints \((x,y)\). At shared \(x\) same-\(q\) turns, cancel \(x\) in the exact difference and sum the resulting true affine \(p\)-row sixth moments, then attach \(x\) in its known \(pq\) cell; the symmetric \(y,s\) bound uses a \(ps\) cell. This discards a power-small part of the original mixed weight before choosing a rich fibre. Independent degree balancing on the two sides and a positive-semidefinite turn trace give many true internally disjoint paths of one odd length with common opposite endpoints, real first labels pairwise distinct on the \(q\)-axis and real last labels pairwise distinct on the \(s\)-axis. Both endpoint integers are recovered without \(d\) from real mates and prime labels. Each path has the same exact alternating hidden own-chord score \(d-f(x_*)+f(y_*)\). The estimate is one-sided at each role; same \(q\) at shared \(y\) is not covered by the displayed sixth-moment saving.

**Next weighted test.** Exploit the alternating score equations and the true paired local squareclasses simultaneously across paths, looking for a bound on exposed hidden anchors at the original \(p,d\) weight. In particular check whether rainbow labels can be guaranteed on alternating matchings without assuming anti-axis local diversity; cancellation at a wrong endpoint instead gives a genuinely mixed \(p\) versus score-\(q\) six-root cycle, for which these local estimates are too weak. Separately test squareclasses in the quadratic splitting field itself (the two components of \(W\)), and distinguish conditions on an absolute class from conditions on ratios in a genuine single colour. The main target is not proved.


## Follow-on: absolute class pencils and alternating true contacts

**Stronger absolute class construction, and its limitation.** For any fixed distinct nonzero integers \(c_j\), take \(F_j(h)=h(h+t)^2-c_jd\), \(U_j=-3hF_j\), \(t^2=-3k\). Distinct \(F_j\)'s differ by a fixed nonzero scalar; their ideal gcds and those with \(h\) have bounded prime menus at each fixed \(d\). One prescribed class of any nontrivial product yields divisor-many menus for its factors' absolute classes in the quadratic field, hence divisor-many \(h\) by the inhomogeneous binary norm. Odd products use the squarefree class of \(h\); even products use two distinct \(F_j\)'s and their constant difference. Choosing a finite menu off finitely many small resultants even includes the earlier \({\cal T}=NW\) in this fully sparse set of combinations, including singular and pure cases. In actual rich colour banks, pigeonhole the finite place signature and choose one common kernel of its (at most four row) binary sign matrix. This gives arbitrarily many fixed absolute marks that split at all places over both genuine crossed primes. Their whole dependence family is thin. This refinement alone cannot distinguish generic integer colours from other sufficiently rich two-axis data; an added exact cross-colour constraint is necessary. The two canonical polarizations are different from arbitrary pencil directions: the naive \({\cal T}U_+\) thinness fails at \(k=-3r^2,d=4r^3\) (with the given sign of \(t\)). See [absolute class pencil proof](../notes/polarized-absolute-class-pencils.md).

**Real virtual score propagation.** Put \(a=t/3\), \(\kappa=f(a)\), \(z+w=h\), \(f(z)+f(w)=d\), \(J=f(z)f(w)\). The exact critical factor \(f(z)-\kappa=(z-a)^2(z+2a)\) gives
\(U_+[(z-a)(w-a)]^2=-9h^2(J-\kappa d+\kappa^2)\), with the opposite shift for \(U_-\). The two factors together imply a **base-rational** class identity for \(W\); the earlier score discriminant gives the third factor \(d^2-4J\) for \(N\). Thus in both geometric cases \(D,L\) from the real shared-virtual score-pair factorization, suitable private primes certify all these ratios between different true \(H\)-banks. This is genuine finite-field propagation even if the virtual quadratic packet or \(K\) is nonsplit at a prime. It is not equality of global classes. Lean checks the cleared critical identity and exact polarization square difference. The finite regression is not an arithmetic class-fibre proof.

**Alternating contacts, and the wrong-end obstruction.** In the own-\(p\) chord graph, Janzer's two-fixed-walk proof with its second vertex on the good side bounds same-axis repeated colours on one fixed parity of edges; swapping the two same-parity positions lets it use the short arc. This yields fully two-axis-rainbow alternating matchings in genuine long cycles, not unrestricted rainbow across both parities. Across two odd arms their parities reverse. The wrong-end common \(q\) with common actual \(y\) gives an exact six-root hexagon, with real \(p\)- and cubic-score \(q\)-matchings. The elementary global weighted bound is \(M^\eta n^5/(PQ)\), not small for arbitrary \(\delta\); a further shared real opposite-axis divisor at scale \(S'\) saves \(S'\). A genuine seven-root construction over independent bands has coprime opposite lengths, both levels exactly equal, all crossed contacts open and unequal resultants; this is not a high-energy construction. Independently of any marks, on one true odd arm the first two and last two hidden pair scores give two nonzero binary differences of actual displayed vertices; the divisor bound recovers endpoint possibilities, then all displayed roots and \(d\) by the exact score recursion. The raw count of those hidden tuples is still too large. See [weighted anti-axis count and genuine witness](../notes/anti-axis-six-root-hexagons-and-theta-compression.md).

**Next weighted test.** Quantify exact two-sided external-neighbourhood cuts from real edges, rather than treating opposite-axis equalities or arbitrary characters as independent. For an anchored \(g=(x_2,y_2)\) and outer \(e=(x_1,y_1)\) at the same \(d\), having two real transport witnesses at \((x_1,y_2)\) with the same \(q\) as \(g\) and \((x_2,y_1)\) with the same \(s\) as \(g\) confines the two outer roots separately to divisor-sized completions of light score cells. The corresponding raw count of such anchored outer comparisons is promising at the original scale; the sparse own-\(p\) graph need not contain enough such rectangles, so seek a genuine multistep analogue or an independent global restricted long-chord bound. The main problem remains open.


## Follow-on: sharp narrow chords and jointly transported actual anchors

**Analytic progress, including truly long chords.** At a high dyadic scale \(X\) and true root progression of pitch \(g\) and index length \(L\) with \(L^2g\ll X\), [Fu–Guth–Maldague, Corollary 8.2](https://arxiv.org/html/2104.00856v2#S8) at \(p=6,q=2\) gives weighted sharp sixth on every translated phase interval of length \(\asymp(Xg^2)^{-1}\); positive Fourier cutoff then yields shifted near-collisions at scale \(Xg^2\). At ordinary width \(\sqrt X\), uniformly bounded compatibility degrees between physical bins imply enlarged pair-phase \(L^3\ll M^\eta n\) for any bounded scalar band of width \(X^{5/2}\) and arbitrary center. For true pairs enlarge before exact/approximate orthogonality, not by odd-norm coefficient monotonicity. Three such adaptive bands give \(M^\eta n^5\) for the original eight-root count after exposing a fourth actual chord. Two narrower width-\(X^{7/3}\) bands also suffice via sharp full eighth on physical width \(X^{1/3}\), and the note records extra conditional one-/two-band, relative-score and short re-pair cuts. In #5737 this covers the triangle with all three marked bands, after a fourth independent edge, but the old global transfer would still turn \(Q\ll n^5\) only into a main term \(n^{17/3+o(1)}\). See [the local/actual-band proof](../notes/short-ap-sixth-and-adaptive-long-score-bands.md).

**One actual broad structured set with sharp sixth.** For outer centers \(r+Dj\), \(J^2D\ll X\), whole frequency patches of radius \(\ll XD^2\) come under FGM Theorem 8.1 at \(L=L_1=1\) and no power of the number of centers. The real-line estimate transfers to the torus using a common band-limited Schwartz cutoff. Thus one family of actual root patches with width \(\ll\min(D^2/X,\sqrt X)\), or sharper short progression children, has \(T_6\ll M^\eta n^3\) and \(T_8\ll M^\eta n^5\), even with power-many patches. For instance the construction with \(D\asymp X^{2/3}\), \(J\asymp X^{1/6}\) and width \(X^{1/3}\) holds \(\asymp\sqrt X\) roots spread across \(X^{5/6}\). Finite-depth structured hierarchy and shifted approximate bounds also follow; the scalar coefficients remain exact. See [fat short progression proof](../notes/fat-short-progression-sixth-decoupling.md).

**Many actual invariant anchors, not arbitrary independent moduli.** The class of any nonempty product of disjoint paired \((J-J(a))(J-J(b))\) with regular distinct actual integer anchors has uniformly subpower fibres in \(h\), also with the old combined class. Odd valuations at two simple isolated linear factors force signed squarefree parts of two genuine shifted \(h\)'s into bounded divisor menus; use the nonzero constant difference to invoke the uniform binary norm. A truncated Rankin divisor count handles products of height \(M^{O(m^2)}\) while each enumerated factor has height \(M^{O(1)}\), for \(m=(\log M)^{o(1)}\); small fixed polylogarithmic exponents are possible if one only needs to preserve the actual probabilistic extraction with fixed slack. Actual anchors can be selected from a reserved real rich colour. Coefficient vectors and sign masks cost subpower; the two-axis signs may then be paired to give absolute unit squares. The same private \(D,L\) factors on an anchor and a true receiver send its invariant to the anchor's actual \(J\) and kill the corresponding shift, while all other selected shifts are units on that configured edge. On receiver-receiver edges the entire growing list transports as equal units. Given a fixed sufficiently large list of actual two-sided moduli, CRT plus bounded rational reconstruction recovers \(J_d(h)\), hence at most nine \(h\)'s. These moduli are not parameters known purely from the anchors; no resulting mean is upper-bounded. See [anchor proof](../notes/anchored-invariant-mark-river.md).

**At-scale two-sided switched corner.** One anchor at exact \(d\) defines independent actual menus for the two displayed endpoints of an outer block if there are true same-level witnesses sharing respectively the opposite \(q\) and opposite \(s\) axes. Each menu is at most the light score-cell cap \(M^\eta n/Q\) or \(M^\eta n/S\), followed by a binary divisor completion; the last unknown pair of the outer block is then another binary completion. Sum over the genuine raw \(p,q,s\) anchors to obtain \(M^\eta n^6/(PQS)\), or better in a certified common hidden \(p\)-row. This cuts the original mixed mass of this sector; a length-three path can realize both witnesses for one anchor even when the genuine outer edge is not marked. For longer paths anchoring the two menus independently loses the trace normalization: the upper survives arbitrary row-substochastic routes independent of the tested outer edge, but existence of a route for a specified endpoint pair supplies no such lower. See [the exact switch result](../notes/opposite-axis-two-switch-joint-cut.md).

**Next.** Seek a true inverse turning excessive scalar mass into one of the supplied near-affine/fat cover or adaptive arc conditions, or isolate a weighted long-path sector whose distribution is independent of the final tested pair. The growing invariant construction does not itself imply a uniform integer reconstruction with labels fixed before the receiver. The [odd-pole transpose](../notes/odd-pole-and-transposed-logarithmic-class-rank.md) now proves the stronger logarithmic-rank independent field constraint: one regular shift has an odd pole at zero and a simple root at the real anchor, so two ordinary squarefree menus again suffice. In a proposed bounded-receiver relation leave just one participating actual anchor unexposed and use only boundedly many factors in that variable. This permits \(c\log n\) independent directions and all-value transport via a square denominator rescaling, but only fixed subgraphs give simultaneous private unit masks at this faster rank. Determine whether the actual cross-colour distributions supply a global statistic beyond equalities constructed on private pair-dependent moduli. The main problem remains open.


## Follow-on: true two-endpoint codes and the large-prime alternative

**Exact two-endpoint coding instead of one-endpoint polynomial fibres.** At fixed \(d\ne0\) and \(a,b\ne0\), writing \(V=ab,S=a+b\) gives \(D-d^2=V[V(S^2-3V+3k)-dS]\). If this is nonzero the product \(V\) is a divisor; if it is zero the primitive parts of \(a,b\) divide \(d\) after cancelling their gcd. In both branches the remaining quadratic/cubic has only boundedly many roots. The second edge factor satisfies \(L+3kd=(a^2+ab+b^2+3k)(ab(a+b)+d)\). Its zero-product exception is a binary Eisenstein norm or a fixed nonzero cubic product. Thus either prescribed integer edge label class has a subpower-size *whole* ordered-pair fibre. Similarly the pole term of \(J=C/(27h^3)\) forces the primitive slope of an exact affine rational comparison into divisors of fixed coefficients and \(d\). General separated bounded-degree polynomial comparisons use the single upper Newton edge, with Laurent highest/next/lowest terms excluding all nontrivial common-scale identities in the separated case; more general single-edge Newton comparisons can have finitely many genuine monomial components. Fixed nonzero products of supplied polynomials in \(J\) are also thin: the good-prime valuations cross-assign the two exact numerator factors to the opposite denominator powers. Their remaining supported coefficients have subpower menus by Rankin, and at fixed such coefficients the degree growth in both variables is incompatible with an unbounded common complex component. This closes all nondegenerate fixed Möbius comparisons, too. These are exact labels, not their modular residues. See [edge and polynomial codes](../notes/two-endpoint-virtual-edge-and-score-codes.md) and [product code](../notes/virtual-invariant-product-and-mobius-codes.md).

**A genuine actual-vertex label and ordinary radical.** For one true signed endpoint \(z\), put \(G_d(z)=f(z)(d-f(z))\), \(Z=C(h)-27h^3G_d(z)\). For fixed \(Z=\ell\) reduce modulo \(h\); the exception \(\ell=-d^3\) uses the single linear term \(-3d^2kh\) if \(k\ne0\), and becomes the exact nonzero binary norm \((2h^3-3d)^2+27(2z^3-d)^2=24d^2\) for pure cubes. The reduced numerator of \(J-G_d(z)\) suffices too: \(J\)'s denominator is the cube of the reduced virtual-product denominator \(3|h|/(\lambda\gcd(h,d))\), \(\lambda\mid3\), so only divisor-many exact cleared labels sit above it. The elementary direct deficit \(d-f(z)+f(z-h)\) also has a thin entire fibre, including its zero-binary-score branch by a positive definite binary norm. Opposite genuine marked axes are unit-separated for the two real endpoint labels because their vertex-value difference is \((f(x)+f(y))(f(y')-f(x'))\). The above exact codes plus fixed \((h,d,z)\) three-pair-sum factorization give an original mixed upper \(M^\eta n^4QS n^\tau\) for inner tag ordinary radical at most \(n^\tau\) outside an arbitrary supplied polynomial-height support of the true outer block and both genuine crossed labels. In the converse direction the known raw marked outer choice count is \(n^4/P\) and the free opposite block's radical threshold is \(n^{1+\delta-\xi}\), without the \(QS\) factor. Both refinements can be imposed in the same mixed family. This is ordinary radical only and the native two deficits share a genuine actual factor. See [actual vertex code](../notes/actual-vertex-and-virtual-defect-score-code.md).

**A directly forced CRT walk, including the remaining six-root case.** At one exact \((p,d)\), forget the other crossed prime but retain \(q\) and the ordered actual bottom-root residues. For each \(q\), \(f(y')-f(y)\equiv d\) gives at most \(3q\) occupied residue pairs, so a second Cauchy gives lower \(T/(P^2Q^2\log^{O(1)}n)\). The matchings give a true CRT octagonal walk; joining the known outer/bottom residues and one actual top block directly costs \(M^\eta n^6/(P Q^2)\), still short by a power. Shared top roots fit the known same-axis pruning, but one repeated bottom root is the genuine opposite-axis case. If that branch dominates, cancelling it produces at least \(M^{-\eta}T/(nP Q^2)\) actual six-distinct true \(p\)-vs-score-\(q\) hexagons, above the sharp sixth scale near \(Q=\sqrt n\). For \(\delta>1/2\) and suitable small exponents the shared-bottom branch may already be removed, which does not bound the remaining octagons. A true derivative-aligned row cut reaches \(M^\eta n^6/(P Q^4)\), but a checked integer holdout has four distinct rows and exact \(q\)-depth one in the ordinary defect. See [direct lock and alternative proof](../notes/locked-q-row-octagons-or-large-q-hexagons.md).

**Precise geometric and analytic scope.** For general nonzero depressed \(k\), the generic shared virtual endpoint field has the orbit geometry of \((S_3\times S_3)\rtimes C_2\) on a \(3\times3\) grid. Row/column contacts force the score swap character, matchings force the product of cubic signs, and mixed contacts on one common good modulus force the full sextic split. The pure-cubic Kummer version has an extra arithmetic constant character; in particular the antiparallel \(L\) branch can force only \([-3(d^2-4J)]\). The [full single-axis square kernel](../notes/virtual-axis-square-kernel-and-sign-capacity.md) follows from the odd degree-nine extension; all local linear-shift sign lists have honest complete Weil counts and two-axis completion on ordinary intervals, not equidistribution of sparse true roots. Separately, [quadratic broad banks](../notes/quadratic-long-score-cap-banks.md) use \(\ell^2 L^3\) decoupling at many distinct actual long-score caps and short true-length marks to secure the required disjoint endpoint pools. The weighted cut at critical height saves a fixed power on its stated sector. These are two distinct directions, not a combination giving a full proof.

**Next.** Keep working on exact cross-colour and weighted joint methods, not just stronger pointwise recovery. The new degree-nine actual-vertex numerator factors into a direct virtual deficit and an alternate-root channel; try to use both extracted ordinary radials and the true local Galois control with the original mixed normalization. In parallel seek an upper for the forced large-\(q\) hexagon alternative, or a mechanism supplying a broad short-curvature cap template without choosing it after the unknown comparison. The main target remains open.


## Follow-on: actual odd endpoint channels and true six-root norms

**Two local channels and exact horizontal classes.** Put \(G_d(x)=f(x)(d-f(x))\) at an actual signed outer role \(x\) and use a true marked inner horizontal value \(h\). The cleared \(27h^3(J_d(h)-G_d(x))=A(h,x)B(h,x)\) has direct factor \(A=f(x)-f(x-h)-d\) and alternate quartic \(B\). Good primes of \(A\) make the actual outer root itself a virtual endpoint. Good \(B\)-only primes do not, but they force three distinct inverse roots of its actual cubic score, as seen from a conjugate norm on the other two roots. For fixed regular \((h,d)\), a prescribed rational class of \(A,B\) or \(AB\) permits only \(M^\eta\) genuine outer integers: direct square completion, the separated product of two quadratics over the virtual quadratic field, and the quadratic norm in \(f(x)\), respectively. Degenerate true \(h\)'s can be pruned in the original mixed count. The full rational mark and the direct deficit divided by \(h\) have an odd denominator pole; this gives a separate real-root class cut at critical height but need not have an odd numerator factor. For fixed nonzero depressed \(k\), the actual inverse-score quadratic discriminant has its own fixed-class norm, whereas for pure cubes that class is the constant \([-3]\). See [the factorization](../notes/actual-endpoint-two-prime-channels.md), [the conjugate norm](../notes/endpoint-conjugate-norm-and-odd-classes.md), and [the odd pole](../notes/actual-vertex-odd-pole-and-norm-cut.md).

**Force at the original mixed scale versus after a real row lock.** Fixing a complete marked anchor and exposing one other genuine receiver root allows all its tags in the base support. If the tested channel at a different receiver has small fresh odd support \(\le n^\tau\), the fixed class cuts the latter roots to \(M^\eta n^\tau\); complete the other actual score pair by a divisor count. This costs \(M^\eta n^{5+\tau}/P\) before any row lock. Excluding incidence at three actual score roles through a fixed polynomial and then using the exact odd incidence graph, one can allocate eight pairwise coprime squarefree moduli of size at least \(n^{\tau/10}\); they need not all be private in the original tags. When a \(q\)-bottom row is locked the acquired comparison lower is \(T/(P^2Q^2)\) up to logarithms. There one must instead count two small roles simultaneously with an anchor-only support, giving \(M^\eta n^{4+2\tau}/P\). This certifies both large channels on at least three roles in each orientation, not eight. A separate within-block gap/reflection decomposition gives two mutually coprime ordinary moduli on at least one fully nondegenerate block. Its joint zero binary norms and exceptional quartic tag are paid at the sharper \(M^\eta n^5/(P Q^2)\) scale. These same-block factors are not asserted coprime to all cross-block factors. See [cross-block contact counts](../notes/true-cross-block-odd-endpoint-contacts.md) and [typed real row tags](../notes/locked-q-endpoint-channel-radicals.md).

**Multiple true anchors and real conditional reconstruction.** At one high \((p,d)\) choose a slowly growing set of root-distinct real inner blocks with distinct regular \(J_i\). Test odd classes at each of two genuine outer roles, masking all the opposite role's evaluations and the known \(J_i-J_j\) differences. The cost \(M^\eta n^{1+\tau}\) per test is lower order at that high fibre. This gives \(4m\) genuinely private moduli and independent squareclasses among the selected channels. If the actual numerical moduli are supplied, CRT with the known rational \(J_i\) fixes the bounded integer receiver scores and the real roots. This is not a short unconditional menu for the moduli, or an upper for the total weighted comparison. See [many actual chosen inner levels](../notes/many-inner-level-anchors-and-two-actual-outer-roots.md).

**An independent six-root norm on the shared-bottom alternative.** The direct forced large-\(q\) hexagon retains genuine primes and actual endpoints. Repeated or critical central derivatives yield the bounded row multiplicity cut \(M^\eta n^4/Q^2\). In the other branch expose the first real score chord. The two other ordinary lengths are on known \(PQ\)-lattices. If both have supplied windows of widths \(H_2,H_3\), the two remaining actual centers lie on an inhomogeneous binary norm, giving
\[
M^\eta\{n^2P^2(1+H_2/(PQ))(1+H_3/(PQ))+n^3P\}.
\]
When its right-hand constant vanishes, the lengths factor against the first nonzero score and have divisor-many choices even without windows; one remaining actual \(p\)-row root fixes the other. This yields the additive term above, not a generic ambient quadratic count. Two order-\(n\) windows at the critical scale save a fixed power against the acquired six-root lower; no such windows have yet been forced. See [the genuine six-root proof and sample](../notes/large-q-hexagon-actual-cap-banks.md).

**Next.** Test a weighted square sieve with separate twists depending on one complete true block each, not arbitrary pair-dependent weights. Seek an unconditional use of the distinct A/B classes that interacts with the actual octagonal row, or a real selector/mean for the two unknown six-cycle lengths. Keep the original and locked mixed lower scales separate; no number of conditional CRT reconstructions is by itself a fifth-power counting bound. The principal assertion remains open.


## Follow-on: reverse endpoint class rank and actual prime-power strata

**Original mixed, complete within-direction privacy and two-way allocation.** Keep true high rectangles \(K\ge n^{1+\delta-a-\xi}\), \(R\ge n^{1+\delta-\xi}\) by the original mixed Cauchy bound, then use the projected horizontal and actual-root atom bounds. For \(A,B,AB\), each good complete auxiliary-prime row is squarefree, and differing \(J\)-values have no common root. The same-\(J\) ridge has row size at most nine, so the complete operator is \(O(\ell^{3/4})\); the two-prime sift allows separately chosen whole-record twists at either end. Put all signed score sums and differences of the receiving block in its mask: coincidence of two contact scores is a direct difference or complementary pair, when the other two actual scores sum to zero. Thus all eight odd factors are large and completely private to their own raw channel among the eight in that direction. Conditioning on one source actual signed root still leaves power-many true horizontal values in the large source rows; both tags of that one reverse role then become a legal separate mask. Applying this for each role in both directions plus a loop/cycle incidence allocation gives sixteen mutually coprime actual products, but not full raw privacy against all opposite tags. The finite graph refinement does not claim uniform privacy for a whole power-large graph. See [one-direction proof and tests](../notes/high-mixed-rectangle-completely-private-odd-contacts.md) and [root disintegration](../notes/root-conditioned-bidirected-odd-moduli.md).

**Multiquadratic determinant in the genuinely reversed variable.** At fixed signed actual \(z_i\), \(A_{z_i}(H)\) is monic cubic; \(B_{z_i}\) is the product of the direct polynomials for its two conjugate inverse-score roots. All component cubics of the eight tags from one real four-root block are coprime after the intrinsic exact prune: a common root for distinct components is \(H=u+v\), which requires the two scores to sum to the whole \(d\); this is excluded along with \(2f(z_i)=d\). They have disjoint odd divisors. At fixed \(r\) independent class tests, take a primitive signed sum of the \(r\) radical coordinates and its irreducible sign norm. Its plane degree is at least \(D_*2^{r-1}\), or \(D_*2^r\) after an odd rational pole constrains \(h=\mu u^2\). The actual integral coordinate box has side \(O(M^{D_*/2})\) in both cases. Bombieri–Pila therefore leaves \(M^{\theta+\eta}\) true heights with \(\theta=2^{-r}\), or \(2^{-r-1}\) for an odd test. Use one *forward* fixed-height class norm to pin one partner actual root and then finish the other three at the exact \(d,h\). With small fresh odd parts \(\le n^\tau\) the lock upper on that sector is \(M^{\theta+\eta}n^{4+(r+1)\tau}/P\), not an unstructured upper. For a different conditional sector the true ordered bottom sum supplies a known linear shift \(L=v_1-y_1\) with \(q\mid h_2-L\). Small classes of one odd reverse mark, \(h_2-L\), and one forward root give \(M^\eta n^{4+3\tau}/P\) by a nonzero binary norm, no determinant loss. There is no reason yet for all these classes to be small. At the original high exact level one can use arbitrarily many fixed real receivers to force high class rank, not a small-rank contradiction. See [reverse class proof](../notes/reverse-actual-endpoint-class-rank.md).

**Large independent \(q\) in the true six-root alternative.** At derivative units the true score depth is exactly the corresponding ordinary gap depth. Two deep contacts force a third; using exact pitches \(p q^3\) and the binary norm closes common depth three without a supplied real length window. Common depth two gives a different bound: expose two true \(q^2\)-chords, complete the third nonzero score, and use Cauchy in their actual ordinary gaps. If this carries the forced six-root lower, the actual ordinary additive energy is at least \(M^{-\eta} T/(nMP)\). The low-popularity cuts charge true lengths and show at least two very popular gaps (and a weaker threshold for all three). The explicit depth-one holdouts at a split or inert prime disprove universal extra Hensel depth or total ordinary/square second digits. This does not resolve the low-depth mean. See [true depth branches](../notes/large-q-hexagon-prime-power-depth.md).

**Next.** Seek a necessary quantitative constraint on the new two-way real class rank or match private cross-contact channels with genuinely independent structural coefficients in the locked octagon. For the six-root branch try to convert the forced ordinary-energy increase at depth two into a useful structural absorption, rather than presupposing a short band; the depth-one family needs a different argument. The core arbitrary-\(A\) fifth-power bound is still open.


## Follow-on: native transport and arbitrary locked height menus

**An arbitrary list, but at the genuine full lock only.** Write \(W=\sum K_\lambda^2\), \(D=\sum K_\lambda(h)^2\ll M^\eta n^4\) in the true \((p,q,s,d)\) bins, including shared actual roots via genuine \(qs\)-score transport. For each complete real source arbitrary \(J\) supplied target heights give \(\le\sqrt{JWD}\) by Cauchy in the heights and then in the real bins. Thus any \(J\le n^{1+\delta-2a-b-c-\xi}\) is negligible for \(T\ge n^{5+\delta}\). This removes short menus after exposure of all four source roots, not only the earlier polynomial rules available after three. The reverse endpoint determinant tests now require no forward mark in *this* argument: their known class menus directly supply the short list. Many fixed real receivers within a large true bin permit any fixed rank without assuming an artificial bank. Forgetting \(s\) costs a factor as large as \(S\) in \(D\); the new argument is not a \(q\)-only diagonal bound. See [the whole-anchor menu transfer](../notes/fully-locked-arbitrary-horizontal-menus.md).

**True ordered \(q\)-row bins and conditional Fourier kernels.** The same-\(q\) shared-top cut makes both real top marginals sparse. Numeric own/reflected products are thin after the joint norm-zero deletion, so two different exact source signatures \((h,U)\) almost never alias at two auxiliary primes. Averaging their complete row Gram correlation before using Cauchy gives a weighted power saving with any separated whole-record twists. This remains valid if the source \(h\) itself is concentrated. In \(A(h,X)-U\), \(B(h,X)-U\) the monic penultimate coefficient and the constant recover the signature. In \(A(h,X+s)\), \(B(h,X+s)\), the translation-invariant quadratic discriminant/depressed quartic coefficient and the next monic coefficient give bounded fibres instead. The new coprime odd moduli encode real comparisons with the source's typed products, or actual target roots shifted by a real source code; different congruences may use different moduli. The normalized actual top gap \((x-u)/q\) has a divisor fibre with \(h,d\) after the crossed norm's zero branch (opposite bottom \(q\) rows) is deleted at the smaller lock scale. Its coarser quotient retains a sparse source signature and has true height \(O(1+H_0/(QR))\). This is not a separately supplied unknown target modulus or an integer virtual root. See [native value](../notes/locked-q-native-cross-value-transport.md) and [native affine](../notes/locked-q-native-affine-endpoint-transport.md).

**A genuinely separate ordinary pole and a stronger fixed-root class fibre.** At fixed complete opposite block, any outside ordinary radical of a true \(h\) of size \(\le n^\tau\) leaves \(M^\eta n^\tau\) supported integers, then \(M^\eta n\) real completions; its original mixed cost is negligible in each orientation for \(\tau<\delta-a\). The fully locked version uses the arbitrary height list result. At every remaining good pole prime the actual two sides have the same unit ordinary sum, so their true resultant is the unit square \((d/(3s_0))^2\). All integral A/B evaluations from this \(h\) are units there, including arbitrary integer translates. One prime with excess denominator valuation already separates all six virtual inverse-root residues after scaling: the reductions are cube roots of \(1\) and \(-1\), so their actual differences cannot be integers. Consequently all A/B polynomials in a common real endpoint variable at distinct known shifts are coprime. Each prescribed product class is thin because its chosen factors are linear or quadratic in the same quadratic field; no high-degree class group is used. With sublogarithmically many shifts, the selected factor's own parity ideal has bounded height, and truncating allowed support gives a small power cost that the true locked top atom can pay. This retains the distinction between source-only masks in the thin fibre and separate whole-record twists in the weighted sieve. See [actual pole resultants](../notes/actual-resultant-squares-at-private-poles.md) and [many translated class fibres](../notes/translated-actual-channel-product-class-fibres.md).

**Large rank, not a common arbitrary-colour small selector.** Project a rank-\(r\) rational class span injectively to \(r\) valuation pivots. Classes of bounded height occupy a truncated Hamming ball, enabling superlogarithmic raw true anchor lists and large unit-square kernels at any fixed receiver collection. The complete sign count at a truly marked prime still needs a weighted actual score-residue input. The all-depth-two positive integral hexagon now has an explicit regular large-\(q\) fixture for fixed \(p=5\) only. Do not treat it as a growing-own-prime or large-family obstruction. See [truncated span](../notes/truncated-squareclass-span-and-superlog-rank.md) and [fixed-five real fixture](../notes/actual-depth-two-hexagon-fixed-five.md). The historical early resultant diagonal note now points to its stronger completed all-density replacement.

**Next.** A true relative cut for an arbitrary height menu is now available; try to *force* a menu shorter than \(n^{\delta-o(1)}\), through an exact relation across both true CRT banks rather than a coincident virtual residue. In parallel continue the depth-two genuinely weighted cell incidence and the all-depth-one real scalar six-bank mean. First phase-digit alignment must be independently checked and cannot be substituted for the exact scalar coefficient. The unrestricted fifth power remains open.


## Follow-on: fixed-score curves and true deep contact geometry

**A new uniform \(M^\eta n\) curve fibre at a fixed real score.** If \(d\ne0\) is prescribed and the true defects \(H,Q\) are constrained to any supplied bounded-degree curve \(F(H,Q)=0\), fix one actual negative root \(c\). At a genuine triple the tag \(R_c=Q-H^2-2cH=-2(a-e)(b-e)\ne0\) divides both \(2D_c(H)\) and \(F(H,H^2+2cH)\), \(D_c(H)=d-f(c+H)+f(c)\). The problematic common complex root is on \(F=W_d=0\) with \(W_d=H^4+3Q^2+4kH^2-4dH\), and each such point \(H\ne0\) specifies \(c\). The virtual \(W_d\) itself is the nonzero \(12R\) on actual four-distinct roots, so strip it. Bézout leaves boundedly many exceptional true \(c\)'s. For every other \(c\), \(R_c\) is a divisor of one nonzero polynomial-height resultant; its two actual gap factors determine the whole signed triple up to a fixed-score cubic translation. This works even for specializations along a parallel parabola. Exceptional \(c\)'s use one further actual root and a binary divisor count. The bound in every density is \(M^\eta n\); arbitrary bounded curves in either actual resultant plane also follow by substitution. If a fifth actual root has already been exposed before supplying a graph \(Q=G(H)\), \(\deg G\le2\) ensures the divisor test except when \(D_c\) is reducible, an absolute \(M^\eta n^5\) exceptional family since a rational root gives an integer known-chord representation of \(d\). The same five-anchor scope applies to arbitrary bounded degree in numeric \(R\) when the nonzero \(R=0\) specialization has degree at most two in \(H\) or \(Q\). None of this supplies an unconditional curve cover. See [fixed-score curve proof](../notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md).

**The forced deep \(q\) family can lock one entire real own chord.** Same-cell regular sixth at \(q^2\) follows by Taylor modulo \(q^4>M\), a genuinely fixed ordinary triple sum, and the usual pair-sum product. The true mixed upper per \(q\), followed by real high-cell cuts, forces \(\sum_qN_q(K)^2N_q(k)\) at the original acquired six threshold, with two heavy contacts. Choose one actual own \(p\)-chord \(x,y\): there are only divisor-size times \(n^2\) anchors. Fixed \(x,y,q\) allows at most \(M^\eta n^2/Q^2\) exact petals (two q-square mates then a true binary score). Fixing any extra actual root over all \(q\) costs \(M^\eta n\). This gives many genuinely distinct \(q\)'s, vertex-disjoint outside the two anchors, at one common exact nonzero remaining four-root score. A supplied true curve list or short ordinary/square projection menu for those residuals is too small. The exact signed square+cubic triple factor checks the zero invariant too. Choosing \(g(T)=3(x+y)T^2+2(k-3xy)T\) from the actual anchor makes \(2f-g\) stationary at both roots, so its first two chord increments have doubled valuation, providing \(q^{\min(2r_1,2r_2,r_3)}\) on the actual signed quadratic projection. Neither it nor the q-square contacts force the desired width. See [mixed cells](../notes/depth-two-hexagon-mixed-cell-incidence.md), [own chord flowers](../notes/depth-two-hexagon-fixed-own-chord-flowers.md), and [anchor-critical label](../notes/actual-anchor-critical-quadratic-projection.md).

**Real cell geometry does not substitute for the cubic score.** Dyadic \(\sum N_q(K)^2\) selects two nearby genuine primes with intersection of size \(\gg N^2/n\) and polynomial average degree in the root-residue graph. Removing small BFS boundaries retains all but a power-small fraction of that intersection in components with cycles shorter than \(q^2s^2/M\). All their fundamental cycles have exactly zero ordinary signed sum, giving actual integer potentials \(x=t+s^2u+q^2v\); nearby primes also yield a smaller pitch \(s^2-q^2\). The signed cubic along a true balanced grid cycle is exactly one mixed tensor equation, not full tensor pinning. If a second full real squared matching occurred on the same original six-root tuple, the exact ordinary sum would vanish and the sharp \(M^\eta n^3\) count would follow. Intersecting rich cells or placing a partial root set in the grid does not force that matching. See [true grid extraction](../notes/deep-prime-square-intersection-carry-free-grids.md).

**Depth one: weighted phase coherence and independently small real arcs.** There exist actual long derivative-separated inputs, simultaneously light at the genuine labels, whose first local normalized digits cohere at many actual \(q\)'s; genuine modular zero scores can greatly outnumber the needed exact count. Coherence can persist to \(q^4\) for one native label even though \(q^4\) exceeds root height. None of these provides an excess exact integer cubic equality. On the positive analytic side, a Fourier majorant on each native \(pq^k\)-arc and exact modular orthogonality restrict the second moment to two actual scores both congruent and close in real size. Hensel fixes the actual mate progression and monotonicity limits its physical width, giving the explicit absolute arc cut. The general integral away from these neighborhoods is open. Separately, true multi-colour common rational square codes can have superlogarithmic dimension, confirming that rank and several assigned local splittings alone do not yield the sparse mean. See [phase ceiling](../notes/large-q-weighted-phase-ceiling.md), [true arcs](../notes/large-q-true-weighted-rational-arc-cut.md), [common square codes](../notes/true-moving-axis-common-square-codes.md).

**Next.** Work on ways to force a controlled defect-plane curve or thin section on the actual same-level fibre, not a fitted curve selected from the unknown remaining endpoints. The double-root own chord fixes a genuinely common \(d\) and gives the strongest current test bed. Continue the exact weighted depth-one mean outside the certified arcs and the deep mixed-cell aggregation. Do not treat modular coherence, ordinary potentials, many independent classes, or a conditional curve quotation as an unrestricted proof.


## Follow-on: all rational defect graphs after five real anchors

**The virtual cubic and two true integer quantities.** In a primitive integral depressed score \(P(w)=\alpha w^3+\beta w\), expose a whole source block at exact nonzero \(d\) and a true negative partner root \(c\). At \(Q=T(H)\), the double-gap product \(R_c=T(H)-H^2-2cH=-2(a-e)(b-e)\) and the pair sum \(U=a+b=2D_c(H)/(3\alpha R_c)\), where \(D_c(H)=d-P(c+H)+P(c)\), must both be integers. For either reduced function with nonconstant denominator, its denominator value divides a fixed nonzero resultant. This leaves divisor-many \(H\)'s and actual completions. If both functions are polynomials, their product is a fixed scalar times \(D_c\); reducible \(D_c\) is an \(M^\eta n^5\) exceptional exposure by the known nonzero binary score to a rational root (scale by \(\alpha\)). Irreducibility forces either a constant double gap product (then factor and translate), or exactly one cubic-type forecast \(T(H)=H^2+2cH+2D_c(H)/(3\alpha U)\) with a constant true pair sum. A small real fixture shows that this branch need not be empty or single-valued. None of the argument assumes a bounded-degree-two numerator.

**Hensel and intrinsic actual \(U\)-gcd.** At constant \(U\), the remaining actual root \(e\) satisfies \(P(e)\equiv-L\bmod U\), \(L=d+P(c)\), and then the two roots' product is known. Write \(B(e)=(3\alpha e^2+\beta)^2(3\alpha e^2+4\beta)=4\beta^3+27\alpha P(e)^2\). Hensel at simple roots and the coarse root bound at low singular depth give subpower-many effective progressions of pitch \(\ge U/g_0^2\), where \(g_0\) is the prime-to-\(\alpha\) gcd of \(U,4\beta^3+27\alpha L^2\). The primitive actual affine coordinate \(w=\rho x+\sigma\) has \(\gcd(U,\rho)\le2\), so this is a bound in the original actual input height. At the affine record, roots with small \(w\) are short-height exceptions. The large \(g\) jointly dividing \(a+b\) and \(B(e)\) is intrinsic: positive sums are in true opposite \(w\)-residue rows, and the actual \(e\)'s are roots of a degree-six polynomial modulo \(g\), coverable by divisor-many progressions of pitch \(\gg g^{1/6}\). The two signed Fourier factors have actual divisor incidences; the two-root even phase has nonzero frequencies divisible by \(g\), so their sum uses Parseval and the local record height contraction. Cauchy and Hölder give \(M^\eta T G^{-\epsilon_0/48}\) at \(G=M^\gamma\). Thus \(g_0<G\), \(U\ge M^{1-\gamma}\) give \(M^{3\gamma+\eta}\) completions for the constant graph, and short known rational lists are absorbed at \(T\ge n^{5+\delta}\).

**A separate rational resultant graph.** For \(R=T(H)\), nonconstant denominator again limits \(H\), then the known numeric resultant pins the complete block. Polynomial \(T\) coprime to \(D_c\) gives the true double-gap divisor bound; if \(T=D_c S\), the actual \((a-c)(b-c)/(a+b)=-3\alpha S(H)\). A known denominator clears this quotient. Large actual gcd of the numerator with \(a+b\) gives three same absolute \(w\)-residues; the earlier absolute-orbit real estimate transfers to \(w\) rows with original pitch at least \(g/2\). On small gcd the true \(U\)'s are in a divisor times small-integer menu, and the same Hensel \(e\) count finishes. This absorbs arbitrary short supplied rational \(R(H)\) lists, without circularly pricing the two actual resultants independently. See [full rational forecast proof](../notes/five-anchor-rational-square-forecasts.md).

**A quantitative two-anchor fixture and a genuine determinant sector.** At fixed real own chord and a further actual q-mate, supply a third exact normalized depth-two length \(\lambda\) with \(q\nmid\lambda\). The remaining integer equation is absolutely irreducible cubic in one normalized mate digit and quadratic in the other true center. Its primitive coefficient \(q^4\) and anisotropic box give a strict determinant gain beyond \(n/Q\); using the two other actual \(p\)-matches shrinks both boxes, with the corresponding content loss explicitly accounted for. The resulting list threshold misses arbitrarily small excess. A real family with two actual fixed roots and fixed own \(p=19\) supplies linear-many long exact depth-two petals across \(\asymp Q/\log Q\) true primes, and has a single quadratic defect graph. It is a sharp-scale example, not a counterexample to a polynomial-saving curve cover or to the full unmarked bound. See [third-length estimate and true fixture](../notes/anchored-deep-third-length-and-sharp-fibre.md).

**Next.** Seek a forced short selector in the actual dispersed fixed-level family, or power gain from an independent weighted mean. The rational-graph result does not cover all implicit five-anchor curves through the three virtual cubic points, nor does it create the graph from the actual high fibre. Continue the deep two-anchor quantitative structure and exact depth-one complementary integrals at their true normalizations. The unrestricted target remains open.


## Follow-on: implicit conics, native codes and third-row line covers

* **Proved, absolute:** after five actual roots, every supplied conic in the genuine \((H,Q)\) or supplied sheared \((H,Q-\lambda H^2)\) plane is thin. At the saturated specialization \(F(H,L_\mu)=-(\mu^2H+t)D(H)\), the true integer cofactor enforces \(H P_2(V)+J_2(V)=0\). A rational common root would give a rational root of the irreducible \(D\) at \(H=-V/2\), so integrality yields a nonzero resultant or a fixed \(H\). The special higher-weight branch with discriminant equal to a polynomial square plus a constant also has target-scale count. Do not confuse the verified smooth genus-one example with an energy counterexample.
* **Proved, relative at the actual ordered \(q\) lock:** a single nonzero rational gap-product entry determines an exact block up to divisor multiplicity from its private horizontal poles and its true numerator factorization. A short list conditioned on one full block is thereby cut without a claim of forced horizontal entropy. Distinct shifted comparison numerators have fresh mutually coprime odd divisors outside separately supplied masks; these are not necessarily predictable from the first block.
* **Proved, conditional per true row:** retain a true third \(q^2\)-residue after two real anchors and one actual mate. The \(p,q^2\) lattice automatically gives \(O(1+(M/q^2)\ell/(p q^2))\) affine lines at its shortest direction \(\ell\); a nonzero fixed cubic eliminant bounds each line by divisors. The exceptional \(a\) comes from a real fixed nonzero binary difference, and the singular third residue is removed by true roots divisible by \(q\) in the existing mixed sixth bound. True third centers separately admit the exact coefficient-sensitive bi-cubic count.
* **Runnable:** seek quantitative constraint coupling row populations to the cubic completion and shortest lattice directions; summing artificial permissible rows is too large. Continue on rational charts and actual contact codes only when they predict a short list from information fixed before the partner, or yield a denominator/phase saving without a menu. Distinguish the original affine record, ordered \(q\) lock and fully labelled lock before every weighted prune. The scalar bound and generic nondegenerate fixed-level \(c_d\) remain open.


## Follow-on: polarized charts, native class spread and row-wide determinant

* **Proved, relative at the original affine record:** all rational forecasts \(W(V)\) in the polarized chart. Rational denominators give fixed resultants. The new exceptional polynomial forces a native positive definite quadratic expression \(N\), and a modular cubic for \(V-2c\). Its local pitch is governed by exactly \(\gcd(N,\beta,L)\); the large-gcd part gives actual split/inert residue cones, pruned via pair-divisor budgets and the original local-height gain. A real sublevel interval matches the remaining modular pitch independently of archimedean cancellation. Genuine polarized implicit conics with quadratic baseline are also divisor-thin absolutely, using the irreducible virtual cubic and the exact rational formula after leading cancellation.
* **Proved, at the original long \(p,d\) square under its explicit parameter margins:** \(\Delta=0\) for \(R_i/(q_i s_i H_i)\) costs \(M^{o(1)}n^4QS/P\). Off this resonance, a squareclass of the shifted quotient can occur at at most two arguments on a power-size real interval, by integer area and strict curvature. This gives forced odd native parity and exterior direction factors after whole-pair masks, not a supplied class menu or deterministic observation of the factors from one anchor.
* **Proved locally:** the global \(q\)-adic implicit series on each actual third square row yields a determinant divisibility from polynomial degree filtration, with better support because each movable \(E\)-factor contains the real third length. It can force an auxiliary curve without fixing additional free residues when \((1+2\beta)K_0>(4-16\beta-5\alpha)/6\) at full short-digit width. General small \(\beta,\alpha\) fails this inequality and all-row summation is not achieved. Do not extrapolate a local count or assume the output is a rational graph.
* **Runnable:** investigate a reversible full-block single-class code at the original marked scale, and a uniform rational-curve classification for the three genuine remaining roots. In the deep branch, couple actual row support across primes with score equality, or strengthen the row-wide determinant beyond the small-parameter obstruction. Generic \(c_d\), exact octagons, and the final scalar bound remain open.


## Follow-on: global rational boundary deletion and one-class full blocks

* **Proved, absolute without an anchor-supplied menu:** the one-place rational score-curve locus of bounded degree over all levels lies in a hypersurface of actual signed triple space, by log two-form nondominance on each smooth score surface. Its degree is \(C^D\), and the opposite exposure (first choose a true triple on the hypersurface) gives target scale even at logarithmically growing degree. This works for arbitrary polynomial-height moving cubic normalization, with nonzero and zero residual binary scores budgeted separately. The argument extends to boundary images from a fixed finite set except at most one distinct image: fixed images contribute no logarithmic residue; the only common moving image contributes total multiplicity times one differential, which vanishes on the normalization by the residue theorem.
* **Proved, pure-cube refinement:** at fixed degree, a \(\mathbb Q\)-defined geometric one-place curve on the triple surface needs its score cube root in one fixed number field. Thus the signed score is in finitely many cubeclasses, all removable outright by a binary norm. The true positive Werebrusov family proves that the corresponding *single anchored* polynomial fibre need not be subpower even where the virtual cubic is irreducible; an explicit independent source block makes a genuine eight-distinct fixture. The opposite exposure is not contradicted.
* **Proved, supplied curves:** any bounded-height parametrization with at least two geometric poles of the jointly integral labels has divisor-size count by homogeneous Bezout and norm ideals/uniform log units. This applies to the full true triple and the cofactor lift of the primary chart, including a quadratic squarefree discriminant with actual rational points. It does not demand an ineffective genus-one uniformity theorem.
* **Proved, relative at the true \(p,d\) marked square:** with one globally averaged integer shift, the single combined signed class \([NW\,A_j]\) determines \(H,Q\), all real gaps, true label pair, and complete block up to divisor multiplicity. Its odd part outside any source mask and the actual home labels is forced to be large at the stated scale. A short class menu or a rational forecast between one true gap code and \(R/H\) would allow an effective prune; the original equality does not force either yet.
* **Runnable:** use the geometric deletion before prime labels, testing whether a real heavy score fiber forces a rational curve whose infinity divisor is controllable, or more generally yields a bounded-degree admissible slope relation across entire signed triples. Compare with elliptic positive-genus and multiple-conjugate boundary branches. In the exact deep hexagon, read both the strongest post-determinant lattice ordinate count and its failure to control all genuinely many third rows. The generic fixed-level and scalar eighth estimates remain open.


## Follow-on: two-place incidence and height-free multi-pole bounds

* **Proved, intrinsic curve upper:** bounded-degree genuine rational curves with two or more geometric places over infinity have a uniform subpower upper for bounded integral points without a supplied curve height. More than \(D^2\) smooth actual points determine the degree-\(D\) image, while three normalized marks fix the parameter. A fixed-size affine system with an inverse resultant has a unique algebraic/rational solution. Apply effective algebraic elimination with a transcendental test coordinate and bounded minors to get polynomial height, then use the earlier binary-form/units argument.
* **Proved, no supplied curve menu:** moduli of fixed-degree at-most-two-place rational curves on each smooth true cubic-score surface has dimension at most one. The log contraction controls the differential of its image ideal-slice map to a Grassmannian. Positive-dimensional fibres of the actual point–curve incidence, singular surfaces, and all one-place curves project to a uniform bounded-degree exceptional locus, with \(O(n^2)\) true triples. A generic source triple has finitely many candidate two-place curves; their true partner points cost divisors. A source exceptional triple uses the independent fixed triple score count \(O(M^\eta n)\). Thus the shared actual curve condition at one signed subtotal meets the true six-root \(n^3\) scale. In pure cubes matched normalized shapes at unequal subtotals likewise meet the full eight-root \(n^5\) scale.
* **Proved, arithmetic and frontier:** unequal true pole multiplicities in a \(\mathbb Q\)-defined two-place curve imply split rational points at infinity; equal multiplicities rule out nontrivial cubic scaling symmetry by Laurent exponents modulo three. Hence a noncube ratio of the true scores cannot give a pair of surviving \(\mathbb Q\)-defined curves in the same normalized shape. A generic pair does lie on a geometric nodal rational degree-three curve with three infinity places, so the unrestricted three-place analogue fails as a numerical selector.
* **Runnable:** separately try the remaining weight by (i) phase-average bounds beyond the explicit small arcs in the real depth-one six-root alternative, (ii) score-sensitive cycles of the genuine deep two-anchor graph coupling third-row populations across different square primes, and (iii) arithmetic rather than merely geometric shape selectors in the true marked four-root product. Neither arbitrary local weights nor generic exact collisions have been shown to share a two-place curve. The full scalar eighth and generic fixed-level bounds remain open.


## Follow-on: classical-minor phase transport, Brauer conductors and deep secants

* **Proved, exact weighted depth-one transfer:** nonzero true Fourier defects charge only divisor-many genuinely independent auxiliary primes. This carries the original signed lower and the real-width native removals to every translate of most auxiliary grids. Testing the *disjoint* sharp reduced Dirichlet indicator by Ramanujan sums also removes the signed mass on the actual reduced arcs through \(n^{3-\rho}\), while independently translated wide masks have a separate, smaller absolute range. Do not infer signed cancellations from a positive majorant. A genuine one-grid sparse preimage example shows that off-native sample smallness cannot hold uniformly. The true fourth bank target, raw alias size and \(T\)-based local-height comparison are now quantified. The classical-minor dilation benchmark does not survive the whole affine normalization by itself.
* **Proved, pure-cube local/global arithmetic:** at a true signed triple subtotal \(L\), the fixed-level rational Brauer class gives one composite reciprocity relation. The tame formulas include all nonunit charts and the wild term is explicitly evaluable using a finite basis at \(3\). After choosing the true corner, own \(p\) and nonincident native axis are blind; large fresh conductor outside any first-record support and both native labels is forced quantitatively on the original and fully locked squared measures, using different mate costs. This does not force any given added prime's evaluation to be nonzero or identifiable without the receiver.
* **Proved, extra-condition local secants:** fix source \(P\) and regular \(q\), a true \(Q=P+g v\), \(q^2\mid g\), and the third line-intersection \(s\in q^2\mathbb Z_q\) with supplied denominator. Its two deeper coefficient congruences put primitive \(v\)'s on at most two true rational planes by the \(q^6\) determinant. The leading directional cube value has a fixed signed divisor menu via the absence of a line through \(P\) on its exact surface (lines counted globally separately). Binary norm or rational-flex ordinary linear congruence proves the local divisor count. Actual regular depth-two specimens have \(s\) a unit, so this extra hypothesis cannot simply replace depth two.
* **Runnable:** derive either an actual weighted many-auxiliary-prime estimate beyond the scalar signed complement, or a score-sensitive regrouping of the deep stationary pairs. In the conductor route distinguish actual first-record masks, masks supplied by a real incident mate, and a completely unknown joint mask; never treat numerical prime support or local norm-residue conditions as an independent exact class selector. The unrestricted eighth and generic fixed-level counts remain open.


## Follow-on: adaptive secants, stationary derivative rank and distinct aliases

* **Proved, absolute adaptive secant masks:** expose \(P_1,Q_1,P_2\). An arbitrary \(J\)-menu of third ratio \(r\) gives \(M^\eta(1+J)n^3\), via \(w^2\mid E(v)\), \(w\mid D(v)\) and simultaneous absence of resonances when \(E-D\) is the true irreducible binary-difference cubic. Reducibility permits a genuine integer virtual binary root and bounds all exceptional real anchors by \(M^\eta n^2\). The separate cofactor ratio \(K=E/G_0\) is also a complete local selector via the reducible directional cubic \(A_0(V)=u^3+V^3\) and two coprime eliminants, even when \(r\) itself was not supplied. No assumption \(r\) factors polynomially through a real prime label. The all-prime deep corollary requires both truthful bounded third point and short normalized primitive step/denominator.
* **Proved, actual stationary incidence with scope limits:** all within-bin same-derivative true pairs cost \(M^\eta n^3\) even before forced cross-derivative weight. The old strict true excess forces each heavy score/bin to have power-large effective derivative rank and genuine endpoint-disjoint cliques, not automatically equal own row order or exact new \(z\)-contact depth. True dual stationary stars can recover common own endpoints from exact score differences. Actual long repeated-hub examples at fixed primes lack truthful deep third secants even after the repeated-hub subtraction and with regularity of all derived contacts; their finite arithmetic clearing is not critical-height asymptotic.
* **Proved, cube-active support geometry:** any chosen true corner's large exterior conductor can be made private from its incident mate's whole complementary level at original \(p,d\)-square target scale. At least one corner per genuine crossed pair is natively blind, and three large coprime assigned portions are possible; there is no full four-way privacy conclusion. The four moving-corner algebra classes have distinct geometric ramification divisors; this independence is not a pointwise distribution of local values. The actual cubic reciprocity relation continues to have unobserved genuine compensator primes.
* **Proved, exact residual fourth aliases:** all repeated alias-index partitions of the positive score-congruence fourth bank on \(q\)-independent true parent pools are \(O(S+\sqrt{S\mathcal E_4})\) with the explicit target-scale \(S\); Young reduces it to the four-distinct alias term. A genuine fixed-prime derivative-independent chirp gives all \(q\) score aliases at a selected classical-minor phase, not a lower for its integral. Independent cluster construction can make a fixed light sparse system and fixed nonnegative weights have power-many exceptional actual shifted auxiliary grids while preserving absolute mixed-sign phase height. Such exceptional grids remain a power-small fraction of the whole band.
* **Runnable:** test a genuinely averaged \((q,r)\)-operator bound on the four-distinct signed terms, or a score-conserving re-exposure of cross-derivative stationary cliques. Compare new numeric secant/compound class selectors only in their true scopes; neither logged native support, fixed aliases, or a row-level null determinant automatically furnishes a short list. A full arbitrary-density scalar eighth bound and the unmarked fixed-level estimate remain open.


## Follow-on: cofactor conic projections, native critical gcd, and jointly minor aliases

**State:** Original scalar fifth-power eighth moment and all-\(q\)
genuine deep sixth alternative both remain OPEN. Keep the fixed
cubic distinct from moving affine normalization, and the native
pre-extraction bound distinct from the cross-block squared bin.

**Closed here:** An arbitrary three-anchor menu of true \((K,r)\)
conics or any genuine pairwise cofactor conics is absolutely
sixth-thin after a small true last derivative gcd. Specialize to
the degree-three cubic field at zero true score; for the moving
pair resolve the collision of degree-six orders by the exact
order-two change in their quotient. Native derivative-gcd
deletion costs \(M^\eta(TG^{-\epsilon_0/4}+n^5)\) at the original
mixed record and transfers through the true smaller lock when
\(a<\kappa\epsilon_0/2\). The analogous cross-block transfer is
false as a formal argument; only the top tail is independently
cut there. For pure leading-square conics or affine lines, good
primes dividing the exact last scalar score have precisely cube
depth, including the exclusion of extra primes with last gap a
unit. A uniform exact binary cubic norm now removes the entire
true gcd qualification for those menus, also in the eligible
pairwise projections. Equality of any two genuine cofactors is
cut absolutely via the real signed center geometry.

**Depth one:** the true q-dependent light trim can be kept under
positive score projection and all repeated-index partitions stay
absorbed. The remaining exactly-four-distinct signed term can
be put on the common classical minor complement of every one of
its aliases and transported to one common shift per good
independent auxiliary prime. Individual fourth-bank absolute
bounds are not equivalent to that signed transfer.

**Next executable steps:** For the first branch test heterogeneous
cofactor geometry after the three real anchors, not merely a new
local class projection. Use the fact that all three genuine
cofactors are distinct, check whether simultaneous two-row or
cross-derivative averaging forces a conic degeneracy on one legal
native projection, or derive an independent actual integer mean
for the medium-gcd cross-block sector. In the pure K-linear
holdout, track the two explicitly possible extra-prime patterns
instead of treating their primes as a fixed support. For depth
one retain the true signed, q-dependent trimmed bank and the
joint-minor cutoff when summing over independent auxiliary
grids. An actual averaged restriction theorem for these aliases,
not term-by-term minor decay, is the needed new input. None of
the conditions is inferred just from a finite exact experiment.


## Follow-on: one-place elliptic images, twist heights, and stationary carries

**State:** Unrestricted cubic eighth and deep sixth remain OPEN.
The pure common normalized one-place geometric genus-one eighth
sector is now proved, even for singular images and varying \(j\).
This condition is not known to hold on the generic actual
resultant off-diagonal.

At each true smooth score the relative logarithmic contraction
on genus-one curves with one boundary place takes values in a
one-dimensional space even with moving moduli. Its kernel is
tangent to the image-ideal coordinates. Thus a real first triple
selects a uniform finite list outside a dimension-two exceptional
locus. Two rational pure image curves of the same normalized
shape at a noncube ratio would be invariant under cube-root
scalar multiplication, impossible: order three on a genus-one
normalization with a fixed origin gives two forbidden affine
fixed points besides its unique pole. The remaining rational
comparison lies in the existing exact triple-score cubeclass
cut; nonrational targets and exceptional roots are paid separately.

For a same-score **sixth** comparison, smooth pure genus-one
images collapse at noncube scores to true flex-plane degree
three curves by the tritangent Galois orbits, nefness and
Hodge index. The singular-image case need not be smooth, so this
does not close it for arbitrary \(j\). Uniform fixed-\(j\)
packing assumes the relevant division/Kummer field fixed and
uses twist height repulsion. It covers ordinary and 1728,
and at 0 assumes a supported coefficient squareclass. It
also treats the corresponding pure conic cut on the actual
secant chart. Direct pure hyperbolic selectors and singular
quartic quadratic graphs are separately proved. The singular
genuine cubic graph and arbitrary moving smooth \(j\) remain.

The genuine depth-two stationary branch now yields distinct
exact \(W\)'s in one fixed labelled two-column colour with a
new true \(pq^2\) contact in one column, while the other column's
first \(q\) digit carries a quadratic correction. Its finite
12-distinct holdout proves that neither a full second-column
square match nor a second independent modulus is automatic.
The summed short-lattice-direction deletion and fixed-full-cell
line count do hold with their explicit budgets.

**Concrete successors.** Apply true two-level differences with
the coarse carry retained; look for an independent averaged
integer/combinatorial gain or a numerically small conic menu,
not an unsupported congruence promotion. For one-place geometry,
use the invariant rational divisor classes at noncube scores
to analyze singular degree-six images: the first new affine
equation is \((x+y)^2+\ell(x,y,z)+c=0\), at a genuine rational
Fermat flex. Track the genus defect, actual pole orders, and
any special height/control of its rational singularity jet.
At depth one the previously isolated jointly minor four-distinct
signed mean is still an independent way forward. No notes or
tests here certify the unrestricted main theorem.


## Follow-on: pinned energy, voltage length cycles, and virtual Newton slopes

**State:** Original unrestricted eighth and exact depth-two sixth
remain OPEN. The current progress is at the original forced scale
only for the scoped marked sectors below.

**Depth two.** Pin both actual \(z\)'s before choosing true different
stationary scores; exact level counts already paid for those roots.
Lock one real \(q^2\)-length and factor the nonzero cubic increment
after the two A-chords are exposed. This forces original ordinary
energy, restricted to genuine square-divisible differences, at
least \(M^{-\eta}T^2/(n^4P^2M^2)\). A distinct exact ordinary lock
instead gives a true joint \(1+3\) balanced eight-root output
after cancellation of both actual \(z\) anchors. Pinned length
vertices with nonzero exact score shift have divisor-thin edges;
real voltage lifts retain distinct true underlying vertices and
allow exact \(1,2,3\) moment balance on each side. Their explicit
lower loses the real translation multiplicity of the voltage
group. One-side turn centroids \(S\) are true, and their two
balanced invariants \((U,SU)\) code all missing turns, but the
available multi-turn moment upper is not enough.

**Pure forecasts.** The full p-adic order at the virtual cubic
is new, not a pointwise modulo-prime strengthening alone. For
\(v_\ell(P_3)<v_\ell(w)\), a nonzero anchored derivative makes
\(v_\ell(m_\theta(r))=v_\ell(G(v))\). For forecasts with pure
top \(K^d\), the Newton slopes of the \(m_\theta\)-multiplicities
decide which positive cofactor orders force the score to a
true cube class outside fixed support. In particular the
genuine cubic forecast \(K^3=\lambda m_\theta(r)\) costs
\(M^\eta n^3\) per supplied choice even on a cross-block contact.
No forecast is forced here.

**Singular one-place sextic.** Any rational curve on a noncube
pure surface has degree divisible by three, by averaging its
native Picard class over a real Galois operation on tritangent
triples. A rational singular genus-one degree-six curve meeting a
single flex has pole orders \((3,6,5)\) in \((s,t,z)\). When
\(t\) has no \(z\)-term, a unique rational singular jet is fixed
by a diagonal cubic at score \(L\), and the entire actual curve
has explicit integer pitch from its two primitive jet coordinates.
The verified true point at \(L=56\) is not an upper-bound
obstruction. For a nonzero \(z\)-term, finite multiplicity-three
singularities are impossible; the three units of genus defect
must be carried by double points. Arbitrary moving arithmetic
modulus remains outside that same-score sixth estimate.

**Concrete successors.** Retain both real \(z\)'s and use fixed
length graphs to seek a mean for genuine turns \((U,SU)\)
beyond the product of independent ordinary pair energies. The
repeated centroid fiber is an actual reflected \(q^2\)-cell
quadratic bank at torus form \(\alpha+S\beta\); two different
forms have exact Haar independence but three or more do not.
Compare genuinely ordinary high energy after the stronger
necessary threshold to the original affine record rather than
assuming any near-Sidon property. Separately the independent
depth-one target is the four-distinct trimmed signed alias
mean on its joint minor complement. For singular sextics the
new executable classification is the finite double-point
case of the real \(b\ne0\) chart, and for pure forecasts the
Newton slopes allowing noncube orders need an additional
arithmetic constraint. No additional gate or small numerical
choice has been implied by a local example.


## Follow-on: both-column turn recovery and off-diagonal quartic cuts

**State:** The original unrestricted \(M^\eta n^5\) scalar
eighth and nondegenerate \(M^\eta n\) fibre are OPEN.
No new conditional forecast, even at the exact target
scale, forces arbitrary inputs to obey that forecast.

**Length cycles.** Use both real B moment balances, not
only the A-turn phase. A cycle with distinct B lengths
has two nonadjacent A holes in positions \(1,3,5\)
whose four signed boundary weights sum nonzero. The
other \(k-2\) actual A turns recover one complete B
turn and the real nonzero shift, pinned z's and native
labels. Adjacent known B scores fix the four genuine
hole lengths. The B square/cubic moments now give a
linear and a quadratic equation in four true centers;
choose one actual center in its p row, and solve the
other three by a nonzero binary norm except for at
most two choices, with separate \(n/P\) zero handling.
This gives the explicit upper
\(M^\eta(n/P)\sum_q J_q^{k-2}\).
It is a real power improvement when \(J_q\gg n/P\)
but does not supply the missing small-excess comparison.

**Depth one and original off-diagonal.** Pin two actual
nonzero exact scores; a true same-sign length ratio
determines the full pair of lengths by a divisor of
the known total. The definite norm handles all actual
centers. A high common length divisor supplies the ratio
menu and is a removable positive exact tuple count; with
the all-native term the signed minor Fourier transfer
also holds. General distinct-alias sums on the jointly
minor complement are still open. On the original
five-anchor resonant weighted quartic, all singular
rational discriminants and the certified fixed-j smooth
charts are absolutely divisor-thin, including on actual
\(R\ne R'\). The genuinely varying smooth twist region
and the forced numerical selector remain unproved.

**Runnable successors.** Investigate the four-distinct
signed average with the high-gcd exact subtraction in
place and with all true light trims retained. Look for an
independent joint average using the actual chord-pair
length shape, not only complete Weyl decay or a single
auxiliary grid. For the pinned length graph, use the new
both-column reconstruction to consider joint real moments
and length-color modular signals; if extending to many
holes, compare the cost of the additional voltage-group
translations to the exact reduction in free centers.
Do not extrapolate from independent Haar forms for
two centroids to three or more fixed actual centroids.
For the original weighted quartic, examine the additional
actual pair-root discriminant on the moving elliptic base;
a supplied fixed-j arithmetic input is not an automatic
normalization across anchors.


## Follow-on: true rectangle resonances, varying-j integral transport, and signed divisors

**State:** The unrestricted \(M^\eta n^5\) scalar
eighth and the all-depth-two sixth upper remain OPEN.
The real conditional off-diagonals below are now closed
but not inferred on arbitrary true collisions.

**Depth one.** The actual four-root discriminant has both
side and both diagonal quadratic pivots. All side resonances
give a homogeneous true center norm and cost \(M^\eta n^2\)
globally by actual divisor reconstruction. For both diagonal
resonances, \(\rho=\prod_\ell\ell^{\min(v_\ell t,\lfloor
v_\ell B/2\rfloor)}\) gives mod \(B/\rho\) actual root lanes.
Because \(\rho^2\mid B=x+y\) and \(\rho\mid 2x\), the first
actual diagonal pair itself costs \(n\min(n,1+M/\rho^2)\) in a
dyadic lane. The real remaining diagonal lives in a height
interval \(O(|B|)\) on the common-sign piece. The product
gives \(M^\eta n^{5/2}\) true tuples, and the pinned partner
then costs \(W\), strictly below \(B_4\) when
\(3a+3\beta<2\delta\). The nonresonant projection count
remains open without independently supplied pivot lists.
The alternate-\(p\) high gcd from two true matchings
separately forces genuine equal \(q\)-length at cutoff
\(CM/Q\), giving an exact signed joint-minor subtraction.

**Original off-diagonal weighted quartic.** Instead of a
bounded-height rational point map with a moving denominator,
treat the exact plane chart as quadratic in \(V\). The
discriminant is a true cubic in the integral \(H\), with
polynomial numerator \(Z\), so a fixed integral scaling
preserves genuine integrality. A rational 2-isogeny or
a fixed 2-division field makes the rank sublogarithmic,
and the HV bound gives actual divisor-size after the
original five anchors even with varying \(j\). A moving
field has explicit \(D_K^{0.112}\) loss, not an unexplained
coefficient panel. The fixture \((1,10;6,11)\) and
\((3,4;5,8)\) at \(d=-546\) really is resultant off-diagonal.
No general forced chart or isogeny is asserted.

**Depth-two cycles and original primitivity.** Use a
known candidate \(A\)-length in its true \(pq^2\) progression
to fill a hole through the nonzero coupled norm, while the
last two B centers are solved by the two moment equations.
This permits \(s\) nonadjacent holes at cost
\(M^\eta(1+M/(P Q^2))^{s-1}\sum_q J_q^{k-s}\).
At the original odd affine-record measure separately
reflect signed actual roots, so the two marked disjoint
generic signed score sums obtain the same large shared
divisor deletion as ordinary differences. Do not transport
that deletion through an unrelated auxiliary fourth count.

**Runnable successors.** Sum the remaining nonresonant
true pivot pair possibilities over the two actual matching
directions at the required signed alias scale; the four
exact norm formulas can be used without assuming a free
small menu. For length cycles test the exact colored
voltage route where two separate B-square subtotals isolate
two holes and random 2-path matchings restore the original
distinct-cycle exponent. Compare real voltage translations,
the actual remaining turn moment upper and the original
near-threshold lower. On the true moving elliptic chart,
look for an independently forced low-degree resolvent
condition or use the final real pair-root square to remove
the generic moving 2-division field. None has yet been
inferred from arbitrary original equality.


**Colour update, already proved.** Split degrees and dye the
true underlying A lengths. Independent B matchings produce
a positive-probability support of high effective degree.
A distinct projected cycle has its matching realization
probability \(O(d^{-m})\) at its true distinct B middles,
so averaging exactly restores the full \(d^{2m}/\mathsf R\)
projected count at unchanged three-voltage size. The two
B-square subtotals at opposite missing A colours turn the
four centers into two known means and one genuine binary
norm. If every nonadjacent cross-colour pair has zero norm,
the cross-complement graph is connected and a supplied
donor recovers the missing equal-and-opposite valuations.
Thus no free length or center remains. The remaining turn
moment comparison is still insufficient at small \(\delta\);
verify any new joint bound at (1) of the linked note.


## Follow-on: clone hashes, general cubic graphs, and elliptic square contact

**State:** The unrestricted \(M^\eta n^5\) scalar eighth and
the all-depth-two absolute sixth bound remain OPEN. The equal
resultant diagonal was closed earlier. Do not confuse finite
dictionary decodability or a supplied scalar menu with a proof
of the remaining true signed mean.

**Depth two, graph compression.** Transpose the local
matchings to the \(A\) middle lengths. At a fixed index each
known pair of real boundary \(B\) clones has at most \(O(d_I)\)
true two-step dictionaries. Use independent hash keys for each
original edge, and a grade fixed by the unordered endpoint
clone pair. Extract the genuinely distinct unlifted cycles
first. For a fixed cycle the \(m\) two-step tags have independent
uniform distributions. The grades are distinct with constant
probability, and the \(s\) modular Vandermonde balances then
hold with exact probability \(\ell^{-s}\). Any alternative
dictionary path necessarily contains an edge outside the
expanded true simple cycle, so its collision probability is
still \(1/\ell\) after conditioning on the balances.
Choose \(\ell\asymp_m d_I\), fix both dictionaries by averaging,
and recover \(d_I^{2m-s}\) true cycles by undoing the \(d_I^{-m}\)
matching selection. The grades at nonadjacent holes are known
from already recovered boundaries; no grade factors or
physical weight heights remain. Keep \(p,q,i,j\) row options
rather than paying a whole band on each recovered cycle.
The best generic comparison still requires the actual turn
population in these rows to be much smaller than the available
bound, at small positive excess. Neighbour-codegree dyadic
selection is the next concrete compression: an active
codegree \(C\) would replace \(d_I\) by \(C\) in the hash
cost and separately force many true C4's in the high-\(C\)
case. Quantify both branches against actual row moments
instead of assuming a random-like graph.

**General fixed cubic.** At one true \(D=f(z_B)-f(z_A)\ne0\)
the real coupled norm level is
\(N=4D-\Phi_k(h_A)+\Phi_k(h_B)\), \(\Phi_k=h^3+4kh\).
If it vanishes, the signed square ratio for lengths forces
\(h_A=g i^2,h_B=g j^2,S_A=jT,S_B=iT\). Exposing a whole true
chord, actual divisors specify the second, then the nonzero
binary score attaches the \(z\)-pair and the true marks. All
zero levels cost \(M^\eta n^2\) globally. The depth-two p/q
graph and genuine cycles thus extend after this deletion.
A supplied \(N\ne0\) or centered \(\widetilde N\) also gives
a divisor-size length/center pair; \(\widetilde N\) has a real
\(q^6\) pitch. For \(k\ne0\) and \(q\nmid4k\), \(N\bmod q^4\)
determines the exact ordinary length difference, providing
a real matching coloring but no generic moments.

**Shared elliptic images.** At the genuine \(b=0\) singular
jet write \(\sigma=gH/d,t_0=gJ/d\). At each good prime of
the common numerator and below the jet depth the actual
valuation is \(r=e-3j\), \(v(t)=e-6j\), \(v(z)=e-5j\),
with \(1\le j\le e/6\). It produces an independent
\(\sqrt{G_*}\) factor in the true \(s\)-pitch, also ruling out
the native regular \(q\) in \(G_*\). At \(q\mid J\), regular
\(z\) forces \(v_q(J)\) even and an actual simple local
quadratic in the scaled \(s\)-digit. At \(q\mid H\), regular
\(z\) forces \(v_q(H)=3v_q(d)>0\), and the local quadratic
discriminant is \(-5/4\), giving two simple roots at the
good large prime. In both cases true \(q^2\) matching
multiplies the effective pitch rather than merely intersecting
it via a maximum. If \(\epsilon/6+\tau/2<\beta\) and
\(|L|\ge M^{3-\epsilon},\,g/G_*\le M^\tau\), the product
surpasses physical height and only the bounded jet-prime list
can give a distinct mate. The actual geometric finite-list
argument therefore pays \(M^\eta n^3\) for the entire stated
stratum. Seek a way to control the complement with genuine
score magnitude statistics or bad-prime support, not an
assumed uniform \(j=0\) bound.

**Depth one.** After one real exact score, a genuine corner
\(d\) and ordinary closure \(w\) give
\(D-f(d)+f(d-w)=3uv(b+c)\). Canonically orient \(w\) opposite
the known actual root sign to make \(w(2d-w)\) nonzero. This
one integer identifies \(w,d\) via divisors, then all of the
true block. The centered norm code subtracts the linear \(k\)
part and retains \(p q^3\) for the actual \(q\)-side, symmetric
for \(p\). Cubic forecasts reduce to a bounded-height norm or
the stated regular parabola, with explicit exceptional lines.
The old \(B_4\) benchmark is unchanged. In the generic case the
two other pinned true scores supply only their exact difference
to this block; a second equation must come from actual new
structure, not be counted twice.


## Follow-on: real elliptic curvature, denominator branches, and genuine codegrees

**State:** The unrestricted \(M^\eta n^5\) eighth, the generic
separated \(R\ne R'\) fourth branch, and the arbitrary ordinary
energy depth-two sixth count remain OPEN. Neither a broad new
same-curve theorem nor a combinatorial path dictionary
establishes arbitrary-curve selection.

**Actual \(b=0\) elliptic jets.** With
\(A_0=(J^2-H^2)(3J^2+H^2)\), let \(C=(g,|A_0|)\) and
\(d=d_Hd_R,\ d_H=(|H|,d)\). Then \(d_H^3\mid3|H|\) and
\(Cd_R^3\mid A_0\). Exact valuation comparisons, including the
overlap with \(H,J\) and small primes, give a single common
\(s\)-pitch \(B\gg |H||J|^{3/2}\sqrt{g/C}/d_H\). The actual
real parabola's vertex value has the explicit closed form;
when \(u\) is large its sign coincides with the curvature,
so existence of an actual point controls the **whole**
diameter, not just each arm: \(W\ll\min(M,\sqrt{M/|a|})\).
Combine to get \(W/B\ll\min(\sqrt{Md_H}/d_R^2,M/d_H^{13/2})\).
For the second bound, comparable \(|H|,|J|\) already give a
large \(B\), while the imbalanced case has \(|A_0|\gg H^4\)
and \(g\ll M d_R/d_H^2\). This proves the \(M^{15/28}\)
universal width/pitch bound, hence the actual full shared
regular \(q^2\) branch for \(\beta>1/28\) by the first-triple
curve list and the real \(t\)-lift at the bounded list of
exceptional jet primes. No large score is assumed.

At all \(p>5\) dividing \(d_H\), true \(t\) integrality gives
at most two actual simple roots of the normalized quadratic
mod \(p^{v_p(d_H)}\), adding this pitch within each root
choice. At 2 the normalized equation has no solution if
\(2\mid d_H\); at 5 the exponent is at most one; at 3 a
scaled local quadratic again has two simple branches with
enough extra pitch. Same-profile pairs therefore have
\(W/(B d_H/O(1))\ll\sqrt M\), adequate for every \(\beta>0\).
At native \(q\mid d_H\), the \(t\)-contact raises the actual
digit modulus from \(q^{v_q(d_H)}\) to \(q^{v_q(d_H)+2}\),
so one still gets both factors. Cross-profile pairs instead
have a known **sum** at the primes choosing opposite roots
of the normalized quadratic, not a common extra difference
pitch. Seek a definite norm transport or a q-averaged
true counting input for exactly those opposite branches.
The \(b\ne0\) finite double-point case is also open.

**Actual length-graph codegree.** In the base trimmed graph,
a dyadic red–blue clone path bin with codegree \(L_I\) retains
a subpower fraction of true paths and enough matching
supports. The conditional fresh-edge hash argument then
takes prime size \(\ell_I\asymp_m L_I\), giving genuine
\(M^{-\eta}d_I^{2m}/L_I^s\) decoded cycles. High \(L_I\)
instead forces \(M^{-\eta}E_I d_I L_I\) real distinct-score
\(C_4\)'s, reconstructed from two actual ordered \(A\)-turns.
The real split-norm integer fixture has 18 distinct roots,
genuine \(p=5\) and regular \(q=103\), and its exact
score rectangle defect is nonzero. Thus a length C4 need
not be a physical balanced cycle; the exact fixture is not
a density example. In fact the entire same signed length
squareclass branch can be cut: at fixed \((z_A,z_B,q)\),
\(\gcd(h_A/q^2,h_B/q^2)\mid D/q^2\), and a supplied
rational signed ratio class fixes the two primitive radical
supports up to divisor multiplicity. The two actual square
coordinates cost \(M/Q^2\); the nonzero coupled norm finishes.
A \(J\)-menu costs \(M^\eta J n^2 M/Q^2\), below the extraction
when \(J\le n^{\delta-a-\xi}\) with margin. Apply fresh
structural analysis only on remaining high codegree after
this real split-class removal. A generic clustered
\(J_{p,q,i,j}\) upper is still needed.

**Depth one stays separate.** A true supplied length code,
or an exact small corner norm, pays a real signed fourth
subcount. There is no generic menu and no transfer from a
combinatorial graph hash to the depth-one continuous signed
all-alias mean. Continue seeking an actual extra relation
rather than counting both other chord pins as two independent
score conditions.


## Follow-on: full shared quadratic-jet count and canonical normalization

**State:** The unrestricted \(M^\eta n^5\) eighth and generic
depth-two sixth are OPEN; the **entire genuine shared \(b=0\)
chart with regular \(q^2\)-contacts is now closed**. This does
not mean a generic true sextuple shares an elliptic image.

**Global pure \(b=0\) shared-jet cut.** Put all primes over the
fixed polynomial-height \(6HJA_0\) into \(g_{\rm bad}\);
its possible values cost \(M^{o(1)}\) after fixed \(H,J\) by
Rankin counting. At other primes \(g_*=R^6V\) gives exact
guaranteed \(s\)-pitch \(R^3V\), not just \(\sqrt{g_*}\).
The earlier all-prime pitch thereby gains \(\sqrt V\); the
total chart points across the \(M^\eta\) local profiles cost
\(M^\eta W/(B d_H)\) when the genuine contact requires
\(W/B\gg Q^2\). Squaring this per-chart bound exactly pays
the \(V\)-enumeration. With \(G=2\log_M(W/(B d_H))+\log_M V\),
\(u=\log_M R,h=\log_M|H|,j=\log_M|J|,\tau=\log_M d_H\),
one has \(G\le1-\tau,\ G\le2-2h-3j-6u\).
The chart selection plus true bounded score gives
\(A+\lambda+6u\le1+2\tau+4\gamma\),
\(A=\log_M|A_0|,\ \lambda=(h+2\max(h,j))/3\),
at \(Q\gg M^{1/4-\gamma}\).
The \(J>2H\) imbalance is paid by the \(3/5,2/5\) weighted
bounds, \(H>2J\) by \(2/3,1/3\) and \(A=4h\), and comparable
slopes by the real gap count \(M^{A-2h}\) (rather than \(M^{2h}\)).
This gives ambient \(M^{7/5+8\gamma/5+\eta}\) for actual
\(q\nmid B\) contacts, inclusive of different local profiles.
At \(q\mid B\), regularity rules out \(q\mid g\);
\(q\mid H\) requires \(d_H\ge q\), and \(q\mid J\) requires
even depth at least two and \(B\gg q^3\).
The real \(t\)-match produces \(O(1)\) mates per known source
and divisor-attached \(q\). Combine with the actual geometric
finite first-triple list. Both alternative labels are real
nonzero gap divisors, never independent full band factors.

**Canonical genuine \(b\ne0\) model and next algebra.** Scale
the true affine roots by its nonzero quadratic coefficient
\(a\) (preserving a fixed denominator lattice), so \(a=1\).
Choose the sole pole's order-two \(X\) by the leading term of
\(z/s\) and translate it to remove the \(s\) term from
\(z-Xs\). Then \(z=Xs+A X^2+C X+D\) and
\(s^2=(\ell X+m)s-4X^3/3+fX^2+gX+h\).
A smooth normalization solver has one solution by function
field degree and canonical pole choice, ensuring coefficient
height by bounded elimination. Rearranged at actual fixed
denominator \(s\), the equation is exactly monic in rational
\(X\), so one fixed scaling makes the actual normalization
points integral. Thus true rational 2-torsion or a fixed
kernel algebra finishes at sixth scale, varying irreducible
field incurs the explicit HV discriminant loss. In the
real \(b\ne0\) case the coefficient elimination at \(\ell=-b\)
would imply \(b((b^3+18c+36m)^2+972)=0\), impossible.
Next use the depressed trace-zero \(X\) identity over
\(\mathbb Q(s)\); compare the true coefficient of the
depressed \(z\) cubic with its explicit trace and norm
instead of expanding the whole large system. Seek a
fixed kernel field, arithmetic family with global pitch,
or further genuine case exclusion. Do not infer a generic
real curve selector from this finite model.

**Other active frontier.** Preserve the true low codegree
hash and high codegree \(C_4\) comparisons; ordinary turn
populations still need a weighted upper after the split
ratio class is removed. The nonresonant four-distinct
depth-one torus comparison still has no automatic
short rectangle label menu.


## Follow-on: fixed high-genus shape curve closes nonzero-b sextics

**State:** The unrestricted \(M^\eta n^5\) eighth-scale
scalar collision target (the eight-root count), generic
nonresonant depth-one signed mean, and generic nonshared
depth-two sixth remain OPEN. The **entire true shared pure
degree-six singular one-place genus-one branch** is now cut
in the regular \(q^2\) extraction; the \(b\ne0\) proof itself
does not need either regularity or a square contact.

**Exact trace transport and rational exclusions.** The
order-two function \(U\) translated to trace zero over
\(\mathbb Q(s)\) satisfies \(U^3=P U+Q\) with \(P\) linear
and \(Q\) quadratic. The actual trace-zero \(z+b^2s/4\)
has expression \((s+\Gamma)U+A(U^2-2P/3)\).
Newton traces give the two compact true formulas
\(\mathcal P=-P(s+\Gamma)^2-3AQ(s+\Gamma)-A^2P^2/3\)
and
\(\mathcal N=Q(s+\Gamma)^3+(2/3)AP^2(s+\Gamma)^2+
 A^2 P Q(s+\Gamma)+A^3(Q^2-2P^3/27)\).
\(A=0\) gives a forbidden finite triple point;
\(b-3A=0\) was the real sum-of-squares obstruction.
At \(\Gamma=0\), successive coefficient comparisons force
\(3(A/b)^2+9(A/b)+4=0\) with rational \(A/b\), impossible
by discriminant 33. This obstruction is arithmetic:
one of the irrational shape roots can be made into an
actual degree-six **real algebraic chart**, not an
integer root witness. At \(s=0\) the exact true norm
gives \(L=-P(0)(3\Gamma^2-A^2P(0))^3/(81A\Gamma^2)\).
It also forbids a geometrically cyclic \(s\)-cover for
these rational \(b\ne0\) shapes, without forcing a value
of \(j\) in the noncyclic case.

**New full rational nonzero-b count.** Scale by the
weights of \(b\), preserving the actual score cubeclass
because the scaling is \(b^{15}\) in the score.
Set \(a=A/b,\ R=\Gamma/b^3,\ v=P(0)/b^4\),
\(\theta=v/R\). The exact \(s^4\)-coefficient fixes the
quadratic slope \(\lambda\); its \(s^3\) coefficient
determines the forcing constant \(b^{-6}\). The two
remaining coefficients give genuine cubics in \(R\).
Their resultant has one main degree-22 factor
\(\Psi(a,\theta)\); the exceptional \(a=1\) requires the
strictly positive real quadratic \(16\theta^2-27\theta+36\),
and its other nontrivial rational factor gives either
zero actual score or the irrational roots of
\(27a^2-23a+4=0\). In mod 211 the leading-degree-ten
specialization at \(a=3\) is irreducible, content is one,
and the smooth point \((1,3)\) makes the reduction
absolutely irreducible. The exact characteristic-zero
discriminant has 32 simple values coprime to the leading
coefficient, giving genus at least seven by
Riemann–Hurwitz. Apply Faltings on the fixed normalization.
There are only finitely many actual rational pairs
\((a,\theta)\), and for each the nonzero constant
coefficient of the earlier \(R\)-cubic makes its true
\(R\)-fibre finite. Thus the exact \(\bar L\) is a fixed
finite menu, and the original score is in a fixed
finite list of rational cubeclasses. After two actual
source roots the nonzero binary cubic norm leaves
divisor-many source thirds; the target uses one freely
chosen actual root and nonzero binary completion.
The bound \(M^\eta n^3\) holds for all source triples at
such scores, even without a shared-target hypothesis.
This is rigorous ineffective finiteness, not a computed
finite menu. See the deterministic exact certificate
for the resultant and all gcd/ramification figures.

**Runnable successors.** Continue depth-one independent
jointly-minor mean and the nonshared depth-two weighted
turn/derivative graph. Do not loop back to degree-six
\(b=0\) or \(b\ne0\) once a real shared-degree-six chart is
verified. A genuinely new geometry if useful: degree
nine on the rank-one noncube surface has equation
\(s^3+T F_2=0\); determine which leading pole combinations
can support genus-one normalization and compare them to
short actual affine or arithmetic labels before choosing
a main route. Generic independent exact configurations
do not acquire a shared chart from our finite incidence
alone.


## Follow-on: degree-nine pole patterns and genuine nonsplit length graphs

**State:** The unrestricted \(M^\eta n^5\) scalar eighth
and generic weighted sixth remain OPEN. Shared pure elliptic
degree six remains fully paid in the regular square-contact
sector. The next degree-nine genus-one cuts classify a real
part, not an arbitrary shared or unshared pair.

**Actual degree-nine geometry.** Rank-one rational Picard
class and the rational flex make the affine equation
\(s^3+F_2=0\). Leading poles on the true score give
\((s,z,t)=(3,7,9)\) or \((6,8,9)\). In the small-centroid
pattern all weight \(>9\) quadratic monomials are unique
so disappear, giving \(t=T_3(s)+bz\). At \(b=0\) the
degree-seven cyclic cubic has exactly two finite branch
places, hence multiplicities \((5,2)\) or \((3,2,2)\).
The unique rational high jet gives the exact coefficients
of \(t/\sigma\) through order two; the residual degree-four
is a perfect square after removing the cube. The
coefficient resultant gives the displayed octic, with no
root modulo 13. For nonzero \(b\) the cyclic assumption
gives \(U^3=Q(s)\) and
\(z+b^2s/4=A(s)U^2+B(s)U\) with \(A=-3s+\gamma,\ B=bs+\delta\).
The true trace/norm shows one but not both of \(\gamma,\delta\)
zero and \(Q(s)\mid Ks^3-L\). The rational quadratic
must equal a scalar multiple of \(s^2+\xi s+\xi^2\);
after its division both cases have a nonzero lone
degree-four leading term in the exact identity.
Thus all rational cyclic charts of the small-centroid
type are impossible. Generic noncyclic still has
trace-zero \(U^3=P U+Q\), with \(P\) linear, \(Q\) quadratic,
and both \(\zeta\) coefficients linear; its next compact
trace/norm system is genuinely different from degree six.

The large-centroid chart starts with a true square
\((t+\gamma z+\delta s+\epsilon)^2=\kappa s^3+Q_2(s,z)\).
Only when genuinely even in \(t\) can one eliminate
\(t^2\) to a weighted-top \((3,4)\) plane curve. The
extension is degree two and ramified at the sole pole,
so the plane normalization is rational, and its lift
is a genuine degree-nine polynomial equal to a square
times a cubic squarefree factor. No automatic vanishing
of the shear or closure of this parameter family.

**Nonsplit true high codegree.** For pure cubes use
\(a=h_A/q^2,b=h_B/q^2,C=D/q^2\) at a fixed real \(z\)-pair.
The coupled norm is \(3aS_A^2-3bS_B^2=K_b-q^4a^3\),
\(K_b=4C+q^4b^3\), and \(\Delta_b=bK_b\ne0\).
Every good prime of \(a\) splits in the fixed column
field associated to \(-3\Delta_b\); a good prime inert
in \(\Delta_b\) that divides the moving norm has even
valuation. Two true columns share moving norm factors
only over \(q^4(b_1^3-b_2^3)\). At fixed \(\Delta_b\)
class, parity splitting plus \(\gcd(b,K_b)\mid4C\)
fix the two signed radicals up to divisors, then
\(d_2v^2-q^4d_1^3(u^3)^2=4C\ne0\) is a uniform binary
norm. A \(J\)-menu at genuine \(z,q\) anchors costs
\(M^\eta Jn^2 M/Q^2\), and if no such short list exists
many true neighbours force logarithmic field rank.
The large-field effective prime range is still missing;
no independent Frobenius heuristic can replace it.
An exact two-by-two regular nonsplit conic witness with
18 roots and four different squareclasses shows there
is no formal local implication from high codegree to
the split class. Its actual height is intentionally
reported; it is not a critical-density witness.

**Comparison to upstream #6875 (read-only).** The
two-parameter moments still impose true ordinary sum
equality, which is already handled. The scalar sixth
\(M^\eta n^4\) is the existing divisor tool. The known
scalar \(M^{1+\eta}n^4\) and \(M^\eta n^4|2A-2A|\)
do not supply a generic short ordinary-defect set
or an averaged signed bound. No upstream modification
or claiming action was taken. Keep the open weighted
and signed main paths separate from these comparisons.


## Follow-on: ramified elliptic record cut and contact label

**State:** Main scalar \(M^\eta n^5\) eighth and genuinely
nonresonant ordinary-defect summation remain OPEN.
The whole degree-nine \((3,7,9)\) one-place pure elliptic
chart is now paid by an unconditional first-triple
geometric theorem, without imposing equal ordinary sums
or contact to another point.

On a fixed smooth signed-score cubic surface the unique
boundary contact point \(R\) cannot vary locally:
the pushed effective divisor cycle class is fixed
(\(\operatorname{Pic}^0(S)=0\)), and its restriction
to \(D_\infty\) is \(m[R]\), with finite multiplication
fibres on the boundary elliptic curve. Work on the
actual families of genus-one Weierstrass-domain maps,
allowing \(j\) to vary. Pull back the log-volume form and
contract a parameter and a vertical tangent. It is
a holomorphic one-form on the source by the one-possible
simple-pole argument. If any affine source derivative
vanishes, the contraction is zero there. If the unique
pole is nonimmersive, restrict to that actual constructible
stratum, use fixed local coordinates \(x,y\) near \(R\),
and write \(x=\tau^m U,y=\tau^2 V\). The contraction
\((\partial x/x)\wedge \partial y\) vanishes at order one
there too. A nonzero elliptic one-form has no zeros, so
every contraction is zero and the exact evaluation map
has rank at most one per fixed smooth score. With varying
score and the finitely many singular-score surfaces
one obtains a uniform bounded-degree proper locus of
actual signed source triples of size \(O(n^2)\).
One root and a nonzero binary completion finish the
six-root count \(M^\eta n^3\); three roots and binary
completion give the corresponding eighth-scale \(n^5\)
cut. All true band labels are ultimately divisors of
actual gaps. This applies to any fixed cubic after
normalization. A transverse node with two immersed
normalization branches is not charged by the
ramification theorem.

At an immersed boundary contact \(x=u_0\tau^m+\cdots\),
\(y=v_0\tau+\cdots\), the value of the holomorphic
contraction at \(O\) is, up to a fixed target unit,
\(v_0\,d\log(u_0/v_0^m)\) in the source coordinate.
This true \(\lambda=u_0/v_0^m\) is independent of the
source parameter. Thus a bounded-degree supplied
equation \(F(L,\lambda)=0\) also makes the full geometric
source union proper and yields the same eighth and
sixth scales, with exceptional finite vertical score
slices already paid. In the degree-nine immersive
\((6,8,9)\) flex chart \(x=1/t,y=z/t,\ w=s/t\), true
boundary relation gives \(w\sim-(4/3)y^3\) and the
section starts at \(w^3+A_t x\); hence \(\lambda=64/(27A_t)\).
A fixed algebraic score relation therefore suffices
for this chart, but no such relation follows from the
scalar collision.

**Runnable successors.** Do not spend a new round on
the noncyclic small-centroid degree-nine coefficient
system: \((3,7,9)\) is fully cut geometrically, not by
a partially computed elimination. On the actual
immersed \((6,8,9)\) branch try the true contact ratio
\(\lambda\), or the genuine even-\(t\) rational
\((3,4)\) quotient, only where it helps the independent
depth-two structural counting. Continue the true
nonresonant depth-one signed mean and weighted
ordinary-turn branch; no generic ramified or common
curve incidence is forced by a collision.


## Follow-on: calibrated affine branches and integer quotient profiles

**State:** Main scalar eighth and the independently marked
generic depth-one and depth-two means stay OPEN. The new
geometric cuts work at absolute scales but do not force
common curve geometry from generic score equalities.

**Affine calibrated exception.** If marked preimages
\(P_i\) of one actual affine singular point have
calibrated velocities \(v_i=d\varphi(W_{P_i})\) under
the source elliptic invariant vector field and \(0\)
is in their affine hull, every horizontal log coefficient
vanishes: use lifts through the marked sections; their
common affine target velocity \(V\) satisfies
\(\omega(V,v_i)=c\) for all \(i\) since the contraction
is exactly a holomorphic multiple of the invariant
source form. Then the affine combination giving zero
forces \(c=0\). This gives the real global proper
source locus as in the ramification theorem, with at
most 3 affine branch marks. In particular two parallel
unequal speeds or three noncollinear calibrated vectors
are enough, but an ordinary transverse node still
survives. On a truly varying globally immersed family
the affine evaluation has nonzero differential determinant
everywhere over a suitable open of the image parameter
curve. If \(C^2>m\), a degree-one evaluation would be
a separated quasi-finite birational open immersion to
the normal affine cubic. But two general members with
different actual contact labels intersect at infinity in
length exactly \(m\) and also have \(C^2-m>0\) intersections
in affine, a contradiction. Do not infer properness or
a convenient rational family covering all actual roots.

**Even-t genuine quotient.** Write \(s=S(u),z=Z(u)\),
\(\deg(S,Z)=(3,4)\), \(t=V(u)y,y^2=W(u)\) with \(V,W\)
cubic and \(W\) squarefree. At a repeated root of \(V\)
with \(W\ne0\), the two calibrated velocities are
opposites \((\pm2y S',\pm2y Z',0)\), so use the first cut.
Common roots with \(W\) give actual ramification.
For a smooth plane quotient point use canonical \(u\)
with the same leading term as \(z/s\) and translation
killing the quadratic coefficient of \(S\). Actual integer
\(s\) gives a fixed monic cubic denominator, so one fixed
scaling makes \(r\) integer and polynomial height. For
\(S_*(r)\) with leading fraction \(a/b\), both real and
local polynomial product factorization put allowed \(r\)'s
in bounded real intervals of width \(O((Mb/|a|)^{1/3})\)
and subpower local profiles of common pitch at least
\(b^{1/3}\). In a single true profile \(W/B\ll M^{1/3}\).
At a fixed actual regular plane point, the resultant of
the divided difference polynomials \((S_*(X)-S_*(r))/(X-r)\)
and its \(Z_*\) mate is nonzero; otherwise one would have
another preimage or vanishing normalization derivative at
a smooth point. Hence good primes carrying genuine q-square
contacts enforce \(q^2\mid r'-r\), enough to exclude all
different same-profile mates by CRT at critical height.
The same parameter with opposite sign \(t\) is excluded by
true derivative separation \(q\nmid st\). A finite list of
bad primes attaches to explicit coefficients/first actual
point, but its partner count is not paid yet. The exact
noncube \(s=0\) fibre identifies the remaining rational
quotient parameter's trace-zero root as a rational
combination of \(\sqrt[3]{L}\) and \(L^{2/3}\). Deflate
\(Z\) by \(S\) and use this genuine cubic-field relation
to handle opposite profiles or select a new shape cut.
Don't transfer to nontrivially sheared \(t\) automatically.


## Follow-on: nonflat contacts and native rectangle reductions

**State:** Original unrestricted scalar eighth, true depth-one
signed mean and generic depth-two weighted length graph remain
OPEN. Each assertion below is for its genuine marked sector, not
a declaration that it covers all collisions.

**Depth one.** On the true rectangle the actual diagonal defect
\(E=s^2-t^2+wB\) is a \(pq\)-multiple. One can sum all labels
for a fixed genuine nonzero \(E\) after factoring it. The
integer square pitch \(|B|/\rho\) from
\(s^2\equiv t^2+E\bmod B\) combines with the independent
native \(q\)-row. The decisive additional relation is
\(\rho^2\mid4b^2+E\); for the fixed center-remainder channels
use \(4b^2+C\) instead. The same-sign real height near
\(s^2=E+O(M|B|)\) pays all sizes of \(E\), and the real
magnitude window \(0<|E|\le KPQ\) has folded fourth cost
\(M^\eta K n^4/P\), negligible if
\(\log_n K+4a+4\beta<2\delta\). Exact first digits on
\(E/\ell,w/\ell\) obey one genuine linear equation at
each \(\ell=p,q\); only the p-row digit is free at the
original bank, and the large two-square joint residual has
no automatic short digit menu. Do not treat it as an absolute
bound on the signed Fourier integrand.

**Depth two.** At fixed actual regular \(q\), two different
columns \(b_1,b_2\) and fixed real starts \(v_1,v_2\) give
\(P_j(a)=4q^4a^3+12q^2v_j a^2+12v_j^2a-K_j\). Independent
squareclasses make the true center-sum sextic absolutely
irreducible, with pure \(a^6,Y^4\) and the stated
anisotropic cap. A genuine quadratic shear gives smaller
short-window bounds with long columns. A reducible polynomial
forces an integral \(r\) with
\(4(r^3-v^3)=q^2K_b\); nonzero true level pins \((r,v)\)
divisorially and the split square part of the actual
\((u-r)(u^2+ur+r^2)\) yields a nonzero fixed binary norm.
The entire such sector costs \(M^\eta n^2 M/Q^2\), and on
the survivor distinct fixed columns give pairwise coprime
polynomials. For arbitrarily many fixed columns the genuine
projected polynomial is high degree; multiple common columns
require exactly the proved high codegree-to-degree ratio. Do not
charge freely supplied real starts or all local square tests
as independent. Try weighted aggregation that exploits those
removed polynomials and true endpoints, not another split
congruence test.

**Actual even-t degree-nine.** In the canonical quotient
\(u=A_0\theta+B_0\theta^2\) at the smooth \(s=0,z=\theta\)
point, with \(\theta^3=L\); the inverse cubic-field trace
formula automatically gives all low-degree section coefficients.
The true genus-one condition on \(V^2W\) is the separate
input. For \(B_0=\ell=0\) the explicit double-root shape
at each fixed score lies on a genus-two twist; over the
algebraic closure there is a full immersed varying-contact
family, so no automatic geometric finite contact menu.
On the nonflat sector \(d[D_V-H]\) equals the log
contraction times the coefficient \([u^2](W^{-1}\bmod V)\).
This gives a subpower rational chart cap per score, not a
subpower integer-point bound. If that coefficient is zero,
the particular real reciprocal has degree at most one;
try this exact quotient identity or divisor class when useful.
A low normalized coefficient-height condition eliminates all
genuine regular square matches including opposite profiles:
the degree-nine rational projective parameter height is
below the \(q^2\) determinant threshold and every relevant
regular residue has a unit derivative by the true immersion.
Remaining high charts, genuine shears and generic shared
geometry are not assumed. Prioritize the independent generic
depth-one and depth-two means alongside these special cuts.


## Follow-on: general columns, effective pitches and diagonal contact lines

**State:** Original unrestricted scalar eighth, generic true
depth-one signed mean and weighted depth-two lengths remain
OPEN. Equal-resultant all densities and the many explicitly
marked sectors stay closed.

**Native depth-two:** For (fixed or polynomial-height) integral
\(k\), the true column polynomial acquires \(4ka\) and
\(K_b=4C+q^4b^3+4kb\). Rational root \(r\) is integral by
monicity/denominator; exact \(f(r)-f(v)=q^2K_b/4\) pins
\((r,v)\) from \(z\)-pair, \(q,b\) when \(K_b\ne0\).
The gcd governs the prime support via \(3r^2+k\), but
the exact norm level is \(-3r^2-4k\), so keep the two
different singular sets. In either singular set choosing
the actual \(v\) attaches \(q\) by its nonzero score and
recovers \(D\) after \(b\); one true simple \(q^2\) branch
and its squareclass give only \(O(1+\sqrt{M/Q^2})\) actual
\(u\) possibilities even in a shifted interval. Both exact
critical fixtures have six distinct roots and three genuine
square contacts at derivative-separated rows. All rationally
reducible columns, \(K_b=0\), and participating repeated
\(K_b\) columns cost \(M^\eta n^2(1+M/Q^2)\), below
the original depth-two extraction. The resulting disjoint
irreducible polynomial roots make multiquadratic projections
work regardless of sign or \(k\); no moving starts menu
is forced.

**Native depth-one:** In the large actual effective pitch sector
write \(B=m\rho^2\) with short \(|m|\le K\) and \(\rho\mid s\).
The negative graph at a fixed m has divisor-size codegree
by the nonzero difference of squares. The positive counterpart
enforces \(s\ne0,w=A-B\ne0\), so \(\rho\) attaches to the
actual positive gap and both true \(p,q\) attach to the
nonzero closure once \(m\) is given. This yields the global
positive bank population \(M^\eta K n^2\) and the real
second-moment majorant \(S\) in STATUS. The output is
\(\sqrt{S\mathcal E_4}\) relative to the excessive fourth
record. Separately, exact true Cauchy on one own \(p\)
digit matches both actual closure and diagonal defect
modulo \(p^2q\) at one \(P\) factor, even after paying
crossed root repetitions; higher-digit equality is not
automatic. Work now on generic small pitch / large moving
defect and the remaining exact opposite-square pair mean.

**Genuine even-t degree nine:** The rational normalization
coordinates \(u,y=t/V(u)\) both have one denominator
lattice per chart, the second by \(y^2=W(u)\).
Fixed scaling gives a genuine integral Weierstrass model
and makes controlled 2-division sufficient via the
documented rank/integral-point estimates. On the actual
diagonal cubic \(D_0\), \(\operatorname{div}(t^2|_{D_0})\)
is \(2D_V+D_W\) (on the plane quotient, subtract the
common \(s=0\) intersection). If \(D_V\sim H\) then
both degree-three divisors are true line cuts; their
highest terms force a shared coordinate direction.
For \(z=c,z=d\) one obtains \((1+3\kappa S)V^2 W
=-4\kappa(Z-c)^2(Z-d)\). An irreducible \(W\) divides
\(Z-d\), forces \(c\ne d\), and leaves one rational
simple root and one double root of \(1+3\kappa S\).
The original trace coefficients then give the fixed
Mordell code \([8(a-b)]^2=(4\nu)^3+4\) and a globally
subpower set of actual score cubeclasses. Thus this
entire z-parallel branch reaches the absolute sixth
scale. The s-parallel cyclic and noncollinear high-height
sectors are not covered. A uniform genus-two twist
shape bound, even if proved, would count charts per
score and not by itself bound per-chart points.


## Follow-on: cyclic shape spacing and native diagonal-center norms

**State:** Original unrestricted scalar eighth, generic true
depth-one signed mean and generic weighted depth-two branches
remain OPEN. Recent curve and score cuts are genuinely proved
for only their respective marked sectors.

**Cyclic shape proofs.** In the actual \(B=\ell=0\) even-t
branch, write the unique double shape parameter \(a=m/d\),
\(D=m^2+4md+6d^2\), \(N=m+d\), \(c=1/A\), and
\(\mu=m(2d-m)/(4D)\), \(\Lambda=-N^2D/(3m(m+2d)d^2)\).
True coordinates satisfy \(s=4\Lambda c(u^3-\mu),\ z=u(s+c)\),
and \(t^2=-(s-ca)^2(s-cb)/(3\Lambda c)\).
The \(D,N\) factors give one actual progression of pitch
\(B\gg(DN^2)^{1/3}\); the diameter divided by this pitch
is \(O(M/H_a^{4/3})\), even near \(a=-1\) and across
opposite real profiles. Regular \(q\mid D\) is impossible,
and at \(q\mid N\) the exact rescaled unit cubic in
\((s+c)/q^{2v_q(N)/3}\) gives the extra \(q^2\) Hensel
pitch. Thus the high shape sector is fully paid (up to
source-attached bounded prime mates). Outside shape primes
one can include the extra \(c\)-support pitch from actual
degree-nine integrality. In the low sector one fixed
denominator \(E\) makes the range \(E|u-u'|\) at most
\(O(M^{2/9}H_a^{38/27})\). The true rational parameter
\(z/(s+c)\) lifts modulo regular \(q^2\) in that size
range; this excludes distinct mates with margin, even
when the true scale is not small. At critical q, the
proved thresholds leave roughly \(M^{15/76}\) to
\(M^{3/8}\) in a plain cutoff (use the extra actual c
pitch when present). Try coupling the archimedean s
diameter from the actual singular cubic with the
valuation tradeoff between s and u at the individual shape
primes; do not silently assume the extra pitch on
primes that also divide a shape denominator.

**Uniform shape vs true points.** Exact \(LA^3=J(a)\)
gives the marked shape curve of genus two, not the
selected native genus-one curve. Over a fixed number
field the cyclic twist acts trivially on the kernel
of the isogeny \(1-\tau\), and the good scheme is étale
away from finitely many base primes and divisors of L.
This gives rank \(O(1+\omega(L))\); the established Uniform
Mordell--Lang bound then counts subpower many shapes
at each L. Across exact scores and on the selected
native curves, no generic bound follows. At arbitrary
polynomial chart height, chart-good primes with different
parameters mod q do attach via a true nonzero source
resultant. Per such prime ordinary Hensel plus the
width of each honest integrality profile gives subpower
partners, even across profiles. The same parameter mod
\(q^2\) with opposite profiles is the real residual.

**Native depth-one.** Put \(N=3(As^2-Bt^2)\) for
the real diagonal sums \(A,B\) and diagonal gaps \(s,t\).
Homogeneous \(N=0\) comes from an exact rational square
ratio and is globally \(M^\eta n^2\). For fixed
genuine \(D\ne0\), \(\gcd(A,B)\mid 4D\), with known
pitch among primitive nonidentical center ratios.
After each supplied ratio the true nonzero binary
norm is divisor-thin. Extremely large center gcd and
small genuine N windows meet the original folded
benchmark with the stated margins. Generic small
effective squares/center gcd and moving phase remain
open; don't mistake the marked positive count for an
absolute signed estimate.


**Two independent native inverse additions.** For any sorted or
unsorted marked opposite-side pair in a true depth-two hexagon,
expose two real anchors, its short true window in a known square
row, and one more real anchor, then use the nonzero binary score.
The total is \(M^\eta n^3(P+L/Q^2)\), which removes all nine short
opposite gaps. If true ordinary defect H is additionally in a
supplied J-menu, use only three actual anchors and the remaining
signed triple product for \(M^\eta n^2 P Q J(1+L/Q^2)\).
For crossed sorted extrema the exact secants express H as a
positive linear combination of the true two opposite gaps.
On a macroscopic span this pays noninterlacing on a much wider
real H window, but not all H. The CDW recurrence on planar sums
does not transfer automatically to the scalar version; a true
rotated marked witness shows pointwise failure, not a counterexample
to the target estimate.

The original upper by two true exposed square contacts also
makes \(\sum_q W_q^2\) large retaining true occupancy m, rather
than replacing one row factor by n. Dyadic \(R N^2 m^2\ge
n^{3+\varepsilon-o(1)}\), then nearby-prime overlaps and a second
convexity over **actual** secondary cells count
\(\gg R'^2N^3m/n^2\) bridges. Short derivative relations are
excluded at the original weighted size by exact nonzero divisor
attachment over each known secondary bridge. This forces fixed
q, fixed two distinct q^2 cells and one fixed actual root with
many distinct secondary s labels and actual shifts. Each such
s gives an honest translation between the fixed q rows and
each shift is unique to its s. The projection so far uses a
true ordinary upper and does not transfer all six original
scalar roots. An independent weighted PSD comparison might
force **one** extra shortcut in an actual native hexagon under
a stated near-saturation condition; verify its diagonal/trace
cost before using it as a theorem.


## Follow-on: complete cyclic degree-nine square-contact closure

**State:** The original unrestricted scalar eighth and both of
its generic native signed means remain OPEN. The full actual
shared regular square-contact pure cyclic degree-nine branch
and thus both line directions in the diagonal contact-class
case are now genuinely closed.

**The decisive cross-width.** On \(s=\sigma(u^3-\mu)\),
\(z=u(s+c)\), \(t^2=-(s-ca)^2(s-cb)/(3\Lambda c)\),
one and the same arithmetic pitch \(B\) for the actual
\(s\)'s satisfies \(B\gg(D N^2)^{1/3}\) and the true
common rational parameter denominator \(E\) satisfies
\(E\ll B^{2/3}D^{1/9}|N|^{2/9}\). At primes of D retain
the exact min of the centre valuation and the t^2 pitch;
at primes of N use the fixed centre, not zero. At other
primes choose the actual λc valuation when positive; this
simultaneously bounds the rational parameter denominator.
The entire archimedean diameters obey
\(W_s/B\ll M/H_a^{4/3}\) and
\(W_s^{2/3} W_u D^{1/9}|N|^{2/9}\ll M^{2/3}H_a^{4/9}\),
including a near -1, the other limiting shapes and all
scales c. Use actual t^2 distance-to-root width, not
a common-profile approximation.

In a genuine regular match with \(q\nmid N\), q dividing D
is impossible; the remaining bad shape primes still give
\(q\nmid B E\) and the true ratio \(u=z/(s+c)\) lifts
modulo \(q^2\) even when c has negative valuation.
For two compatible distinct points put
\(s'-s=Bq^2 k,\ E(u'-u)=q^2 j\), both nonzero. Retaining
\(|k|\) in the real width yields
\(|j|\ll (M/q^4)|k|^{-2/3}\).
This is impossible off the comparable critical band when
\(Q/M^{1/4}\) is large. Otherwise j,k are bounded; the
actual cubic difference divided by q^2 is a nonzero quadratic
in q^2 per fixed source and (j,k). Therefore no entire prime
band is charged. If \(q\mid N\), native t Hensel gives at
most three rescaled s-classes, and comparing any two partners
inside a single such class gives the same Bq^2 and Eq^2
congruences. These bad primes attach to polynomial-height N.
The quantitative smaller-band factor \((1+M/Q^4)^{3/2}\)
follows by counting all (j,k) from the displayed inequality.

**Residual.** For pure totally shared even-t degree nine,
the collinear diagonal-contact class \(D_V\sim H\) needs
no more native-square work: z-parallel was paid globally,
and s-parallel reduces to this full cyclic theorem. Do not
invoke it for charts with no regular q^2 match, noncollinear
contacts, or nontrivially sheared charts. For main proof
prioritize the genuinely generic depth-two weighted
scalar overlap, and depth-one actual q concentration/
four-distinct signed mean. No inference of a common curve
or a second true square matching is licensed.


## Follow-on: genuine weighted bridge and scalar prime specialization

**State:** Original scalar eighth and unrestricted signed and
weighted native aggregate branches remain OPEN. New absolute
and genuine weighted results have separate scopes.

**Weighted actual nearby-square scalar witness.** At each
chosen true native s and own p, the full Hermitian nonzero
contact matrix G by real p-rows need not itself be PSD.
Its square, transposed for the closure and conjugated by
actual root phases, gives a positive completion kernel on
the actual s^2 cells after integration. The positive
coefficient of a source hexagon is at least one, with no
zero s-chord. Dyadicizing real source per-endpoint witness
degrees removes the artificial near-saturation assumption:
\(R N_\pm d_\pm\ll\mathcal H_0\) and true source trimming
gives \(L_\pm\asymp H/(n d_\pm)\) witnesses in q-pools.
On real vertices use \(1/\sqrt{t(x)}\) overlap weights and
balance the two actual pool sizes before charging the
diagonal. The trace and repeated root losses are genuinely
smaller in the stated small-exponent ranges. Distinct
regular s derivatives are recovered by actual Taylor in a
single s^2 cell (which has exact ordinary sum at scalar
equality) and the light derivative rows. The endpoints in
the second q^2 pools themselves have power-many original
actual q^2 mates, not just ambient nearby roots. The actual
new output has one secondary bridge, with no claim of
an independent second full matching. Next seek more
secondary contacts in the *same* scalar tuple; do not
replace p cyclic positivity by arbitrary kernel products.

**Scalar Fourier.** At a true nonzero h the score frequencies
lie in hZ. An exact de la Vallée Poussin cutoff at physical
score height removes high modes and keeps actual scores,
and the zero coefficient is dropped from every band.
Divisor-size L2 overlap and an O(K) L-infinity operator
bound give \(\|\sum G_h\|_3^3\ll M^\eta K\sum\|G_h\|_3^3\).
Fixed h is genuinely quadratic and has the binary
sum-of-squares L4 norm. Joint positivity and Hölder across
q plus the two low-popularity edge exposures yield
\(\mathcal H_2\ll M^\eta Q^{1/5}L^{6/5}E_\square^{4/5}\),
\(L=1+M/Q^2\), not a generic high ordinary-energy upper.
For independent native depth-one fourth banks, the exact
positive cross-q squared-score frequency is supported
on multiples of q, so divisor overlap parses after
separating its true zero coefficient. The cubic/singleton
alias error now has an absolute L1 bound by grid
Cauchy and the genuine (2) and (4) moments; the
remaining signed four-distinct mass thus admits one
maximizing actual joint-minor q per phase. Uniform
adaptive finite shift or dense nearby-prime propagation
is not asserted. A bound on that exhausting selected
bank remains the actual analytic task.

**Flat genuine contact.** Constant \(W^{-1}\bmod V\)
makes the degree-nine t^2 polynomial a cubic in one
monic cubic. If exactly one cubic-field coordinate
is nonzero, the exact top coefficient test leaves
only the already-paid cyclic chart. If both are
nonzero, normalize \(H=B_0^3L/A_0^3\), the true score
cubeclass. The degree-five residual pins one model
coefficient; the two exact K-resultants in the remaining
l, with their forced l powers removed, have nonzero
resultant at H=2 modulo 101. Thus a fixed nonzero
polynomial forces H into finitely many rational
values over ALL scores. Binary cubeclass completion
pays it absolutely, with or without a shared/native
square mark in the noncyclic branch. Nonconstant affine
reciprocal requires a separate proof. Also if the true
diagonal class is rational torsion, the only nontrivial
possibility at noncube score is cubeclass 4 (j=0
diagonal Jacobian, reduction primes and the exact
3-division polynomial); this score class is already
harmless, all other torsion classes are zero and use
the two closed line directions.


## Follow-on: true own-pair overlap, fourth cuts and affine reciprocals

**State:** The unrestricted scalar eighth bound and unrestricted fixed
score fibre are OPEN. No generic depth-one signed or depth-two weighted
mean has been promoted to a theorem.

**Actual weighted sixth witness.** The block kernel uses state
\(X=(p;x,u)\), state score \(f(x)-f(u)\), the target actual native
square cell of \(x\), and the p-indexed residual contact family of
\(u\). It is a genuine Gram of these real families with nonnegative
integer entries. Drop the entire actual x=y block, whose row sums
are divisor-thin times the genuine light cap (fix one actual
completion then the remaining binary nonzero score). Weighted
source occupancy thresholds now use at most \(M^\eta n^2\) actual
own-pair labels, not independent p aliases. Distinct roots survive
diagonal and repeated-root estimates. Two states co-occur at the
same distinct nearby q, each in original genuine q-square witnesses;
both endpoints of both states are real. A small completion
tag can synchronize the row of the still-free true q-square mate
with the s-side completion. Next seek a true synchronized **exact**
centered score or a shared real completion without a new diagonal
loss. Two different original witnesses are not one original
witness; the other two s-derivatives are not necessarily distinct.

**Fourth reduced obstacles.** At fixed genuine folded score D,
the large true square divisor imposes the cubic congruence on the
actual other center; keep the independent q pitch because q does
not divide the negative center. Splitting the support of the
nonzero discriminant gives only subpower bad parts via a product
height cutoff. At fixed nonzero cubic parameter k, one of three
p-adic distances is always bounded at the bad primes, improving
the worst local pitch from the one-third to the one-half fraction
of the modulus exponent; for arbitrary k retain the former.
The real fixed centers use the nonzero binary norm and the
raw mass attaches both native primes to the true nonzero center
difference. No arbitrary high square divisor is forced.
For local popular lengths, two distinct starts attach p and their
true nonzero score attaches q, giving \(E_{\ge R}/R^2\) rather
than paying the coincident-start own band; the L4 projection is
against actual divisibility and the error survives absolute
aggregate L1 on adaptive masks. A supplied actual arithmetic
score progression with arbitrary pitch can be pruned by matching
the real preimage diameter to the congruence lanes. No efficient
inverse to such programs at the weak relative energy is supplied.
The isolated-prime fixture rigorously rules out fixed-phase
propagation under the light caps alone, but only pointwise.
The core remains a global exact signed integral after the low-R,
small-rho and no-supplied-carrier restrictions.

**Flat affine reciprocal.** After setting the nonzero leading
difference parameter d to 1, the true degree-nine factorization
has the form \(J^3-3Q^2J+2Q^3\) with J monic cubic and Q monic
quadratic. The pure axes both have finite actual cubeclasses
under exact elimination, including denominator degeneracies.
The mixed unsheared branch has the field relation
\(a^2 k^2+abh+kb^2=0\), and genuine class \(H=k(a/b)^2\).
Exact coefficient and resultant identities give finite k,q in
the generic and denominator-zero cases and exclude k=1; even a
remaining free affine parameter that identically satisfies the
field relation must keep b constant. Hence the true H menu is
finite and binary cubeclass completion pays it. The genuinely
sheared both-coordinate locus still requires elimination or a
different structural proof. The separate nonflat positive-rank
and chart-bad regular-prime questions remain.


## Follow-on: saturated square witnesses, true folded codes and affine degeneracies

**State:** The unrestricted scalar eighth and generic fixed scalar
four-root fibre remain OPEN. The proofs below pay specific true
subfamilies, not the arbitrary dispersed charged frontier.

**Real short-prime witness upgrade.** Independently select the two
source degree bins, then really peel both role degrees in the
multigraph of actual tagged states at each native prime. Each role
costs at most a quarter of the retained edge count because the
old bin has at most the initial mass divided by its old lower
degree. Only after this select a pair of population bins and one
close prime interval. The saturated local \(H\asymp RN_iD_i\)
and real \(R\ll Q/n^\lambda\) remove the extra \(n^{2\lambda}\)
and \(n^{3\lambda}\) losses in the zero-block and replica
bounds; the membership exponent alone pays \(\lambda\).
One can choose a common true prime residue modulo a supplied
small fixed \(B\) simultaneously and preserve actual quotient
gap residue and real location bins through legitimate
completion tags. No exact normalized values are inferred.
The whole-ordinary-defect deletion uses the signed triple
identity at each fixed state and its actual mate, giving
row norm \(M^\eta\mu\) per excluded integer, including
zero. Hence the resulting true scalar-zero hexagon can have
nonzero whole ordinary defect, while two actual own pairs
remain current at the same nearby secondary prime. It
cannot already have the complete second square matching by
the product of the two square primes. A genuinely supplied
orientation-reversed common edge has absolute \(M^\eta n^2 R^2\)
upper in a real \(R\)-label window by both actual lengths from CRT
and a binary norm; this is at the original sixth scale, not
a stronger positive common-edge extraction. Fully equal
normalized two-owner lengths and joint score are divisor-thin,
while exact individual normalized score tags cannot act as
a small freely repeated label.

**True folded fourth codes.** Pin exact \(D\). Separate
\(L=A^3-B^3=g^3(I-J)(I^2+IJ+J^2)\) after \(g\mid4D\).
The two primitive factors only share 3. Within one genuine
\(m\)-free core of \(L\), the ratio of real size to both native
primes limits \(I-J\) to \(M^\eta[1+(M/(PQ))^{1/m}]\).
The primitive Eisenstein element isolates the other true core;
its trace equation is a uniform nonzero decomposable binary
form with distinct factors, then the actual nonzero folded
center norm fixes the remaining roots. This pays the equal
corrected cubeclass of the two true folds even when \(k\)
varies at polynomial height. Keep uncorrected \(C=L+4kw\)
for the exact sum \(N+C=4D\); do not merge the two uses.
Both centered labels yield precise simultaneous native digits
under the required actual derivative regularity; unequal
large cores are not forced equal. Same actual rational slope
\(Q_\square/w\) from two folds has a different nonzero
difference-of-squares completion, with a true repeated-root
exclusion for its zero norm. Fixed literal nonzero whole
closure differences attach both prime labels before summation;
one global short window also costs little, but the matching
window centred separately at each independent comparison
does not use that bound. The generic signed exact integral
after these genuine deletions is still the analytic task.

**Definite local completion.** Among three signed actual
ordinary gaps two have the same sign. Exposing the other
contact before fixing the remaining lengths always gives a
nonzero definite quadratic norm in the two actual centres,
rather than a homogeneous exception. With common depth e
the true upper is \(M^\eta\min(n^2L^2,nQL^3)\),
\(L=1+M/Q^e\). This pays actual short-length menus and
some extreme large-prime cuts. It does not justify switching
the extraction to a different prime band.

**Mixed affine reciprocal.** The exact selected normalized
unit-shear, unit-field and the two degree-two denominator
loci are now paid by honest resultant certificates. Away
from them set the true \(z=b/a\), so \(h=-k(k+z^2)/z\)
and \(H=k/z^2\). After \(U=K+h\) is fixed by degree five,
degree four is a genuine quadratic in a. Pseudo-remainder
reduces the four lower residuals to linear in a. Each
nonzero leading pivot requires the three coefficient
minors and the one plugged quadratic; a simultaneous
zero pivot requires all constants zero separately.
This is an exact front-end for a finite projection
certificate. A numerical or special-characteristic solve
does not alone prove absence of positive-dimensional
rational families; keep the actual arithmetic
\(K=1/(4d^3)\) and nondegenerate coprime contact cubics.


## Follow-on: integral ramification exclusion and genuine off-class cuts

**State:** Unrestricted scalar eighth and generic nonzero-score fibre
remain OPEN. The new arithmetic exclusion covers every integral
ramified prime in the true mixed affine reciprocal sector.

**Mixed affine, actual p-adic exclusion.** At any p>3 supporting the
true score cubeclass, normalized h,k become positive if the chart is
integral, and the unique specialization is
a=b=k=h=0,l=q=1,K=2. If t=l−1 has minimum valuation m,
early jets force a at depth m and b,k,h at least 2m. Use the
unit top Jacobian in (a,q−1,K−2), write b=t²B,k=t²C,h=t²H0,
and the lower coefficients force H0=tD0. Then the first
nonzero jets of f2,f1 pin C,D0, while f0 and the real field
relation give two explicit quadratic residue equations in B.
Their resultant leaves only p=19,73,2251; at every surviving
pair B,C are units and v_p(k(a/b)^2)=0, a contradiction.
For all other minimum directions solve the same top system
exactly along the nuisance b=l−1=a=0, q−1=k, K−2=−h−3k+3k².
The two transverse linear terms of every lower residual vanish
identically as rational functions of h,k. Hence the residuals
really lie in (b,l−1)²; the local argument is not weakened by
a pure h,k error at lower valuation. The retained low normal
terms 9b²/4,3(l−1)²(h−3k),9(l−1)²h give exact delayed
valuations and exclude all integral ramified primes >3.
The score classes supported at 2,3 are therefore paid absolutely.
For the remaining arbitrary-height denominator primes, the
weighted rescale excludes fractional minima, and every negative
integer scale has a repeated leading cubic. At primes where 2
is a noncube even its leading double+simple profile is excluded.
This is not yet a denominator support bound for all actual charts.
Next test negative integer leading repeated-root geometry and
try an exact rational projection certificate for the generic
ratio system; do not turn finite-field experiments into a proof.

**Actual glue back to eight roots.** Two real source hexagons
sharing an actual directed nonzero own pair at distinct nearby
square primes can be subtracted on their true equality, leaving
eight actual roots. Coarse true normalized mate length bins
give two simultaneously short opposite gaps. Drop same native
label and reused nonanchor vertices using the true native degree
and one-other-root caps before Cauchy. Recover both prime marks
from remaining real native edges and both erased roots from the
square moduli (the nonzero exact half-score also recovers them
up to divisor count). The lower is \(M^{-\eta}H^2/(n^2J)\).
Its power is about \(n^{4+2\varepsilon-2\lambda-\jmath}\), not
a full fifth-scale contradiction. A nonzero normalized mate
determinant further excludes nearly parallel representations
within the stated budget. Seek an upper respecting the erased
shared score and both independent true native labels, not a
bound for arbitrary short eight-root collisions.

**Real off-class fourth geometry.** At each exact D, each of two
nonproportional real affine functions of the uncorrected center
label has at most a fixed-polynomial-height common conductor.
The supplied rational powerclass of a mixed product with active
exponents pins each core up to divisor-size choices, then the
two terms have a genuine nonzero binomial equation, giving
\(M^\eta\) true folded completions. A separate native-lattice
cut handles large common conductors even for different individual
corrected classes; dispersal over private core support is real
but not a contradiction. With t supplied true projective affine
factors, Kummer independence from disjoint simple zeros and a
monic projective auxiliary coordinate yield the coefficient-
uniform Heath--Brown rectangular curve bound, with the genuine
native lattice shrinking the two relevant coordinate boxes.
This lowers an individual admissible class fibre to
\(M^\eta[1+(M/(PQ))^{2/m^{t+1}}]\). No general low menu is
produced. Arbitrary two pinned chord witnesses can choose a
quadratic or certain actual anchored cubic residual model for
a third; the known p,q pitch and h-divisor, with a true
definite-norm resonance, pay a genuine supplied narrow interval.
Nonlinear square-level stripes and paired product-slope graph
cuts keep the other exact companion scores. The actual differing-
class and non-small-marker signed fourth aggregate remains
the main analytic task.


## Follow-on: complete affine flat cut and a same-native fourth surplus

**State:** Original unrestricted scalar eighth and generic nonzero-score
four-root fibre remain OPEN. Entire genuine affine reciprocal mixed
sector now has a proven finite score class menu, not a modular example
or an isolated scale cut.

**Complete pure even-t degree-nine flat closure.** The exact chart
identity is \(RP=Z^3+KR^3-C\), \(P=V^2W\), \(C\) representing the true
nonzero cubeclass. At positive unequal depths of C,K in a residue disk
where R is a unit, the exact analytic branches of
\((C/R^3-K)^{1/3}\) are three disjoint Hensel/binomial functions,
with pairwise value separation of depth t. Weierstrass preparation
pins exactly m roots of \(Z/R-H_j\) per branch when its residue has
a zero of order m. If m true V roots for m=2 or3 occurred there, one
must lie in each of m distinct branches. True double roots give
\(v((Z/R)')\ge t\); quadratic Taylor excludes m=2, and the cubic
trapezoid identity makes every pair separation exactly t/3 for m=3,
forcing the same nonzero quadratic derivative to vanish at three
distinct reduced points. m=1 is already excluded by branch count.
This proves that an initial negative integer scale with V,W reducing
to B forces B=x^3, hence only the affine quadratic coefficient
label q can attain that weight. The same lemma excludes its strictly
subcritical second scale. These arguments do NOT assume raw d or any
other chart variable integral: after a scale the actual C,K depths
differ by the original valued score minus nine times the weight,
which cannot vanish by score ramification and the allowed
denominators. Positive integral and fractional first scales were
already rigorously ruled out.

At the second h-leading scale the simple cyclic critical orbits
give an invertible pair of transverse critical-value differences
after solving the exact field relation; the special b=0 double
contact has its separate unit-slope Taylor contradiction. The
K-leading scale reduces either to another cyclic critical orbit
or V=x³,W=x³+K. In the latter first choose an adapted h-root scale:
any earlier dominant a or b term would make x^6+u(linear)^3
a square, impossible. There the negative-effective-K true double
derivative comparison has factor three versus one. Its only
suppressed case forces b/h=-3 at the h scale. Then divide the
actual critical values of \(F=P/K=R^2+(1/K)U\) by \(1/K\);
the divided values are integral analytic, and their residue
derivatives at the cyclic base are independent x,x² modes.
The mixed transverse variables are thus zero, a contradiction.
All p>3 ramified primes are ruled out including denominators.
Together with the old axes and constant cut, this pays the
entire flat regular native degree-nine chart. On general nonflat
charts the same local branch lemma supplies strong ramified
leading profiles and exact reciprocal-coefficient depths, but
there is no general shared-integral-point count. Next connect
these profiles to the physical regular prime-square extraction
and genuine local coefficient heights; keep the positive-rank
and dispersed split cases distinct.

**Genuine same-native fourth surplus and signed residual.** A
different gluing pairs two actual source records with same own
pair and same native prime r. Cauchy recovers \(H^2/(n^2QJ)\)
outputs, eight-distinct after real light repeat cuts. All four
real opposite ordinary gaps carry r²; no independent native
prime band is bought. The exact erased binary score, evaluated
on the actual retained half and not from CRT, attaches the
erased roots by divisors. The growth \(n^{2\varepsilon}\)
over the raw fourth diagonal is genuine; ordinary CRT
without the exact score is unsafe, as in the actual p=101
large genuinely square-prime holdout. A supplied particular
native normalized product slope or ordinary ratio can lead
to exact thin completion; nothing forces a short menu.
The actual ambient quadratic envelope over independent
length and center pitches and the nonnegative two-role
weighted refinement provide new phase and conductor inputs,
but all raw centers of this depth-two output do not occupy
one supplied native lane. Neither this norm nor a standard
ordinary square-sieve imposes a global upper at the true
surplus. Seek a genuine paired anchor average, retaining
shared D and both real length/center states, and continue the
general depth-one adaptive signed fourth mean separately.


## Follow-on: all score-ramified native primes and coherent fourth cuts

**Main residual remains OPEN.** The previous complete flat result
is not being repeated. The true mixed nonflat square-contact chart
now has an absolute \(M^\eta n^3\) bound throughout its native
score-ramified sector. The integral chart uses the actual triple
unit requirement to reject saturation via the double-root cubic
elimination, and negative leading profiles use the impossible
negative physical \(z\) valuation; the unsaturated unit derivative
gives a full relative \(p^2\) pitch. The attached primes genuinely
divide the nonzero actual score. In a different nonsplit score-unit
regime an exact tangent-plane form plus a quintic discriminant
removes critical residues after positive local scaling, not all
prime and profile configurations. The natural next steps are to
finish the general fixed-prime pitch comparison using the genuine
integer degree-nine \(t^2\) projection, then address the distinct
same-residue good-prime sums over opposing real/local profiles.
Neither an attached-prime divisor bound nor a per-prime mate cap
pays the generic unattached-prime sum alone.

**Global fourth and genuine depth-two mass.** In the noncritical
fixed cubic, strong Hensel and two simultaneous derivative loss
moduli convert a true translated score conductor into actual
length and center pitches. The pooled fourth cuts coherent
residue couplings but not arbitrary common exact \(D\). Continue
with actual shared anchor/terminal-cofactor graph, retaining both
true completed pairs. The small-area structural cap uses the
active native cells rather than controlling a large geometric
line as one group; no common coordinate system is required for
crossed pieces. Its Sidon example rejects deducing the cover
from an ordinary complete square-cell grid, but is not a cubic
counterexample. Seek a genuinely cubic structural input rather
than assuming short area or one supplied conductor for the
whole input. A verified eight-distinct same-native gluing test
remains available to make the trace constraints checkable.


## Follow-on: entire pure even degree-nine shared square-contact chart closed

**Main residual remains OPEN; pure even chart is settled in its
true shared regular square-contact extraction.** Use one fixed
integer parameter \(r=Du\) and its degree-nine integer observable
\(t^2\). When the parameter points agree modulo the good native
prime squared, their opposite local and real profiles are not
independent. At each place the two disjoint root neighborhoods
share at most nine roots, so the product of the two endpoint
gains is at least the square of the separation gain. The product
formula gives at least one endpoint a single integer progression
in an interval of relative diameter \(O(M^{4/9}/p^2)\).
All profile choices are enumerated with subpower many labels
from the leading denominator and real dyadic scale; the
exceptional parameter list is independent of the marked \(p\).
Orientation by the other true triple, its finite curve list and
nonzero actual gap divisibility give the absolute sixth bound.
Good different residues attach by their actual resultant.
High positive amplitude bad primes use the exact split-root
ratio subtraction \((z-\rho_i)/s\), lowering the relevant
congruence polynomial to degree three before a pitch comparison.
All negative and low amplitudes, and the pure field axes, have
the stated fixed-prime bound, so attached primes no longer leave
a gap. The known fixed-class norm count covers cube score.

**Successors, not assumptions.** Genuinely nonzero shear leaves
the even rational \((s,z)\) quotient; find an actual bounded
integer polynomial observable of sufficient degree or an
adelic replacement on the elliptic normalization, without using
the conjugate \(t\)-value as if it were already an actual bounded
root. Separately pursue the regular nonshared curves and the
true signed fourth and terminal-anchor estimates, using the
exact common \(D\), not residue pairing inferred from it.
No theorem for arbitrary sparse \(A\), arbitrary fixed nonzero
defect fibers, or unrestricted scalar eighth count is claimed.


## Follow-on: genuine shear under height control and exact fixed-terminal rigidity

The **main residual is still open**; the recent pure even-\(t\)
degree-nine shared chart theorem remains settled. On a truly
sheared degree-nine complete intersection, intersect its
degree-\(m\) physical polynomial image with the even subspace
of \(\mathcal L(9mO)\). At \(m=32\) there is a genuine
integer observation of Weierstrass \(x\)-degree at least 135.
Use a low-normalized-height model to pay both its coefficients
and a rational inverse denominator. The two-endpoint product
formula and true local lifts then give the absolute shared
sixth cut in this low-height range. The arbitrary-height shear
must not be reduced formally by substituting an uncontrolled
conjugate root; future work needs a height-free observable or
an actual adelic lattice replacement on the normalization.

The same-native source now forces many exact binary-score
triples \(D,D+V_1,D+V_2\) per two actual fixed terminal chords,
while small cofactor, actual native determinant, and specified
third-digit lanes have exact completion budgets. In pure cubes
all rational affine lines through a surviving fixed-terminal
point are excluded by the genuine weighted slope moments and
a second Hankel identity. In a distinct chart cut, four
observed third-digit lanes leave a dense affine lattice of rank
three only if its low determinant forces opposite terminal
coefficients; the exact scalar then makes a real terminal
gap divide a nonidentically-zero polynomial. These are genuine
structure and completion results, not a classification of all
unmarked fixed-terminal fibres. Continue the untagged direction
and exact signed fourth mean; a large independent conductor
controls coherently matched score classes, and the explicit
true counterexamples prevent silently imposing such coupling.
A longer rainbow extraction gives real exact records with
recoverable erased roots, but no sufficient global upper yet.


## Follow-on: arbitrary-height fixed primes, sextic obstruction, and weighted true books

The complete pure even chart remains closed, and the **main scalar
residual remains OPEN**. On genuinely sheared degree-nine shared
curves the physical Weierstrass remainder modulo \(p\) is kept to
degree at most three in one coordinate when the score is a unit;
one exact quartic jet certificate gives the crucial local
multiplicity at most four. The simple ramified score permits a
weighted conic/osculation substitute at \(v_p(L)=1\). For score
depth at least three, use Zhao's cubic-modulus large sieve and the
actual low-modulus partner box. The free-prime confluent determinant
uses many different \(p^2\) labels at one real source but still
requires a quantitative archimedean/p-adic jet cost. Next use
the cone algebra and semistable boundary geometry at true score
depth two, then separately handle the high-height free-prime sum.
Do not re-open already paid flat/even directions.

At exact ternary star level \(K\) the actual binary norm prunes
all bounded prescribed cubeclass menus. The rational normalized
degree-six polynomial identities force \(P_8(A)P_{40}(A)=0\)
over \(\mathbb Q\), but neither homogeneous polynomial has
a primitive projective zero modulo 7; exact Singular ideal
membership and Lean finite projective verifiers both passed.
Thus even the previously unclosed noncyclic rational sextic is
impossible at genuine noncube score; after class \(2\) is also
pruned the minimum possible polynomial degree is nine, not
a claim of existence at degree nine.

On the exact signed side the full fourth lower now consists of
robust two-star books with polynomially many real leaves.
Individual stars are tame and low-digit lanes/actual scores
supply further divisor cuts. Fixed exact \(\Lambda,D\) and a
seventh native difference digit restore true endpoint data even
without knowing terminal lanes. At equal derivatives the
overlap can be absolutely recovered; independently marked
native primes supply a second actual conductor. The general
same-native, different-derivative sector contains the lattice
area floor as well as the common exact score correlation.
A possible next structural handle is the actual short c-gap
support of both books, rather than imposing small conductors
or small ordinary differences from modular similarity alone.
No unrestricted \(M^\eta n^5\) or general fixed-\(\ell\) result
is claimed.


## Follow-on: all score depth and stable boundary menus with rational small centroid nonics

**Main \(M^\eta n^5\) and generic fixed nonzero defect remain OPEN.**
Every score-ramified native depth on the regular genuine shared
large-centroid degree-nine chart is now paid at the critical
count scale, including supercritical native prime bands. For \(v_p(L)=2\), the \(5/12\) angular scaling
gives effective depth \(19/12\) and order at most three unless
the radial term has order four. Contact five forces two separate
nodes on the rational Kummer component in a semistable tree with
one horizontal boundary marking. Contact six forces positive
genus on a separate rational-boundary graph patch, in addition
to the elliptic Fermat component. These rule out the remaining
high-contact cases independent of height and lightness.

The completed stable boundary argument works also at a generic
DVR with good base score. Its intersection-sum sign forces
one boundary place on each nonboundary component whenever a
Fermat component occurs. Restricting the 27 Fermat lines gives
a finite torsion menu, and log-form rigidity upgrades this to
full reduced sections. Under leading drop, the images of actual
integral affine points stabilize to bounded-order torsion;
no denominator-depth comparison is asserted there. Descent through inertia at the marked
origin forces good reduction already over the original field.
Outside the score support, a chart-independent resultant/norm
evaluated at the true first triple attaches all remaining bad
normalization primes. No freely varying good native prime is
thereby attached. The invariant-flow criterion isolates the
coefficient/point denominator overhead and analytic radius,
but an unconditional product-formula inverse-profile theorem
has not been shown. Keep the actual local lift and do not
replace a true physical value by an unchecked conjugate.

For rational polynomial images at noncube score, small
centroid degree nine is impossible in all three sectors:
the cubic trace uses two exact basis coefficients \(A,B\),
then zero shear has a primitive degree-seven resultant with no
root mod 2, cyclic shear contradicts a high coefficient, and
noncyclic shear is a verified exact QQ unit ideal in three
main variables after a trace-ratio normalization at \(s=0\).
The \((6,8,9)\) rational pattern can be studied next from
the two polynomial identities given by the genuine complete
square and the pure score. This explicit exclusion is not a
replacement for the general bounded-degree one-place count.

For the signed book branch, exact Taylor lifting on one or
bounded common-derivative literal native rows recovers the
ordinary sum of three roots at a given shifted real scalar,
then the ternary product pays the fibre, independently of its
true span. The popularity-product cut suppresses books with
two weak new short gaps without assuming the individual
original native edges were unpopular. The remaining arbitrary
same-prime different-derivative overlap may have one private
short gap and one globally popular short gap, or both popular,
and no generic selected common derivative. The next useful
entry is an exact weighted two-sided transfer tracking both
actual short gap banks, not imposing a conjectural common
conductor or deleting the lattice area term.


## Follow-on: positive-genus shape quotients and quantified elliptic tail discs

**Main \(M^\eta n^5\) and general fixed nonzero defect remain OPEN.**
On the normalized pure score fixed surface, the genuine geometric
elliptic family is a curve of image shapes, not parametrizations.
Cubic score rotation has no fixed one-place elliptic image.
When it moves a component, actual rational descent forces the
score cube root into a fixed field. On a preserved component,
an actual score chart descends to a genuine quotient point of
height \(O(\log M)\). Positive genus gives only subpower many
such points over a fixed number field (fixed Mordell--Weil
lattice in genus one, Faltings above); each variable lift
field yields only boundedly many rational Kummer classes.
Use this whole menu before exposing the third true root,
then binary norm and fixed-score partner bounds. The geometric
remaining family is the invariant genus-zero quotient.
Viewing it through the degree-nine plane curve maximally
tangent to the Fermat cubic removes the cyclic lift but does
not determine its genus. A nontrivial fixed field of definition
of a geometric component is itself harmless for variable score.

For leading-coefficient drop, the actual Cartier intersection
at the generic Fermat boundary gives an exact vertical
valuation. Since the boundary map consumes \(3r\) hyperplane
degree, its stable tails have depth at least \(A/6\) for both
\(r=1,2\), without an assumption about a prescribed torsion
lift. The disjoint outward degrees give the matching
two-endpoint mismatch law on the finite elliptic discs.
The normalized smooth complex model similarly has a common
base divisor of degree \(9-3r\); Weierstrass root profiles
cluster the actual bounded physical points. Neither is an
unsupported assertion that a global elliptic formal parameter
has no other poles or that each complex disc controls the
physical affine jets. A clean next mathematical step is a
height comparison in a common minimal invariant scale, or
an independent parameter-cover cut. Large transference solely
from the wrong conjugate norm remains invalid.

At a split fixed-inventory prime with true score a noncube
unit, any actual smooth integral affine point rules out bad
normalization or leading drop. The ordinary stable source
graph has cycle budget at most one, giving a genuine image
fixed by Frobenius squared. A rational degree-\(\le9\)
two-place image over the same flex cannot carry the cubic
rotation, by its plane quotient at the flex. Thus the cubic
twist contradicts actual Frobenius invariance; no small total
support height is inferred.

The exact \(\langle6,8,9\rangle\) pole semigroup and the
affine conductor furnish low-degree normalization inverse
\(G_x/G,G_y/G\). The genuine ambient quartic \(G\,\iota G\)
has \(x\)-degree 18 and its weighted coefficient-height test
is the smallest explicit free-prime observable so far.
Continue controlling this true chart condition or removing
the rational invariant quotient. In parallel, keep the
general signed mixed-derivative mean live; neither a chart
cover of it nor a full proof of the remaining scalar bound
has been obtained.

## Follow-on: all one-place rational charts and geometric evaluation restrictions

The unrestricted eighth bound and generic fixed nondegenerate fibre
are still OPEN. At any degree bound, all rational normalizations
with only one boundary place are now deleted even on genuinely
sheared geometric charts, by the log-contraction finite-menu
theorem. The contraction belongs to \(\Omega^1_{\mathbb P^1}(\infty)\)
and hence vanishes; fixed bounded-degree coefficient spaces have
only finitely many normalized birational points. Cubic rotation
cannot fix any shape. A true rational affine point forces either
one character-compatible cubeclass or membership in one of
finitely many proper shape intersections, each giving at most
one class. The \(O(D^2\,27^D)\) full list is independent of the
actual source record, so the binary norm pays it immediately.
Do not spend another analytic round separating rational even,
sheared, cyclic, and genuinely mixed quotient axes. The exact
linear cyclic elimination is retained as a stronger nonexistence
check on that axis at a noncube score.

Moving one-place elliptic nonics remain possible and essential.
Their contact label varies, with no affine base point, and there
is an unramified affine evaluation sheet along each true
nonboundary divisor. Simple connectivity of the Fermat boundary
complement rules out any geometric Galois subcover; it does not
preclude non-Galois branches containing simultaneous short and
long inertia cycles. Evaluation degree is at least three. The
most specific next cut is to exploit local inertia shapes and
primitivity/private branches across the actual scaled anchor
lines for degrees four and five, then compare their fixed-point
fractions with the anisotropic real point-count threshold.
Keep the degree-three, higher-degree and small-score constraints
separate: unramified sheet existence alone gives none of their
needed general sieve savings.

Stable score-prime descent now gives actual original-field good
normalization at nonflex primitive points, and chart-independent
support and depth witnesses govern true coordinate jets away
from the named boundary sets. Pure residual conic menus cannot
be substituted for arbitrary \(T\)-mixed residuals. Seek a
global weighted depth/real-width estimate complementary to
monodromy; and maintain the separate true source analysis of
mixed derivative/Eisenstein rows. Equal cube-score labels are a
rigorous further cut, not generic equality of row labels.
