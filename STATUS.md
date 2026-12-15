# STATUS

> **Active: logarithmically smooth energy, OPEN.** There is a [proved $X^{1-\eta}$ partial bound and current checkpoint](checkpoints/polylog-friable-energy-bourgain-fixed-power.md); the target $X^{3/4-\delta}$ is open. See [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md). Older labels below are historical.

## PROVED via upstream — unrestricted sparse cubic integral and exact filtered cut, 2026-12-14 UTC

[Short proof](notes/original-cubic-upstream-exact.md)
· [Lean](experiments/cubic_upstream/Exact.lean)
· [source and acceptance records](checkpoints/original-cubic-upstream-exact.md)
· [Actions](https://github.com/Su-long-ai/math/actions/runs/49406341541/job/152069439226).

For every fixed cubic in $\mathbb Z[X]$, every $\epsilon>0$, every
real $M\ge1$ and every positive integer support $A\subseteq[1,M]$,
$T_8(A)\ll_{f,\epsilon}M^\epsilon |A|^5$. This follows from the
earlier accepted scalar triple bound of @canmeng-fu. The pinned
upstream parent already proves this at integer heights $M\ge2$.
All 92 modules rebuilt; both local conclusions and the upstream
inputs passed the axiom check. The public cut's restricted count
is also proved here, but its own upstream ID was inactive with no
separate verdict. No claim of priority or submission.

The older geometric and elementary checkpoints below describe other
routes. Their remaining steps are not hypotheses of this result.

## Sparse cubic cut: one generic fibre, 2026-12-14

[Main argument](notes/original-cubic-lang-global-argument.md)
· [single piece](notes/original-lang-generic-sequence.md)
· [Lean boundary](checkpoints/original-lang-generic-sequence.md).

**Prior upstream coverage.** On 2026-12-13, before the argument recorded
here, @canmeng-fu supplied
[PolynomialTripleCollisions](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/15638e9f764de930ec15a9dc857ec208f84beb09)
and [PolynomialEighthMomentSupport](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/f76345278f2028c348f3374ab0b32317ebcc6a33/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport.lean#L56-L64).
The latter already includes the arbitrary sparse cubic estimate:
the exponent is five in degree three. This is a different public
theorem identifier, not evidence of the administrative status of the
specific cut. Our general-type route is an alternative proof, not a
claim of priority.

The full $T_8\ll_{f,\epsilon} M^\epsilon |A|^5$ is proved on paper
with the cited results. The formal reduction now takes as input only
the exclusion of a single geometric configuration for the explicit
columns $(1,h,h^2)$ at each degree. Failure of a uniform open, without
any height cutoff, constructs such a configuration in Lean. The
nonexistence proof still uses paper algebraic geometry, separate from
the already rebuilt source of weak rational non-density. This is not a
complete machine proof, an upstream acceptance, or ordinary Goldbach.

## Sparse cubic cut: source-backed input, two checked endpoints, 2026-12-14

[Direct count](notes/original-lang-lean-specialization.md)
· [family uniformity](notes/original-lang-family-generic.md)
· [checkpoint](checkpoints/original-lang-specialization.md).

**Paper proof with the cited results:** the full sparse $T_8$ estimate.
Weak rational non-density is now checked from the pinned published
solution sources; the proof from a uniform rational graph open to
$T_8\ll M^\epsilon n^5$ is checked separately. No restriction on
amplitude, density or the lower-order coefficients. Two independent
family arguments supplement the original citation. The intervening
algebraic geometry remains a paper proof; neither an end-to-end Lean
certificate nor upstream acceptance is asserted.

## Sparse cubic cut via weak Lang, 2026-12-14

[Argument](notes/original-cubic-lang-global-argument.md)
· [external inputs](notes/original-lang-interface-audit.md)
· [review](checkpoints/original-cubic-lang-global-argument.md)
· [finite checks](experiments/original_cubic_lang_global_argument.py).

**PROVED:** WBL over $\mathbb Q$ implies
$T_6\ll_{f,\epsilon}M^\epsilon |A|^3$, hence
$T_8\ll_{f,\epsilon}M^\epsilon |A|^5$, including arbitrary lower
terms and sparse inputs. The cited OpenAI Vojta/strong Lang preprint
provides WBL by either of two explicit specializations. The resulting
paper-level conclusion uses that external result and Davidson–Wooley
Proposition 2.1; it is conditional if the external inputs are treated
as provisional. Four independent mathematical reviews of the draft
checked the derivation, not a new proof of all source theorems.
Finite checks are not a Lean verification of the whole chain.
Upstream acceptance is separate.

## Proved at any fixed excess: actual phase alignment and nested common readings

[Proof](notes/original-common-offset-live-row-fans.md)
· [localization and chord test](checkpoints/original-common-offset-live-row-fans.md)
· [finite ledger](experiments/original_common_offset_live_row_fans.py).
With \(T_8=n^{5+\delta+o(1)}, H(d)\ge T_8/n^{o(1)}\) and the
dominant two endpoints of size \(V=n^{1-\tau+o(1)}\), put
\(q\asymp n^{1-2\tau-\sigma},\ 0<4\sigma<\delta\).
On one true offset of the \(q^5\)-grid at least
\(n^{2+\delta-2\tau-5\sigma-o(1)}\) different leading/secondary
addresses have a common lift for fixed generic rows on both
sides. Each level has size at least
\(n^{\delta+2\tau-3\sigma-o(1)}\), with the leading count
improved by \(n^\sigma\) at critical height. True aligned
amplitudes are \(V/q\) up to subpowers; the top-digit
multiplicity is subpower. This is a necessary supply, not a
matching in the two leading digits separately and not an
upper on the scalar moment.

## Proved at any fixed excess: true power combs and live row digits

[Gram and signed aperture](notes/original-true-cubic-carry-apertures.md)
· [joint prime boxes](notes/original-joint-prime-angular-boxes.md)
· [live rows](checkpoints/original-true-cubic-carry-apertures.md)
· [actual regressions](experiments/original_true_cubic_carry_apertures.py).
Assume \(T_8=n^{5+\delta+o(1)}\) on a comparable shell and
\(H(d)\ge T_8/n^{o(1)}\). A positive first-digit fan on the
cube of a sublinear prime is now available at critical height
in every narrow offset interval. More generally simultaneous
small boxes in any fixed list of eligible prime powers carry
both actual large endpoints. Choosing the row prime scale from
the dominant amplitude at critical height gives a matching of
\(n^{\delta/2-o(1)}\) different first and second digits,
with a real cell of width \(q^3/M^2\). No score low-growth
hypothesis; no independent tuning of the lower phases. This
does not prove the unrestricted scalar estimate.

## Proved under minimal joint and full raw growth: the exact second-jet exponent

[Unequal powers](notes/original-unequal-jet-kernels.md)
· [moving subspaces](notes/original-deep-row-balance.md)
· [terminal rows](checkpoints/original-deep-row-balance.md)
· [finite ledgers](experiments/original_deep_row_balance.py).
At critical height and arbitrary fixed product exponent list
with sum \(0<\beta<1\), the true triple inventory divisible
by \(Q^2\) within a typical residue row modulo \(Q\) has
exponent \((6-7\beta)_+\) at every fixed order at least six.
Below \(6/7\) its plane and line bounds reach two-thirds and
one-third of that exponent at any prescribed loss by choosing
a sufficiently fine fixed mesh. At \(6/7\) the raw modular
test has a weighted diagonal estimate through twelve factors.
The mixed projected zero count on \(d\) typical rows under
\(d\) preassigned equations has exponent at most
\(d(4-5\beta)_+\). These conclusions need no upper on scalar
score folds. They do not imply an estimate for arbitrary
mixed rows with a single equation.

## Proved under minimal joint growth: mixed rows and deep true coordinates

[Mixed integer fibres](notes/original-mixed-row-transversality.md)
· [common bases](checkpoints/original-mixed-row-transversality.md)
· [line bound](notes/original-deep-row-lines.md)
· [finite checks](experiments/original_mixed_row_transversality.py).
For \(Q=n^{4/5+o(1)}\), a typical \(d\)-tuple of actual rows
has subpower joint ambiguity at each prescribed rank-\(d\)
total on all fixed folds, \(d=1,2,3\). Assumptions: critical
height, minimal joint growth and second-scale raw growth;
for general fixed CRT lists also low-fold growth of the score.
In the latter setting the deep row charts have genuine
four-slot changes of coordinates on large subcollections and
a fixed unit raw difference occurs on a full-exponent set of
target labels with full-exponent many two-axis readings.
These are not density-one or scalar mixed upper bounds.

## Proved under minimal joint growth: line pruning and the fixed-mesh endpoint

[Line proof](notes/original-sparse-line-pruning.md)
· [simultaneous endpoint](checkpoints/original-sparse-line-pruning.md)
· [finite arithmetic](experiments/original_sparse_line_pruning.py).
At height \(n^{2+o(1)}\) and joint signed folds at most \(n^{6+o(1)}\),
a sufficiently fine fixed chain of prime cuts inherits fourth-scale
growth of every pair \((y^2+a y,y^3+b y)\), up to fixed loss.
With initial raw growth \(n^{2-o(1)}\) this extends to all
two-coordinate quotients. The terminal longer jump at product
exponent \(4/5\) makes each preassigned scalar defect stock
subpower with a fixed chain. A near-sixth score hypothesis is
needed only to put the true normalized scores from all rows
inside one common sixth-scale alphabet. No mixed-row estimate
sufficient for the original moment is claimed.

## Proved: three-coordinate profile at every fixed prime power

[Profile and moving planes](notes/original-three-prime-powers.md)
· [graph lemma](notes/original-dilation-graphs.md)
· [algebraic argument](notes/original-dilation-two-scalars.md)
· [true cubic application](checkpoints/original-three-prime-powers.md)
· [finite checks](experiments/original_three_prime_powers.py).
For polynomial-height low-doubling alphabets in three integer
coordinates, typical fixed prime powers attain
\(\min_V p^{h\dim V}|A/V|\) up to subpower factors, over
rational subspaces including zero and the full space.
For cubic roots with \(|s_0 X|\ge n^{\alpha-o(1)}\),
\(1\le\alpha\le2\), positive high fixed folds give exponent
\(\min(3\lambda,2\lambda+\alpha,\lambda+3,6)\) at any
fixed small loss, or at least
\(\min(\alpha,\lambda)+2\min(2,\lambda)\) at critical height.
The integer zero-fibre and scalar energy conclusions do not follow.

## Proved: the planar prime-power profile and true local joint residues

[Profile](notes/original-planar-prime-powers.md)
· [lifting proof](notes/original-planar-prime-powers-lift.md)
· [application](checkpoints/original-planar-prime-powers.md)
· [finite arithmetic](experiments/original_planar_prime_powers.py).
The typical \(p^h\) image of a polynomial-height planar
low-doubling alphabet has size up to subpower
\(\min(|A|,p^{2h},p^h\min_{V\ {\rm line}}|A/V|)\).
At height \(n^{2+\mu+o(1)}\), \(0\le\mu<1/2\), window
\(T=n^{\tau+o(1)}\), \(0\le\tau\le1-2\mu\), prime exponent
\(\beta\), the resulting genuine raw-zero pair lower exponent
is \(\min(2h\beta,2-\mu-\tau+h\beta,4-\mu-2\tau)\) at fixed
arbitrarily small loss. No scalar low-fold hypothesis or asymptotic
claim from the regression. No proof of the original upper bound.

## Proved: a local two-coordinate kernel and a real double-root count

[Local alphabets](notes/original-real-jet-rows.md)
· [mixed thresholds](checkpoints/original-real-jet-rows.md)
· [finite tests](experiments/original_real_jet_rows.py).
In the minimal joint critical model the two higher readings
at fixed integer raw, prescribed residues modulo \(q^h\),
and real widths \(M^2/T,M^3/T\), cost at most
\(n^{o(1)}\max(1,n^2/(Tq^h))^2\) at a typical prime, \(h=2,3\),
up to \(T=n^{1+o(1)}\). Pricing stationary real roots of the
jet polynomial separately retains the sharp row laws for
\(d=\log_n(qR)\in(2/3,6/7]\),
\(0<\log_n R\le\min(3d-2,2/5)\) at fixed exponents.
Neither a general excess-to-model reduction nor a contradiction
from these necessary row laws is asserted.

## Proved: one common jet inventory and the two critical residue splits

[Jet argument](notes/original-jet-critical-rows.md)
· [saturated rows and thinning](checkpoints/original-jet-critical-rows.md).
Under minimal joint growth in the critical low-fold model, at
\(q=n^{\beta+o(1)}\), \(2/3\le\beta\le6/7\), the actual
rescaled rows carrying almost every root have joint growth
\(m^{6+o(1)}\), \(m=n^{1-\beta+o(1)}\), already at six letters
and at every larger fixed order. The two thresholds \(4/5\)
and \(6/7\) concern exact and modular raw equalities respectively.
The [finite audit](experiments/original_jet_critical_rows.py)
covers the exceptional alias, the two possible row roots, true
integer thinning, Newton recovery, a synthetic tangent box and
a fifth-scale calibration. The sparse Freiman endpoint and the
unrestricted scalar theorem remain open.

## Proved: simultaneous square/cubic projection on a true raw fibre

[Prime profile and its proof](notes/original-vector-projection-profile.md)
· [raw-zero application](checkpoints/original-vector-projection-profile.md).
With height \(n^{2+\mu+o(1)}\), \(0\le\mu<1/2\), at
\(p=n^{\beta+o(1)}\) we obtain lower exponent
\(\min(2\beta,2-\mu+\beta,4-\mu)\) up to arbitrary fixed losses
for the joint pair of residues. The exceptional prime count then
saves a fixed power. This also handles a linear combination selected
after the prime in the full-projection range.
The [exact audit](experiments/original_vector_projection_profile.py)
checks the fibre split, scalar thinning, simultaneous slopes, a
fifth-scale dilation and the carry obstruction to integer lifting.
There is no new upper bound at the original eighth moment.

## Proved: the product of prime counts, and genuine square displacements at two zeros

[All-coordinate translation and zero estimate](notes/original-prime-vector-flag.md)
and [the true cofactor application](checkpoints/original-prime-vector-flag.md).
Conditional on the critical low-fold model, the actual equations
\(\Delta_1=\Delta f=0\) admit \(n^{2-\epsilon-o(1)}\) distinct
nonzero \(\Delta_2\)'s, while all underlying chords in each word
have one common cofactor times primes at the prescribed scale.
The [finite audit](experiments/original_prime_vector_flag.py)
checks a directional flag, exact reflection, fifth-scale dilation,
and the same eight-distinct-root example rescaled at three cofactors.
There is no supplied common shift retaining the alphabet, no
reduction of word length to eight, and no scalar closure.

## Proved: aggregate true prime-table contributions (scalar cut OPEN)

The [summed-table proof](notes/original-summed-prime-translations.md)
uses \(H\sigma^2\) instead of \(H\sigma^3\) up to any
arbitrarily small fixed power, retaining the condition
\(H\ge n^{1+\eta}\sigma^{-3}\). This improves the
[return range](checkpoints/original-summed-prime-translations.md)
to \(0\le\mu<\min(\delta,1/2)\), preserving the stated spacing
hypothesis for coarse readings. [Exact finite checks](experiments/original_summed_prime_translations.py)
cover restoring nonzero multiples of each cofactor and the
alternative positive square-pair comparisons. The unrestricted
scalar target remains open.

## Proved: prime-marked signed growth and an extended height range (scalar cut OPEN)

[Prime translation lemma](notes/original-prime-translation-chords.md):
sample from \(V+B\), not \(V\); every target has one translate per
prime and all such translates use the same saturated host. At
\(M\le n^{2+\mu+o(1)}\), \(0\le\mu<1/2\), the penalty on the
true joint raw-plus-cubic support is now \(2\mu\) at sufficiently
large fixed order. [Hereditary return consequences](checkpoints/original-prime-translation-chords.md)
extend to \(2\mu<\delta\) with the stated coarse mass requirement.
The [finite audit](experiments/original_prime_translation_chords.py)
checks prime matches, interpolation divisibility, parallel rows,
the common-sum exclusion and genuine fifth-scale dilation;
it does not assert the asymptotics numerically.

## Proved under hereditary excess: absolute two- and three-coordinate returns (OPEN scalar cut)

The [new joint bounds](notes/original-excess-joint-returns.md)
beat \(n^{-6}\exp(-P\log n/\log\log n)\) at a sufficiently large
**fixed** order depending on \(P\) on the full moment curve,
provided the hereditary \(n^{5+\delta}\) input has height at
most \(n^{2+\mu}\) for fixed \(\mu<\delta/4\). The coarse
extension requires its stated local mass cap. [Marked octet moments](checkpoints/original-excess-joint-returns.md)
follow at larger order; a mark is not a renormalized event.
[Exact finite audit](experiments/original_excess_joint_returns.py)
includes dilated fifth-scale and common-sum controls. No scalar
upper below exponent six by a fixed power follows here.

## Proved: any two of the original four physical orientations (OPEN scalar cut)

The [opposite pair](notes/original-full-source-double-swap-curves.md)
now joins the adjacent pairs for true arbitrary per-positive-source
bounded-degree correspondences. The bound is
\(\lesssim n^{5/2}\sqrt{T_8}\), with the same
[marked and displacement-preserving version](checkpoints/original-old-mark-actual-curve-graph.md).
The [whole-pencil check](experiments/original_double_swap_jets.py)
has 80 projective certificates over algebraic slopes via a
37-dimensional span, both anti-only identities and positive
eighth-moment samples. These estimate test hits and do not
force them, so they do not settle the scalar upper.

## Proved: source-specific characteristic-zero tests at the same old mark (OPEN scalar cut)

[Calibrated physical crossings](checkpoints/original-old-mark-actual-curve-graph.md)
give \(\sum_{p,i}m_i b_i\lesssim T_8 D^{2/3} K^{-1/3}\) for
degree-\(D\) physical plane curves chosen per true cell,
\(K=T_8/n^5\ge1\). The two full-source jet graphs turn this into
a \(d^{2/3}\sqrt J K^{-1/6}\) relative marked deletion with a
shared target tag from \(J\) options. This is relative to
\(T_8/p\), not the unmarked total. The
[exact ledger](experiments/original_old_mark_curve_graph.py)
checks the physical mark, signed displacement, tag-specific tests
and independent projective aliases. Low-complexity **modular**
support at the same prime is a different claim. An inverse
forcing cheap tests or another global estimate is still needed.

## Proved: arbitrary adjacent correspondence in the positive matching (OPEN scalar cut)

[Full-source adjacent curves](notes/original-full-source-adjacent-curves.md)
admit the graph cap \(M^{o(1)}n^{5/2}\sqrt{T_8}\). Opposite-sign
infinity directions alone cannot carry moving unequal readings;
two same-sign conjugate directions force two equations on a
second source, including a quartic for constant nonzero offset.
The [exact regression](experiments/original_adjacent_source_jet.py)
uses 120 projective certificates across two split examples
and actual positive fifth-scale samples. At a bank of \(m\)
primes a bidegree-\((d,e)\) test per source and prime adds
\(\lesssim T_8\,m^{-1/((d+1)(e+1))}\). This rules out large
full-stock concentration under fixed excess, but still requires
an inverse or pricing of the unsupplied part.

## Proved: variable plane-curve tests in the full positive matching (OPEN scalar cut)

[Full-source graph](notes/original-source-plane-curve-jets.md):
one arbitrary bounded-degree polynomial test on the two actual
polar readings per source costs \(M^{o(1)}n^{5/2}\sqrt{T_8}\),
without a coefficient-height bound. The first or second correction
at two nonreal infinity directions forces two cubic equations
on a second source sharing a real surface. The
[degree-seven rank ledger](experiments/original_source_curve_jet.py)
certifies all 60 ternary systems after a common plane section
and checks nonlinear levels on two genuine fifth-scale alphabets.
The consequent moving-prime estimate excludes concentrated
readings relative to the full excess; a short coverage theorem
or a price for the remaining stock is still absent.

## Proved: head-dependent curves on the two true pencils (OPEN scalar cut)

[Dyad lemma](notes/original-dyad-curve-resultant.md): on a nonzero
fixed true two-chord score, every nonzero bounded-degree polynomial
in the linear and leading cubic readings costs \(M^{o(1)} n\).
The single-chord boundary is separated by a cube obstruction
or radial divisors before the nonzero resultant is used. Hence
[arbitrary curves chosen per mixed head](checkpoints/original-true-adjacent-curve-menu.md)
in the adjacent projective pair cost \(M^{o(1)}n^5\), even when
the two readings differ. At a moving prime we have a determinant
average, not a second saving at one prescribed prime. The
[finite ledger](experiments/original_dyad_curve_resultant.py)
checks radial, zero-resultant and unequal-pencil records, including
268432 eight-distinct words on the positive interval \(1,\ldots,19\).
This is neither a coverage assertion nor the unrestricted bound.

## Proved: fourth-scale coincidence without fixing the common parameter (OPEN scalar cut)

For [one adjacent exchange](checkpoints/original-adjacent-coincidence-fourth-scale.md)
the entire genuine nonendpoint equal-reading branch costs
\(M^{o(1)} n^4\) on internally distinct exchanged pairs, for
all integral cubics. The exceptional discriminant and linear
branches are separately paid. The [gap-polynomial theorem](notes/support-astra63-true-chord-polynomial-affine-fibres.md)
also permits arbitrary real row coefficients by exact feature
compression; a scalar defect depending only on the four gaps need
not be polynomial. [Gap ledger](experiments/astra63_true_chord_polynomial_fibres.py)
and [adjacency ledger](experiments/original_true_adjacent_common.py)
test actual words, including positive-tail examples and two
different degeneracies. Divisor averaging at a **new** prime
does not yield a second saving at the same prime; the unrestricted
eighth moment remains open.

## Proved: full-source true lists of length n at critical height (OPEN scalar cut)

The [positive-recut integer receiver](notes/original-sextic-leading-height.md)
costs \(M^{o(1)}[n^5+Jn^4\min(n,1+(M/n^2)^{1/6})]\) for \(J\)
prescribed vectors per source. [Exceptional quadratic fibres](notes/original-true-vector-sextic.md)
are paid once; a uniform plane-curve leading-form estimate and
a univariate resultant of degree 12 handle the remaining sextics.
A distinct [native marked receiver](checkpoints/original-marked-one-orientation-vector.md)
gives \(W_p\le n^{2+o(1)}\sqrt{J E_p}\) for \(J\) *residue*
vectors per source, \(E_p\) the actual marked inventory,
at typical balanced primes. The latter does not price \(n\)
free modular choices at fifth scale. [Checks](experiments/original_true_vector_curve.py)
include two complete six-point infinity certificates, all 27
line tests, explicit leading resultants and marked lift collisions.
Neither receiver supplies the short lists for unrestricted input.

## Proved: mixed chord rectangles and the true joint cone (OPEN scalar cut)

[Mixed pair labels](notes/original-mixed-chord-rectangle-cone.md) cost
\(n^{5+o(1)}\) for four independent local choices; the common
mixed secant direction [chosen by one or two early roots](checkpoints/original-early-common-secant-directions.md)
saves respectively three quarters or half of a fixed exponent excess
at typical balanced primes. The joint cone uses signed cubes of true
gaps, including cancellation pairs and diagonal chords, and has
energy \(M^{o(1)}n^4\); the same labels mod \(p\) allow the extra
\(T n^{-1+o(1)}\) term, **not** \(T/p^2\). A rational-height
consequence is stated separately. [Finite regression](experiments/original_mixed_chord_rectangle_cone.py)
checks true and modular ledgers, direction sums, both selector
identities, heavy raw residues and repeated scores. The actual
marked inventory can be too small for these estimates.

## Proved: all eight slots in one prime-adaptive separable condition (OPEN scalar cut)

[Uniform plane input](notes/original-uniform-plane-direction-sieve.md):
a nonparallel integer direction gives joint sixth moment
\(M^{o(1)}n^3\) or smaller, uniformly in its coefficients, by Yang's
planar decoupling after curvature normalization. Greedy rational
independence **before** the determinant power preserves the absolute
fifth-scale cost. [Mixed-slot bound](checkpoints/original-full-eight-polynomial-fibres.md):
for a bank of \(m\) primes at or above \(n\), the mean of the
maximum true fibre is
\(\le n^{o(1)}(n^5+n^6/m+T/m^{1/(d-1)})\). A common multiple of
the true equation must be excluded. Individual slot slopes can
vary, and no ratio-maximizing assumption is used. A bounded
marking can be carried by absolute value; the denominator is
the original count, not a signed sum. No distribution theorem
across source-dependent menus is claimed. [Finite regression](experiments/original_full_eight_polynomial_fibres.py)
includes a positive determinant debit and all straight-slot patterns.

## Proved: root-correlation test on arbitrary character families (OPEN scalar cut)

[Covering lemma](notes/original-octet-gram-cover.md):
the positive pair kernel from the true matched eighth moment
has hyperbounded powers after trimming high row sums; trace Jensen
turns large marked Gram averages into independent root Gram
averages. There is also a weighted Markov version. A common slot
can anchor **seven independently retuned** positions; simply testing
a ratio between two varying slots fails for general phases.
[Native consequences](checkpoints/original-retuned-octet-grid.md)
include polynomial tuples at the same prime, a true real linear
compensation at independent grids and a same-prime extension through
the critical-size leading prime power under low fixed-fold score
growth. The mask can contain a common real displacement, not one
changed per tooth. [Checks](experiments/original_retuned_octet_grid.py)
include an exact row budget, numerical tests of the seven-slot
inequality and an exceptional single-prime example. None excludes
an isolated prescribed winner.

## Proved: balanced true-octet return test (scalar cut OPEN)

[Positive square comparison](notes/original-balanced-octet-return-operator.md):
on an indicator extremal alphabet, a walk of \(O_p(s\log(2+s\log n))\)
independent **matched** octets has return at most
\(e^{O_p(s)}\) times that of independent \(s\)-word pairs in any
fixed finitely generated abelian reading group. The same moment upper
holds for bounded markings on entire octets fixed through the average.
The weighted norm extremizer gives a distinct constant-one variant.
[Consequences](checkpoints/original-balanced-winner-tests.md):
at \(T=n^{6-\gamma+o(1)}\) real subpower-high responses have measure
at most \(n^{-2-\gamma+o(1)}\); almost every native grid admits only
subpower many such teeth on every coset, not necessarily zero.
A two-digit calibration explains why cubic congruence to depth two
and bounded binary multiplicities alone do not eliminate an isolated
winner. [Exact regression](experiments/original_balanced_winner_walk.py)
includes genuine cubic octets and an \(n=9,\ T=119369\) dilation.

## Proved: short growing order at a deep scalar modulus (OPEN scalar cut)

[Mixed quadratic menus](checkpoints/original-slow-order-mixed-quadratic-menus.md)
and [quantitative chord recurrence](notes/support-astra63-quantitative-chord-start-variable-projected-amplitude.md):
for \(L=\log n,U=\log L,E=L/U,V=\log U,M\le n^2 e^{BE}\),
an order \(k\le U^{C_0}\) achieves joint raw and cubic return
\(n^{-4}e^{O(E)}\) or smaller. Distinguish this from a fixed-order
start with a small fixed exponent loss; the two handle different
thinnings. For typical mixtures of square grids with product parameter
\(K\le n^4\) this gives projected measure
\(\le n^{-\min(2,4-\log_n K)}e^{-cEV}\) at amplitude
\(e^{-L/U^{C_0+4}}\) with arbitrary linear compensation and bounded
weights. A separate continuum result has no baseline power factor.
For \(K\le n^2\) a common row of disjoint subsets with actual integer
scores separated past a further \(n^2e^{c'EV}\)-modulus is supplied
at a power of log-log order. [Exact checks](experiments/original_slow_grid_return.py)
cover both real digit lifts, coarsenings, shifted returns, repeats
and a true fifth-scale example. No bound at that strength for all
grids, at fixed order or across the whole spectrum is asserted.

## Proved: projected spectrum beats exponent two with retuned lower phases (OPEN scalar cut)

[Below-constant spectrum](checkpoints/original-below-constant-retuned-quadratic-menu.md):
power \(n^{-2-c\alpha}\) at normalized threshold
\(\exp(-(\log n)^{1-\alpha})\), at critical height, with continuous
linear compensation and a typical quadratic grid of size up to
\(n^2\); power \(n^{-c\alpha}\) for unrestricted quadratic compensation.
One fixed-order lower flattening on a subset enjoying inherited
amplitude gives an upper bound for the **final** projected return
of the original selection. The return bridge then controls all
translated chart fibres, with a true square-coordinate lift.
Consequently at length \(\lfloor(\log n)^\rho\rfloor\) the score
collision probability conditional on equal raw sum and equal
square residue on a good grid is at most \(n^{-2-c'\rho}\).
A further scalar congruence of modulus \(D\) and a score window of
width \(2W\) incur only \(D+2W\). [Finite regression](experiments/original_retuned_projection.py)
checks both digit conventions, rotations, displacements and a genuine
exceptional grid. No bound of this strength on all moduli, at fixed
order or for the full scalar moment is asserted.

## Proved: mixed physical/modular vertical separation on disjoint true sets (OPEN scalar cut)

[Mixed bridge](checkpoints/original-mixed-real-modular-disjoint-pte.md):
orders \(t_0\le t\le\log n\), law of maximum atom \(1/n\), critical
height \(M\le n^{2+o(1)}\), spacing \(n^{1-o(1)}\),
\(D\le Q\le n^{1-\eta},\ W\le n^{3-\eta}\). On a genuine equal
raw, common square bin (width \(Q\)), common scalar residue
(modulo \(D\)) pair of words, a repeated letter anywhere or
absolute score difference \(\le W\) costs at most
\(n^{-c\alpha}\) conditionally at order
\(t=\lfloor(\log n)^\alpha\rfloor,\ 0<\alpha\le1\).
There is a stronger-than-prescribed logarithmic gain at sufficiently
large fixed order under the precise height hypothesis in the note.
The true lattice lift sums all translated projected fibres at cost
\(O(D+W)\), not \(O(DW)\). Includes the exact-square version, a
weighted extension and arbitrary additive tags with the product
cost. [Exact finite tests](experiments/original_mixed_pte_disjoint.py)
check both rounding conventions, unequal square sums, nonuniform
laws and genuine fifth-scale controls. The available congruence
depth and the size of a critical scalar kernel still do not meet.

## Proved: fixed-order PTE at quantitative critical height; scalar n⁵ OPEN (2026-12-14)

[Proof and true finite checks](checkpoints/original-return-bridge-bounded-pte.md).
For any fixed \(A,B\), height at most \(n^2\exp(B\log n/\log\log n)\)
and sufficiently large **fixed** \(t\), the probability that two
genuine \(t\)-words have equal third sums conditional on equal
first and second sums is at most \(\exp(-A\log n/\log\log n)\).
Also valid for atom-capped weights and for third sums within
\(W\le n^{3-\eta}\) under a stated local mass hypothesis.
Any fixed positive logarithmic power of the order gives a power
saving at \(M=n^{2+o(1)}\). Input: Schippa v3, Theorem 1.7;
return-conditioned cross-scale packing; full vertical convex
occupancy. This is not a fixed-order power at arbitrary height.

## Proved: critical zero-raw vertical expansion; scalar n⁵ OPEN (2026-12-14)

[Proof and exact controls](checkpoints/original-zero-raw-four-chords.md).
For \(M\ge n^2,\ \sigma=n^2/M,\ n^{1+\eta}\sigma^{-5}\le H\le2M/d\),
let \(G\) be true raw/score chords of raw step \(dj,\ 1\le j\le H\).
The zero-raw slice of \(2G-2G\) has at least \(H\sigma^5 n^{-o(1)}\)
distinct score differences and \(|3G-2G|\ge H^2\sigma^6 n^{-o(1)}\),
even with within-class restrictions as specified there. No raw
energy assumption. At critical height this proves \(n^{-4+\epsilon}\)
for sufficiently high fixed normalized **joint** moments and a
projected high-angle estimate with arbitrary class phases. It does
not give the joint eighth endpoint or the requested scalar bound.

## Proved: nonlinear mixed first-book decoders (scalar cut OPEN)

[Parabolic digit test](checkpoints/original-parabolic-mixed-decoder.md)
and [integer controls](experiments/original_parabolic_mixed_decoder.py),
2026-12-14. One old-prime chart, potentially different chirps on
the two actual chords: for any chirp probability \(\mu\) the proper
signed mixed lower is \(T/(Lq^2)-Ln^3r\sum\mu^2\), \(r\asymp\sqrt q\).
Thus any sufficiently large preselected chirp list works, with
only \(n^{\max(1-2\delta,0)+o(1)}\) candidate pairs at the threshold;
a singleton suffices above half excess. A separate all-excess
variant with a smaller score prime and extra raw CRT tests
recovers true roots in the full alphabet. Both fix only one
book and decode the second by the binary divisor bound; both
give a chart with signed \(T/n^{2+o(1)}\). Not an upper for
its actual inventory and not a proof of the unrestricted theorem.

## Proved full-scale two-square CRT supplier with eight pairwise distinct labels (OPEN)

[Eight-prime proof](checkpoints/original-eight-distinct-crt-cuts.md):
the horizontal prime average goes inside a square on two vertical
raw residues. Simultaneous singleton deletion uses the same alphabet
at both ends of that chord. Clip only after averaging. A fresh
four-slot recut pays equal-prime pairs even between different books;
restore any old lag mark on the original nonzero v. At zero shift
the normalized lower counts at least T/L different root octets with
no extra lag prime. At arbitrary winning d a deduplicated weight
level suffices. Exact tests include a genuine eight-root integer
witness with eight different edge primes and 35-digit nonzero lag.
A single name tuple has only T/(LP^4Q^4) guaranteed stock, not T/L;
there is no early small-menu theorem here.

## Proved independent head-prime decoder at every fixed excess (OPEN)

[Raw two-head charts](checkpoints/original-independent-head-cuts.md):
average the first-book counts before clipping against the true
integer lag. In the resulting square the two head divisors are
summed independently, so all cross contacts cost Ln^4 D/(p²Q²)
where D=L(1+n/(pr)). One cannot claim two divisor savings on a
single reused prime. The weight can be dropped at zero shift.
The construction does not require a full CRT rectangle and does
not force the two chosen primes to be distinct. True cubic checks
include 688 proper pairs (268 with different head primes) at n=28
and a binary-sum ambiguity witness. A bound on linked pairs, not
just a decoder for their two final roots, is missing.

## Proved preassigned-centre actual affine decoder and disjoint matching extraction (OPEN)

[True contact determinant](checkpoints/original-fixed-center-affine-slope.md):
sum contact squares over all ratios and actual nonzero lags at cost
Ln^4/(p²q), with q the native prime and p the additional raw mesh.
If the eliminated six-score determinant is nonzero, it pays for q
and then the anchor is determined. If it vanishes, factor the integral
identity, restore the raw row anchor and average on q dividing the
nonzero actual lag. The original signed displacement survives a common
bounded lag weight; at d=0 no weight needed. Fixed-cubic examples and
additional integral scalings exercise both arithmetic branches. This
is not a global upper bound for disjoint, unrestricted records.

## Proved common score translation and invertible affine mixing with a simultaneous raw divisor (OPEN)

[Raw mesh and affine mixing](checkpoints/original-native-raw-mesh-one-affine-parameter.md):
the positive test is inside each horizontal score class; the row
wave excludes literal equalities before clipping. Averaging reciprocal
centres costs just one candidate centre on an unequal-class contact.
For q~n, p~n^alpha, alpha<delta, affine labels may be requested in
differences of sets of size n^(1-delta+alpha+o); for fixed scale the
centre is unrestricted, or for free scale the centre list need only
have n^(1-delta+o) entries. The scale is global, not a per-octet
free choice. True-cube finite calibrations at q=11,17,23,29,41 check
the affine and inverse maps modulo pq, collisions and exact signed
clipping. No global fifth-power inequality follows without a matching
integer upper.

## Proved true raw CRT rectangle supply by clipping and a six-cycle estimate (OPEN)

[Raw CRT rectangle proof](checkpoints/original-raw-crt-rectangle-hexagon.md):
first compare a rectangle with a full original book, then clip the
nonzero-lag ratio at a uniform subpower multiple of pq. This preserves
the signed winning real displacement with a bounded common weight,
rather than claiming the unweighted signed sum. A six-cycle trace
pays repeated roots even with multiple cell lifts. Unique cell lifts
over superlinear products recover the four targets. A rational carry
ratio receiver also applies. Main issue remains the equal-integer-lag
upper. A true-cube regression with n=34 and p,q=7,5 found 1,328 proper
same-lag pairs, 624 with both raw carries nonzero; finite checks only.

## Proved one common translation supply in the signed native ledger (scalar cut OPEN)

[Same colour](checkpoints/original-native-one-common-color.md):
a single score-injective chart preserves the winning angular correlation
by independent thinning and controlled L^8 error. Pair the two real angles
before squaring and test the colour Fourier series against arbitrary
nonnegative positive-definite masks. Deleting zero lags and repeated
roots costs Ln² per nonzero colour. This gives a universal difference-set
test, >=T/(Ln^5) good shifts, additional arbitrary partition and modulus
tests and an optional common raw direction. At n=p=53 the exact integer
regression finds 75,824 proper ordered same-colour octets on genuine cubes;
finite checks also exercise nonzero signed shifts and Fejer masks. This
supplies a thinner decoded inventory, not its missing integer upper bound.

## Proved power version with arbitrary finite real carries (scalar OPEN)

[Centered image second moment](checkpoints/original-native-centered-floor-sieve.md):
true native-score table hits on arbitrary row and column offsets
plus mixed total-cubic terms and any fixed number \(r\) of floors
cost \(O(h^{2-\eta_r})\), with any fixed \(\eta_0<1/14\)
without floors. A fixed-power number of profiles per anchor is
still negligible at full rectangle density. This is not an
inverse theorem for mixed integer equalities and does not improve
the unrestricted scalar exponent by itself.

## Proved sparse occupancy of partial polynomial-interaction sheets (scalar OPEN)

[Tensor-image sieve](checkpoints/original-native-partial-interaction-sieve.md):
a cubic score table with affine native residues on sides of length
\(h<p\) has at most
\(h^2\exp(-c\sqrt{\log h/\log\log h})\) hits on any common
nonseparable total-cubic interaction modulo arbitrary additive
row/column offsets. The exact lift form excludes the synthetic
dense bilinear example, not arbitrary low-energy or high-energy
tables. Integral equal-lag energy at the \(h^4\) scale is still
the missing bound in the balanced atlas.

## Proved native balanced arithmetic-table extraction (global scalar OPEN)

[One chart, two actual rectangles](checkpoints/original-native-balanced-score-atlas.md):
a prior common pair of scales in a proper prime score chart decodes
both pairs of field corners. Equally weighted coverage followed by
pointwise clipping and a primitive-ratio second moment transfers
\(H(\tau)\ge T/n^{o(1)}\), \(T\ge n^{5+\delta}\), to
\(T/(p^3 n^{o(1)})\) signed average over *disjoint* genuine
equal nonzero mixed-lag pairs, \(p\asymp n\) typical. No claim of
full original capture at those scales or of a cubic table upper.
The artificial Sidon countermodel is not made of cubic scores.

## Non-averaged signed supply for prescribed physical partitions (OPEN)

[Proved partition lower](checkpoints/original-reusable-raw-cubic-fibres.md)
with a true integer lag, nonzero and all eight roots distinct.
At a winning \(d\), let each book impose its own partition of
root labels into \(P_i\) classes, refining score modulo \(g_i\)
with at most \(R_i\) classes per residue. For
\(m=\operatorname{lcm}(g_1,g_2,\ell)\), \(P_i\ll\lambda n^{-\eta}\),
\(mR_1R_2\ll\lambda^2 n^{-\eta}\), the same physical phase on
\(m\mid v\) survives at \(T/(m R_1R_2P_1P_2 n^{o(1)})\)
in selected size cells. Use common aliases and **signed**
single-coincidence deletion before the finite graph count.
A [separate note](notes/support-astra63-proper-c6-true-translate-lift.md)
also proves a proper translated six-cycle supply in the large
sixth-energy regime and four independent actual-prime marks
on a general winner in an averaged version. These are lower
supplies, not early menus or a central upper.
[Controls](https://github.com/Su-long-ai/math/actions/runs/49172655714/job/151266837159).

## Actual signed transverse chord and true-angle returns (OPEN)

**Proved supply, not a closure.** [Two wave placements](checkpoints/original-real-d-chord-combs.md)
transport the same ten-slot centre at native \(p\asymp n\), retaining
the original phase and allowing properness. Difference placement
costs only \(LnT/(pQ)\) on a smoothed second grid of size \(Q\),
or \(Ln^2T/(pQ)\) exact, per bounded exclusion set. A separate
positive comb for bright masks produces popular genuine angular
differences, at one reusable old denominator for the near-sixth
low-fold class. Exact all-shift statements for masks have a
finite-complexity assumption; the uniform old-denominator result
has real errors. No early secant menu or central upper follows.
[Controls](https://github.com/Su-long-ai/math/actions/runs/49171147498/job/151262012133).

## Two genuine score-chord directions through mixed sixth tails (OPEN)

**Proved under bottom saturation.** The
[new supply](checkpoints/original-two-genuine-chord-directions.md)
does not assume flat triple multiplicity. With \(T_8=n^{5+\delta+o(1)}\),
\(\delta>0\), and \(T_6\ge n\sqrt{T_8}/n^{o(1)}\), it gives at
least \(n^{14/3+4\delta/3-o(1)}\) original octets with two
different unsigned axes witnessed by actual cubic root pairs,
all twelve slots distinct. The proof uses a joint plus/minus
triple dyad, true pair regularity, rectangular cycles and all
three original octet readings. Independent or identical smaller
prime marks survive weighted diagonal removal. This is a lower
supply at one amplitude regime, **not** an upper for the stock or
a predicted pair of secant parameters. [Exact regression](https://github.com/Su-long-ai/math/actions/runs/49169889508/job/151257989296).

## Proved sharp positive cubic fibres for sparse readouts on legal paths (OPEN)

[Sparse readout theorem](notes/support-astra63-sparse-interaction-boolean-vertical-fibres.md)
and [constrained inputs](checkpoints/original-local-decoder.md)
permit bounded alphabets, overlapping interactions with linear
weighted dependency, arbitrarily large real gate values and subpower
true errors. Fixed-order vertical exponent 3−epsilon and projected
full-exponent bound −3 follow on this class. [Exact controls](https://github.com/Su-long-ai/math/actions/runs/49166608512/job/151247487222)
include 377 legal words and 512 actual corrected outer boxes.
No assertion of a suitable coding of arbitrary sparse inputs or of
a fifth-power scalar bound for general middle amplitudes.

## Proved signed comb replacement and exact translated high teeth (OPEN)

[Uniform comb](checkpoints/original-physical-combs.md) gives an absolute
off-centre error for every old octet weighting. With H(d)≥n^(5+δ),
Q=n^(3−δ+η), 0<η<δ, each translated typical prime grid gives ≥n^(η−o(1))
exact nonzero high pairs at unchanged d; the physical variant on M≈n²
uses q≈M and very fine apertures. [Block estimates](notes/support-astra63-absolute-frequency-blocks-and-broad-rational-cells.md)
keep arbitrary amplitude and retain the diagonal term.
[Checks](https://github.com/Su-long-ai/math/actions/runs/49166370570/job/151246762705):
all deleted menus on true marked finite combs and 1,156 distinct
two-prime rational differences. No bound on mutual approximate
difference energy or the original isolated winner follows.

## Proved power-many fixed-order defects for bounded-degree readouts (OPEN)

[Macro-block grid and maximal shuffle](checkpoints/original-shuffle-vertical.md):
arbitrary overlapping D-letter interactions with subpower alphabets
and full-exponent truth force N^c different top defects at order
2^(dD−1) for some fixed c>0. No coefficient sign assumption.
[Exact controls](https://github.com/Su-long-ai/math/actions/runs/49165857046/job/151245108115)
include two injective readouts on a genuine weight-six block grid:
one top defect −90 and one cancelling to zero despite a three-edge
matching. This is neither the sharp exponent d on that class nor a
witness theorem for unparameterized sets.

## Proved sharp fixed-order vertical growth at arbitrary additive digit rank (OPEN)

[Entropy partition](checkpoints/original-product-entropy.md) gives
vertical exponent d−epsilon on every full-exponent subset of an
essentially optimal-volume progression, allowing all ranks including
logarithmic binary cubes, bounded-alphabet table substitutions and
subpower readout errors. Hence projected high-set exponent −3 and a
fixed saving from six for cubics on this class. [Finite controls](https://github.com/Su-long-ai/math/actions/runs/49165526617/job/151244033206):
141 true words on a nonproper rounded chart, 80 genuine grids, and
T8=48512168 at the n=32 binary interval. No general parameter supplier
or unrestricted eighth-moment bound at five.

## Proved two-way projected spectral reduction and nested/tame chart theorem (OPEN)

[Two flattenings](checkpoints/original-projected-high-vertical-equivalence.md)
pay back the actual lower-row exponent for arbitrary sparse polynomial-
height maps; full-exponent projected concentration reduces to a single
subset with small vertical differences at every fixed order, with a
converse on that subset. [Bracket stencils](checkpoints/original-bracket-vertical-stencils.md)
supply fixed-order positive vertical exponent three and full-exponent
projected spectrum ≤N^(−3+o(1)) on fixed-complexity nested real floors
and height-bounded definable roundings, including all previous dense
polynomial-digit charts. [Exact controls](https://github.com/Su-long-ai/math/actions/runs/49162513395/job/151234472305)
include genuine n=14 rows: largest positive width 6, signed union 103,
scalar T8=1000514. No unrestricted fixed-order supplier, nor a bound
on the arbitrary middle scalar range.

## Proved fixed-order positive vertical expansion for full polynomial digit charts (OPEN)

[Actual digit secants](checkpoints/original-full-digit-vertical-pairs.md)
remove the top-image proviso of the previous supplier. At N=p^m, fixed
degrees/counts, all dense-at-exponent polynomial digit charts with
distinct true polynomial-height integer outputs have, for each fixed
epsilon, one **positive** bounded-order fibre of both lower moments
carrying ≥N^(3-epsilon) distinct cubic scores. A simultaneous shifted
basis turns the entire vertical convex-box slice back into a genuine
bounded signed fold; Ruzsa and bounded growth scales give a positive
fibre. Exact finite controls [passed](https://github.com/Su-long-ai/math/actions/runs/49161337475/job/151230705191),
including top-deficient pairs, descending vector stencils, denominator
seven and the true n=30 fifth-scale sample. No unrestricted fixed-order
supply or scalar eighth-moment completion.

## Rich cubic dilates and many genuine residue digits (scalar node OPEN)

[Proof](checkpoints/original-rich-cubic-dilates-and-many-polynomial-digits.md):
a fixed-fold \(N^{b+o(1)}\) stock supports at most \(N^{b/3+o(1)}\)
cubic directions of power-length dense physical dilates. On fixed
multi-parameter polynomial-digit charts the actual top integer image
\(N^{\sigma+o(1)}\) forces signed-fold exponent at least \(3\sigma\)
after any subpower-density deletion. This includes thin Veronese
images and simultaneous highest-degree digits; no arbitrary sparse
root encoding or middle-amplitude fifth-scale bound follows.

## Proved — small coarse doubling forces cubic score growth (scalar OPEN)

[Inverse cubic windows](checkpoints/original-inverse-cubic-window-entropy-transport.md):
any comparable shell \(M=n^{C+o(1)}\) with subpower doubling after binning
\(f(x)\) at width \(\asymp M^2\) has \(|\ell f(X)|\ge n^{3-\epsilon}\)
for some fixed order, and a power saving below six follows on this class.
No bounded-rank or uniform step assumption. The full middle-amplitude
inventory, including larger projected growth, is unresolved.
Independent ternary/cube audit; [branch CI 49153431118](https://github.com/Su-long-ai/math/actions/runs/49153431118)
checks 242 Taylor cutoffs, true lifted cubes and a fifth-scale control;
the general conclusion uses the proof, not finite fitting.

## Proved: actual winner strong eighth norm and uniform angular dispersion (scalar OPEN)

[Physical winner](checkpoints/original-physical-winner-eighth-and-angular-dispersion.md): put \(K=\max_{X\subseteq A,\ X\ne\varnothing}T_8(X)/|X|^p,\ 4<p<8\). The actual four-slot response with arbitrary fixed tags of modulus at most one satisfies \(\int |H_W/T|^8\ll_p K(nT_6/T)^{8-p}\) on the real circle. This uses both the first budget and the square budget of the same three-slot rows. In the permitted hereditary model the mixed-amplitude convolution gap is a power \(\ll_p (J/C)^{1/4}(V/n)^{(p-4)/2}\). Independently every fixed-excess input has \(\sum C_4^4\ll T T_4^2\exp[-c\log n/\log\log n]\), by BSG, an integer lift, the separated-rank cover and [nonproper theta expansion](checkpoints/original-angular-convex-heat-expansion.md) (371c6e3c). [Actual returns](checkpoints/original-true-level-chord-return-cascade.md) (7a4d7681) and [asymmetric almost-period estimates](checkpoints/original-angular-return-stretched-log-veto.md) (e8600af7) retained. Independent review caught the need for \(D>16\operatorname{diam}f(A)\) on the sampled strong norm, now corrected and checked. [Exact regression](https://github.com/Su-long-ai/math/actions/runs/49148220729/job/151188805290) passed at c4c24c8c. A large response at one prescribed point does not violate a strong integral; unrestricted fifth-scale bound not proved.

## Proved complete critical-height supplied-cut exclusion above 1/12; unrestricted scalar OPEN

[Twelfth surface avoidance](checkpoints/original-twelfth-surface-avoidance.md)
closes the class-three remainder. This lowers the \(1/9\) threshold
to \(1/12\) for any per-level three-slot polynomial of small power
degree (also any nonredundant four-slot cut), on true weighted
signed words at critical height. [The auxiliary decoder](checkpoints/original-surface-threshold-to-auxiliary-three-readings.md)
keeps all its actual lift restrictions. [Direct character proof](checkpoints/original-rational-potential-walk.md)
bounds even arbitrary low-collision rational product tags with a
fixed complementary table and per-source lists on any old mark.
[Actions](https://github.com/Su-long-ai/math/actions/runs/49144201872/job/151175899845)
include 64 ruler graphs, 25,344 indirect recovery checks, signed
rational decomposition, and exact fifth-scale old records.
No geometric or multiplicative-potential supply from arbitrary
original excess is proved.

## Proved full-circle discrepancy, deformation and concentration restrictions; scalar target OPEN

[Grid census](checkpoints/original-comb-discrepancies-and-deformation-alias.md)
gives an \(\ell^1\) bound for the pushed density discrepancies
over all integral denominators and an exact alias formula on selected
apertures. [Marked quadratic deformations](notes/support-astra63-quadratic-deformation-bank.md)
give an absolute-source second moment even with actual old-prime
weights. [Phase caps](checkpoints/original-level-uniform-phase-concentration-veto.md)
with arbitrary common rephasing cost at most \(n^{\eta+o(1)}C^{1/3}\)
raw roots when the sampled density has squared norm \(\le LC\),
at fixed cap mass and sufficiently small fixed width.
[Independent checks and calibration](https://github.com/Su-long-ai/math/actions/runs/49143421409/job/151173382435)
verify signs, exact arithmetic and the nonzero auxiliary lower
on real apertures; no intermediate-amplitude concentration follows.

## Proved quartic ninth collapse; scalar cut OPEN

Under \(M\le n^{2+o(1)}\), \(T\ge n^{5+\delta}\), fixed
\(\delta>1/12\), a supplied subpower-degree per-level cut
capturing substantial weighted stock already yields a cubic
class with at least one connected ninth head.
[Transfer and proof map](checkpoints/original-ninth-quartic-collapse.md).
This uses the primitive planar leading-resultant bound,
a vertical-component obstruction to common content, and the
finite Fermat pole fibres. [Calibration](https://github.com/Su-long-ai/math/actions/runs/49142279288/job/151169744460):
1,317 short rows and 16,807 plane norm checks. This does not
convert excess into a supplied cut or improve the scalar exponent.

## Proved high ninth surface exclusions; scalar target OPEN

At critical height and \(\delta>1/12\), substantial **supplied**
low-degree cuts collapse to class three or four with at least one
connected ninth head. [Proof and dependency map](checkpoints/original-high-ninth-surface-strata.md).
The key new simultaneous branch-grid obstruction uses the
degree-four no-rational-root condition and the full cubic difference
law; naive interpolation over the good part of a \(4\times4\) grid
alone would not work. The high-class cases, reviewed by the geometry,
arithmetic and integration lines, concern the same true signed dyad.
[Actions calibration](https://github.com/Su-long-ai/math/actions/runs/49141735185/job/151168017085)
checks 14,176 grids, Fermat identities and true ledgers, not the
asymptotic theorem. There is no supplied-cut implication from
unrestricted \(T\).

## Proved / true score with moving power classes (OPEN scalar target)

[Fourth-scale collision theorem](checkpoints/original-rational-shift-power-labels.md): arbitrary \(U\)-bank, \(J\)-list capture \(\le L n^2\sqrt{D_0 U J T}\) on the genuine paired stock, by two visible rational orders or a surviving quadratic and uniform ideal divisors. Profile separation is crucial. This is not a universal early-menu supply. Finite signed, mixed and critical-dilation checks on [789cbf4d](https://github.com/Su-long-ai/math/actions/runs/49140266734/job/151163316107) passed, including \(n=14,T=1,000,514\); §1 and the profile/list proof were independently reviewed.

## Proved transfer / arbitrary four-slot quadrics and the next surface range (OPEN)

[Integrated proof and scope](checkpoints/original-quadric-anchor-colours.md). Projective ternary restrictions give small palettes of coefficients on one common actual \(R\)-dyad. Mixed minors and translated products recover a missing anchor; the remaining rank-one off-diagonal case exposes \((x,x^2,x^3)\) on each true incidence and four distinct colours are decoded up to divisors. The bounded-divisor, double-cover and plane-head arguments reduce general cuts above \(\delta=1/9\) at critical height to these quadrics or paid strata. [GitHub Actions 49137089063](https://github.com/Su-long-ai/math/actions/runs/49137089063/job/151153247188) passed two \(n=14\) true ledgers (\(T=1,000,514\) and \(740,026\)), 57,120 ordered four-edge checks including 2,464 zero first differences, signed section and quartic checks, and the exponent ledger. These are finite diagnostics, not a proof of the algebraic geometry. The unconditional scalar \(n^5 M^\epsilon\) estimate remains open.

## Proved transfer / signed four pencils and all-excess raw columns (OPEN)

[True surface avoidance](checkpoints/original-signed-four-pencils.md): the rational Picard and singular-curve cuts, four elliptic pencils and mixed sixth-moment direction crossing are combined on the same signed owners. The surface threshold is now \(\delta>\min(1/4,C_0/12)\), combining with the two-crossing argument. Repaired the four-active raw direction step of the working proof; it cannot be reduced to an intercept chosen after just one anchor. [GitHub Actions 49135114270](https://github.com/Su-long-ai/math/actions/runs/49135114270/job/151146966121) passed exact singular, pencil, mixed-sixth and nonpure arithmetic fixtures (79,200 signed anchor identities, 2,130 discriminant checks). These do not prove the geometric classification. The unrestricted scalar moment remains open.

## Proved transfer / paired-root two-crossing improvement (OPEN)

[Two true incidence geometries](checkpoints/original-two-crossings-real-paired-root.md). Independently reviewed the endpoint proof and substituted an elementary double resultant for the generic factor chart. The two marked crossing budgets control \(B_1=Nr^3/n^4,\ B_2=Ns^3/Q^2\), but under substantial capture \(B_1 B_2^2\ge T^4/n^{21+o(1)}\) at subpower losses, improving the three-coordinate excess range to \(\delta>1/4\). The proof allows signed true orientations. [GitHub Actions 49132817597](https://github.com/Su-long-ai/math/actions/runs/49132817597/job/151139671229): three true sign patterns at \(n=14,\ T=1,000,514\), 9,801 ordered complex-pair encodings, 409,119 exponent checks; these are finite audits only. It is a surface avoidance theorem, not \(T\ll M^\epsilon n^{21/4}\) or the requested \(n^5\).

## Proved large-excess transfer / three dimensions on the old marked ledger (OPEN)

[Three physical slots and three secant parameters](checkpoints/original-three-slot-marked-boundary-and-jacobian.md). Labeled true completion curves pay the per-total partition boundary, a three-dimensional partition with the true mark divisor codegree then pays tests depending on \(p,t,H\) at unweighted square multiplicity. For \(\delta>1/2\), this yields full smooth triple density at a smaller auxiliary prime and a three-reading list bound, respecting all true lifts. [GitHub Actions 49130904764](https://github.com/Su-long-ai/math/actions/runs/49130904764/job/151133510396): both sign tests passed; exact Jacobian 7,675,056; \(n=14,\ T=1,000,514,\ p=11,\ q=7\) had 193418 true marks, 2136 regular witness hits, including 128 repeat lifts, observed maximum two distinct field targets per source and triple. This finite check is not an asymptotic estimate. The scalar cut remains open.

## Proved necessary structure / true-total-by-old-mark rectangles (OPEN)

[Exact positive shared-mark matrices](checkpoints/original-shared-mark-rich-folios.md). Retaining the last **true** nonzero difference bounds the same-residue square by \(L(n^4+n^6/p^3)\). Weighted common gates before dyadic selection give complete rich rectangles, same displacement and opposite affine or fixed-curve receivers across distinct genuine totals. The improved \(\delta/2+1/6\) list exponent is at \(p\asymp n^{2/3}\), not \(p\asymp n\). [GitHub Actions 49130152625](https://github.com/Su-long-ai/math/actions/runs/49130152625/job/151131111149): on \(n=14,\ f=X^3,\ T=1,000,514,\ d=1/503,\ q=7\), the finite two-by-two owner tables (sample thresholds, before geometric gates) counted 119735, 45467, 19272 unordered rectangles at \(p=5,11,17\), with exact count and phased mass recomputed by columns. These checks do not prove a probe supply or scalar upper.

## Proved: any line per actual source in two opposite native readings; scalar cut OPEN

[Proof](notes/support-astra63-arbitrary-source-opposite-affine.md) gives \(LJ n^2\sqrt W+Ln^4\) for \(J\) arbitrary source-adaptive lines, even if different integer lifts choose different equations and both endpoints are allowed. Includes an arbitrary guessed difference, not merely one algebraic over the ratio of source sums. Through-origin lines use a first correction and elliptic good reduction. [Regressions](https://github.com/Su-long-ai/math/actions/runs/49129074887). This is an exclusion, not a source-early supplier.

## Proved: same-native fixed-curve exclusion for all orientation pairs; scalar cut OPEN

[Adjacent](notes/support-astra63-native-adjacent-fixed-curve.md) plus [opposite](notes/support-astra63-old-prime-two-reading-fixed-curve.md) gives all distinct pairs of within-block orientations, retaining the linear \(D\) dependence and original true levels. [Second note](notes/support-astra63-native-source-ratio-difference-receiver.md) proves the bounded-degree ratio-adaptive difference variant. [Actions](https://github.com/Su-long-ai/math/actions/runs/49127706029). Receivers only; no global menu or scalar upper.

## Proved: uncut Fourier gap and exact double-stock receiver; scalar cut OPEN

[Two-tooth sidebands](checkpoints/original-smooth-two-tooth-nonzero-sidebands.md): (4)–(7) force distinct weighted neighbors at and slightly above the natural modulus, without an amplitude cutoff. (9)–(13) preserve the actual two positive-sum books at the same native prime and real displacement, and allow the whole second book to select a nonzero first-book quadratic polarization, at \(q^{-1/12}\) saving for every fixed excess. The positive lower cannot be used as a modulated lower. Tested on [Actions](https://github.com/Su-long-ai/math/actions/runs/49126749772).

## Completed cellwise curve receiver, degree growing with the true stock (main scalar cut OPEN)

[Old-prime two-reading theorem §§9–10](notes/support-astra63-old-prime-two-reading-fixed-curve.md): every nonzero polynomial test of total degree \(\le D\) fixed per exact marked cell has \(O_f(L D n^2\sqrt W+Ln^4)\) hits on the actual regular opposite-orientation secants, with all physical lifts. Both diagonal endpoints are allowed. This rules out significant capture by a cellwise list of total degree \(<n^{\delta/2-\epsilon}\) at \(W=n^{4+\delta+o(1)}\). The factor \(D\), rather than \(D^{3/2}\), follows by assigning a curve per edge. Independent checks of the pure corner and incidence steps; [finite regression](https://github.com/Su-long-ai/math/actions/runs/49125037515/job/151114748899) includes 209 simultaneous limits and 6,983 varying-curvature tests. No source-adaptive supply or global upper has been inferred.

## Proved at arbitrary fixed excess: real high banks and uniform physical near-unit exclusion (OPEN)

[Actual common-angle supply](checkpoints/original-truncated-level-native-angle-bank.md) at the level-dependent coarse scale \(C=V^8/T\), uniform in large true correlations selected after the prime. [Short-band veto](checkpoints/original-real-native-high-bank-short-band-veto.md) excludes prescribed strides in its parameter ranges. [Stripping one physical slot](checkpoints/original-level-physical-fourier-gap.md) gives a power saving for the near-unit part of **every** normalized real averaging measure of density cost \(\le C n^\beta\) on **every** wave restricted to the true level, \(0\le\beta<\delta\). Full convolution loses a fixed fraction; the preceding argument does not force an impossible overlap from the supplied bank. No assertion that an isolated central value has been removed. [Actions 49124763122](https://github.com/Su-long-ai/math/actions/runs/49124763122) is a finite check.

## Proved old-prime receiver for unknown joint readings (scalar cut OPEN)

[Unknown common third point](notes/support-astra63-unknown-common-double-swap-receiver.md) and [fixed polynomial relations](notes/support-astra63-old-prime-two-reading-fixed-curve.md): on the same true marked inventory \(W\), \(O(L(n^2\sqrt W+n^4))\) hits for any affine line per physical cell or bounded-degree relation missing at least one diagonal endpoint, for opposite secant orientations. At \(W\asymp n^{4+\delta}\) this saves \(\delta/2\) in the exponent. Two-sided pole analysis, including the rank-one pure case and both branches of a biquadratic curve, excludes curve products after priced physical deletions. There is a separate early-label extension under leading coefficient conditions. The theorem does not supply the relation or bound an isolated central phase. [Finite regression](https://github.com/Su-long-ai/math/actions/runs/49124107709/job/151111822887) passed (3,121 curvature jets); it is not the asymptotic proof.

## Proved centred chord exponent and arbitrary-stride true weighted obstruction (OPEN)

[New estimate](checkpoints/original-long-adaptive-band.md): factor each nonzero gap as $hH$, split the step between the two factors, count either the integral quadratic norm values or the admissible steps and singular quadratic fibres. The resulting $U^{2/3}$ inventory, with no first-endpoint factor, gives an arbitrary real-stride bound when the exact ratio determinant vanishes. The actual oversized bank then supports **simultaneously** a positive lower transfer and a weighted upper excluding power-long bands even with a posteriori stride. [Finite regression](experiments/original_long_adaptive_band.py), [Actions 49123305418](https://github.com/Su-long-ai/math/actions/runs/49123305418/job/151109307060), checks 2,178 stridings, actual fifth-scale inputs and the weighted common-lag grid. The full arbitrary sparse bound is not implied.

## Proved native joint-swap incidence via full source and target cells (OPEN)

[Native double-block receiver](notes/support-astra63-native-double-swap-modular-receiver.md) integrates the adversarial endpoint result at 3a8aa7a4, cross-checked by analytic upper, including true finite prefixes and the affine-parameter convention. Comparing affine equivalences of degree-five feature curves, then removing variable inter-block scalings by a true binary convolution, controls both proportional rays and exceptional common target curves. [Finite runner](experiments/support-astra63-native-double-swap.py), [Actions 49121713321](https://github.com/Su-long-ai/math/actions/runs/49121713321/job/151104307967), checked 59,554 varying rays, 2,157 finite plane fibres and 44,302 true original cells. No early reading or signed lower for this test follows.

## Proved maximal real-frequency estimate and a chart obstruction, not the scalar bound (OPEN)

The [adaptive fourth checkpoint](checkpoints/original-adaptive-real-fourth.md) proves a weighted maximal fourth inequality with explicit true raw correlation cost for any input, then applies the all-grid bound in the critical model. The low real-frequency grid modes are summed by their actual off-diagonal variance, not by the ambient length; residues tensor over CRT. Newton gives a sixth moment allowing arbitrary quadratic retuning at the cubic modulus. A Gram argument covers high prime powers at near-maximal amplitude. [Finite check](experiments/original_adaptive_real_fourth.py), [Actions 49121440195](https://github.com/Su-long-ai/math/actions/runs/49121440195/job/151103430625), includes true $T_8=1000514,111545$, composite and prime-power cases, direct versus compressed adaptive maxima, and an overlarge mask control. No Fourier-cheap complementary reading has been supplied.

## Physical projection at polynomial moduli (PROVED); exact scalar cut still OPEN

[Proof](checkpoints/original-polynomially-sampled-physical-projection.md): for $|2Y|\le n^{o(1)}|Y|$, polynomial height, $|Y|=n^{b+o(1)}$, $Q=n^{\beta+o(1)}$ and a prechosen scale-bounded degree-$h$ polynomial $G$, one has $|Y\bmod G(p)|=n^{\min(b,h\beta)+o(1)}$ at almost every prime or integer $p\asymp Q$. Primitive parts, repeated factors and ideal gcd losses are accounted for. The critical near-sixth digit model admits arbitrary fixed monic remainder blocks and a simultaneous most-significant block through half the precision. [Finite checks](experiments/original_polynomial_precision.py) are separate from the density theorem. This does not produce early secant candidates or control an arbitrary central excess.

## Proved necessary common-prime model, not a fifth-moment-exponent proof (OPEN)

[Adjacent-modulus interpolation and digital charts](checkpoints/original-adjacent-moduli-and-common-field-stencils.md) transfer the optimal low-fold projection to every fixed-weight subproduct of one neighbouring stencil, with small common spacing. At $M=n^{2+o(1)}$ under $|j f(X)|\le n^{2+o(1)}$ for fixed $j$, all true score digits split on any full order-$k$ raw jet stencil, after a single subpower loss; multiplicities and integer carries are included. Both raw and pair-score word energies are $\le n^{2+o(1)}$. [Finite calibration](experiments/original_adjacent_stencil.py) includes two actual fifth-scale inputs and the synthetic rank warning. Next falsifier: gain rank on adjoining a genuine output digit to the tap columns under the simultaneous energy and carry constraints. No unrestricted bound is claimed.

## Proved: nonzero full-swap test at the square-root floor; short-cell improvement

[Degree-five image](notes/support-astra63-forced-native-complete-swap.md),
[directional spread and complete-curve boundary](checkpoints/original-native-forced-probes-and-directional-spread.md),
[CI](https://github.com/Su-long-ai/math/actions/runs/49116134387).
The lower keeps one common nonzero frequency, with no new
frequency-dependent target phase. It is too small for the existing
upper; the missing step is an **above-background** test or a different
global argument, not mere nonvanishing. **Scalar cut OPEN.**

## Proved: native one-block swap above one-third excess, without raw caps

[Result](checkpoints/original-full-swap-native-one-third.md),
[translate-incidence proof](notes/support-astra63-sharp-translates-and-native-swap.md),
[CI](https://github.com/Su-long-ai/math/actions/runs/49114055456).
Uniform cell-dependent nonzero frequency; the two actual head-atom
squares were 87,434 and 15,345. This preserves the real displacement
but does not connect the untouched center to a large nonzero test.
**Scalar cut OPEN.**

## Proved: early equation lists of size below \(q^{2/3}\) on the actual old match

[Triple-source argument](checkpoints/original-triple-source-menus.md), [CI](https://github.com/Su-long-ai/math/actions/runs/49040429734). Three surfaces have at most 24 common field targets off an explicit signed-minor obstruction. Exact rank-three obstruction reduces to a complementary pair-sum ratio; reduction aliases are paid on genuine owner triples, even for late choices of the orientations. The result is a power-small **upper** compared with \(T/p\), not the missing lower. **Scalar cut OPEN.**

## Proved: full source-adaptive mixed quadratic probe on the old native cohort

[Transfer](checkpoints/original-smooth-polarization.md), [complete finite-field argument](notes/support-astra63-mixed-polarization-native-cubic.md). At fixed excess the \(q^{-1/12}\) saving relative to \(LT/p\) now allows an arbitrary nonzero source multiplier and an arbitrary linear vector on all four target coordinates. The pure and nonpure actual-word fixtures, physical phase and separated zero-multiplier product ran on [996452de](https://github.com/Su-long-ai/math/actions/runs/49040147882). No supply of a large nonzero test or upper on the untouched center follows. **Main theorem open.**

## 2026-12-12 — Full native-weight support, not only a clipped subset

[Proof](checkpoints/original-marked-crossing-walsh.md). Repeated copies of a physical curve can be charged by marked pairs, which share only divisor-many primes, even when a different pair is plotted. Dyadic rich-label crossings absorb the actual native **square** multiplicities. Sampling and an integer polynomial of small logarithmic height then exclude high-mass residue cells at an independent smaller prime. Four-source swap-gap tests and two adjacent secants' complete joint linear characters save a fixed power for every excess. The original mark and real lag are preserved; the extra frequency is at the small prime only. No full proof.

## 2026-12-12 — Projective two-root frequencies after the full true source

[Proof and tests](checkpoints/original-owner-projective-fourier.md): exact projective self \(Ln^4\) for true pair sum and depressed ratios, including the squared ratio. This yields unrestricted four-source modulation against the unmarked true equation and controlled-cell modulation at a second smaller prime on the original binary-score match. [Marked prime alone](https://github.com/Su-long-ai/math/blob/abdddeabe6d4a83a9d3ef7df3cdec7f74e1e7158/notes/support-astra63-true-orientation-difference-product.md) supports the four-source swap test on regular cells if \(\delta>1/2\), by the complete-curve Gram bound without a maximum-fibre cap. [Integer decoder](notes/original-true-swap-gap-adaptive-curve-and-double-read.md) and [true single-shore obstruction](notes/original-positive-single-shore-native-menu-obstruction.md) separate supplied values from pointwise menus. Not the main upper.

### 2026-12-12 — [All nonvertical true shift curves](checkpoints/original-exact-chord-curves.md)

**Proved:** uniformly \(M^\epsilon n^4\) for any single fixed bounded-degree nonvertical curve in the true first and third difference moments; this pays integer infinity and forces at least \(n^{1+\delta-o(1)}\) distinct true third sums under polynomial-height excess. **Transfer:** nonnegative two-chord Fourier correlation, or bounded guarded weights on the original paired four-cycles, supply a same-real-lag modular zero after the exact zero is pruned. This does not price the full modular fibre. **OPEN** for arbitrary sparse alphabets without the extra exact reading.

## Guarded two-cycle transfer (12 December)

[Theorem and calibration](checkpoints/original-true-cube-all-vertex-unique-lifts.md): actual unrestricted excess supplies two short-prime-labelled alternating four-cycles with all eight physical lifts unique. A clipped native density transports the signed crossed real-lag signal at the original mark. Labels are still late; **not** a pre-target bound or a proof of the unrestricted moment.

## 2026-12-12 · Two pitch results on the whole scalar moment (main target OPEN)

[Large prime](checkpoints/original-regular-large-prime-pitch-quadratic-detector.md) proves the fifth-scale \(M^{o(1)}K^{10}\) without raw-energy assumptions on regular square arrays with \(p_i\ge K^{25/9-o(1)}\) and subpower cofactor. [Short singular](checkpoints/original-primitive-singular-short-pitch.md) allows \(d_iK^3\ll N\) instead of own-row regularity in the preceding raw-energy result; normalizing the derivative and determinant together prevents a spurious loss in the terminal modulus. Source proofs from `41703681` and `5fef1f8a`, isolated and independently checked with [two](https://github.com/Su-long-ai/math/actions/runs/49030752750) [regressions](https://github.com/Su-long-ai/math/actions/runs/49030752738). The general sparse bound remains unresolved.

## 2026-12-12 · Fifth scale on low-raw-energy regular square arrays (main target OPEN)

[Proved](checkpoints/original-raw-companion-fifth.md): \(T_8\le M^{o(1)}(K^{10}+K^6 E_+(X))\) for complex unit-bounded weights on regular-offset \(K\times K\) raw arrays, allowing holes, overlaps and unrelated repeated pitches. Low shells use the common row and ordinary energy. At high shells count true complementary companions at the pre-descent physical step, using the least actual slot multiplicity and disjoint row assignment to pay reuse. [CI](https://github.com/Su-long-ai/math/actions/runs/49029396309/job/150809512561) on source `8ad9741a` is a finite check, not an unrestricted upper bound.

## 2026-12-12 · Angularly testing each long strip fibre on its own grid (main target OPEN)

[Proved](checkpoints/original-short-slope-common-pitch-amplitude.md): under the own-row regularity of the previous entry, the full complex-weight bound for \(K\) rows of length \(K\) is now \(M^{o(1)} K^{32/3}\), or \(M^{o(1)} K^{52/5}\) on the \(K^3\)-high tail. This uses different complementary subsets per test and per angular piece, not a simultaneous discard. [CI](https://github.com/Su-long-ai/math/actions/runs/49027303907/job/150802759240) on source `a770a164` checked short-slope covers, actual mixed contractions and 208 nonmonotone signed-mask cases. The proof is specific to the stated family.

## 2026-12-12 · Regular offsets on unrelated raw rows (main target OPEN)

[Proved](checkpoints/original-regular-offset-tilted-moment-strip.md) for at most \(K\) rows of length \(K\), holes allowed, with each own pitch regular as specified: \(T_8\le M^{o(1)} K^{118/11}\), improving to \(M^{o(1)} K^{21/2}\) on the \(K^3\)-high tail. The row test uses signed quadratic and cubic moments in addition to the linear moment; the terminal descent permits **different** complementary exclusions against every row. [CI](https://github.com/Su-long-ai/math/actions/runs/49025374898/job/150796553379) on source `b0d964f8` tested 50,640 proper words and pure/nonpure mixed contractions, not the asymptotic estimate. The family is restricted; neither arbitrary singular rows nor arbitrary sparse sets follow.

## 2026-12-12 · Full eighth moment on disparate raw rows: \(11/2\) at square-root capacity (main target OPEN)

[Proved](checkpoints/original-unrelated-pitch-terminal-descent.md): \(M^\epsilon\{R^2n^4+R^3K[n^3K+R(n^3+n^2K^2)]\}\) for completely independent offsets and pitches. Exact quadratic progression indicators and derivative-divisor accounting control the angular terminal palettes; within-row rectangles have the shorter width and squared pitch. [CI](https://github.com/Su-long-ai/math/actions/runs/49022453653/job/150787088118) on source `f1d34c7a` tested pure and nonpure, complex and unit weights. No claim of a raw row inverse or of paying arbitrary sparse inputs.

* **2026-12-12, proved translation test; scalar target OPEN.** [Owner-wise physical translation on matched rows](checkpoints/original-ordinary-physical-translation-on-marked-rows.md): real joint-angle average with arbitrary old weights, a separate true rational-angle test, and fixed-shift suppression for bounded-fold weights at critical low-fold size. [Checks](https://github.com/Su-long-ai/math/actions/runs/49021492099/job/150783947778): 6,777 Weyl/Fejér controls, three true signed record systems, 12 owner-weighted tests and 12 shifted-support checks. Evaluating at a translated integer is not a claim that it belongs to the original input.

* **2026-12-12, critical low-fold model only; target OPEN.** [Exact signed mixed combs](checkpoints/original-exact-mixed-combs-and-true-high-digit-supply.md), common small denominator, every-center regeneration, and genuine joint high lifts without the auxiliary denominator at high anchors. This includes simultaneous short-row first-two-moment rigidity at size \(n^{1/3-o(1)}\), not a supply of the missing fixed-order defect. [Regression](https://github.com/Su-long-ai/math/actions/runs/49020958798/job/150782220999) checked 67,576 and 66,424 actual octets, real unfiltered aliases and 72 signed/positive filter and digit controls.

* **2026-12-12, conditional model theorem; main target OPEN.** [Every mixed real/modular grid](checkpoints/original-critical-all-grids-and-raw-square-lifting.md) in the critical near-sixth low-fold model has a uniform \(n^{o(1)}\max(n,K)\) upper bound on its signed score kernel and its nonzero raw gap squared multiplicities. This yields actual raw lift uniqueness mod \(q^2\) up to a power-small deletion for **every** \(q\ge n^{1/2+\eta}\), not just a typical prime; the exceptional roots may depend on \(q\). [Finite checks](https://github.com/Su-long-ai/math/actions/runs/49018242051/job/150773388889): 217,315 derivative inverse checks; 648 mixed grids; 1,444,256 packed sums; four dilation controls.

## 2026-12-12 · A common pitch suffices at square-root capacity (OPEN in general)

[Whole eighth-moment proof](checkpoints/original-common-pitch-raw-rows-square-root-eighth.md): arbitrary offsets, holes, signs and composite common pitch, with \(R^2+RK\le nM^{o(1)}\), give the fifth scale. More generally an unweighted \(n^{5+\delta}\) excess needs at least \(n^{-o(1)}\min(n^{(1+\delta)/2},n^{1+\delta}/K)\) occupied raw width/residue cells for **every** grid at polynomial height. [Exact regression](https://github.com/Su-long-ai/math/actions/runs/49017074337/job/150769611675) checked 213,840 prime-power inputs, 214 common-pitch groups, 84 score partitions and true dilated fifth-scale controls. This is not an endpoint theorem for unrelated pitches or an unrestricted upper.

## 2026-12-12 · Uncolored three-cube obstruction (OPEN)

[Third-face carry elimination](checkpoints/original-uncolored-third-face-early-carry-polynomial.md) gives hereditary exponent \(3/4\) against difference-set size on the whole good row at \(\beta>12/13\), conditional on critical low score growth. [Exact regression](https://github.com/Su-long-ai/math/actions/runs/49014841687/job/150762400436) includes 715 nonzero modular top faces, 185 nonzero integer faces vanishing modulo the prime, and 130 true dilated progressions. No unrestricted power saving follows.

## 2026-12-12 · Chart and repeated-direction tests (OPEN)

[Curved charts](checkpoints/original-curved-chart-power-defect-supplier.md) and [arbitrary leading rotations](checkpoints/original-rotated-modular-digit-mixed-power-supplier.md) now have true mixed-power obstructions and scalar high-band bounds, not just fixed small leading rotations. On typical second digits, [polynomial cubes](checkpoints/original-rigid-higher-polynomial-cube-exclusion.md) and [repeated-direction ladders](checkpoints/original-rigid-repeated-direction-ladder-charges.md) are separately charged. Adapted from the algebra branch through bf7fd570, checked on [curved fixtures](https://github.com/Su-long-ai/math/actions/runs/49012624162/job/150755274473) and [local identities](https://github.com/Su-long-ai/math/actions/runs/49012624261/job/150755274828). Neither input model is inferred for arbitrary sparse roots.

## 2026-12-12 · All good primes above the 8/9 four-cube threshold (OPEN)

[Centered Boolean lifting](checkpoints/original-centered-boolean-lifts-no-four-cube.md) removes the squareclass exception and improves \(12/13\) to \(8/9\) in the monochromatic four-cube obstruction. The leading constraints alone really miss the split case: [branch CI](https://github.com/Su-long-ai/math/actions/runs/49012369332/job/150754469057) checks 250 split coefficient fixtures where they pass but the next obstruction fails. No general sparse cube supply or scalar exponent-five upper follows.

## 2026-12-12 · Rigidity of true second digits in the critical low-fold model (OPEN)

[The common score kernel](checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md) forces a pair of exact integer Freiman lifts from the modular parabola for almost every \(p\asymp n^\beta,\ \beta>4/5\), outside power-small raw classes and after a subpower coloring. This forbids nonzero-step Boolean five-cubes and, at \(\beta>12/13,\ (2/p)=-1\), even four-cubes. The associated hereditary difference-set exponents are \(15/16,7/8\). [Branch regression](https://github.com/Su-long-ai/math/actions/runs/49010689366/job/150748889319) passed; no assertion of a cube supplier, unrestricted exponent-six power saving, or exponent-five closure.

### 2026-12-12 · Full native window for one return; projected vertical high sets

Integrated [one genuine source-only return](checkpoints/original-native-single-return-corner-codegree.md), [exact vertical-slice occupancy](checkpoints/original-vertical-convex-occupancy-projected-cubic-spectrum.md), and [logarithmic-order true rows](notes/original-logarithmic-fold-vertical-cubic-expansion.md), from secant-algebra (afa4c047, b69747e8), sparse-lifting (d80ca53b), with nonidentical weighted extension. The exact [Actions regression](https://github.com/Su-long-ai/math/actions/runs/49006971121/job/150736757796) includes the noninjective-lattice and true-fibre conventions. Unconditional scalar bound remains [the single-log-log saving](checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md). A source-only parameter supplier or a fixed-order analogue for arbitrary sparse rows is still missing; the node is **OPEN**.

## 2026-12-12 — Typical integer and prime power projection on low-doubling inputs

**PROVED; scalar theorem OPEN.** [Physical-stencil transfer](checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) and its [finite tests](https://github.com/Su-long-ai/math/actions/runs/49005023713/job/150730461214) move the optimal exponent of a single cheap modulus to all but a vanishing proportion of a prime dyad. This works simultaneously for any fixed list of sets and powers; it requires low doubling and does not convert an arbitrary subpower-weight marked signal into a near-full one.

## 2026-12-12 — Entropy-interpolated power moduli and a constant near-unit window

**PROVED; arbitrary middle amplitudes remain OPEN.** [Power projection](checkpoints/original-entropy-interpolation-cheap-power-moduli.md) supplies an optimal exponent common physical power modulus to any finite list of polynomial-height low-doubling integer sets, for a prescribed denominator exponent. [Sublog-rank occupancy and near-unit width](checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md) now work for r=o(log M) and respectively a fixed positive deficit depending only on the desired saving accuracy and f. The latter gives fifth scale on that piece of the original spectrum, without a near-unit dominance assumption. [Finite checks](https://github.com/Su-long-ai/math/actions/runs/49001847883/job/150720213023) passed. No unrestricted small-doubling chart of controlled volume and no lower bound on the new bounded-order vertical inventory are presumed.

## 2026-12-12 — Fifth-scale conditional receivers on actual source-target fibres

**PROVED receivers; supply and the full n⁵ theorem OPEN.** [True single return via surface codegrees](checkpoints/original-single-secant-source-weighted-surfaces.md), integrating [0a7d3857](https://github.com/Su-long-ai/math/commit/0a7d3857e10bb1ebe9a037d5e0b696322977f687) and the direct projective transfer; [parallel sections via the triple difference ledger](checkpoints/original-parallel-sections-and-a-fifth-scale-receiver.md), including arbitrary fourth-target intercepts and varying modular directions. Subpower coverage of the original T₈ by subpower menus across sufficiently many primes would give the desired fifth power. This is not an absolute n⁵ estimate on arbitrary bare octets. [Exact finite and numerical checks](https://github.com/Su-long-ai/math/actions/runs/48998416453/job/150709051344) passed.

## 2026-12-12 — Adaptive modular score rows and actual octet anti-concentration

**Proved receivers; unrestricted fifth-power theorem OPEN.** [Weighted common triples and one-direction triple energy](checkpoints/original-four-source-adaptive-linear-row.md) price an additional linear test after all four true source roots, including four distinct weights. On a balanced prime bank, capturing a subpower share would force exponent ≤ 17/3. [Multiscale modular minors and the original H](checkpoints/original-multiscale-rational-arc-sieve-on-true-octets.md) detect concentration in power-width arcs by using the matched lag law C₄(D)²/T₈, without an n⁶/T₈ loss. The selected scales are not a given native prime. [Actions fixtures](https://github.com/Su-long-ai/math/actions/runs/48995934405/job/150701002893) pass; neither test supplies its own missing direction or resolves intermediate amplitudes.

## 2026-12-12 — Sharpen unrestricted saving: T₈ ≪_f n⁶ L² exp(−c_f log(3n)/log L)

**Proved estimate; exponent-five theorem OPEN.** L = log(3M), arbitrary integer input and every fixed integral cubic. [Separated-rank proof](checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md) uses log(3K) address rank and retains the exp(O(log(3K) log log(3K))) size and covering costs. It sharpens the actual moment-ratio inequality to t₈ ≤ n^(−3) exp(O_f(log(3/ρ) log L)), where t_j = T_j/n^j and ρ=t₃₂/t₈. Hölder gives the unconditional improvement, not a fixed-power gain. [Branch regression](https://github.com/Su-long-ai/math/actions/runs/48990282734/job/150682991576) includes 18,822 ordered sum-fibre comparisons and rank-four packing of 20,736 distinct readings.

**One-modulus entropy-cost estimate.** [Short pure powers sampled via Hermite polynomials](checkpoints/original-cubic-occupancy-hermite-physical-kernel.md) reduce every rank o(log M) to the single quantity d times the number of distinct d³-divisible readings on the unexpanded body, up to M^{o(1)}. [Real noncoprime hash and determinant checks](https://github.com/Su-long-ai/math/actions/runs/48987496390/job/150674242587). No universal small-modulus supply in the larger rank range is asserted. The unconditional global estimate immediately below remains the baseline.

**Uniform subpower saving on the unrestricted scalar T₈.** [Proof](checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) for all integral cubics, all A: T₈ ≪_f n⁶ log²(3M) exp(−c_f log(3n)/(log(3 log(3M)) log(3 log(3n)))). At polynomial height this beats n⁶ by more than any log power. A cubic-specific image multiplier yields a logarithmic weighted fourth moment; the exact normalized t₃₂/t₈ ratio forces a visible integer layer for the direct physical dual argument if T₈ is too close to the sixth scale. [Checks on real octets, complex broadcasts and signed layers](https://github.com/Su-long-ai/math/actions/runs/48984795040/job/150665674819). This is **not** n^{6−δ} for a fixed δ, let alone n⁵. Main node **OPEN**.

**Near-logarithmic rank and genuinely subexponential near-full bands.** [A physical address-lattice sieve](checkpoints/original-physical-dual-sieve-near-log-rank.md) proves sharp cube-root occupancy with only exp(O_f((r+1) log log(3M))) loss, uniformly in stride, multiplicity and kernel. In particular the scalar n⁵ bound holds if a dominant band has both amplitude fraction and relative mass at least exp(−(log M)^{1−σ}) for fixed σ>0, and more generally under (6) there. [Actual checks](https://github.com/Su-long-ai/math/actions/runs/48983713801/job/150662246995): 352 same-cell two-hit cases, nonunit characters, Gaussian reciprocity, genuine congruences and real bands. The general sparse problem is **OPEN**, with no assertion that near-full frequencies dominate.

**Sharp occupancy at every fixed rank; no Diophantine jump remains on a supplied spectral progression.** Any fixed-rank generalized progression with W distinct values contains at most M^{o(1)} W^{1/3} actual integer roots of a fixed cubic, uniformly even for real strides and nonproper boxes. A short signed relation on true congruent roots supplies a nonzero score multiple of every required d³; a multiplicative sieve builds a contradicting composite d on a small convex progression. This proves the original n⁵ upper if a fixed proportion of the eighth moment occurs at a fixed fraction of maximum amplitude, and also on an efficiently covered bounded-rank real frequency progression at **any** dominant amplitude. [Proof, quantifiers and remaining gap](checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md) · [99 actual relations, distinct-reading sieve, exact lattice tests and finite Fourier checks](https://github.com/Su-long-ai/math/actions/runs/48982688243/job/150659007209). The unrestricted sparse theorem is **OPEN**; neither kind of supply is automatic.

**Two independent true-spectral advances; unrestricted eighth moment OPEN.** The [physical-row receiver](checkpoints/original-sharp-physical-row-cubic-occupancy.md) gives an absolute power saving below n actual cubic hits on M≤n^{2+o(1)} when the number Z of real intervals in a comb is ≤n^{5/3−η} and Zw≤n^{3−δ}, for arbitrary real pitch and translate (w is actual width up to constants). The [greedy integer-label bound](checkpoints/original-greedy-cubic-labels-and-true-spectrum-jumps.md) gives O(1) hits per raw window with independent small Taylor readings, without a residual curve term; an efficient real progression of dominant frequencies then gives fifth scale unless its step has a large continued-fraction jump. Neither a cover nor a menu is automatic. The [native two-reading theorem](checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md) gives ≤36 **residue** targets on the already validated branch, not 36 integer targets without lift control. Regressions: [true physical rows](https://github.com/Su-long-ai/math/actions/runs/48979040054/job/150647181674), [greedy columns](https://github.com/Su-long-ai/math/actions/runs/48980454497/job/150651838033).

**A power-sized early raw code preserves the actual signed winner and cancels genuine neighboring lifts.** In the generic original prime window choose O(log n) genuine pairs of raw roots before the final prime. Their score differences encode the four single chords of the same proper octets into a polynomial number of cubic-residue words. Even when a different word is selected by each balanced integer owner, the original crossed/single-slot signed sum is retained at its proportionate share, for a predeclared dictionary of tests. At the same time every nonzero one of a power-sized set of actual additive p-lifts formed from these anchors cancels by a fixed power on that very word; the old marked two-slot phase is invariant under those lifts. The true physical H at an owner-adaptive offset plus a bounded-to-one reading of the target's own raw chord is also power-small on average. [Quantifiers, real-anchor transfer, Weil bound and remaining issue](https://github.com/Su-long-ai/math/blob/2801fd5539d7318f781686e4e4725ec8e0ae6546/checkpoints/original-early-raw-anchor-code-on-native-crossed-signals.md); [independent genuine cubic CI](https://github.com/Su-long-ai/math/actions/runs/48890671489/job/150356055712). This does not price the central selected winner or prove the unrestricted upper.

**Original signed signals on individual raw chords and crossed recuts, not just the marked sum.** At any one physical displacement with H(d)≥T/n^{o(1)}, on every typical original native prime in the transversal window the very same proper horizontal-crossing ledger has real signed sum ≥T/(p n^{o(1)}) for every one-slot chord and every crossed binary two-slot choice; those projected lags are not assumed divisible by p. Four different shifts from a true common angular anchor give one simultaneous four-chord phase. This follows from complex whole-shore Gram domination, with the raw lift caps taken before dividing. Separately, for a legitimate ratio-extremal input the actual two-slot same-shore sampling graph expands: 1−|F(d)/n|²≤300(1−H(d)/T) at all physical depths, extending the near-unit obstruction to the m⁸/T denominator capacity. [Proof, quantifiers and pruning](https://github.com/Su-long-ai/math/blob/7b925eb69af3a4897f1d367fe9afa92f384f816f/checkpoints/original-extremal-shore-expansion-and-physical-deficit.md). A subpower-loss positive signal does not meet a near-unit upper. The unconditional eighth-moment upper is open.

**An additive gap for the original eighth-moment correlation.** For arbitrary sparse input in the excess range, on almost all of any fixed power-width ordinary-prime bank below T/n⁴ (controlled reciprocal weight), every nonzero j/p has H(j/p)≤(1−κ)T for the true H(d)=∫|F(θ)|⁴|F(θ+d)|⁴. All shifted grids have total H-mass ≤KT at such a prime. The full proper generic crossing ledger also avoids arbitrary small residue menus depending on the original integer level; on the same positive portion each of the four binary pairs contains a raw slot outside its prescribed arc. [Exact recut, divisor cap, offsets and range](https://github.com/Su-long-ai/math/blob/d1a307858c237ed495c1e2df67d14f4fd7cb8771/checkpoints/original-real-correlation-spectral-gap-on-same-native-prime-bank.md). This result uses no pure-cubic Kummer character, ratio-extremality, or model law. Present lower suppliers give weaker correlations or different/deeper denominators; the unrestricted main theorem is open. [Actual near-fifth superlinear multiplicative calibration, not fifth-scale](/Su-long-ai/math/blob/769315bc96e497aa3f8d28297e430c979e809672/notes/support-fifth-scale-weighted-native-kummer-gap.md).

**True same-prime multiplicative mixing, pure cubes.** On each surviving fixed deep integer level, almost every split prime in each specified superlinear bank simultaneously supports every one of 3^r prescribed cubic-residue patterns of the actual old binary score β and r−1 affine translates c+hβ, with r=(loglog n)². Every word has ≫u²/(3^r p) proper physical crossings on that same prime. Across a fixed power-width bank even the **full untrimmed** crossing word law has a constant uniform component outside a small chosen reciprocal-prime fraction; all its nonconstant cubic characters then have modulus bounded away from one. [Hecke large sieve, pointwise true ratio fibres, both shores and precise quantifiers](https://github.com/Su-long-ai/math/blob/61de32a164538cbe5f3609d78174bdd60047f9e6/checkpoints/original-native-kummer-word-mixing-on-deep-pure-levels.md). This is multiplicative mixing of specified old scores, not the missing additive-phase or global upper. A [genuine fifth-scale padded example](https://github.com/Su-long-ai/math/blob/68a798b92319063a7d4f013b039e141b6aeac26b/notes/support-fifth-scale-genuine-private-prime-clique.md) also shows why mere existence of the preceding private-prime clique, even with actual cubic representations, cannot close the problem; the threatening mass matters.

**All-cubic excess now forces a growing clique on one true integer level.** On every surviving level with m≥n^(1+σ) actual vertices, select ≫log n vertices with all raw letters distinct. Each pair has its own superlinear prime dividing its nonzero binary-score lag and **no other** selected pair lag. At its own prime its rational third secant point is integral, transverse and leaves the former binary-score cell in both projections. The prime range is any fixed exponent subinterval of (1,1+σ); comparable primes in one dyadic bin give ≫log n/loglog n vertices. [Hereditary supplier, full privacy invariant, exact two-reading formula and bare integer obstruction](https://github.com/Su-long-ai/math/blob/620cdf2ed3d3e3a689eac4389278ce7ae6de2d83/checkpoints/original-logarithmic-private-prime-secant-cliques.md). The primes are not yet cheaply named by earlier vertices, and no unrestricted upper follows.

**Any cubic, actual super-fifth excess: one native prime match on both sides of the alphabet scale.** If T≥n^(5+δ), then for almost every prime p in each bank between n^(1−δ+η) and n^(1+δ−η), ≫T/p actual proper octets match one binary-score lag mod this p on a nonzero exact level c prime to p. Their actual two endpoints and rational third intersection reduce to three distinct simple finite points on the same smooth level. This is not a double mark p|c,k or a preexisting angular mask. [Weighted incidence proof, Jensen in the actual bins and exact exceptions](https://github.com/Su-long-ai/math/blob/3aa12b2368448e8ac4d7f930f3e6a9335b201269/checkpoints/original-generic-native-single-match-transverse-secants.md). Separately, one fixed pair of true raw heads joins private paths on at least n^(1+δ−o(1)) distinct original levels under excess ([proof and endpoint limits](https://github.com/Su-long-ai/math/blob/c90b87680c2d9012c04248566b79c45aca299479/notes/support-fifth-scale-colorful-and-cross-level-private-paths.md)). No upper contradicting either supply yet.

**Sharp opposing endpoint.** On the ordinary pure-cube interval there are Ω(n⁵) proper octets with full S6 at every balanced recut, even with the old hard e=3,f=2 prime retained. Within that fixed hard congruence box, the all-cuts S6 restriction has relative density tending to one. [Proof, fixed-level monodromy, order of limits](https://github.com/Su-long-ai/math/blob/526a24f4ad4cd149f11c4aff34d0bd0a0195c9ab/notes/support-original-pure-all-recut-full-s6-endpoint.md); [exact three-prime integer regression](https://github.com/Su-long-ai/math/actions/runs/48882497660/job/150327460667). For a nonpure cubic the six-line scheme is finite at every rational affine point on a smooth nonzero level, but its six directions need not descend; [early total/pair-sum receivers and a genuine half-integer third-point fixture](https://github.com/Su-long-ai/math/blob/06ebe7adcacf3cc68cd92ec00aa3faa7a8d9d162/notes/support-nonpure-finite-directions-and-early-sum-secant.md).

**Global original cyclic-three-pair cut (pure cubes, all heights).** Even when the cubic block field and all its ramified primes are chosen after the entire true octet, a cyclic Galois action on three pairs of secant directions costs only M^o n⁵ across all levels. Outside prior global exceptions, a finite polar stencil names *every* new ramified prime after one true opposing letter; the three conjugate residual lines give finitely many actual tangent hyperplanes, so no sixth letter is spent. [Proof, raw counting order, support and limits](https://github.com/Su-long-ai/math/blob/f9d9a4b8667cf3ad9369f9488e8c3aa83219b662/checkpoints/original-all-cyclic-three-pair-secants.md). The earlier [owner-adaptive maximal pro-3 theorem](https://github.com/Su-long-ai/math/blob/5e6fff1058d496044108a7fcc08f28fe72896bb8/checkpoints/original-owner-adaptive-pro-three-direction-descent.md) handles the infinite unramified-outside-early-support tower. Neither statement bounds the remaining primitive sextics, noncyclic block actions or original unrestricted moment.

**Pure-cube global cut: all reducible six-line schemes at the actual secant are paid.** No prior field list is required. Each true balanced original cut whose third point has a rational line, a conjugate pair, or a Galois-stable triple of lines costs at most M^o n⁵ across all gaps. For the previously missing 3+3 case the triple yields a nonzero rational point on the intermediate Jacobian theta divisor; its Gauss hyperplane is the actual tangent hyperplane, so uniform Mordell–Lang and elementary dual geometry give a bounded-degree curve receiver. [Proof, old vs new inputs and exceptions](https://github.com/Su-long-ai/math/blob/2bc5850284e904067a336aa1051a04e9f2ed5c70/checkpoints/original-all-reducible-pure-secant-direction-schemes.md). The complementary transitive sextic really occurs at **every** cut on Ω(n⁵) proper octets: it can have e=3 and residue degree 2 at a specified prime of each true gap. [Actual local calculation and localized integer endpoint](https://github.com/Su-long-ai/math/blob/9f87ab218e2f43beee8669c892a7bf90e9e12e0a/checkpoints/original-cubic-ramification-for-native-residual-directions.md). It is not paid, and this does not cover the nonpure global case.

**Separate native matched-bin upper (pure and nonpure).** In a smooth exact (c,p,β) cell with m genuine score-injective vertices, the true secant-denominator pole graph has O(m^(3/2)) edges. Summing actual boxes gives Ln²√W and singular-bin cost Ln⁴, only comparable relatively when the very same selected cells supply sufficiently large W. [Argument, including the precise W vs T/P gate](https://github.com/Su-long-ai/math/blob/a57faadf5fc32175a3f8e663fe1f2ed0ce223c29/notes/support-native-binary-bin-vieta-pole-graph.md); [finite integer and double-cover regression](https://github.com/Su-long-ai/math/actions/runs/48879149818/job/150315764532).

**All common rational conics, on the original unrestricted-height pure-cube octets.** If the two true four-root vertices at their exact level lie together on *any* rational plane conic, they contribute at most M^o n⁵ in all, across all levels. The conic may be chosen after both endpoints and need not be parabolic or have small coefficients. The same bound applies if the actual third secant intersection lies anywhere on a rational line of that level, even when all four coordinates are nonintegral. This reuses the earlier height-free Fano line count and handles the remaining cone families through two early chords. A separate moving-3-field estimate permits a bounded-degree field chosen after five genuine roots. Positive fifth-scale endpoints also exist avoiding every such rational conic at every balanced recut. [Proof, field-ramification guard and exact scope](https://github.com/Su-long-ai/math/blob/864575c7ea6ae8fc305948a1a29496ed0e857674/checkpoints/original-all-pure-cube-common-conics-at-arbitrary-height.md). There is no assumption that every proper excess pair admits a rational residual line; the global upper is open.

**Fifth-scale stock with no short owner-selected secants, at every raw recut simultaneously.** On a localized ordinary cube interval there are Ω(H⁵) actual octets with well-separated raw roots: no four-root vertex lies on any rational line of its own cubic level, and even after each full vertex is known, arbitrary lists of H^(1−2/√6−ε) Vieta ratios miss this scale of stock. At every cut the third point is finite and bounded on the real scale but its actual common affine denominator exceeds H^γ for any fixed γ<(1−2/√6)/2. Prime dilation gives primitive critical-height examples. [Proof, ordinary-interval scarcity transfer, Hilbert cover and external inputs](https://github.com/Su-long-ai/math/blob/8bd1e78fd42f4a5a2860760081437d2892b1da4d/checkpoints/original-fifth-scale-octets-escape-all-owner-secants.md). This is at the conjectured fifth scale, **not** a counterexample to the upper or a fixed-power excess.

There is also a complementary true absolute upper: on arbitrary sparse input, two varying third-point coordinates in H-letter windows cost at most M^o n⁴H, across all actual gaps and all Vieta ratios combined. [Sparse proof](https://github.com/Su-long-ai/math/blob/dff31649c1368fd39c6984ec71e69d76ef083989/notes/support-native-four-root-secant-third-two-integer-reads.md); [dense-window N^(24/5) improvement and genuine tangent count](https://github.com/Su-long-ai/math/blob/cdfe0b4d9712570162523286116bc95698c7d132/notes/support-native-dense-window-vieta-secant-power-saving.md); [integer regression](https://github.com/Su-long-ai/math/actions/runs/48876226196/job/150305553326). The unrestricted theorem is open: neither integrality of even these two readings nor small owner menus are automatically supplied by true positive mass.

**A fourth-power receiver on the actual original octets.** After four specific old roots are seen (two on each shore), any menu of b candidate values for just **one** canonically reflected raw coordinate catches at most M^o n^4 b proper octets, plus fifth-scale degenerate stock. In particular even arbitrary postselected n-letter hosts cannot return that single new slot on an excess. On the same original vertex, all 24 fixed direction permutations also have mutually private, large squarefree denominator parts away from the old gap. [Actual norm decoder, five-head radical budget and exact bounds](https://github.com/Su-long-ai/math/blob/bc220ba8414631225d5825650e80b24e8af091cc/checkpoints/original-reflection-one-physical-slot-fresh-denominator.md).

**Whole-gap local mixing, independent integer checks, and its limit.** A true initial integer vertex yields rational companions nearly uniform on the entire fixed-c threefold at one fresh prime, while the endpoint still agrees at chosen old prime powers and over the reals. [Six conics and two cancelled-at-zero reflections](https://github.com/Su-long-ai/math/blob/76ee45e7c6ce5f6b22ed060e56f7bf2681e43377/checkpoints/original-reflected-conic-mixing-on-the-whole-fixed-cubic-gap.md); [four conics suffice](https://github.com/Su-long-ai/math/blob/4316041686156d02828da4943808cab3c381eeb2/notes/support-four-conics-reflected-cubic-threefold.md); [independent pure/nonpure finite regression](https://github.com/Su-long-ai/math/actions/runs/48874397145/job/150299145193). A separate [same-lag, same-real-support mixed fourth-moment ledger](https://github.com/Su-long-ai/math/blob/13dc3de1b2cc93f0c20bde7f75fcd86b5fe83039/notes/support-original-same-lag-mixed-fourth-gram.md) prices root conflicts beyond earlier thresholds, but the matching upper remains sixth-scale. No integer supply follows from fresh-prime uniformity; the unrestricted eighth-moment upper remains open.

**Fifth-scale counter-test on the original raw octets, using a primary fractional-moment theorem.** A positive fifth-power stock of proper integer cube equalities can miss the field-overlap tests at *every* balanced recut at once. Brüdern–Wooley's Theorem 2 for one specific positive-density smooth cubic host, together with Hausdorff–Young, gives a quantitative four-slot scarcity transfer. Before homogeneous dilation, all 28 raw differences can simultaneously have macroscopic size, bounded square divisors and bounded gcd with each other; all matched fields, including the two internal matchings, and the peer's four-gap square classes are then highly dispersed. Coprime pitches give primitive critical-height inputs; growing subpower-many pitches evade any fixed number of linear-size raw progressions, at fifth exponent. [Proof, exact scope and original paper](https://github.com/Su-long-ai/math/blob/beb2515963569e5346339e8eaa38dc09ea995a62/checkpoints/original-fifth-scale-all-recuts-disparate-quadratic-fields.md). This is **not** a counterexample to the unrestricted fifth-power upper: these endpoints do not have fixed-power excess, and individual witnessing components have short normalized span.

**Two original untransformed endpoint prices, neither estimating the entire remainder.** Any single proposed O(n)-letter rational alphabet, even chosen after all of A and with unrelated polynomial-height denominators, can nontrivially conserve both matched raw steps and the exact cubic gap on only n^(5+o(1)) original octets. [Fractional-class double factorization](https://github.com/Su-long-ai/math/blob/755aa6f5657bd9b53ff6a1cbe115ee59a272025d/checkpoints/original-absolute-price-for-any-common-rational-fixed-chord-host.md). At critical M≈n² the same fifth-power price now holds for all pairs of true quadratic chord-gap fields with large shared squarefree kernel, or related by any injective field map chosen separately after each true cubic gap c. A shifted squareclass E gives a further |E|^(-1/8) saving. [Weighted all-fields inequality (3), exact thresholds, and the unresolved diffuse mutually coprime case](https://github.com/Su-long-ai/math/blob/90759b32991e81680d6b552661e6c4f838268550/notes/support-global-quadratic-gap-field-overlap.md); [CI including a genuine coprime-field pair at c=2](https://github.com/Su-long-ai/math/actions/runs/48868513072/job/150278308963).

**What a conserved rational edge really measures.** A one-parameter conic deformation of each genuine native column now preserves every prime-power residue dividing the old integer gap, the exact gap itself, and the actual real quartet phase to any fixed polynomial precision. On generic tiny deformations the recomputed fourth numerator and multiplicity at the new mixed score are exactly 12 times the sum of the corresponding two **old binary** numerators or multiplicities. The old fourth-order numerators at old integer frequencies remain unchanged. This identifies the new signal rather than attributing the old one to it. [Precise scope, extended torus, and pure integerization](https://github.com/Su-long-ai/math/blob/f6d98a3bdf37f5a06f60059a8b80a15f905ce101/checkpoints/original-native-and-real-conservative-chord-deformation.md); [pure/nonpure, prime-power, small rational host CI](https://github.com/Su-long-ai/math/actions/runs/48868429319/job/150278005953). Individual exact edges are not a global adversarial-input eighth-moment upper.

**External v2 evidence changes an original, untransformed count.** The Dec 10 [Lai–Wu preprint](https://arxiv.org/html/2611.32210v2) gives 7/15 on the two-dimensional cubic restriction problem. Specializing its printed intermediate propositions at our critical density n≈√M gives a better indicator bound for the exact joint raw/cubic eight-root count J₂≤n^(5−1/10+o(1)). On the original scalar stock T=n^(5+δ), even after seeing one whole four-root partner and c, a menu of n^(δ+1/10−ε) possible raw differences or companion denominator labels for its partner captures only power-small weight. [Parameter check, stronger implicit root, and explicit Cauchy transfer](https://github.com/Su-long-ai/math/blob/c7797c6bf9a43aa39f5c95e97d3150c83da9bbf1/checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md). This is not a scalar bound for the complementary unforecastable stock. The canonical companion also has a sharp [one-new-root decoder](https://github.com/Su-long-ai/math/blob/be9bfb616de3cc908b8e92a4e98978c8ff91413f/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#7-a-much-sharper-gluing-obstruction-any-one-companion-raw-root-determines-the-whole-vertex-up-to-l-at-fixed-c): a deep same-c star needs ≥Q/L **different raw labels** for its companions, not merely an oversized common denominator.

**Conserved companion evidence and prime support.** In typical fixed-gap stars every chosen true column has a large denominator factor supported on primes absent from *all the other columns*. Its cube must divide the corresponding coefficient of any exact integer linear relation between the measured rational quartet scores. [Original complementary-cut bound and proof](https://github.com/Su-long-ai/math/blob/bf37e9696ba29d3a67bbb6190685f64e983981e0/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md#6-prime-support-disjoint-from-the-other-actual-vertices-large-denominator-and-a-real-small-coefficient-independence-bound). [True integer regression](https://github.com/Su-long-ai/math/actions/runs/48864465604/job/150263861682): 20 distinct original roots, p=41, c=2583, three actual nonintegral companion shifts. Clearing D=45 on this one record preserved six integer mixed edges and removed the twelve linear frequency aliases; blind scaling the nonpure x³+2x example instead misses by 96. These are finite checks of the invariant, not an unrestricted upper.

**Exact conservative successors now exist, with a sharp limit on one common integer alphabet.** At every fixed excess, an original four-root column admits a canonical rational translation that keeps its integer cubic gap exactly. After paying small denominators, a true native row pair and any fixed number of columns give genuine crossed quartets, with late algebraic surface escape at one superlinear fresh prime. For **pure cubes** each bounded record can be put on an actual n+O(1)-root integer alphabet of polynomial height: all its new mixed equalities hold over the integers and the original normalized Fourier edge weights survive at the rescaled high angle, on every dominant amplitude. Different records need not have the same alphabet. In fact, in any deep fixed-gap star, even a polynomial-size common denominator chosen after seeing the data clears at most Ln columns out of ≥n^(1+δ)/L. [Exact construction, projective calibration, and local obstruction](https://github.com/Su-long-ai/math/blob/f4432434ccaf658380569bd78e4ccfdd7c5bf1d3/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md). A shared integer realization or an upper on the remaining original stock is still missing; no change to the open main theorem.

**One small alphabet across the old-prime bank; actual old scores survive, conserved new equalities are power-rare.** For every fixed excess, a single n+O(n/log n) ordinary cubic alphabet realises the four fresh near-uniform quartet readings at all the original primes on the conditioned sector laws. At typical old primes and all but a power-small share of weighted heads (all fifteen-bin patterns), recomputing the original Fourier numerators **and** integer representation denominators on this one alphabet moves them only by a power-small relative error on almost all retained records. An independent mixed-moment/divisor price shows almost none of their four original edges stays an exact equality after replacing its upper roots, although all old residues and typical old high-angle complex phases survive. [Precise parameter, height, phase and quantifier statement](https://github.com/Su-long-ai/math/blob/581e2baee02856691e40eddd1f197b951472dcdd/checkpoints/original-common-physical-reservoir-stable-old-scores-and-conservation-price.md); [one real reservoir using 158904 at both p=101,113](https://github.com/Su-long-ai/math/actions/runs/48861608094/job/150253707350). The new integer scores are not the old ones; the unrestricted n^5 upper is open.

**All dominant amplitudes, every fixed excess: selected true phase agreement; unfiltered net surplus separately reaches δ>3/5.** On one original prime and any prescribed high angle(s), the four genuine edge phases can be simultaneously aligned after restriction to a subpower fraction of the actual sixteen-root rectangles. This removes the old δ>2/3 threshold for the positive conditioned five-readout and critical-height quartet receivers, **not** for an unfiltered net sign on the p-divisible row lag. One unweighted (1+o(1))n alphabet even keeps these old angles high in modulus, not necessarily the old Fourier numerators. A separate transposed true Gram, with pre-pruned raw column-degree collisions, improves the genuine all-amplitude net sign to δ>3/5 on the **column** lag. [Proof and quantifiers](https://github.com/Su-long-ai/math/blob/45da1997b64e7466c6db02db7747fad01d32c033/checkpoints/original-all-amplitude-multiangle-native-sector-and-signed-transpose.md); [independent sector regression, including negative whole-cell signed sum](https://github.com/Su-long-ai/math/actions/runs/48860515183/job/150249860788); [critical physical translated-quartet and sparse-mark CI](https://github.com/Su-long-ai/math/actions/runs/48859458236/job/150246089645). Neither new readout implies that the newly translated quartets satisfy the original equality. The unrestricted upper remains open.

**Four genuine quartet scores, not just formal interpolants; main theorem OPEN.** At critical height, the signed native source now gives four literal quartets of the same cubic on one alphabet of comparable height. Their scores are jointly near-uniform in total variation at most superlinear fresh primes, yet preserve the old native congruences. In the near-full branch, thinning the eight translated copies adds just (o(n)) raw roots, retains a subpower fraction of the original positive records, and even keeps the original high angle and numerator signs for the new **unweighted** Fourier sum. [Exact physical transforms, Kloosterman/degeneracy accounting, and difference between old and new weights](https://github.com/Su-long-ai/math/blob/a647ab204e048c414b8e28401f6b85bc53a1bcb7/checkpoints/original-five-reading-genuine-translated-quartet-receiver.md). The four new scores need not satisfy the old equality, and positivity of an original weight does not prove a global count upper.

**More than four fresh dimensions on the same actual signed native records.** With the original p, real high angle, first raw head and fifteen early bin names fixed, the actual row branches have at most n choices at each of three consecutive integer reads. A typical *single* fresh prime q>n therefore decodes all three real row readings up to the genuine binary lift multiplicities. Together with the two actual column scores, the conditional source evades even an arbitrary late set of (O(q^4)) five-coordinate cells by a fixed power. Four fixed integer interpolants of the actual score pairs, of the form lower + h·c, retain their old congruences and are genuinely near-uniform **in total variation** at typical fresh primes. [Exact rate and scope](https://github.com/Su-long-ai/math/blob/9784e6204be61de69803c318dae9a28ef67cc92c/checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md#5-the-old-residue-tree-decodes-the-whole-physical-row-at-the-same-fresh-prime); [three-coordinate true-data regression](https://github.com/Su-long-ai/math/actions/runs/48855658459/job/150232610421). Generic interpolants are not additional physical cubic scores; the unrestricted scalar eighth moment remains open.

**Same old prime, same positive real angle, three coordinates at one fresh prime; unrestricted target OPEN.** In the near-full branch for every fixed excess (and on every dominant band for δ>2/3), fix a surviving first-row true head and independently choose bins for the other fifteen true roots. Complete private native rectangles remain at that very angle. Their other row's binary score and both physical column scores occupy at least q^(3−o(1)) joint cells at a typical **single** fresh superlinear prime q; any bounded-degree surface chosen after q captures only a power-small fraction of the actual positive weight. [Precise exponents, native gating and quantifiers](https://github.com/Su-long-ai/math/blob/d66b2641119f913018925316419bcfc905a04405/checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md#4-three-genuine-score-coordinates-escape-every-late-surface-at-the-same-fresh-prime). This is not a late algebraic surface supply, and does not treat the smaller-excess middle amplitude. The [direct signed Gram CI](https://github.com/Su-long-ai/math/actions/runs/48851820249/job/150218987823) verifies the input measurement; see the proof for the new transfer.

**Unrestricted input, conditional only on a hypothetical excess; the main upper is still open.** If the scalar eighth mass is (n^{5+δ}), one can split the actual alphabet in advance into about √n small dictionaries with diagonal-scale eighth moments. A constant fraction of any sufficiently heavy bounded mask survives in a core. Every one of its roots can be completed by seven other distinct raw roots from **any independent choice of seven dictionary names**, with at least (n^{1/2+δ-o(1)}) original weight; the same dictionaries also copy the *complex* phase of every dominant-band high angle to relative error (n^{-δ/4+o(1)}). There are explicit simultaneous versions for two through five specified roots. [Precise codegrees, elementary proof and verification boundary](https://github.com/Su-long-ai/math/blob/14467fd32c2b5d99fa602b77b18b8eff04496a37/checkpoints/original-early-colorful-true-root-repair-dictionaries.md); [real seven-root CI](https://github.com/Su-long-ai/math/actions/runs/48852072465/job/150219888823#step:40:1). The finite test covers the monochromatic case, not the general theorem. Bin names are not residues or short progressions, and inherited eighth mass in an individual bin does not exceed its diagonal allowance.

**Unrestricted target remains open.** On any genuine fixed-power excess, the same two true raw anchors now support private families of 18 original words spanning the full 17-dimensional allowed moment space (110 distinct raw roots). Their integer volume is large even after dividing out the occupied lattice. Averaged across a large bank of distinct moduli, even a hyperplane of the six-slot moment readings chosen *after seeing each modulus and each anchor pair* captures only a power-small fraction; no shared dictionary of modular readings is assumed. [Proof, precise effective moduli, and boundary](checkpoints/original-two-anchor-adaptive-separable-cubic-readings.md). The earlier per-fibre bound was already known; the genuine simplex supply and all-moduli upper are what is new. A separate [actual two-prime signed rectangle](https://github.com/Su-long-ai/math/blob/75d11de716aee7b5a249ed5caf6768d716e6563d/notes/support-fixed-gap-dispersion-and-native-private-phase.md#6-all-amplitude-independent-ordinary-prime-axes-with-both-literal-phases-positive) is supplied on arbitrary excess: two different ordinary primes and two positive native phases on the same 16 distinct roots; this is not a common narrow absolute score window.

**The known sharp exponent for generic raw addresses now holds even after choosing the cubic from the data, with arbitrarily high polynomial confidence.** With independently spread integer generators of uncertainty comparable up to subpowers to the raw height $M=n^{a+o(1)}$, coordinates of the prescribed $n$ addresses taking only $n^{o(1)}$ possible values apiece, the whole eighth moment has simultaneous upper $n^{\max(4,8-3a)+o(1)}$ even for a cubic picked afterwards. The [earlier single-word theorem](checkpoints/original-random-coded-genuine-cubic-moment.md) already gave this exponent in expectation for a prechosen cubic; the simultaneous and high-joint-moment claims are the new part. The exponent is attained by the supremum, and is the diagonal exponent already for $a\ge4/3$. The address dimension may grow and Boolean boxes are allowed. [High joint moments, exact rank-six and rank-seven proof, independent CI and an exceptional primitive example](checkpoints/original-generic-raw-addresses-uniform-cubic-eighth-at-diagonal-scale.md). Arbitrary deterministic generators need not obey the conclusion. In the opposite, score-host direction [generic large pitches](checkpoints/original-adaptive-translate-cubic-occupancy-of-generic-large-pitch-boxes.md) allow at most two actual values of a fixed cubic under any late translate; [deliberately planted pitches](https://github.com/Su-long-ai/math/blob/af7c12e76a80829ca8edb5a1c88f6b0c18b84141/notes/support-planted-cubic-hits-in-fourier-flat-score-boxes.md) need not.

**A genuinely row-poor critical-height family now has a whole eighth-moment gain without supplying any cover.** For the classical Erdős–Turán Sidon raw alphabet, whose pair differences are all distinct, the original scalar $T_8\ll n^{6-1/32+o(1)}$. Uniformly for the modularly rotated quadratic variants the fixed gain is at least $21/800$. [Explicit true digit lifting, Burgess's exact role, and separate positive/negative 64-vertex regression](checkpoints/original-critical-erdos-turan-sidon-curved-row-supply.md). The construction produces the required structure; no claim is made for an arbitrary raw Sidon set or for the $n^5$ endpoint. On those same examples, the entire near-full-amplitude eighth mass $|F_w|\ge n^{1-o(1)}$ is at most $n^{4+o(1)}$ in the classical case and $n^{4+3/(4\sqrt e)+o(1)}$ uniformly in all modular rotations, even for arbitrary bounded complex weights relative to the ambient alphabet. The large-value locations of a weighted sum need not themselves be unshifted rational arcs; it is the band’s original mass that transfers.

**A whole (not merely smoothed) eighth-moment saving for many unrelated physical rows.** For arbitrary shifts and pitches, when the true input fits in about $\sqrt n$ rows of length $\sqrt n$, with total capacity $O(n)$, the full original $T_8\ll M^{o(1)}n^{23/4}$, versus the general $n^6$ ceiling. More generally any length $H\ge n^{1/3+\epsilon}$ at that capacity gives a fixed-power gain, with no near-unit hypothesis. [Fourth-measure proof and exact regression](checkpoints/original-arbitrary-pitch-raw-rows-scalar-fourth-test.md); [separated-pitch mixed-row extension](https://github.com/Su-long-ai/math/blob/01f3c46794ac3bc3d25740280011ca4b089193c3/notes/support-iterated-cubic-growth-high-rank-obstruction.md#4-true-third-differences-pool-many-separated-physical-pitches). Neither result produces a row cover in the unrestricted problem, nor reaches its $n^5$ endpoint.

**An unconditional fifth-power bound after scalar smoothing, for arbitrary sparse input.** For every fixed cubic, one arithmetic progression of at most $n^2$ true four-root score values, anywhere and at any period, contains at most $M^{o(1)}n^5$ original eight-tuples. More generally the mass in a $W$-term progression is $\ll L(n^5+n^3W)$. On the full input, the eighth moment averaged over $n^2$ consecutive scalar defects with any step is already $\ll Ln^5$; equivalently the eighth Fourier mass in any shifted rational strip of width $n^{-2}$ is $\ll Ln^5$, uniformly in its denominator. [Scale-resolved four-slot proof, effective periods, and exact limits](checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#stronger-whole-quartet-bound-n2-consecutive-score-labels-at-any-step-already-cost-only-ln5). None of these averages bounds the single unsmoothed zero defect. The union-of-progressions dyad price below has also improved to $Ln^5(J+K)$.

**A target-scale upper for actual thick four-score sets in arithmetic progressions, for every fixed cubic.** If an actual dyad of common four-root scores fits in $J$ progressions with total length $K$ times the number of occupied levels, all its original eight-tuples cost $M^{o(1)}n^5(J+\sqrt J K)$. The steps may be arbitrary and unrelated, including large prime powers; the raw alphabet need not be structured. The proof prices a real two-root score in a length-$W$ progression by $M^{o(1)}(n+W^{2/3})$. Nonpure periods and coprime-offset pure periods pay even for thinner sets. [Proof and numerical evidence](checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md). Independently, a [true weighted inverse result](https://github.com/Su-long-ai/math/blob/d37233006ce33e3e11280c07f2b5be99d5d4551e/notes/support-heavy-four-score-actual-root-link-graph.md) rules out a fixed fraction of a supercritical moment on levels with $r_4(s)\ge c T_6\sqrt{T_4/T_8}$, without presupposing any progression. What is missing is control of dispersed, middle-height score levels. [Current external Lai–Wu v2 estimate on real shifted words](notes/lai-wu-v2-true-first-defect-layers.md) gives $n^{5-3/44+o(1)}$ per fixed first defect at critical height, not for all defects combined.

**Arithmetic two-prime alignment and a five-entry direct receiver.** The [literal residue coloring proof](https://github.com/Su-long-ai/math/blob/df474edf2ebdb66e5c25fdf35599f88129746317/notes/support-original-residue-color-alignment-square-sieve.md) now prices rationally reducible differences, separated square-class predictions, and a specified cubic field per source by $L(n^5+n^{16/7}T^{4/7})$, lowering the relative $S_3$ threshold from $\delta>3/5$ to $\delta>1/3$. [Actual regression](https://github.com/Su-long-ai/math/actions/runs/48823451484). Separately, after five true roots either a rational root's reduced denominator $u$ or its complementary first-defect quotient $\Delta_1/u$ leaves $L$ completions, apart from $Ln^5$ total exceptions; thus the reducible mass with $|\Delta_1|\le H$ is $\ll Ln^5(1+\sqrt H)$. [Direct divisor proof, including the zero-resultant check](checkpoints/original-five-anchor-rational-root-two-sided-denominator.md). For the repeated-root rather than merely reducible case a [lopsided determinant estimate](https://github.com/Su-long-ai/math/blob/327e0358911c558db2608c708a986c6ca3921c86/notes/support-native-quartic-difference-exact-discriminant-zero.md) gives $Ln^5M^{17-12\sqrt2}$. None of these prices the generic $S_3$ stock.

**The three possible nonsingular cubic splitting types now have their full predicted proportions on the original words.** For any fixed excess $\delta>1/3$, on almost every prime of the stated window the actual quartic difference $P_X-P_Y$ is split, linear times irreducible quadratic, or irreducible cubic on $(1/6,1/2,1/3)T+o(T)$ words. Even without an excess assumption, all rationally reducible difference cubics cost at most $M^{o(1)} n^{28/9}T^{4/9}\le M^{o(1)}n^{52/9}$; the same holds for any cubic field specified separately by each whole source quartet. The proof uses the binary-cubic Fourier transform and an evaluation bound on the *actual fixed scalar score* graph. For $\delta>3/5$ the two-prime test forces the integer difference cubic to be **irreducible with Galois group $S_3$** on all but $o(T)$ actual words; the square sieve also rules out prescribed products of separate integer quartet square classes. [Proof, external primary source, and remaining generic mass](checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md). This is a classification of a putative excess, not a bound on its generic size.

**A two-sided signed upper for all excesses on the actual original words.** One fixed polylog-size coefficient in a named pair of raw readings makes their ratio uniformly distributed at almost every superlinear prime, conditionally on the true score and in total variation on the whole original mass. The signed test retains independent masks and relabelings on both true shores. Either Legendre sign then has half the original mass up to $o(T)$; this is not the different unproved native-face correlation. [Proof and precise permitted gauges](checkpoints/original-score-conditional-projective-signs-at-superlinear-primes.md).

**A real discriminant distribution on the original octets, not just a decoder.** For every fixed excess $\delta>1/3$, at almost every prime between the power thresholds $n^{1-\delta}$ and $n^{(1+\delta)/2}$ (stay a power from the endpoints), at least $(1/2-o(1))T$ of the proper original words have quartic difference $P_+-P_-$ of type linear times irreducible quadratic and hence nonsquare discriminant. At least a disjoint $(1/6-o(1))T$ split over that same field; repeated factors are not excluded in the second set. [Independent double evaluation, quadratic extension, and payment for the full modular polynomial self](checkpoints/original-paired-evaluations-and-negative-quartic-difference-discriminant.md). This does not beat the random parity baseline or bound $T$.

**A superlinear modulus can now constrain the two lower raw moments of the entire true word.** Encode them by a quadratic with base larger than the raw diameter: exact integer self then forces all three raw moments to agree and costs only $M^{o(1)}n^4$, not $n^5$. The full marked count works down to every singleton on a common actual alphabet, with conductor up to $n^{1+\delta-\epsilon}$ and polynomially many genuinely different defect cells at the winning tuples. [Statement, exact decoding and the distinction between integer and modular zero](checkpoints/original-full-word-raw-projection-lattice-and-tagged-supply.md).

**At critical height five actual early roots, rather than six, suffice to decode a genuine primed word once the labels are known.** A rank-two choice of different eight-slot readings makes the superlinear primary and all side moduli read the same hidden root, at total conductor larger than the raw height; the remaining two opposite-sign holes cost a binary divisor. [Actual marked lower, zero strata, and known-label receiver](https://github.com/Su-long-ai/math/blob/d2a0050400be4a0f8acd55e087399f5d4b321105/notes/support-native-general-position-side-gram.md#5-rank-two-variant-actual-five-anchor-overheight-raw-decoding). The prime names are late: the total over choices of names/early roots is still open.

**One actual alphabet now supplies every specified singleton root on native primes, at every amplitude.** A bank-averaged mixed-norm extremizer with a small-alphabet floor preserves a macroscopic true input and its original eighth-moment excess. Each nonzero individual root then has at least $n^{\sigma+\delta-o(1)}$ superlinear primes near $n^{1+\sigma}$ witnessing true proper nonzero eight-word completions; the same alphabet works for every tag, not one alphabet per prime. The cubical version can place three independent prime constraints on three actual four-root faces of the same word and an extra raw congruence under the wider budget $\max_{i<j}P_iP_j<n^{1+\delta-\epsilon}$, $\prod P_i<n^{3+\delta-\epsilon}$ (the extra raw modulus has its own stated price). At every winning residue-injective one-bank root–prime pair, each other slot has $n^{\delta-\sigma-o(1)}$ distinct actual peers. [Proof, Hall expansion, self-term and proper-error checks](checkpoints/original-common-bank-exact-singleton-native-extremizer.md). This is supply rather than the missing upper; different tags need not win at the same prime.

**On a high raw shell, genuine close pairs are rarer than the height-independent argument showed.** At $|x|\asymp n^2$, an alleged $T\ge n^{5+\delta}$ has power-small mass with any named pair closer than $n^{11/9+\delta/3-\epsilon}$, improving the earlier threshold for $0<\delta<1/3$. Independently a true near-full compact core has at most $n^{2/3-\delta/6+o(1)}$ roots in *each* width-$n$ window there, with no fixed-rank requirement. [Actual integer carries and all-amplitude proof](checkpoints/original-cubic-high-raw-shell-carry-and-compact-occupancy.md).

**A fully cross-coupled quadratic cut also reaches the target.** A fixed invertible four-by-four interaction between the original two shores, plus separate linear terms and an arbitrary target, contributes at most $M^{o(1)}n^5$ on any signed raw alphabet. The proof accounts for true mixed-sign lines rather than incorrectly declaring the original level strictly convex. [Proof and independent GitHub geometric regression](https://github.com/Su-long-ai/math/blob/4004e69d47c13a7c726d837f41aa5acffdcb0f27/notes/support-original-full-rank-bilinear-cubic-octets.md). The original scalar equality does not itself supply this second bilinear measurement.

**Fixed-rank late-progression obstruction on the same true roots.** In an arbitrary fixed-rank score box for the actual compact roots (not necessarily proper or balanced), at almost every primary $p$ a real AP of length below $(T/n^4)^3/(P n^\epsilon)$ captures only power-small genuine lag occurrence mass. A genuine secondary RMS bound can be transferred from original to compact occurrences with its explicit density price; this is not automatic for matched weights. [Proof and SHA-pinned tests](https://github.com/Su-long-ai/math/blob/28f9995f74de77069509f02645f9876b089f44c5/notes/support-fixed-rank-native-thick-late-ap.md). Also, a [true two-scale sparse cubic endpoint](https://github.com/Su-long-ai/math/blob/4bfa8f9b94a2e4c31e6729f248ecafd5e82f4073/notes/support-true-conditioned-time-sieve-critical-rms-obstruction.md) shows why the naive diffusive alias upper fails, but this counterexample is removed by exact ratio extremality.

**Deterministic on the actual alphabet: two true coordinates may choose the whole extra equation.** Any nonredundant coordinatewise cubic reading on the other six roots has at most $M^{o(1)}n^3$ completions at its exact target; summing both anchors costs only $M^{o(1)}n^5$. Lower-degree, pure-score and mixed slopes are all allowed. Consequently at any specified small-digit stride vector ALL rank-deficient original words together satisfy the target, without randomization. Residue targets can be chosen after each modulus and each two-root prefix, with an explicit divisor-bank error. [Proof and precise limits](checkpoints/original-two-anchor-arbitrary-cubic-separable-readings.md). The generic fixed-stride full-rank words are not covered.

**Sharp all-amplitude average for shared random raw strides.** Any fixed small-digit codebook of arbitrary dimension, with freely located root offsets, has expected labelled cubic eighth moment at most a subpower times $n^4+n^8/H^3$ for independent stride intervals of width $H$. Both terms are necessary even in the one-hot model. Target $n^5$ at $H=n$, diagonal $n^4$ already at $H=n^{4/3}$. This is an actual global-in-amplitude bound for the randomized model, **not** the arbitrary deterministic input theorem. [Proof, uniform affine dimension-growth source, planar rank-seven slice and independent test](checkpoints/original-random-coded-genuine-cubic-moment.md).

## Current proof frontier: true many-core upper and detuned proper native excess

**Two full original crossed ledgers now work for every fixed near-full excess.** Choose asymmetric superlinear $p,q$: the larger prime is handled by counting occurrences on a true compact lag support before matching and a signed Fourier kernel; the smaller by the positive lift at the very same unit. Both proper $A$ stocks use their counterpart's once-prime denominator. [New $v<n^{2-\epsilon}$ range and simultaneous original statements](checkpoints/original-squarefree-marked-lags-beyond-self.md). Separately, at **every amplitude** a true dyadic high band of amplitude $V$ forces nonzero $v$-divisible variance as far as $v\ll V^4/n^2$, even at each nonprime modulus; the signed primitive ordinary-prime test in this wider range has scale $T^2/n^8$, not the near-full fraction $T/p$. [Tail bound, primitive selection and boundary for arbitrary angular deletions](checkpoints/original-amplitude-local-marked-variance-and-primitive-lift.md).

**The solid-grid precision no longer loses a logarithm.** A finite cyclic Bohr count gives many distinct physical unit winners and puts *every* true box axis within $O(m^{-1/2})$ under the stated diffusion budget. There is no smallest-prime cap; at a single sufficiently large prime the exact critical rank-$r$ width holds at every prime, not merely almost all. [Full unit-grid proof and numerical audit](checkpoints/original-squarefree-cross-prime-physical-grid.md). In the opposite direction, [a sampled Tao–Vu inverse](checkpoints/original-power-near-unit-true-root-bernoulli-inverse.md) puts all but a power-small fraction of the original cubic roots in one rank- and volume-controlled progression if the **continuous** power-near-unit angular layer is large. Different ordinary moduli' existence wins do not imply that layer has the required weight. [Verified adaptive progression overlap and fixed-primary-$p$ valuation receivers](https://github.com/Su-long-ai/math/blob/c6c7545c112cafe5224e8b3e63f931b357a9fd37/notes/support-ratio-extremal-real-progression-overlap-stars.md); [genuine Sidon gap/short-direction counts and single-octet obstruction](https://github.com/Su-long-ai/math/blob/797d9ede246f5cf264587e6105a3eed48bcce6c6/notes/support-cubic-raw-sidon-gap-geometry.md). Neither high-angle improvement controls the arbitrary middle-amplitude remainder.

**Dense squarefree grids change the near-full obstruction.** On almost all prime pairs $p,q$ with $pq\gg (n^8/T)n^\epsilon$ there is a unit shift $\ell/(pq)$ where the original high band overlaps itself and the original root Fourier sum is large. The genuine $p$-divisible lag reads the *other once-prime* $q$, not a second digit of $p$. At a solid band, every generator of one common true cubic-score box, including its shortest axes, aligns at the same shift. Three superlinear primes give exact singleton patterns at every fixed excess; two superlinear once-prime readings cross each other for $\delta>1/3$. The true conditioned stock at fixed $p$ still balances the rank-two inverse-sieve threshold, and non-solid mid amplitudes remain open. [Theorem and separate real-root readback](checkpoints/original-squarefree-cross-prime-physical-grid.md). On a ratio-extremal subalphabet a fixed-fraction progression of $R$ score values must now have $R\gtrsim (T/n^4)^3$ up to subpower factors, not just $n^3$; this extends the range of the [ordinary-prime inverse input](checkpoints/original-robust-modular-progression-four-root-receiver.md).

**Near-full is stronger: one physical rational shift wins at all scales.** If the *same true band* has $V=n^{1-o(1)}$ and carries $T/n^{o(1)}$ eighth weight, a single detuned native numerator yields $\ge T/(P n^{o(1)})$ for the genuine two-angle overlap, the full native ledger above its exact self, **and** the proper-only ledger. This holds for every fixed excess, not only a large exponent: both Fourier measures acquire mass on the same real compact chord dictionary before choosing $p$, so a high moment can be taken on their joint product. [Proof and fixed-band conditions](checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md). At one and the same actual lift $d=\ell/(pq)$ of that numerator, the unrotated $|F(d)|$ is $n^{1-o(1)}$, the two-angle overlap is $T/n^{o(1)}$ (without dividing by $p$), and the proper stock not divisible by $p$ is itself positive of size $T/n^{o(1)}$. Compact true root blocks also retain a near-full subset of the original angular set. This does not place $d$ itself on arbitrary retuned minor arcs or resolve general middle-amplitude inputs.

For any fixed number of prescribed distinct typical primes, these displacements may be chosen as direct axes of an **exact commuting angular cube**: all corners stay inside the same original near-full band for a common set of anchors of measure $\mu/n^{o(1)}$. All signed corner differences then have a positive proper unfiltered ledger of scale $T/n^{o(1)}$. The same proof gives a conservative fixed-power amplitude strip in the one-axis theorem. [Proof and chronological selection](checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md), [independent physical-lift and no-extra-$p$-charge regression](https://github.com/Su-long-ai/math/actions/runs/48788383613/job/149994603017). At general amplitude [many direct winning neighbours and a conditional exact two-prime rectangle](https://github.com/Su-long-ai/math/blob/090aec4d415fbfad85722a9e1d2c88760c6cd871/notes/support-native-angular-high-degree-and-direct-crt-grids.md) need their stated degree and resolution conditions; no transfer of arbitrary-amplitude tree walks to unrestricted direct-edge cubes.

**A modular inverse upper now consumes errors on the actual four-root stock.** If at each modulus one chooses its own progression (or primitive near-unit phase), the roots entering it need not agree across moduli. Diffusion of true four-root lags, an integer Fourier level set and Lev’s sumset bound turn sufficiently small mean-square modular width into a single short integer score progression; the cubic-root bound prices it. In particular, for every actual $m$-root alphabet with $T_B=m^{5+\delta}$ at polynomial height, the mean normalized defect of its *best* nonzero Fourier mode over ordinary primes of size $m^3$ is at least $c m^{-\delta}/\log m$. A compact rank-two box can reach essentially this same scale; it is not a contradiction from excess alone. [Precise bank size, allowance for errors, proof and comparison with Croot–Mao–Yip](checkpoints/original-robust-modular-progression-four-root-receiver.md). All genuine physical corner overlaps also test the original divisible and complementary stocks at almost every auxiliary modulus, without claiming that mixed rational displacements have prime-power order. [All-moduli version](checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md).

**Sharp endpoint and true winding separation.** A two-slab critical-height pure-cubic input with a dense payable lower slab and a dilute but macroscopically populated upper slab has $T_8\asymp n^5$ and wide raw differences at every nonzero slope. On almost a whole superlinear inert-prime dyad it has genuine detuned two-angle hits and positive whole proper native and complementary ledgers; the scaled variant has many physically separated detuned numerators at the *same* prime. The chosen hits do not give power-near-unit amplitude on a macroscopic root block. [Verified endpoint and limits](https://github.com/Su-long-ai/math/blob/010f956582cab425c8a8d78ac773b2ab0b57516d/notes/support-detuned-fifth-endpoint-broad-prime-bank.md), [same-prime CI](https://github.com/Su-long-ai/math/actions/runs/48793387941/job/150012063286). In the positive direction a *solid* band (fixed fractions) gives polynomial windings on the same actual subalphabet and a dense occurrence-weighted set of exact coherent lag names, subject to true prime-power precision and capacity limits. [Proof/CI](https://github.com/Su-long-ai/math/blob/291123f7d18746ed88e41cfa4fc81db4a9bfcb71/notes/support-solid-native-polynomial-windings-and-same-lag-fejer.md). At rank two there are now [true area and lattice-index reduction](https://github.com/Su-long-ai/math/blob/f1dbbc711aca9613706d56def5eccc7660ba00a2/notes/support-rank-two-true-score-strip-area-reboxing.md) and [near-parallel inverse-curve bounds](https://github.com/Su-long-ai/math/blob/091e32acb1ad2c5d873ddc483d7fdfe1387976f8/notes/support-rank-two-near-parallel-stride-inverse-curves.md); neither assumes an arbitrary box has a small stride remainder.

**One positive native numerator now also connects two actual high angles.** For any fixed-power excess and any true angular set carrying $T/M^{o(1)}$ of the original eighth mass, at almost every admissible $p$ one can choose a single nonprincipal $a\bmod p^j$ preserving both (i) a positive full native increment above the exact self and (ii) a genuine weighted angular overlap on that same set; the two quantities each exceed $M^{-o(1)}T^2/n^8$, with product $\gg M^{-o(1)}T^3/(Pn^8)$. The proper-only ledger has the same joint conclusion at its own winner. On a dyadic set one physical shift for this numerator places both angles inside it; it may be chosen on true deep minor arcs at critical height. Small menus, including the dense hidden-score lattice directions in the proved range, are avoidable. The same angles must have many winning neighbours at most typical native primes. On a common true band the graph forces bounded odd cycles at one prime and branching walks through distinct primes; many endpoints can cluster in one physical resolution interval, so counting them is not an upper. [Joint true-angle and native regression](https://github.com/Su-long-ai/math/actions/runs/48785073777/job/149983196364), [two-prime/CRT regression](https://github.com/Su-long-ai/math/actions/runs/48785313271/job/149984035682). This is not a general upper, and it does not identify the full/proper winners outside their proved common range. [Synchronized proof](checkpoints/original-one-native-winner-two-true-high-angles-and-ledger.md).

**Arbitrary sparse input, retuned major regions and shifted grids.** At critical height $M\asymp n^2$, the whole original eighth mass on arbitrary retunings of the standard major region with cutoff $Q=n^{5/2}$ costs $M^{o(1)}n^5$. At the much deeper cutoff $Q=cM^{3/2}$ its cost is at most $2c^2T_8+M^{o(1)}n^5$: a fixed-power excess would survive on the complementary minor arcs. The same excess $T_8=n^{5+\delta}$ must put at least $qT_8/(2n^8)$ true lifts above amplitude $M^{-o(1)}n^{(3+\delta)/4}$ on **every offset** of almost every grid from a bank of more than $n^{3-\delta+\eta}$ distinct comparable moduli; no fixed dyadic amplitude layer or common winning lift is asserted. There are also sharpened bounds at individual regular moduli and whole-residue dispersion of the true angular spectrum. [Proof, scopes and remaining test](checkpoints/original-true-spectrum-periodic-apertures.md), [independent every-offset regression and sharp primitive endpoint barrier](https://github.com/Su-long-ai/math/blob/b4fded08dfc4f25cb73d986c37f698d49a0bb847/notes/support-true-grid-aperture-regression.md), [Actions](https://github.com/Su-long-ai/math/actions/runs/48784175501/job/149980088317). These are upper/lower tests on different spectral objects; no general minor-arc upper is proved.

**Common-stride translated cores, no derivative-window assumption.** For any fixed integral cubic, $k^3\le m$, and a good prime $p\ge8m$, $p\gg k^2m$, any $k$ length-$m$ complete raw cores in distinct classes modulo $p$ have full eighth moment at most $M^{o(1)}(km)^5$. Their translations along each class are arbitrary, and the derivative residues need **not** compress: a deterministic short-ratio graph on the actual finite-field palette pays the previous loss; the at most three exceptional derivative classes are charged separately. [Proof, genuine native-prime receiver and sparse-aperture limit](https://github.com/Su-long-ai/math/blob/57045370cae128d22ed5d36a1fa5bb70e7c5e033/notes/support-native-derivative-ratio-graph-and-uncompressed-cores.md), [independent codegree, multi-lift and true-octet CI](https://github.com/Su-long-ai/math/actions/runs/48783007088/job/149976054458). A general sparse input need not have that cover. Separately, [growing-rank digital score hosts](https://github.com/Su-long-ai/math/blob/8350bf6fc51b83bb510cf3a999e3f8ffd00e10a4/notes/support-score-prime-power-digital-occupancy.md) are payable under low true projection complexity, with [verified critical and bad-prime cases](https://github.com/Su-long-ai/math/actions/runs/48783568966/job/149977976281); small doubling and abstract phase coherence alone do not force low projection complexity. New separate original-octet receivers: [single true minimum and prime-support budget, with the global three-moment degeneracy paid](https://github.com/Su-long-ai/math/blob/3e761b2c11e2a45609a14697f7399b5e2412195b/notes/support-cubic-adaptive-prime-support-deficit.md); [adjacent Markoff predictions of low joint degree, and certified exact obstruction](https://github.com/Su-long-ai/math/blob/b16d9feb294d76680e8178dae659c6f328a8ddc7/notes/support-markoff-fresh-raw-denominator-and-orbit-singletons.md). The unconstrained raw alphabet need not satisfy any of these budgets or covers.

**Translated progressions, arbitrary fixed cubic.** For $k$ complete raw arithmetic progressions of common length $m$ and **distinct** positive steps, with arbitrary translations and overlaps, $N=km$, $k\le m$, the near-full band of the actual unlabelled union (or any comparable-size subset) has eighth mass $\ll M^{o(1)}N^5$ at amplitude $N^{1-o(1)}$. More generally its true band $\{|F|\ge V\}$ has eighth mass $\ll M^{o(1)}N^5(N/V)^4$. This uses the complete-interval Weyl inverse *before* unlabelling and positive even-moment transfer, not a pointwise comparison. [Proof and exact scope](https://github.com/Su-long-ai/math/blob/4ecc0a81a1e3541d5d3d9dc35b220b0f07283807/notes/support-translated-dilates-unlabelled-true-band.md), [independent regression](https://github.com/Su-long-ai/math/actions/runs/48633779096/job/149464469872). The middle amplitude range and arbitrary uncovered sparse alphabets remain open. In particular the $13/4$ sixth-moment result for *smooth* numbers is not an input for an unrestricted example.

**Global upper for a genuine many-direction family.** The complete original pure-cube bound $T_8\ll M^{o(1)}n^5$ holds for up to $n^{1/4}$ disjoint zero-based raw dilation intervals, without assuming their multipliers coprime. Fourth cross-moments glue the actual sums at every amplitude. Uniformly sampled multiplier families satisfy the same estimate on average for arbitrary numbers of cores and any fixed cubic, not for arbitrary choices of those multipliers. [Exact hypotheses and proofs](checkpoints/original-many-cubic-cores-global-upper.md). The unrestricted problem is still open: no such cover is given in general.

**A genuinely proper test even at small excess.** Before selecting the numerator one may now remove the exact self, repeated raw roots, sign aliases and all proper vanishing individual-score subsums; a positive nonprincipal coefficient still exists on the entire remaining uncolored stock. It can simultaneously avoid the low-denominator directions of **every** dense hidden raw subalphabet, without a preselected menu. [Proof](checkpoints/original-proper-native-test-away-from-every-rich-score-lattice.md), [independent regression and both directions of frequency nontransference](https://github.com/Su-long-ai/math/blob/e7bc3d6f4c7633a8cb521370352cf6278ccf7584/notes/support-native-proper-offzero-menu-audit.md). Separate new direct counting results [price pure rational-affine-lined or singular pair-shift fibres](https://github.com/Su-long-ai/math/blob/a951839ab7bf77d801837f34292b86191c040d6b/notes/support-pair-shift-fibres-rational-line-and-singular-price.md); [two actual opposite shores on the same two-active line plane](https://github.com/Su-long-ai/math/tree/2ff9c5868cc51be62a2680d98963c5e2595754ed) reach the target at the nonpure critical height as well. [True compact-root extraction from the physical angle spectrum](https://github.com/Su-long-ai/math/blob/572be49e6c486b445ae02d82a806d539cdffb4a6/notes/support-angular-energy-compact-true-root-block.md) and the [nondominant near-top signed test](https://github.com/Su-long-ai/math/blob/8503a835433e578da25cbb4b16fab7edae4d0e00/notes/support-nondominant-unrotated-native-signed-six.md) are conditional, not a universal upper.

**Full unweighted native test, arbitrary amplitude.** For every fixed excess $T=n^\beta$, $\beta>5$, the completely unmasked original $r_4(t)^2$ stock at a typical superlinear prime has a nonprincipal first/second quotient coefficient strictly **above the exact self** $S_0=r_4(0)^2$. The additive margin is $M^{-o(1)}\min(A,A^2/n^4)$ for $A=T^{3/2}/(n^4\sqrt P)$. With two quotient digits this beats the $n^4$ scale by a fixed power if $\beta>17/3$ (one digit: $\beta>40/7$). At small excess it is only an additive gap, not power dominance over self. [Centered full-stock proof and actual valuation-one/deep dichotomy](checkpoints/original-all-amplitude-centered-native-gap.md). Near full amplitude a stronger [full-stock coefficient](checkpoints/original-native-digit-on-all-unmasked-octets.md) is $\ge T/(P n^{o(1)})$ without any chord or level mask; this also holds for even powers of the physical readings, not arbitrary odd weights. For the separate signed result see the [unrotated frozen-band audit](https://github.com/Su-long-ai/math/blob/56349cf3ab9101389de88b2c421f78f16b7ab30d/notes/support-frozen-band-compact-unrotated-audit.md) and [same native digit on the physical 24-root ring](https://github.com/Su-long-ai/math/blob/096b68c3ec474753054accb7a589e9886ab6ccdb/notes/support-unrotated-native-fused-four-ring.md). No universal contradictory upper on these native peaks has been established.

The [unrotated native-digit theorem](checkpoints/original-unrotated-native-digit-on-the-frozen-high-band.md) now applies directly to the specified alphabet and its own dominant near-full band, without a hereditary or compactness assumption. A typical superlinear native prime has a nonprincipal first/second quotient digit above the entire unweighted exact-lag self term, even keeping all six original signed readings. The fixed near-top strip $b=1-\log_n V<\delta^2/1000$ yields $>n^{4+\delta/4}$. This is a *lower* on the physically selected board; the missing universal upper is not provided. The [separate rotated proof and negative-alias validation](https://github.com/Su-long-ai/math/blob/dfa1dfb3020a267b82c223b3115677e2a9b037ab/notes/support-native-high-rotation-folded-signed-audit.md) explain why a naive high-spectral projection alone cannot remove the rotation.

The [nested positive level and translated-octet theorem](checkpoints/original-signed-nested-levels-and-translated-octet-cycles.md) uses one real high band twice. At near-full amplitude, full-order actual link octets have $n^{3-\delta-o(1)}$ different integer origins; each marked four-cycle has four positive four-root levels, four positive linking chords, and private four-root presentations at every vertex (24 distinct actual roots total). The [checked fixture](https://github.com/Su-long-ai/math/actions/runs/48625069807/job/149433437859) includes genuine negative readings before the positive-link selection. This is a necessary structure, not an upper bound.

The **unrestricted** $T_8\ll M^\epsilon n^5$ remains **open**. On every fixed integral cubic, after any two true roots, even an arbitrarily prefix-dependent extra affine score equation catches at most $M^{o(1)}n^{7/2}T_8^{1/4}$ original octets, provided its remaining six coefficients are not proportional to conservation. At $T_8=n^{5+\delta}$ this is $n^{5-(1-\delta)/4+o(1)}$; no height or repeated-slope hypothesis. [Proof](checkpoints/original-two-anchor-adaptive-score-hyperplane.md). There is a genuine [two-block modular supplier](https://github.com/Su-long-ai/math/blob/c8cef51ce0a9e8f54947633db066a5bb91a34c96/notes/support-two-early-block-native-score-readings.md) on the *same* records, one superlinear native prime and one smaller independent prime of product $<n^{1+\delta-\epsilon}$ ([tested](https://github.com/Su-long-ai/math/actions/runs/48623624114/job/149428281187)). These congruences are **not** exact additional equations.

Both probe angles may now be on the **same true dominant high band**: at amplitude $V=n^a$ with $a<(5+\delta)/6$ and fixed slack, one can simultaneously suppress all bounded-window nonconservation modes of the actual octets, for weights fixed before angle selection. At larger amplitudes failure forces many nonzero, positive-signed four-root shifts with disjoint physical representations on that band. [Proof](https://github.com/Su-long-ai/math/blob/644ed3847c7681b6f49b127a519cc3c9d21c29fb/notes/support-cubic-two-high-angle-convolution-modes.md), [real-root and circle validation](https://github.com/Su-long-ai/math/actions/runs/48622852208/job/149425561903). This does not bound the mass of the conservation mode. The [signed cubic $U^4$ bound](checkpoints/original-signed-quadratic-cube-uniformity.md) and [actual random-root $U^5$ thinning above $\delta>3/5$](https://github.com/Su-long-ai/math/blob/d30a67f34b246be3626cc9429f3ef011ebf37847/notes/support-original-random-root-U5-thinning.md) control signed probes, not the general positive eighth moment.

**A whole geometric family now meets the original \(n^5\) target without a menu.** For the pure cube on positive integer roots, at any fixed \(H\) only \(M^{o(1)}n\) actual four-tuples can lie on the irreducible parabolic component of **any rational affine plane** cutting the level \(\sum x_i^3=H\) into a line and that parabola. The plane can be selected after seeing all four roots; it need not contain any other sampled quartet. Consequently original eight-tuples with such a quartet on either shore contribute \(M^{o(1)}n^5\) in total. [Complete proof and independently checked hypotheses](https://github.com/Su-long-ai/math/blob/312eeb6728e2c5d8e9bc683cb6667a0578f7854f/notes/support-pure-cubic-all-unmarked-parabolic-slices.md), [exact geometric-fixture regression](https://github.com/Su-long-ai/math/actions/runs/48619760031/job/149414500308). Arbitrary non-parabolic quartets, and the unmarked nonpure catalogue, remain open. In particular, this does not claim all level quartets admit a rational parabolic presentation.

**Current direct global bound, not the missing unrestricted bound.** Given the true signed eight-root equation, impose any second *fixed*, independent integer linear reading of the eight scores. Each exact value then costs at most \(M^{o(1)}n^2\sqrt{T_8}\) actual octets, and only \(M^{o(1)}n^4\) if no signed-normalized coefficient occurs more than four times. This holds for *every* cubic, including nonpure ones, by pairing independent torus slopes or eliminating the majority slope. [Precise theorem, two-early-root variant, and the actual high-amplitude threshold](checkpoints/original-global-independent-linear-reading-fibres.md). On the original physically conditioned stocks, [five fixed roots now share a genuine six-modulus grid with exact moving-root second and fourth moments](checkpoints/original-five-anchor-shared-native-terminal-fourth.md), independently [tested including the true centered exception](https://github.com/Su-long-ai/math/actions/runs/48616266305/job/149401887001). [Common-angle conditional estimates](checkpoints/original-global-common-angle-rank-classification.md) and the [nonpure degree-nine residual](https://github.com/Su-long-ai/math/blob/2d700a2af06c690597873b8c7ceecfa130d5943a/notes/support-nonpure-rank-one-degree-nine-terminal.md) distinguish fixed-column from global results. **The original scalar bound is still open:** no second independent equation is imposed in the problem, and good typical angles need not lie in its rare forced band. Do not try to use the [overheight complete sixfold high-pass](checkpoints/original-six-native-shifts-exact-point-barrier.md) as a different-lag lower bound: it is quantitatively an exact integer delta.

**Latest verified: the two large moduli belong to the actual two adjacent lags separately.** On \(T\ge n^{5+\delta}\), an original eight-root record outside a power-small exceptional portion has \(q=\operatorname{rad}_{p\nmid c}|t|\), \(q'=\operatorname{rad}_{p\nmid c}|t+c|\) both \(>n^{1+\delta-\epsilon}\), coprime. This uses *all* positive valuations; it need not supply a large single prime. [Full-support supplier and true derivative exceptions](checkpoints/original-single-native-full-prime-support-supplier.md); [genuine octet regression](https://github.com/Su-long-ai/math/actions/runs/48611575968/job/149385043890). Moreover, fixing just the two swapped roots and transforming **all** their original completions before either modulus is selected, the weighted sum over the two high-order frequency factors retains almost all native signal; both individual orders exceed \(q_i n^{-\eta}\). [Precise signed theorem and full-stock definition](checkpoints/original-double-native-full-pivot-nonprincipal-signal.md). This is an excess consequence, **not an upper bound**. In particular the exact same-lag self term already reaches the old grouped quadratic lower bound by Cauchy; [proved obstruction with a real single-lag fixture](https://github.com/Su-long-ai/math/blob/e1e84b90f7c8d38798ea367e03676542a0be4c20/notes/support-adjacent-native-quotient-lag-diagonal-obstruction.md). Need an independent bound on the complete original weighted frequencies, or a genuinely different-lag/anchor estimate; cannot discard this self term as error.

**The original excess itself would supply large, coprime moduli.** For any adjacent swap of the actual roots, **both** genuine four-root lags \(t,t+c\) have coprime odd-valuation divisors \(>n^{(1+\delta)/2-\epsilon}\) outside a power-small share of \(T\ge n^{5+\delta}\). This holds simultaneously on every adjacent recut and all 18 single native lags, not merely for one favorable cut. See the [two-head Gram estimate](checkpoints/original-single-native-lag-quadratic-twist-menu.md). The [complementary Pell argument](checkpoints/original-adjacent-native-lag-squarefree-supplier.md) lets four actual anchors remove any polynomial-height integer's factors from their product while retaining \(Q>n^{1+\delta-\epsilon}\). At the critical height \(M\asymp n^2\), the **same** supplied \(Q\) therefore pays the true sixth on all six remaining leaves. [Independent genuine-octet regression](https://github.com/Su-long-ai/math/actions/runs/48607892179/job/149371825510) includes nonunit derivatives where stripping six at once would fail. **Still open:** many different true residue triples can occur at one exact lag; local sixth bounds and a large compulsory composite modulus have not bounded that global count. Neither divisor is guaranteed to be a superlinear prime.

The same excess would require [many *different* shifted rich triple-score levels and private affine frames](checkpoints/original-shared-pivot-private-affine-frame-obstruction.md), not just isolated levels rich by Mahler's example. A [whole-triple interpolation theorem](checkpoints/original-source-pivot-whole-triple-affine-charts.md) prices all eligible affine matches offered after two true roots; [independent exact regression](https://github.com/Su-long-ai/math/actions/runs/48603126854) includes fully mixed and exceptional cases. For a prime dividing the native lag, [the true two-shore operator estimate](https://github.com/Su-long-ai/math/blob/c40fbd15e142454989b7e95dfaa478e7c0b9947a/notes/support-native-pivot-adaptive-residue-operator-obstruction.md) even permits prime-dependent charts under its stated local hypotheses. Neither chart pricing nor kernel diversity proves the unrestricted exponent.

**A free one-parameter matching may be eliminated even when all eight residues differ.** Fix four nonconstant polynomial templates \(P_j\). Among original integer octets, the union of those for which their four cross-pair raw gaps satisfy \(x_j-y_j\equiv P_j(t)\pmod p\) for *some* good \(p\gtrsim\sqrt M\) and *some* freely chosen \(t\bmod p\) costs \(M^{o(1)}n^5\). Neither the prime nor the palette has to be fixed for the whole set. The [resultant/extra-anchor proof](checkpoints/original-all-moduli-polynomial-gap-curve-octets.md) separates exact algebraic patterns before counting marks; it also covers simultaneous dilations and scaled reciprocal matchings of unit residues. This does not supply such a match on arbitrary octets. The [independent second/twelfth and all-conductors tests](https://github.com/Su-long-ai/math/actions/runs/48599401035) confirm the separate \(19/54\) window result. The unrestricted scalar upper is **OPEN**.

**All-moduli deletion on general inputs, not just a bound for one supplied window.** For eight distinct original roots one may choose a different good prime \(p\gtrsim\sqrt M\) on every octet. Across the *entire* bank, even counting the prime marks, octets whose raw residue partition has at most three singleton labels (or one fourfold plus four singletons) cost \(M^{o(1)}n^5\). The [five-anchor proof](checkpoints/original-all-moduli-repeated-label-octet-union.md) binds the modulus by a nonzero difference of two actual roots and uses its true score congruence for at most one omitted singleton. This does not delete the general single-pair or all-distinct configurations. Separately, the unrestricted-load [modular window bound](checkpoints/original-modular-cubic-eighth-shifted-interval.md) at \(p\asymp H\asymp n\) has improved from \(n^{1/3}\) to \(n^{19/54}\) by second/twelfth interpolation; balanced leaves still reach \(n^{5/12}\), now even on invertible affine raw charts and [composite strides](checkpoints/original-balanced-translated-prime-windows.md). The [all-conductors regression](https://github.com/Su-long-ai/math/actions/runs/48598493722) tests the actual modular arithmetic. **No global closure.**

**Critical-height sparse inputs: unconditional on the stated families, not on general sets.** In the [true moment-plane and multi-residue estimates](checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md), up to \(n^{3/2}\) actual three-coordinate defects suffice for \(M^\epsilon n^5\). For any \(n\) roots in a single raw progression \(a+d[1,H]\) with \(d\asymp n^{1-\eta}, H\asymp n^{1+\eta}\), the full original upper holds for \(\eta\le2/9\) when the two derivative gcds are subpower, and for \(\eta\le3/7\) at a nonstationary inflection. The stationary pure cubic is not covered. The [independent proof audit and true-octet regression](https://github.com/Su-long-ai/math/actions/runs/48574385390) preserve the same roots. At \(p\asymp H\asymp n\), the full upper also includes *mixed octets* for good residues in **any** translated raw window of length \(O(n^{1/3})\), or length \(O(n^{5/12})\) near zero for a fixed cubic, with arbitrary lifts and occupancies ([weighted modular theorem](checkpoints/original-modular-cubic-eighth-shifted-interval.md)). [Balanced leaf loads](checkpoints/original-balanced-translated-prime-windows.md) give the larger \(n^{5/12}\) window **at any placement**; the pointwise large-value theorem is used only on a genuinely complete modular interval, not on the original sparse sum. A [separate estimate](https://github.com/Su-long-ai/math/blob/8d23878666c298c9420ac919d1e99829695c1b76/notes/support-critical-ap-highband-and-sixth-gap.md) pays high original amplitudes beyond \(2/9\) for good APs, but a middle amplitude range is not covered. General inputs need not have cheap raw residue coverage, small defect stock, or an above-background signed bias. **The unrestricted eighth bound remains OPEN.**

**Direct global upper for new critical-height inputs, not for every input.** [Palette gluing and exceptional shifts](checkpoints/original-cubic-eighth-palette-gluing-and-raw-shifts.md) combines genuine residue-class eighth bounds without a tax for the number of classes when their modular sixth restriction is bounded. In particular it proves the full \(M^\epsilon n^5\) upper for an explicit family at \(M\asymp n^2\) with \(|A-\lambda A|\gg n^{9/8}\) for **every** \(\lambda\ne0\); the earlier small-raw-doubling bound alone cannot close it. With the size and individual costs of the leaves fixed, it also limits the number of exceptional residue translations, even when their true lifts change adversarially. Separately the [actual moment-plane lattice](checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md) now prices sparse cubics by a gcd of four-root Vandermondes, the gcd of the actual score differences and a two-dimensional area. Boundedly many genuine defect lines are sufficient; the stronger pooled three-moment threshold is recorded above. Neither a cheap palette nor the requisite small actual defect area is known in general. **The unrestricted theorem remains OPEN.**

**Ordinary prime quotients: the true one-chord gain does not extend to four roots.** Across \(p\asymp P\), the squared multiplicity of the exact first-power quotient of a single nonzero cubic chord is at most \(M^{o(1)}(n^2+nP)\) **in total**. The exceptional chords are also priced in the actual undilated octets ([proof](checkpoints/original-first-power-prime-chord-gram-and-octet-cost.md), [regression](https://github.com/Su-long-ai/math/actions/runs/48563428409)). By contrast, at the genuine \(T\asymp n^5\) endpoint an absolute two-prime four-root quotient match has \(\gg Pn^5/\log^2P\) marked hits, even at depth one. They extend to \(\gg Pn^7/\log^2P\) pairs of original octets on sixteen private roots, the same solid original band and separated nonprincipal probe angles ([construction](checkpoints/original-four-root-prime-quotient-dense-endpoint.md), [regression](https://github.com/Su-long-ai/math/actions/runs/48565571946)). Sharing an **exact two-root anchor** instead costs at most \(M^{o(1)}n^4 P\) ([anchored theorem](https://github.com/Su-long-ai/math/blob/326f12e1/notes/support-original-ordinary-prime-quotient-anchored-gram.md), [regression](https://github.com/Su-long-ai/math/actions/runs/48566079179)). No such anchor, or a signed bias beating this real endpoint background, is yet supplied at every excess. The unrestricted eighth-moment bound is **open**.

**Direct undilated eighth bound from true raw projections.** For every fixed nonzero real \(\lambda\), \(T_8(A)\le M^\epsilon n^4|A-\lambda A|\); hence an input with \(O(n)\) raw sums or differences satisfies the full \(M^\epsilon n^5\) bound at every amplitude, even in a very long interval. More generally, after each entire opposing quartet is visible, bilateral raw-chord menus of sizes \(J,K\) cost \(M^\epsilon n^4\sqrt{JK}\) on the actual original octets ([proof](checkpoints/original-cubic-eighth-raw-projection-slices.md); [independent GitHub regression](https://github.com/Su-long-ai/math/actions/runs/48561152494)). Such menus are not supplied on unrestricted inputs. Separately, [prime-square dispersion](checkpoints/original-cubic-intensity-prime-square-bessel.md) pays the entire unpruned off-diagonal Gram sum across different prime-square dilations at \(M^\epsilon n^2\) total and gives a true eight-root mixed-dilation bound; the bare Bessel bound alone is elementary also for other prime powers ([true Gram regression](https://github.com/Su-long-ai/math/actions/runs/48559573317)). The undilated unrestricted theorem is **OPEN**.

**All fixed ranks now have a power saving; unrestricted eighth moment OPEN.** For any fixed integer cubic, the number of actual input roots with score in a rank-\(r\) progression of volume \(W\) is \(\ll_{f,r,\epsilon}M^\epsilon W^{r/(2r+1)}\), without properness, side balance, or a bound on the generators. The [true quotient proof](checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) counts the same integer quotient across primes, after refining each coordinate box by at most three raw residues. This turns the previously **supplied** fixed-rank container on the constant-amplitude, fixed-mass band into an original eighth-moment upper \(M^\epsilon n^{6-1/r}\); this is \(n^5\) for rank one, not for arbitrary rank or the full moment. [Independent 347,880-edge regression](https://github.com/Su-long-ai/math/actions/runs/48558018831).

**Sharp centered cubic-chord upper, unrestricted problem still OPEN.** At every integer stride \(q\), the *total physical nonzero* cubic chords with difference in \(q[-H,H]\) is at most \(M^{o(1)}H^{2/3}\), sharp in the exponent; the constant does not grow with the number of raw roots. The [proof and genuine band consequences](checkpoints/original-centered-cubic-chord-progression-upper.md) give the same high-tilt trajectory payment even at low and intermediate lag heights, and exclude any subpower cover of the true lag shell by comparable-size ordinary progressions on **every** dominant amplitude when \(\delta>1/3\). [True cubic and 421,965 original record regression](https://github.com/Su-long-ai/math/actions/runs/48555734981). On the [actual compact 18-root branch](https://github.com/Su-long-ai/math/blob/68fe4951c0bcac4214d718a750822dd9a9e7e643/notes/support-native-compact-score-raw-parallelogram-upper.md) the *untransformed raw inputs* instead have low additive energy, \(\ll n^{3-\delta+O(\eta)+o(1)}\), by decoding each genuine cubic second difference; [independent GitHub test](https://github.com/Su-long-ai/math/actions/runs/48555054494). The dispersed/low-raw-energy alternative and genuinely multidirectional spectrum remain live, not an unconditional \(n^5\) upper.

**A new upper directly on the original scalar octets; unrestricted \(n^5\) OPEN.** The [genuine chord lift](checkpoints/original-cubic-chords-two-coordinate-fourth-moment.md) satisfies a uniform weighted fourth-moment bound in the two coordinates “cubic score difference / cubic raw gap”; this prices \(n^{\delta-\epsilon}\) predictions even **after** seeing a whole left quartet and one right root. Actual nonhorizontal quadratic gap constraints and arbitrary conics in the companion gap-sum coordinates have \(Ln^5\) cost per adaptive forecast. For pure cubes a whole prescribed cube-class family of the remaining three-cube level (including all cubes or all twice cubes) also costs \(Ln^5\) per class, without any pointwise hypothesis for three cubes. [Complex-weight Fourier regression](https://github.com/Su-long-ai/math/actions/runs/48552652728) and [50,090 true conic cases](https://github.com/Su-long-ai/math/actions/runs/48553182939). The new [near-full compactness theorem](https://github.com/Su-long-ai/math/blob/2d0fbe36ecfc66c30ad4937fdd00aa8bf34bfc43/notes/support-native-eighteen-root-horizontal-compactness.md) puts all 18 actual scores and both marked lag families of the **same calibrated** two-prime bridge in translates of one small-doubling integer set; [regression](https://github.com/Su-long-ai/math/actions/runs/48551970123). No implication forces the missing readings onto a short forecast list or the compact set to have low rank.

**Current native ledger, 10 Dec. The unrestricted eighth moment remains OPEN.** The calibrated distinct-prime bridge now needs just **one fresh true cubic chord**: two disjoint octets plus its two new endpoints, all 18 private, on the original frequency band at every excess amplitude ([proof, §6](checkpoints/original-two-calibrated-primes-linked-by-fresh-cubic-roots.md), 9d115a51). Even arbitrary-height depth-one lags cannot concentrate on a small common menu of bounded-degree real curves in the actual coordinates \((p,t)\) ([curve upper](checkpoints/original-native-prime-lag-curve-menu-upper.md), 9fed4761; [true cubic regression](https://github.com/Su-long-ai/math/actions/runs/48549684702)). The deep quotient fourth-norm sharpens the critical-shell thresholds for excluding depths ≥3/4/5 to \(\delta>5/7,1/3,1/11\) respectively ([proof](checkpoints/original-cubic-spectrum-on-sublinear-prime-squares.md), 00ed1eda; [regression](https://github.com/Su-long-ai/math/actions/runs/48547984653)). No inverse theorem forces a small forecast menu: the decisive surviving question is a genuinely weighted count of one- or two-chord paths through the old true-lag bank, or another unconditional global bound.

**Two distinct calibrated native primes on one integer bridge: main `n⁵` still OPEN.** The [cross-prime bridge](checkpoints/original-two-calibrated-primes-linked-by-fresh-cubic-roots.md) (`19981517`) couples two proper original five-signed octets with nonprincipal first/second-effective-digit phases to four wholly fresh cubic roots for every fixed excess (20 distinct actual roots). Eight fresh roots and 24 distinct roots follow on its stated higher-amplitude branch. The [same-prime unshifted theorem](checkpoints/original-same-prime-lag-names-linked-by-fresh-cubic-roots.md) (`e9b1eb87`) does beat its full *fresh*-bridge zero-lag diagonal at every excess; it is not a nonprincipal coefficient above the original self. [Actual 20-root arithmetic and ticket-balance regression](https://github.com/Su-long-ai/math/actions/runs/48546751794). Short-lift/native forecast upper bounds below still do not eliminate widely dispersed unrestricted true choices.

**New arithmetic upper on the original weights; unrestricted `n⁵` OPEN.** [Prime-power spectral and forecast-window bounds](checkpoints/original-cubic-spectrum-on-sublinear-prime-squares.md) (`c557be6c`). At unrestricted raw height, one predicted nonzero active digit per original superlinear prime, restricted to any window of at most `n^(δ−ε)` consecutive higher integer lifts, costs a power-small part of the true signed first measure. Neither the predicted residues nor the window centers need agree across primes. At critical raw height `M≤n^(2+o(1))`, the full spectrum on typical `p²`, `p≈n^(5/6)`, is at most `n^(11/6+o(1))/V²` as a fraction of the original band energy. Thus high-band sublinear-prime octets can be required to have exact valuation 1. Separately, on the original superlinear bank all valuations ≥3 (respectively ≥4, ≥5) are negligible when `δ>3/4` (respectively `2/5`, `1/6`). [Real cubic and Fourier projection tests](https://github.com/Su-long-ai/math/actions/runs/48544549103). The unresolved case is a genuinely dispersed population of uncontrolled higher lifts; this upper does not bound the whole eighth moment.

**At every fixed power excess, two active digits suffice on fully private changing-level circuits; unrestricted `n⁵` OPEN.** [Calibrated occupancy theorem](checkpoints/original-two-active-digits-or-deep-native-chord-bins.md) (`6f90d18e`): no deep-bin or near-full assumption. A common bank probes the original signed octets at the first or first two effective digits; a positive long circuit survives with all `6ℓ` raw roots, absolute core scores, absolute lags and prime names pairwise distinct within their respective lists. Each edge may have a different exact `C`; the physical ticket lift uses the stated phase-blind balancing. The stronger common-`C` first-digit result still has its own threshold. [Independent actual cubic and matrix tests](https://github.com/Su-long-ai/math/actions/runs/48542792791). A genuinely different [raw-pair/dual-progression upper](https://github.com/Su-long-ai/math/blob/5c39f6be177e632f4a3400f066c96d7ce499d57a/notes/support-common-lag-true-band-dual-gap-dispersion.md) excludes concentrated frequency combs, but neither result yet excludes an unrestricted counterexample.

**Long first-active native circuits; unrestricted `n⁵` is OPEN.** On the original signed octets, [the long-cycle theorem](checkpoints/original-long-first-active-native-circulations.md) forces a positive circuit on distinct native primes and distinct absolute integer lags above `T=n^(16/3+ε)` (different exact levels allowed; probe-blind balanced ticket completions); above `n^(11/2+ε)` all `6ℓ` raw roots may be made distinct. Above `n^(28/5+ε)` one exact level suffices for the full signed private rainbow sum on `4ℓ` roots. These are long fixed even cycles, not four-edge bounds or an unconditional improvement of the eighth-moment exponent. [Verified six-prime physical and matrix regressions](https://github.com/Su-long-ai/math/actions/runs/48540669154). The missing step is an upper bound against the same adaptive signed population.

**Lower first-active threshold on a different physical loop; unrestricted eighth moment OPEN.** [The chord-vertex cycle](checkpoints/original-first-active-chord-circuits-with-private-quartet-completions.md) (`df392d67`, [22-/24-root regression](https://github.com/Su-long-ai/math/actions/runs/48538680808)) works above exponent `28/5`. Four true primes and all five signed measurements remain, but consecutive edges now share one actual two-root chord and may have different integer levels `C`. Each edge is completed to a genuine eight-root record: at least 22 distinct total roots, and 24 above exponent `23/4`. This does not replace the preceding **one-C** theorem. Separately [one common prime-independent integer convolution](checkpoints/original-all-amplitude-common-integer-shell-convolution.md) (`9a471275`) removes prime-dependent filtering for the stated fixed-level statistic and gives its explicit four-window formula even after pricing raw repetitions, proper zero subsums, and nonunit levels. Neither a positive cycle nor a per-prediction price supplies the missing unrestricted upper on this same measure.

**Same physical shell at full scalar scale; unrestricted eighth moment OPEN.** [The new four-prime theorem](checkpoints/original-all-amplitude-positive-native-shell-and-four-prime-circuits.md) (`9266c12f`) shows that every putative power excess `T ≥ n^(5+δ)` forces `T/(P·n^o(1))` actual octets per selected original prime on common real magnitude/lag/valuation ranges. Even the signed sum has this order after scaling by the common magnitude of its five weights: the fifth sign need not be selected. At arbitrary amplitudes four different original primes on sixteen true roots then have a genuinely displaced positive cyclic sum using sufficient precision; if `δ>7/9`, the **first nonzero digit** of each lag already suffices, and the signed bias survives small arc forecasts based on three early rows. This digit need not be `t/p mod p` if the true lag is deeper. No matching upper against the adaptive bias is known. [Simultaneous ordinary root differences and marked powers](checkpoints/original-all-amplitude-native-lag-horizontal-private-returns.md) (`d1e9eed0`, [nonpure and 128-root regression](https://github.com/Su-long-ai/math/actions/runs/48533814620)) and [both live native mixed readings](checkpoints/original-all-amplitude-live-native-lag-returns.md) (`fb465f73`, [same-prime test](https://github.com/Su-long-ai/math/actions/runs/48533507028)) are additional private-return results; neither claims a short mixed nonprincipal upper or a proof of `n⁵`.

**All amplitudes, private integer returns; unrestricted eighth moment OPEN.** [The signed exact-lag theorem](checkpoints/original-all-amplitude-private-native-lag-returns.md) (`361ee569`) shows that any putative excess `T ≥ n^(5+δ)` forces genuine high-order integer returns on the same superlinear divisor prime, on `16k` distinct original roots, with all five original circle readings and no independent relation with coefficients bounded by a small power of `n`. Its excess is against the *actual nonzero-lag* permutation diagonal of its stated multiplicity band, not the full uncut zero-lag population. No compactness or near-full amplitude is assumed. The [high-tail one-/two-digit theorem](checkpoints/original-unconditional-high-eighth-tail-native-effective-lags.md) (`a7a86055`) does beat the full zero-lag `n⁴` benchmark when the eighth exponent exceeds `112/19` (one digit) or `53/9` (at most two). In the separate near-full-amplitude branch the [whole-root argument](checkpoints/original-native-quotient-on-a-whole-root-alphabet.md) (`4633e538`) removes the need to screen individual chords; the [fixed-rank phase-change/depth dichotomy](checkpoints/original-fixed-rank-native-quotient-phase-change-or-depth.md) (`e5541567`) isolates genuine higher divisibility from intermediate native phase response. What remains is a matching upper on these same populations or a distinct unrestricted argument.

**Positive nonprincipal native lag; unrestricted eighth moment OPEN.** The [five-signed native supplier](checkpoints/original-compact-excess-forces-positive-native-quotient-mode.md) (`e75cbd54`) proves that every fixed-power eighth-moment excess on the near-full-amplitude compact branch forces a positive nonprincipal Fourier coefficient of the true integer `t/p` exceeding the entire uncut `t=0` self population by a fixed power. It uses the same eight distinct original roots, actual superlinear prime, nonzero exact level modulo that prime and all five signed circle readings. One quotient digit suffices if `P²` exceeds the compact volume by a power; otherwise at most two suffice. An independently proved additional gain is positive signed weight on non-permutation additive returns of several **exact integer** lags. [Independent full signed Gram, true-circle and two-modulus checks](https://github.com/Su-long-ai/math/actions/runs/48529106850). Missing: an arithmetic upper for this same coupled statistic, or a different unrestricted argument, and the general intermediate-amplitude supply. The additive character is a row difference, not the old multiplicative `I` or a cycle invariant; deep nonzero lags divisible by higher powers must not be called a proved first-digit imbalance.

**Growing moments, same-band coherent readings, and actual cubic points in unbalanced boxes; unrestricted eighth moment OPEN.** The [full-stock inverse](checkpoints/original-growing-moments-near-unit-full-chord-inverse.md) (`9a131a20`) puts almost all original directed chords, not just a sample, in one bounded-rank box for moments of order `2m` with `m≥n^β`; when `m≥n²`, the normalized moment is at most `M^o n^(-3)/sqrt(m)`, sharp in order for ordinary cubes on `[1,n]`. This does **not** allow `m=4`. [Every almost coherent reading on the identical original band](checkpoints/original-all-nearly-coherent-readings-on-one-band.md) fits a single physical integer box, yielding an absolute complete-octet price for each fixed balanced cut. Independently, [a fixed-rank cubic occupancy theorem](notes/support-fixed-rank-long-axis-cubic-occupancy.md) (`e7179578`) bounds any box of volume `V` and longest side `H` by `M^o (V/H + V^(1/3))` genuine cubic roots, for pure and nonpure cubics, proper or not. Thus a box of volume `n^(3−δ)` hosting a fixed proportion of the `n` roots must have at least `n^(1−o(1))` choices transverse to its longest axis. [Combined GitHub regression: original octets, growing moments, 294,152 residue checks](https://github.com/Su-long-ai/math/actions/runs/48526485323). The remaining cases include moderately aligned bands and true roots spread across many rows; neither local representation nor growing-order estimates count all unrestricted octets.

**Solid high band: the same octets have many actual placements; unrestricted eighth moment OPEN.** [The original physical supplier](checkpoints/original-solid-high-band-constant-rank-and-true-anchors.md) (`9978a00a`) puts a positive fraction of true octets, each in a positive fraction of the translations of one fixed-rank container, when a fixed-fraction-of-maximum band carries a fixed fraction of the eighth moment. [The new prime-power sieve](checkpoints/original-fixed-rank-large-square-fibre-sieve.md) (`46d1cd3a`) pays the sum of the largest good-prime `p²` or `p³` fibres on that container, at every fixed rank and with arbitrary side ratios; this strengthens an actual common-depth-two six-root branch, not all of the original problem. [Exact full/deficient-rank and excluded-prime tests](https://github.com/Su-long-ai/math/actions/runs/48522840864). Under the weaker `V=n^(1−o(1))` condition, [multiplication of the actual circle angle by any finite fixed list of integers](checkpoints/original-high-amplitude-fixed-dilations-and-physical-affine-chords.md) retains simultaneous near-full amplitudes, but not at an arbitrarily growing prime. [Exact original signed-pair and dilation regression](https://github.com/Su-long-ai/math/actions/runs/48520079764). Next: handle a power-small or non-solid amplitude ratio and obtain a real upper for the remaining raw profiles, not another per-label upper.

**Full original octet pair restrictions; unrestricted scalar eighth moment OPEN.** [Before any spectral selection](checkpoints/original-octet-pair-menus-before-spectral-selection.md) (`3cff454e`), restricting any two of the eight true slots to an affine score combination in a fixed length-`H` integer progression costs at most a subpower times `T^(3/4) n (1+H^(1/3))^(1/4)` for unit coefficients. Thus a true `T ≥ n^(5+δ)` excess survives deletion across all 28 pairs of a small predeclared menu, even at progression lengths up to `n^(3+3δ−ε)`. This does not force the remaining unrestricted records into a menu. On the [one genuine positive dyad](checkpoints/original-positive-dyad-excess-and-physical-walk-flattening.md), [mixed physical overlap](checkpoints/original-walk-mixed-eighth-moment-beyond-quadratic.md) (`b8a5772e`) raises the necessary ordinary-walk effective size from `n²` to `n⁸/T` when the actual eighth exponent is below 6. At high amplitude and near `T=n⁶`, the remaining unrestricted counting problem is not solved by either result. [Original-cubic and aliasing regression](https://github.com/Su-long-ai/math/actions/runs/48516594928) · [independent mixed weighted check](https://github.com/Su-long-ai/math/actions/runs/48516732244).

**Actual four signed legs, and a global eight-root shape bound; unrestricted moment OPEN.** The [four-leg native supplier](checkpoints/original-four-signed-chords-in-one-physical-colour.md) (`306ac4d7`) keeps all four original band readings on eight distinct roots at one genuine lag prime, even inside one of polynomially many predeclared colours with the stated budget. The [nonpure affine-cover theorem](checkpoints/original-nonpure-affine-score-lines-and-growing-shapes.md) (`98404f48`, `951d6a77`) gives at most subpower × n × N^(1/729) true realizations of a fixed eight-score shape up to free translation and dilation, and an effective degree-nine bound for a line forecast after one opposite head. It does not limit the number of unrestricted shapes from above. [27 GitHub regressions passed](https://github.com/Su-long-ai/math/actions/runs/48340983176). The [new two-dimensional high-amplitude estimate](checkpoints/original-high-band-adaptive-horizontal-returns.md) bounds broad transverse returns but does not by itself bound the one-dimensional physical trace.


**All three scalar chord legs are genuinely measured; unrestricted eighth moment OPEN.** The [signed-band/native three-recut theorem](checkpoints/original-three-spectral-chords-one-native-prime.md) (`d8e34422`) gives positive signed mass on six *distinct original roots* at every dominant eighth-moment band under power excess, robust to adaptive deletion of small physical chord sets. If the measured spectral parameter Λ exceeds the alphabet size by a power, twelve distinct target and four reference roots realize three recuts with one nonzero lag on the **same** native prime; all eight score labels retain original circle readings. This does not identify those real readings with the finite-field signs or prove a global upper bound. [23 GitHub regressions passed](https://github.com/Su-long-ai/math/actions/runs/48335952601), including pure and nonpure finite calibrations.


**The actual sixteen-target exchange has only one short integer relation, for every fixed cubic; the unrestricted eighth moment is OPEN.** The [four-head receiver and sixteen-root lattice](checkpoints/original-native-linear-quartet-words-and-growing-sixteen-root-lattice.md) (`bee3b9ab`, `6e4c98b2`) preserves one full actual seed at its original prime. All relations on the sixteen target scores with coefficients up to a small power of the alphabet size are multiples of the mandatory equality. Separately, on the original unmarked population a predicted linear lower-head reading plus an arbitrary fixed function of the whole opposite chord costs at most the target budget; the number of unrestricted records not covered by such predictors remains unknown. A [22-program GitHub run](https://github.com/Su-long-ai/math/actions/runs/48328408815) includes a nonpure cubic with 24 actual roots and an exhaustive signed-word check.


**A four-octet switch on one true prime now measures the literal mixed phase; unrestricted eighth moment OPEN.** [Four-corner theorem](checkpoints/original-native-furedi-four-octet-exchange-and-five-root-switch.md) (dad28091): all 36 balanced four-slot projections permit fixed-length disjoint-union exchanges and many actual prime choices; all 48 balanced five-slot projections permit changing primes without changing the five true roots. For a complete source this yields two equal nonzero integer eight-root totals on disjoint target roots, both divisible by the very same (pQ). [Original native mixed-curl theorem](checkpoints/original-native-four-octet-literal-mixed-curl-dispersion.md) (d1ef45f9, 53fce741) proves typical angular equidistribution on these genuine exchanges after three full corners are seen, using a single pair of ordinary probe indices across primes; this is conditional mixing, **not** above-self signed bias or a global counting upper. [20 GitHub regression programs passed](https://github.com/Su-long-ai/math/actions/runs/48323278386), including the p=71 to p=89 five-root switch and actual p=101 mixed phase values.


**Same-prime recursive physical core; unrestricted theorem OPEN.** [Actual native prime flowers, with the all-28-slot extension](checkpoints/original-native-same-upper-chord-multiprime-private-flowers.md) (165aff49, 2edd5dcb, b2c5ef4b): on a hypothesized unmarked power excess, all but a negligible share of the eligible marked stock survives simultaneous pruning. Every surviving original octet, at **any two chosen positions**, permits many fully private physical returns at its same prime or many alternative native primes keeping precisely those two roots. The replacements stay inside the very same core. One suitable upper-chord projection already forces multiplicatively independent integer circulations on disjoint target roots. This is not a proof of nonprincipal bias on one original prime. Independently, the [real six-root adjacency on a ratio-minimal alphabet](https://github.com/Su-long-ai/math/blob/43e3497f3246203b212f41cddeb36a70ca9a485b/notes/support-original-six-weight-local-spectrum-and-overlaps.md) has a uniform spectral gap and genuine macroscopic bridges; the bridge alone does not enforce a common prime. [18 GitHub integer regression programs passed](https://github.com/Su-long-ai/math/actions/runs/48320048412), including a six-round native three-prime replay on every slot pair and the actual two-path, 48-root fixture.


**Critical-height endpoint calibration; unrestricted theorem remains OPEN.** [Original paid-package and rainbow theorem](checkpoints/original-paid-package-rainbow-and-critical-two-dilate-test.md) (2c574384): two consecutive dilations of a dense short interval, in one dyadic shell with primitive total span, already give nearly maximal minor scalar two-point signal at the allowed eighth moment. Thus a universal scalar upper at self scale is false even if all nonzero two-slope linear footprints are quadratic in set size. Conversely, for any partition into individually paid packages, almost all hypothesized power excess avoids all 28 prescribed low-degree package adjacencies; the signed cross-package high-band lower survives disjoint centered reduced Farey erasures within the stated width budget. This removes genuine same-package interference, not all cross-package resonances. [13 GitHub integer regressions passed](https://github.com/Su-long-ai/math/actions/runs/48314841263), including the endpoint calibration and verified original packet samples.


**The whole unmarked excess now forces a scalar signal above its own self term on minor differences; main theorem OPEN.** With the true sampling law \(\nu=|F|^8/T_8\), the actual uncompleted cubic \(F(\alpha-\beta)\) has excess squared magnitude at least \(T_8/(M^{o(1)} n^4)\) above its real zero-score term \(D_0\le3n\). [The true sparse two-point theorem](checkpoints/original-eighth-weighted-sparse-minor-above-self.md) (c72d996b, f99f198a) retains this signal after many adaptive translated rational-grid erasures, including all denominators up to a small constant times \(M^2\) at the specified width and critical height. It also gives a separate same-amplitude-band version with wider windows. This is a real above-self result for the *scalar circle two-point* statistic, not for the unresolved original native-prime eight-root character, and no minor upper yet contradicts it. [Five-root forecast theorem](checkpoints/original-moving-gap-ruled-surfaces-and-five-root-forecasts.md) (88848d97, 0fd860d4) pays arbitrary source-and-one-target-head rational gap/cofactor forecasts and all conics in the actual score and ordinary gap difference at the original \(M^\epsilon n^5\) budget; even late constant raw-gap tables are covered. [Unmarked six-packet proof](https://github.com/Su-long-ai/math/blob/1f65af0e1e734da8edd598ba809c379db846f001/notes/support-original-fresh-exact-level-radical-two-shores.md) forces pairwise-coprime large squarefree products on six literal true subtotals, but does not bound the number of packet names. [Ten integer GitHub regressions passed](https://github.com/Su-long-ai/math/actions/runs/48312918934), including the two exact original sparse Fourier fixtures.


**Actual native-prime transitions of the ordinary gap difference; unrestricted theorem OPEN.** At every nonzero true score \(C\), a degree-\(d\) curve of arbitrary coefficients in the *true chord score* \(U\) and *ordinary gap difference* \(h\) contains at most \(M^\epsilon(dn+d^2)\) actual quartets. Therefore an opponent-adaptive bounded-degree target curve costs \(M^\epsilon n^5\) original octets. The [one-head resultant and both genuine native folds](checkpoints/original-native-ordinary-defect-flexible-prime-operator.md) (a21c556f) further permit the transition on \(h\bmod p\) to be chosen **after seeing the actual \(p,Q\) and block**: selectors of sufficiently small positive-power numerical operator norm capture only a power-small fraction of that block collection's pre-edge mass. [Eight GitHub integer regressions](https://github.com/Su-long-ai/math/actions/runs/48307750515) passed. Independently, [the original full-circle near-unit price and the early planar operator](checkpoints/original-planar-label-transition-and-full-circle-near-unit-prices.md) (5b4d1a8d) pay an actual part of the scalar integral at critical heights; [native rank rigidity](checkpoints/original-fixed-native-quadratic-negative-curls-and-old-odd-phase-cut-gap.md) (f1ea1935) excludes close low-rank numerical forecasts, not all sign patterns. No coverage of the intermediate-amplitude scalar surplus or above-self bound is claimed.


**A fixed quadratic response at the same native prime, not an average; main theorem OPEN.** In both structural alternatives, the [negative-curl and old odd-phase theorem](checkpoints/original-fixed-native-quadratic-negative-curls-and-old-odd-phase-cut-gap.md) (97cdc60d) now proves that in each full small sign table, at least \(1/3-o(1)\) of the genuine four-sided configurations have *negative* literal large-prime quadratic curl. No orbit copies, auxiliary prime, or average of large characters are used. Even with the actual old numerical additive phase and old Mellin character, arbitrary two-sided complex row gauges align the fixed large quadratic to at most \(2/\pi+o(1)\) of that entire cell. This is a strict constant upper, not the desired above-self lower or original \(n^5\) count. [Physical shared-vertex transfer](checkpoints/original-native-cotag-checkerboards-with-other-edge-old-weights.md) (ee6fcb94) keeps original weights on other edges. [Exact integer K4 and native test suite](https://github.com/Su-long-ai/math/actions/runs/48303412782) passed (six real lags, one \(pQ\), three negative curls).


**Both structural alternatives now give polynomial-resolution true co-tags; unrestricted theorem OPEN.** Under the stated fixed-power excess, on one live selected presentation of the same genuine octets and true divisors \(pQ\mid t\), the [combined numerical checkpoint](checkpoints/original-both-branches-polynomial-resolution-literal-cotag.md) (c2954571; four-port extension afc3eb42) supplies fine boxes for an even additive reading of \(H'\) and the two odd-order rough logarithms of \(H',I\) at the small divisors. The diffuse stock and the concentrated same-surface stock both qualify; the latter may require a primary recut chosen before the primes. On the stated sign-blind symmetric presentation every occupied box splits equally into **four actual large-prime sign pairs**; one presentation per root support gives simultaneous asymptotic quarters without multiplying inputs. [Physical GitHub Actions test](https://github.com/Su-long-ai/math/actions/runs/48298948218) passed. What remains is an above-self nonprincipal lower with the prior weights or a global unrestricted integer count; positive balance on a symmetrized graph is neither.


**All small bits on the same genuinely large-prime-live original graph; unrestricted theorem OPEN.** [Two-scale literal CRT law](checkpoints/original-true-two-scale-large-prime-cotag-and-literal-crt-signs.md) (5fbf0d9b, live-mask extension 74fb86cb): on the ordinary diffuse simultaneous supplier, all \(4^k\) joint \(H',I\) sign tables at the actual \(q_i\mid t\) retain near-equal mass after additionally requiring one superlinear \(p\mid t\) and a genuine large-\(p\) live presentation, on the same octets. A [950-record physical test](https://github.com/Su-long-ai/math/commit/28e3a2fc9e63515ba9a91f393cd7a1079329e94d) verifies the same-table large-sign reversal on a symmetric graph. It also exposes an exact zero, not a positive lower, for a previously sufficient old-gauge diagnostic on the \(p\equiv3\pmod4\) symmetric case. [True small-divisor supply](checkpoints/original-diffuse-real-lag-divisors-positive-supply-and-sign-balance.md) has separate diffuse-head scope. [Nonpure D9/R6 index-one payment](https://github.com/Su-long-ai/math/commit/4ac9e6279a8eb897ad1ab2229074cbfa446b9619) and the earlier index-two payment close those fixed-head carriers, not the unrestricted moment.


**Whole combined squareclass, same-cut joint sign table; main theorem OPEN.** The [verified combined-word checkpoint](checkpoints/original-joint-literal-sign-tables-quantitative-common-prime.md) (d0cd2a46) now bounds, on the original signed \(C\)-cut, the true \(J=H'/I\) squareclass hits to *any separate whole-row forecasts* by \(Tn^{-\sigma}\) under fixed-power excess. Its [curve proof](https://github.com/Su-long-ai/math/commit/11cb3c1342544afc8a94355df44af081ff8f438b) and [nested physical fold](https://github.com/Su-long-ai/math/commit/e1ea1fee195f7fdb67e02f54ab3cfa780305c9e6) were independently reviewed. On a typical board ONE ordinary prime in a small polynomial dyad realizes any prescribed joint \(H',I\) sign table, quantitatively ([actual four-cell regression](https://github.com/Su-long-ai/math/commit/48120970423a0fd7964210fd1fb48f7fca1e1b35)). For **\(I\) alone**, the [larger native-sized auxiliary dyad](checkpoints/original-native-scale-common-auxiliary-quadratic-board.md) is available. Neither result controls the signed bias specifically at the assigned lag divisor \(p\mid t\), nor the unrestricted scalar count.


**Precise joint-word frontier (main theorem OPEN).** [Actual folded crossed-sign matrix](checkpoints/original-projective-square-sieve-odd-numerator-packets.md#quantitative-joint-word-alternative-using-the-actual-folded-matrix-not-a-hypothetical-independent-sign) (9e9fda68): if a fixed fraction of the full excess matches a separated rational squareclass for **the combined literal \(H'/I\)**, an actual auxiliary two-prime block of \(H'\) on the signed cut must have near-maximal effective singular-value rank. No upper against that rank or native-sign conclusion is proved. At the **same true lag and native prime**, [one-chord reflection](checkpoints/original-same-lag-two-reflection-square-sieve.md) (44cfe2d1) preserves \(H'\) identically while its two complementary determinants have unforecastable joint parity. [Whole multiplier at its true native score bin](https://github.com/Su-long-ai/math/commit/04297a34e8967786f9704fe5937e03fcd8eddf59); [common-odd-support receiver](https://github.com/Su-long-ai/math/commit/0e0b75ce8bd7ac1007129dce33f2578f8d057bcb); [fixed-head pole contact](https://github.com/Su-long-ai/math/commit/42b38c67dcc1cc2733d7aba388ccde4fbbbca890). Neither auxiliary square-class escape nor a thin complete-graph test by itself pays the unrestricted stock.


**Latest global squareclass estimate; main theorem still OPEN.** [One-dimensional two-prime sieve on the actual integral quartets](checkpoints/original-projective-square-sieve-odd-numerator-packets.md) (11ffd863, independently audited). On its true signed \(C\)-cut, the **whole** multiplier \(I\) matches a product of two separately named rational squareclasses on at most \(M^{o(1)}n^2\sqrt{T}\le M^{o(1)}n^5\) records; on the true crossed \(G\)-cut the same is proved for the literal \(H'\). This forces actual fresh positive **odd** numerator valuations with radical \(>n^{(1+\delta)/2-\epsilon}\) on power-all hypothesized excess, separately on each cut. Exact numeric predictions satisfy a stronger real incidence bound \(M^{o(1)}n^{14/3}\). This is **not** a bound for the combined squareclass of \(H'I\), or for its Legendre sign at the already assigned prime.


**New original-prime global counting and a closed geometric branch; unrestricted theorem OPEN.** At the original \(p\mid t\) and on the actual integer eight-slot records, either \(C(j-j')\) or \(C(k-k')\) equals arbitrary separately chosen product or sum forecasts on only \(M^{o(1)}n^5\) tuples, even when \(C\) ranges freely. [Crossed triangular line proof](checkpoints/original-native-two-shore-nonlinear-score-gap-incidences.md) (e385619b; fixture 89e39187), [conditional spectra](https://github.com/Su-long-ai/math/commit/d596d17d3b02e0d7c535b1b90d54c0ce540aa96b). In a distinct lane the [11-adic pure-center immersion argument](https://github.com/Su-long-ai/math/blob/1c1e2c042bff5e460fa265d4d46cae4c35cb6e13/notes/support-nonpure-d9-r6-index2-padic-pure-immersion-closure.md) closes the **entire nonpure D9/R6 index-two fixed-head carrier** at the existing \(M^{o(1)}n^4\) cost. Index one, unstructured values of the full original multiplier, and the unrestricted scalar bound remain open.


**Latest checked main checkpoint; unrestricted cubic moment OPEN.** [A growing physical board of the literal rational phases](checkpoints/original-literal-private-board-common-prime-interpolation.md) (1deda0af; exact four-cell fixture 3b91a04e). Each cell has a denominator prime absent from the other cells. On the full lag population this holds simultaneously for the crossed and complementary ports; even the true integer multiplier has its own private nonzero valuation. Kummer–Chebotarev lets ONE **auxiliary** prime and higher-order character copy the entire signed native phase table there, or copy its opposite. Neither that freely chosen prime nor an even-valued pole furnishes a signed gain at the prescribed native prime. The independent [same-source, many-lag obstruction](https://github.com/Su-long-ai/math/commit/2add7f0d8bcf8ce11d2e4fd3f7ec42e28f0d647c) and the [critical-height even-pole family](https://github.com/Su-long-ai/math/commit/2779a34e1e52aa6023d65869ab7d8806177d1f22) rule out two local shortcuts, not the global theorem.


**Current verified checkpoint, unrestricted claim OPEN.** [Rudnev's point–plane theorem on the actual two shores](checkpoints/original-two-shore-native-directions-and-bilateral-pole-radical.md) (e8772a11). Each genuine numerical half-slope of H′ at its original assigned prime can match an arbitrary sum or product of two separate whole-quartet forecasts on only L n⁵ records, with the true residue-injection and nonzero-score gates. In characteristic zero the same incidence prices the actual ratio of denominator directions. The hereditary pole radical of the **reduced** H′ now escapes the *union* of two separately chosen vocabularies (not merely each individually), with a smaller n^c product; on the lag cut both forecasters may know the true t,p. [Exact CRT successor](https://github.com/Su-long-ai/math/blob/b10cad4b64039485a6822f3d5d98f70dcc10e200/notes/support-original-offlag-pole-gap-crt.md) needs only a genuine ordinary companion half-slope at a sole pole, no invented high digit; it still needs candidate pole names and that reading. These do not yet force the actual old signed above-self response or bound unstructured records.


**Latest refinement of the same pole-radical result; main theorem OPEN.** [Real signed source, arbitrary signs, and score-coprime poles](checkpoints/original-crossed-reduced-denominator-large-unexplained-radical.md#4-removing-the-positive-tail-restriction-including-equal-opposite-scores) (fd4de0d2). The superlinear product from the lag quartet survives for every fixed cubic on a hereditary indicator set of either sign and can exclude the actual crossed score as well as the lag. A distinct cut now defeats vocabularies chosen by the entire **original source of the signed sum**, with a smaller n^c radical and without giving that source the hidden lag. [CRT on these actual poles](https://github.com/Su-long-ai/math/blob/eb3407011452f1028d073e86a848b3f3575263a5/notes/support-original-offlag-pole-gap-crt.md) recovers one physical gap at critical height when candidate names, the necessary single-pole digits and a native gap/score reading really are supplied; the radical theorem itself does not supply the names or digits. [Independent centered-completion check](https://github.com/Su-long-ai/math/blob/0f7603238c9d83dbb180f12febc7dcd23398f8a6/notes/support-relative-sign-true-tilted-index-and-centered-completion-barrier.md) excludes solving the original quadratic bias via a generic full-field operator bound.


**Current verified checkpoint, main theorem OPEN.** [The genuine rational H′ has a large off-lag reduced denominator on the hereditary excess](checkpoints/original-crossed-reduced-denominator-large-unexplained-radical.md) (0de0a659). On the positive hereditary indicator branch, outside power-small total mass the product of previously unexplained *distinct* denominator primes exceeds n^(1+δ/2), even with the whole original upper lag quartet, its lag and its original native prime disclosed. All canceled poles were checked against the true direct or reflected chord pairs, including same-sign score sums. These are rational poles off the lag, not additional native measurements nor a signed lower. The absolute [tilted raw-chord ledger](notes/original-tilted-chord-layers-and-late-native-graphs.md) also prices all pairs of disjoint raw chords with gcd ≥ M/n; [polynomial rank at the genuine mixed characters](https://github.com/Su-long-ai/math/blob/495089805864ef5430e03fdb205d1b457eefe26d/notes/support-paired-physical-H-polynomial-rank-every-original-mixed-character.md) and [deep actual ghost-curl variance](https://github.com/Su-long-ai/math/blob/3da070d632d34dfba8770c4b909fbdc9a742ae50/notes/support-original-global-ghost-curl-two-root-receiver.md) retain their explicit stock and extra-character hypotheses. The remaining global positive count and native above-self step are not settled.


**Current verified checkpoint, unrestricted theorem OPEN.** [One polynomial-size ordinary square tests one precise quadratic sign on all the original native primes](checkpoints/original-one-odd-square-clock-native-quadratic-diagnostic.md) (a045099c). For the literal original H′ and I with the already-frozen eight-root weights, an above-self value of the explicit old-signed χ(H′I) diagnostic suffices for a true nonprincipal joint response; the diagnostic is not known to exceed self. Its genuinely complementary port exceeds the pooled sparse self under the stated excess margins purely by Gauss summation, so that surrogate cannot be used as the missing evidence. On independently verified support, [five and six actual lag rows](https://github.com/Su-long-ai/math/blob/f37d09d26a98843b9446cb36aeff77e47a079a31/notes/support-five-six-true-rows-rank-five-native-words.md) now constrain simultaneous numerical low-rank explanations, not arbitrary phases.


**Current verified checkpoint, main theorem OPEN.** [One genuine ordinary exponent across different original lags, with entire live fresh packets frozen](checkpoints/original-one-ordinary-exponent-freezes-whole-secondary-bank.md) (0a89820a). A constant-loss coloring that preserves the original old signed winner separates the native primes from the other true test periods; a single CRT progression fixes every add–quadratic secondary reading (arbitrarily large primes), all native Mellin readings including primitive ones, and the old finite tests. The *same small additive index* 1+m is actually measured at each original native prime. If the secondary periods all avoid the native dyad, the original stock needs no thinning. The short interval is in m, not in the large ordinary CRT exponents. Combining with d4e2f0a5 gives cancellation on most such m; a genuinely forced nonprincipal positive excess, or a global price for the residual stock, is still missing.


**Current verified checkpoint, main theorem OPEN.** [A short ordinary clock on the original lag-quartet cut and arbitrarily large true secondary packets](checkpoints/original-lag-shore-curl-clock-and-large-secondary-freeze.md) (d4e2f0a5). Exact [two-sided multiplicative](https://github.com/Su-long-ai/math/blob/da0ab55fc90f973b6a244765c817db865f277165/notes/support-two-sided-native-I-gauge-and-row-pair-vocabulary.md) and [nonzero additive](https://github.com/Su-long-ai/math/blob/726de619dffea024c821f0273d375f47c9d25456/notes/support-two-sided-nonzero-H-gauge-pole-rigidity.md) gauge counts give an actual mixed-clock upper after any fixed eight-root mask and two late lag-quartet gauges. All true secondary phases, with no upper bound on their prime sizes, can be frozen at their initial readings while retaining this cancellation when p does not divide their period; a further tame-gcd case covers part of the remaining branch. The ordinary parameter is common, exponents after freezing may differ. [de3800d4](https://github.com/Su-long-ai/math/blob/de3800d46d259d273ee464dd8f5a9d542304f071/notes/support-actual-native-single-word-incidence-and-literal-pair-price.md) prices arbitrary true numerical H′/I **pair forecasts** at the actual prime by L n⁵. Neither this upper nor the plentiful new native directions supplies an excessive signed lower at a nonprincipal clock or prices all remaining octets.


**Current verified checkpoint, main theorem OPEN.** [Two genuine half-slopes of the literal original additive measurement](checkpoints/original-native-half-slopes-and-joint-direction-pricing.md) (1bfc5ba5). At the original prime dividing the shared integer lag, either measured half-slope mixes against every late choice of direction set on its completed exact-lag roster. A whole nonlinear curve of directions for the two half-slopes, including their prescribed nonzero product, costs at most Ld(T/P+Pn⁴) on any further marked subgraph, with no bound on raw diameter. The half-slopes reconstruct H′ with actual endpoint coefficients, but their sum and the original signed excess remain uncontrolled. Independently [71eb7708](https://github.com/Su-long-ai/math/blob/71eb7708c01a86cce95dba72cf210ad9cacc8e57/notes/support-native-two-additive-words-five-power-and-one-word-incidence.md) bounds two genuine normalized additive readings at the same native prime; [c452ae09](https://github.com/Su-long-ai/math/blob/c452ae09546d38f6b6513538631ec80fce66dfa1/notes/support-original-pooled-two-ghost-native-prime-board.md) retains the old signed gain on two real ghost groups sharing two different actual primes.


**Current verified checkpoint, main theorem OPEN.** [A single true native prime on a wide star and a growing tower of cubic fields](checkpoints/original-wide-single-native-prime-growing-ghost-tower.md) (ab0849a9). On fixed positive original marked mass, one prime already splits an actual superlogarithmic-rank pure cubic tower, with genuinely different target quartets. In the fixed nonpure case one true star has linearly many targets with all their eight cubic factors jointly independent over the abelian closure; the actual sign coset may still be entirely odd. The construction proves why fixed-field Chebotarev fractions do not bound adaptive marks. The [unconditional eight-root charge](https://github.com/Su-long-ai/math/blob/8151accc6947ddf180aafc8532ba201173560b86/notes/support-eight-real-shared-lag-ghost-cubic-fields-global-price.md) gives rank eight (nonpure) and at least seven (pure) outside L n⁵ records without any forecast, not a bound on all records. Original signed cross-edge gap remains open.


**Current verified checkpoint, main theorem OPEN.** [The genuine native prime and entire true secondary packet can use one integer tame base; short native powers with a real fresh packet frozen](checkpoints/original-lag-wide-primitive-base-and-frozen-secondary-angular-windows.md) (19454dc5). Covers ordinary, mixed-singular and pole cases with distinct literal or explicitly uncrossed measured ports. If no secondary prime exceeds n^ν one can freeze the actual phases on a polynomial-size subproduct while the native angle equidistributes in shorter-than-P² ordinary time. The step still depends on the actual edge, and exclusively large fresh primes or joint signed correlation on the entire original bank are not settled.


**Current verified checkpoint, main theorem OPEN.** [One actual mixed angle: fifth-power near-resonance price and short ordinary power windows](checkpoints/original-angular-near-resonance-and-radical-prime-price.md) (06f19bd6). On the original ordinary prime and octet, simultaneous geometric readings constrain a small signed numerator of the literal additive/Mellin phase. All rational rotations of denominators d≤S together cost at most L n⁵ S(1+J)(S+J) at numerator tolerance J, including all d divisible by three; every remaining physical relative angle is equidistributed along a specified polynomially shorter-than-period-bound window of ordinary powers. A fixed dictionary keeps every original prime. This is not a signed correlation estimate across different edges at one power; the unrestricted moment is still open.


**Current verified checkpoint, main theorem OPEN.** [Original same-chart H′ and I: low-order native price and genuine secondary packet](checkpoints/original-same-chart-two-port-cyclotomic-pricing-and-secondary-orders.md) (9198ba91). On the ordinary same-octet original prime, two short numerical outputs after arbitrary five-prefix Möbius maps cost at most L n⁵(1+K⁴), or L n⁵(1+K³) in one common short subgroup. Under the stated two-shore packet hypotheses every actual secondary factor of a surviving large squarefree product supports an unrecut port of growing numerical order, including mixed-singular and pole failures. Neither high order nor this local-to-global exception price is the missing above-self signed witness or a bound on the entire excessive stock.


[b3c8aa35: a true same-native-prime fifth-power price and the full-cubic mixed-branch upgrade](checkpoints/original-forward-reversed-literal-products-have-no-early-quadratic-forecast-pair.md). A whole raw shore plus the other true head may supply arbitrary quadratic numerical tests for both *physical* forward/reverse canonical products; any joint hit at the originally assigned ordinary large prime costs the full M^{o(1)}n⁵ globally. These two products differ by endpoint gauges, not independent phases. On the secondary mixed-singular branch, [a separate all-cubic squareclass/Pell charge](https://github.com/Su-long-ai/math/blob/847305d4ac6c9c5186ef97851989cc6a484f3c34/notes/support-mixed-split-upper-squareclass.md) and [an independent nonpure many-source argument](https://github.com/Su-long-ai/math/blob/3765cc6589f2a87d11c500a8b0f70169ed9b76da/notes/support-bihead-nonpure-cubic-mixed-forecasts-many-sources.md) now extend the arbitrary degree-five H′ forecast veto from pure to every fixed integral cubic, on the previously stated packet hypotheses. No forecast is known to cover arbitrary excess; original unrestricted estimate OPEN.


[bed8ae1d: a genuine mixed phase at the secondary factors and an actual ordinary two-port nonprincipal native lower coexist on the same weighted stock](checkpoints/original-two-literal-native-probe-after-real-secondary-mixed-twists.md). The original assigned low-scale prime uses only its numerical H′ and canonical I, no extra readings or deeper digits. Four common integers hash the native prime to a test; reselect the old Q witness only once on the final true graph. Thick-source pooling gives the honest sparse diagonal even after prescribing the genuine second-packet mixed phase. Arbitrary unit twists also get that scale, so there is still no excess-specific surplus and the main theorem is OPEN.


[4ca2366e: on the pure mixed branch, even an arbitrary new phase-degree≤5 polynomial at every actual five-prefix cannot explain the fresh factors](checkpoints/original-mixed-literal-arbitrary-five-prefix-forecasts-and-cubic-norm-pell.md). The literal phase is generically degree six, and now stays degree six at all but divisor-many true integer heads per fixed source: the quadratic splitting norm becomes a quadratic in the head cube, with a nonzero uniform Pell ledger. For general cubics the analogous unconditional per-head receiver excludes quadratics and any degree≤5 forecast without a cubic factor. This rules out genuinely arbitrary coefficient tables, not just bounded-degree head graphs. Other regular branches and genuinely joint late information remain; the unrestricted scalar eighth moment is OPEN.


[ed38f155: two literal add-and-multiply ports survive the mixed singularity on the same physical lag factors](checkpoints/original-mixed-singularity-supplies-two-fully-live-physical-recuts.md). On the regular low-native least-example bank with its original weights, wherever the original product port is killed by its genuinely mixed determinant at a surviving secondary prime, both singly transposed real presentations have their own actual crossed additive and product ports nonzero, without a new prime, invented row, or assumed old signed winner. The unchanged original additive port there is separately live and [generically primitive of degree six](https://github.com/Su-long-ai/math/blob/fcf3911ed4f448e9cd3ee7e85da8f3b1dd387b5f/notes/support-bihead-mixed-literal-h-primitive.md). This is a local port supply, not a signed lower on the sparse stock nor the global eighth-moment proof.


[f0a177b0: an off-native squarefree factor survives **both** shores on almost every real edge](checkpoints/original-individual-squarefree-antilag-cannot-be-owned-by-two-shores.md). On the regular low-prime least-example bank, discard the old Q, the actual assigned prime to *all* powers, and every prime in two separate polynomial-height vocabularies (one from each whole true row and the other head). Except for a power-small fraction of original weight, the remaining **distinct** prime factors still multiply to >n^τ. This now rules out a specified whole family of explanations on individual octets, not only on a constructed grid. It does not yet remove truly mixed source-target guards or settle the main scalar theorem.


[f28f1bc4: both sides now grow, and the true tables cannot be independently redrawn](checkpoints/original-growing-two-private-code-boards-empirical-coupling.md). On the same regular low-prime positive branch, each side can have (log n)^θ complete physical rows while every entry keeps two globally disjoint labels. Given just the source rows, the real native table and its real secondary-factor table always decode the same full target vector. Independently redrawing each table from its own **actual conditional population** matches with probability at most exp(−c(log n)^(1+θ)). This quantifies a real dependence, not a contradiction: no existing upper makes the two actual alphabets independent or gives the raw native nonprincipal surplus. Main scalar theorem OPEN.


[16bc481d: two independent arithmetic labels at every actual grid entry](checkpoints/original-bihead-second-nonnative-private-lag-packets.md). On the regular low-native positive bank (least pure or stronger uniform-affine version), every fixed-size true two-head rectangle can be supplied with BOTH its named native prime AND a separate packet >n^κ, coprime to every native prime and every other cell’s lag. A shared hidden target and two real source shifts turn repeated high prime powers into a uniform quadratic-norm/Thue count. Either set of labels alone recovers the opposite score by CRT given enough fixed source rows. The actual number of possible label tables remains unpaid; no signed claim is transferred between prime scales. [One-prefix growing-star variant](https://github.com/Su-long-ai/math/blob/8e1953cbb974c9d9a99c46acaeac76c277a103c9/notes/support-real-same-prefix-private-antilag-stars.md).


[c5b24ffb: both physical heads stay fixed across a genuine signed board](checkpoints/original-bihead-private-prime-shifted-cubic-board.md). Every source and target on the rectangular core now shares its own fixed physical first head, yet every cross pair has a different private native prime. The same core admits polynomially many further target columns, or separately further source rows. The true score cross-ratios have independent prime valuations on an exact shifted rank-one rational surface. [Single-five-root forecast](https://github.com/Su-long-ai/math/blob/19435e80756a43887eac9c50247913cd27d394ac/notes/support-single-view-antilag-singular-reversal.md): on the regular **low-prime** least pure / stronger uniform-affine bank a single endpoint lookup already pays all near-complement hits globally, without an opposite forecast. Still missing a supplier or a universal global count.


[856b1ec9: exact integer zero-sums on true privately marked lags](checkpoints/original-source-fixed-private-prime-lag-circuits.md). The **entire same source quartet** is now fixed on three distinct types of short return through almost every physical seed. On the raw-head/raw-mate circuit, all actual assigned primes are different, each divides exactly its own lag throughout the family, and the signed prime-times-complement terms add to zero over the integers, not just mod pQ. This supplies old-weighted support, not an above-self native phase or a global price of complementary labels. [Reproducible fixture](experiments/check_source_fixed_native_prime_circuits.js). Main theorem OPEN.


[acfd17ac: fifth-power global price without naming the actual prime](checkpoints/original-two-view-native-lag-complement-price.md). On the regular low-native bank, if two endpoint-directed five-root lookups both predict divisors capturing all but a small fixed power of the actual complement d=|t|/p, their hits over **all** entries cost only Ln⁵J for J candidates. The two divisors need not agree. The proof pairs two true derivative gcds and the real score window; it spends neither an extra prime name nor the missing cofactor. Fixed pure or stronger uniform-affine least-example hypotheses are explicit. [Same-five-root caution](https://github.com/Su-long-ai/math/blob/5f5d9d7e9bc4015fd451f08e108a004feffa6780/notes/support-regular-macro-native-prime-and-antilag-menu.md): a concrete regular family can have linearly many genuine p and d names at one prefix, but does not realize the full excess. Unrestricted main estimate OPEN.


[1481bc28: one genuinely nonprincipal native probe on the full twelve-cell trace](checkpoints/original-twelve-joint-native-curls-common-nonprincipal-probe.md). The same two ordinary indices are nonprincipal on both ports at every assigned large prime. On twelve actual 16-root rectangles, their true literal H′/I curls jointly fill even separately prescribed phase sectors, against the original old-signed weights, up to power-small averaged per-tag discrepancy. This calibrates rather than contradicts sparse noise: an above-self coherent first Fourier coefficient on the uncut stock is **still OPEN**. [Cross-check](https://github.com/Su-long-ai/math/blob/4e5fe7698f618c26757899d39eb63fcd80a2fe8d/notes/support-thick-rainbow-native-null.md): thick/rainbow topology by itself can have RMS in an explicit high-height comparison; that construction misses the original polynomial-height/global-excess hypotheses.


[57c3db2b: real head/mate returns across thick cells](checkpoints/original-rainbow-mate-returns-at-one-native-prime.md). Almost every original distinguished edge is in ≥R^(1/2−η) internally and color-disjoint alternating returns at its **same assigned p and old box**. Each turn at a score uses one full true source; every mate in a return is a different actual root, with alternating cubic scores summing to 0 mod pQ. The twelve-cell old-signed test survives requiring these returns to exist; no new-sign lower is inferred from a telescoping congruence. [Single supplied late cubic](https://github.com/Su-long-ai/math/blob/04f523cab8b82bbc18d7808a20c5a6775a5d18c2/notes/support-swapped-cofactor-birational-degree.md) now has true raw degree 12 on its hard branch, with a uniform determinant-method bound and a stronger dual-recut price. Main theorem OPEN.


[0414860c: twelve thick physical cells and an old-signed 48-edge trace](checkpoints/original-thick-private-twelve-cell-trace.md). At the **same actual large prime**, exact old box and physical target head, twelve different score cells contain two full cofactor bases and each distinguished edge lies in at least R^(2−η) sixteen-private-root four-cycles. The original old-Q phase survives alternating over all four true edges per cell; it is not an above-self nonprincipal large-p phase. [A thin-cell countermodel](https://github.com/Su-long-ai/math/blob/b1dba93953c35c83bc5cd3f84a55881259e364de/notes/support-cross-cell-rank-at-native-self.md) is thus not a thick bank. [Independent positive receiver](https://github.com/Su-long-ai/math/blob/17441d4aaeb1f42c8d6d2e1a332afb56b18f93bc/notes/support-adaptive-recut-ratio-cone-and-wild-price.md) pays per-source menus of exact same-native recut ratios, including sufficiently deep primitive-character forecasts. Neither result closes the unrestricted scalar estimate.


[1904892e: two full cofactor bases on twelve different native score cells, one actual p and one physical head](checkpoints/original-same-native-prime-crossed-cofactor-bases.md). On the real diffuse bank, the old signed Q-winner survives a positive normalized product on this genuinely cross-cell pattern, with the same true weights, exact layer, prime, and head in all twelve draws; this is not a nonprincipal above-self lower at the large p. The existing one-cell example does not have the pattern, but a coordinated union of cells has not been ruled out. [Five-prefix caution](https://github.com/Su-long-ai/math/blob/bf194a17/notes/support-pell-sector-private-denominator-names.md): in an explicit changing-cubic regular integer family, even all sixteen isolated, range-size packets can coexist with linearly many distinct canonical names at one four-root prefix. It is not a fixed-cubic or global-excess counterexample.


[ffd0becd: bounded-degree curves between the two actual unknown chord cofactors](checkpoints/original-headwise-cofactor-plane-boundary.md). After any four opposite roots, an independently chosen implicit curve contributes at most Ln⁵ globally. Even after a fifth physical root, each prefix may choose a different conic or bounded-degree rational graph at the same price. The proof exposes an exact cubic boundary polynomial, pays its exceptional heads by rational-terminal differences, and uses the whole second cofactor as a divisor; it also applies to the two canonical private matching labels, not arbitrary unnamed divisors. [Independent polynomial-height same-old-p RMS obstruction](https://github.com/Su-long-ai/math/blob/888cc46f6d271c59aacd285001b86a5951c0e5d2/notes/support-polynomial-height-native-rms-countermodel.md) now removes the earlier huge-height loophole for a single uncut cell; the congruence-moment upper and physical roster were separately checked. Missing remains a global supplier of the curves or a genuinely global above-self signal.


[a30ad12e: a canonical exclusive matching label decodes both unknown roots](checkpoints/original-canonical-four-chord-headless-packet-decoder.md). Any two of the other three actual signed gaps give the same early prime vocabulary for that label. With their four true roots and just one candidate integer, the hidden pair itself is recovered in subpower-many ways via its quadratic norm, **without reading its head**; all records hit by menus of size J per four roots thus cost Ln⁴J. On least-excess stock three labels of the same four-edge matching and just two actual heads decode all eight. The number of occurring menus is still unknown. [Mixed nine range plus seven power-sized packets on the same octet](https://github.com/Su-long-ai/math/blob/6b082bbd5ec32878eb21aa287f1cc802e55c5ea7/notes/support-range-nine-small-seven-coprime-packets.md) makes all sixteen coprime, although the nine range packets and six side-star packets need not isolate their score from all outsiders.


[02457d1c: all sixteen genuine cross-edge packets are simultaneously coprime](checkpoints/original-sixteen-coprime-physical-chord-packets.md). Each has power-size product, and its split prime powers survive every compatible reduced denominator; this does not say sixteen individual primes or sixteen range-size moduli. [Separate true-integer same-native-p obstruction](https://github.com/Su-long-ai/math/blob/15346148d3bce9f0505fd3cf2c5575e104c326eb/notes/support-true-native-matching-rms-countermodel.md): one complete dense integer cell on a single genuine lag prime can have only near-self-sized mixed traces for **all** nonprincipal characters. The first construction has potentially very large height and supplies no global excess. A successful lower must exploit more than this local density and liveness.


[fd8042f3: genuinely private CRT packets on individual edges of the same eight roots](checkpoints/original-twelve-isolated-physical-chord-packets.md). A least pure-cubic counterexample, or a least counterexample to the stronger coefficient-uniform sector statement, must place almost all weight on octets with **nine pairwise coprime actual chord moduli each exceeding the chord’s own raw scale by a power of n**, across any 3-positive/3-negative sextet; alternatively twelve pairwise coprime power-sized moduli private among the edges outside any fixed perfect matching. The latter isolate each true pair from all six other scores. This uses two compatible five-root observations on the very same physical cofactor, not independent prime choices. The names are still endpoint-dependent; these are not automatically the native signed lag prime. No global fifth-power proof.


[27a5323a: affine-height descent for arbitrary integer cubics](checkpoints/original-uniform-general-cubic-critical-denominator-descent.md). In a least counterexample to the **stronger coefficient-uniform** statement, any two true endpoints sharing a large critical divisor cost a power-saving fraction. The induction uses both raw and score diameters: on an actual residue class both shrink under a new integral cubic. On a monotone/curvature sector this prices a single source-adaptive denominator of the physical crossed-gap/cofactor ratio, with no numerator forecast, for all primitive leading coefficients and at 2 or 3. The conditional-minimum status matters: this does not assert a uniform theorem from the fixed-polynomial conjecture or solve the remaining denominator supplier. [Signed same-native phase: true matched dense cells, first off-diagonal and selected old-voltage trace](https://github.com/Su-long-ai/math/blob/b491875b5093d3647a2356dc545ae90aa195ab52/notes/support-actual-dense-native-matching-cells-with-old-voltage.md) separately supplies typical Mellin suppression, not an above-self lower at the chosen active character.


[c99dfec0: a least-height pure-cube counterexample cannot live on an early denominator menu](checkpoints/original-pure-minimal-two-slot-denominator-descent.md). The original full eighth moment inductively prices **two** arbitrary roots having large gcd, not just all eight. On the surviving stock the whole reduced denominator of K_C/[G(G−C)] (up to the fixed factor −12), even with unspecified numerator, costs ≤Ln^(1+u) target rows per named denominator at fixed level. A completely source-adaptive bounded-degree rational graph K_C=R(G), formerly invisible at *both* boundaries, is thus negligible without a second recut. The exact gap/CRT proof and same-prime late version are linked inside. This is a minimal-counterexample reduction; no unrestricted proof or supplier is claimed. The separate [genuine dense native matched-voltage theorem](https://github.com/Su-long-ai/math/blob/b491875b5093d3647a2356dc545ae90aa195ab52/notes/support-actual-dense-native-matching-cells-with-old-voltage.md) gives typical nonprincipal suppression on old-positive physical four-cycles, not an above-self nonprincipal lower.


On the head/tail reindexing of the actual two-prime physical octets, the literal old H′ is a separated sum on each exact S, and the literal I is not that sum. The [fully live two-axis supplier](https://github.com/Su-long-ai/math/blob/d67e9536bf8184d3d3cfab1cf58a543d8b24d464/notes/support-double-native-fully-live-old-phase-receiver.md) is separate from the [matching-restricted fourth moment for I](https://github.com/Su-long-ai/math/blob/63d38db5cce04ad1e37e446afbbbc6cf6dc79c5f/notes/support-head-tail-matching-restricted-I-haar-fourth.md). For a genuine balanced m-by-m physical matching inside one fixed (p, exact S, native K₁) block, the character-averaged fourth Schatten power costs ≤L w₀⁴ m^(7/2) instead of m⁴, even with a **fixed arbitrary coupled mask** including a transverse-prime test. The two-factor, matched-infinity and one-dimensional-component receivers were independently audited; the incidence upgrade uses bounded intersections. This is an actual sparse sample, not completion of two whole elliptic curves. A same-character above-self lower and a global sum over these exact outer blocks are still missing.


[dfafdc99: prime-late fitting now also sees an actual target head](checkpoints/original-native-late-true-head-moment-stripes.md). At each true assigned p, allow every physical target head its own moment line with independently chosen polynomial coefficients in the true common native G. The original weighted hit fraction still saves a fixed power; late head-indexed ordinary conics work too. Full old winner retained, but no claim that excess forces these fits. The [complementary raw gap version](https://github.com/Su-long-ai/math/blob/b0fcf507b354552ff4557a6104a5fea351d77fb8/notes/support-five-root-complementary-gap-native-conics.md) needs a different vertical-flex price. In the exact double-critical residual, [two compatible recut rational forecasts](https://github.com/Su-long-ai/math/blob/0f472ca6a19402f59f939b631bc08aad504fd9db/notes/support-critical-double-recut-rational-terminal.md) have an absolute original fifth-root price in the stated proper, low-core and pure-cube cases; they are not supplied automatically.


[a9cc3589: a two-boundary test prices true three-coordinate surfaces](checkpoints/original-native-two-boundary-moment-surfaces.md). After removing G and G−C factors, any projected P(G,s,q) not containing the critical quartic at **both** score boundaries costs ≤Ln physical rows on each nonzero level. This now includes all G-dependent moment cubics and bounded rational graphs in (G,s) or (G,q); genuinely late whole-box fits at actual primes inherit the same determinant savings. A whole exceptional fixed-head/gap fibre can occur, but *all* such fibres together have a proved Ln price. A rich remaining carrier must lie in the ideal (K_C,G(G−C)), not necessarily be divisible by K_C. No unrestricted scalar closure.


[54218422: native moment conics whose six coefficients vary with the actual first chord score](checkpoints/original-native-score-dependent-ruled-conics.md). Per old box and actual assigned prime one may fit an entirely new bounded-degree polynomial law in G for *all* conic coefficients. On the genuine weighted edges its hit fraction is ≤LJ(n/U+P^(−1/[6(d+1)])). A full opposite quartet may choose an exact such conic at cost Ln⁵; with a fifth physical head exposed any score-dependent line is still absolutely paid. This now allows correlated variation between the native G microbins, not unrelated fits in each one. A [separate five-root rational graph theorem](https://github.com/Su-long-ai/math/blob/6dc4e948bbae2020ff7c9a63800cdac3d3def9f7/notes/support-five-root-actual-moment-graphs.md) uses a mixed original moment for its one flex. These exclude candidate explanations; no positive supplier or above-self mixed native lower is asserted.


On supplied geometrically normal concentrated raw surfaces of complete-intersection type (3,d), d≥5, the three actual heads now achieve the critical full-weights exponent 5+2/[3(d−1)] (plus subpower and menu costs): [even d](https://github.com/Su-long-ai/math/blob/e3544e01e2d26054a7ad8f7d336ac3a8e07373f3/notes/support-normal-even-degree-three-head-gate.md), [odd d, even bases](https://github.com/Su-long-ai/math/blob/9e68b3b2045f761ef898b2d5600ed5588ebda868/notes/support-normal-odd-degree-three-head-even-bases.md), [odd d, one odd base](https://github.com/Su-long-ai/math/blob/3e08fb8c593699f38453f0a12e76adc5d3cb91ef/notes/support-normal-odd-degree-three-head-one-odd.md), and [quintic base case](https://github.com/Su-long-ai/math/blob/7378472a39d719b3b412d81c758ffaac1797b54b/notes/support-normal-quintic-three-head-gate.md), independently checked across lanes. The [raw cubic](https://github.com/Su-long-ai/math/blob/243b3f1402811089a1fb452592f35292713b3d15/notes/support-all-raw-cubic-concentrated-head-price.md) and [normal quartic](https://github.com/Su-long-ai/math/blob/dd9472bcfe4e10652d9a9e7770e6a7f8c83661e6/notes/support-normal-quartic-head-stein-gate.md) gates at 5+2/9 are separate. These are degree-dependent upper bounds, **not** unrestricted n⁵, not even for a fixed d at every arbitrarily small excess.


[2a829c84: the true first/second raw moment plane prices arbitrary fully source-adaptive curves and excludes prime-dependent fits](checkpoints/original-native-late-moment-plane-curves.md). Any exact bounded-degree curve in (s,q) captures ≤Ln physical rows at a nonzero true level, even chosen separately after reading the entire opposite four roots; every affine line or quadratic graph may even be selected after a fifth root. At each actual bank prime and each old box, fit any degree-D modular curve after seeing the data: the original hit fraction is ≤L(n/U+P^(−1/binom(D+2,2))). This bounds truly late curve choices via nonzero integer determinants, preserves the same old signed winner, and does not allow independent curves for every native G microbin. The main theorem remains open.


[d6705a8b: superlinear early native slope menus in raw, quadratic and score coordinates](checkpoints/original-quadratic-coordinate-native-shore-menu.md). On the original singly assigned stock, even J=n^(1+δ/4) fixed four-live coordinate tests cost only L J(n⁴+W/P); both shores can avoid all such tests without changing the old signed winner. The proof uses actual equal quadratic-coordinate sums and two linked integer square differences, with shifted sign charts. On a [whole shore plus one opposite head](https://github.com/Su-long-ai/math/blob/9b6ac4d03727b165da64bb01f1c993175fee4f97/notes/support-native-crossed-five-score-short-relation-screen.md) a smaller adaptive balanced affine menu is likewise excluded. Neither assertion is a lower beyond self at the new prime.


[7a79f844: three entirely moving integer directions](checkpoints/original-moving-rank-three-output-progressions.md). A fixed-power full scalar excess cannot live on rank-three output progressions with one side up to n³ and two subpower sides, even though all three steps and the origin are chosen per octet. Two disjoint four-root affine bases pay the proper nondegenerate case absolutely; the five-collinear exception has mixed bound (n⁴K^(1/3))^(5/8) T^(3/8), not an unconditional n⁵. In particular four designated outputs in a single moving AP already have the corresponding square-root mixed bound. No claim of a progression supplier.


[86411ea7: original native affine-relation exclusion](checkpoints/original-native-no-short-shore-score-relations.md). On almost all the actual single-assigned high-prime edges, both physical four-score shores avoid all balanced modular relations of height n^(1/4+δ/48), or n^(1/3+δ/24) on a full scalar excess. The old signed winner survives unchanged. Therefore even after seeing the whole octet and its assigned lag divisor, neither shore admits a short unrestricted one-/two-step modular explanation in the explicit ranges. This is not a signed lower above physical self. The separate [joint Archimedean and prime-power slice refinement](https://github.com/Su-long-ai/math/blob/7edc4956eb2fff24bc135f5b0a321cad14192f50/notes/support-rank-two-joint-archimedean-padics-slice-length.md) sharpens the integer two-direction count on proper noncollinear containers.


[c847cbc1: fifth-power range for arbitrary moving rank-two integer output progressions](checkpoints/original-moving-rank-two-output-progressions.md). Each true octet may choose both integer steps and its translate after seeing all eight outputs. If the long/short index widths are K≥B, their total is ≤L n⁴ K^(1/3) B⁵; in particular subpower short width and long width up to n³ are paid. This extends the peer moving one-direction bound by a bounded-overlap cover, two congruences at one actual triple, and a two-outlier positive count. The [true-cubic and net regression](experiments/check_true_rank_two_output_containers.js) checks 46 disjoint octets, 2,576 noncollinear certificates and 39,168 congruence kernels. No automatic rank-two cover, no unrestricted closure.


[Paired-prime private old cycles](https://github.com/Su-long-ai/math/blob/ac09d06b51f154fd08299c7f691b53f939b74118/notes/support-paired-prime-private-cycles-on-original-targets.md): every wedge now repeats the same actual assigned large prime at the same full target, and the old signed trace is above self on mutually private roots. Even after excluding singleton colours this same witness still cancels term by term under the two unconditioned common original native modes. This is not a lower above self for the new modes. The [positive factorial list bound](https://github.com/Su-long-ai/math/blob/b4d00efbe551a2bae36c2dcaf0f503634d3cd514/notes/support-prime-factorial-tag-entropy.md) gives actual hit fraction ≤L(dS/U+b√(dR/U)), including tags chosen from b prior options with the entire opposite row visible. Separately, on a supplied geometrically normal complete-intersection raw carrier with rational native Stein base, the [one-pole linear-section](https://github.com/Su-long-ai/math/blob/ee0e95784aef43d50fd7837188c0accf2f14518e/notes/support-normal-one-pole-stein-linear-section.md), [quadratic parity](https://github.com/Su-long-ai/math/blob/ec088ad32c785fd364172e069e01f429d539471a/notes/support-quadratic-stein-branch-fibre-parity.md) and [multipole](https://github.com/Su-long-ai/math/blob/e6b78c74262a54e11f5d599438770b18bf9e9ccc/notes/support-native-stein-rational-boundary-prices.md) receivers pay the nonpure genus-three branch in any fixed bounded raw degree. None supplies such carriers for arbitrary octets.


[b4260ba2: fresh-prime short-progression test, with verified external integer input](checkpoints/original-fresh-prime-progression-test-on-true-octets.md). Flatseafly’s Rev13 §5 already pays arbitrary moving exact output APs of primitive length ≤n³; independent check includes singular prime powers and the divisor sum over all moving steps. New: a fit of the same true octet to any modular AP of length K, at a fresh q≈H, lifts to that branch or costs only L K² prime names (L K for a predeclared slope); low-relation alternatives improve the K exponent. No claim that large Fourier amplitude forces such a fit.


[dd3aa2c0: positive prime-name list price and prime-only bilateral decoder](checkpoints/original-prime-only-biclique-decoder-and-positive-tag-price.md). Actual native names agree between two distinct-score source rows at only LR shared columns. Even knowing the entire target and fitting as many source tags as there are bank primes cannot explain a fixed fraction of assigned mass; the explicit bound is LW√d(√(R/U)+√(S/U)). A fixed true rainbow prime matrix with no mate data also has only bounded-anchor ambiguity. Neither result supplies a small successful dictionary for all true octets.


[Nonpure genus-three, raw degree ≤9: final split (4,6) independently audited](https://github.com/Su-long-ai/math/blob/7aaf0f2e54676f3eee28b54c81349c3e90e32f1d/notes/support-nonpure-split-cubic-four-six.md), together with the [prior (6,8) split](https://github.com/Su-long-ai/math/blob/59b5f71246a550dfd845d28c464b4b7f5adddba3/notes/support-nonpure-split-cubic-six-eight.md) and integral/quadric branches, gives the fifth-power price for the supplied nonpure native genus-three carrier in this raw-degree range. Separately the [integral score/true slope chart](https://github.com/Su-long-ai/math/blob/ee24ddf8c17da2eeba131e4bc992b550af317895/notes/support-early-score-angle-profiles-fifth-power.md) pays all supplied rational score–slope curves and, at M≤n^(2+o(1)), any supplied algebraic such curve whose two projection degrees sum to ≥6. These are conditional carrier/counting branches, not the unrestricted theorem.


[a808b339: bilateral bounded-anchor decoder on actual shared-head rectangles](checkpoints/original-bilateral-rank-decoder-on-true-head-bicliques.md). The old winner supplies fully private even bicliques on the weighted native bank. When all mate/prime names are supplied, a determinant divisible by an entire genuine prime grid forces one low-rank shore; a bounded number of its true score/head coordinates recovers both shores via CRT, irrespective of fixed width. The growing actual menu of mate/prime templates is still not globally priced.


[b1c8b921: above-self private old cycles on real shared target heads](checkpoints/original-head-bucket-private-rainbow-old-cycles.md). At every fixed cycle length 2k, genuine head buckets and the old winner force 11k distinct actual roots with k prescribed shared heads, all 2k assigned large primes different and no backtracking. Every such old-positive witness vanishes under the new native additive average. Not a large-prime nonself lower or an uncompressed original cycle.


[81d172d8 companion](https://github.com/Su-long-ai/math/blob/81d172d8c343776d0b47d929c6e92e5701f212e1/notes/support-pooled-original-two-indices-gcd.md) + [9e5f7cf4 terminal trace](checkpoints/original-two-common-integer-native-terminal-high-trace.md): the native additive H′ and canonical Mellin I with the **two unchanged ordinary integer indices** now simultaneously give a full pooled sparse-scale lower after a bounded old joint retune, a high-order nonprincipal test on true retained prime components, and a near-sparse-scale separated upper at any fixed moment. With the unchanged old winning mode the lower is W/(LQ²√U). Still physical diagonal, not positive E₈ closure.


[9e5f7cf4: all high traces for the two original shared integers](checkpoints/original-two-common-integer-native-terminal-high-trace.md). Freeze actual prime names before the walk; the full coupled tame menu has size ∏(p−1)/lcm(p−1), whose aggregate prices through iterated divisor sums. Original true H′,I give bounded terminal fibres. This removes auxiliary words and seed changes from the fixed-bank near-diagonal separated upper; not a price for positive octets.


[460ecbdf: the two original ordinary ports alone on a native bank](checkpoints/original-two-port-pooled-seeded-native-moment.md). A compact bounded-independent Mellin seed plus true H′ reaches W/(LQ√U) at the unchanged old winner, or W/(L√U) at a bounded old retune (also unchanged after explicit bounded-collision thinning before re-electing). Same original native h,I only, nonprincipal, and near-diagonal separated high-trace upper together; no global positive price.


[222435096: pooled common-index spectral calibration on original octets](checkpoints/original-pooled-native-fourth-trace-and-high-walks.md). Genuine unequal-score double completions price the striped two-prime rectangles. At the same four common integer indices, original W/√U-scale signal coexists with separated upper LW/U^(1/4); after choosing any fixed tolerance before the scale, higher walks give n^η LW/√U. This is not an above-diagonal lower or a global count.


[95d69b746: One entirely shallow bank, same old winner, shared integer indices](checkpoints/original-pooled-wholly-shallow-literal-sidon-bank.md): on the diffuse branch a single-assignment native bank keeps W ≫ T/(LQ); the original H′ and three true words I,H,B give a one-source-gauge diagonal-scale joint signal on that stock, beating the full ordinary two-score reference. No tame independence, no deep digits, no claim above the physical diagonal or unrestricted n⁵.


**December 7: [nonpure genus-three native price on any bounded-degree geometrically integral native generic fibre](https://github.com/Su-long-ai/math/blob/2462de1ce64d56e4a001e26ec91d4d38e0598526/notes/support-sextic-cartier-native-three.md).** A cyclic sextic forced by the final (2,3) gluing has an ordinary primitive Jacobian factor at an explicit good reduction, incompatible with the required supersingular elliptic factor. Bounded-degree constructibility leaves only finitely many exceptional true levels. [The split raw quadric argument](https://github.com/Su-long-ai/math/blob/f990789e704f2c1e8f62833101daecb3c2315c98/notes/support-split-nonpure-raw-quadric.md) also treats the two-component nonpure degree-six case. Arbitrary split carriers and higher genus are not globally cleared; the diffuse branch is separate. **OPEN.**


**December 7: [one computable arithmetic bit gives balanced complementary true target halves](https://github.com/Su-long-ai/math/blob/111aea843f99a229c2d793ffe740a2b334cc6f1f/checkpoints/original-native-literal-target-bit-and-complementary-shallow-signals.md).** Each half keeps the same old winner and comparable original positive weight. At a common ordinary nonprincipal probe, the full original graph either already reaches the sparse lower, or these two explicit half-row vectors cancel at the precision of the full shortfall. No target gauge appears in their individual measured sums; the distinction from a lower on the whole uncut stock remains essential. **OPEN.**


**December 7: [actual wholly shallow pair receiver, unthinned at the original winning old mode](https://github.com/Su-long-ai/math/blob/1d403c5c4307b36ac692a05ff744d63e28cf2d4c/checkpoints/original-native-three-centre-shallow-sidon-and-literal-unary-factors.md).** Three actual distinct-source canonical products determine the two target rays; a half-order pole versus an integer-order pole bounds all four-coordinate pair fibres. One source suffices instead using the two literal target factors ks and k−s: each target is then uniquely identified in the signed physical chart. This supplies W/(L√R) at ordinary p with no random thinning, deeper digits or old-frequency change, but the explicit two-factor target gauge remains. It is a sparse-scale signed lower, not the unpaid uncompensated/global step. **OPEN.**


**December 7: [a genuinely unthinned mixed lower at the same real prime](https://github.com/Su-long-ai/math/blob/41b56039a091e6df2e5b7818606e0f98c06c02a9/checkpoints/original-native-unthinned-mixed-signal-by-old-harmonics.md).** On the full actual positive co-bin graph, no blind target sampling is needed. Leave the original shallow additive port and deep canonical Mellin at p unchanged: retaining the old winner gives W/(LQ√R), and retuning only its old additive harmonic by one fixed integer ≤361 recovers W/(L√R). The old Mellin frequency, physical prime and weights never change. This second lower still only reaches sparse noise. **OPEN.**


**December 7: [complete fifth-power price for the supplied pure, degree-at-most-nine native genus-three branch](https://github.com/Su-long-ai/math/blob/968af250629a2c030bd831086fab9f039224e414/notes/support-full-glue-pure-cubic-level-six.md), with the [split (3,3) argument](https://github.com/Su-long-ai/math/blob/870f4a71fee5e21841b6f171a8c3ca0cff0885b3/notes/support-split-affine-native-cubic.md).** Full elliptic torsion over the actual score-cube-root curve excludes level nine. At level six, descent forces the true integer C into finitely many cube classes; a fixed cubic norm prices the original weighted rows at Ln⁵, not just a fixed source fibre. This applies when the stated pure cubic low-degree carrier is supplied. Higher genus, other carriers and the unrestricted global count remain open.


**December 7: [unthinned shallow phases cannot be fitted even with the whole target and a fitted source class](https://github.com/Su-long-ai/math/blob/7eb713e5266fc06b9e1092801986810948b001f2/checkpoints/original-native-shallow-full-target-conditioned-type-price.md).** A single O(log p) public bank of genuinely active ordinary modes works for every data-dependent subset at the same actual prime. Even with an arbitrary shared edge background, independently fitted source phases, and a per-mode table seeing the full target plus one of J learned source classes, the well-fitted mass costs at most LW√(J/R). At J≪R this forces constant residual variance on untouched original edges, not a coherent above-noise linear sum. **OPEN.**


**December 7: [true nonflat rectangles above square-root edge density](https://github.com/Su-long-ai/math/blob/92ffc08560e6923141d5875c3b0b977a63321b85/checkpoints/original-native-nonflat-rectangle-supersaturation-and-palettes.md).** In any ordinary m-vertex subgraph, more than C·m^(3/2) actual edges force ≳e⁴/m⁴ rectangles with nonidentity joint shallow curl. Thus fitting arbitrary separate values on the two shores captures only LW/√R of the original weighted graph; even J fitted choices at every vertex cost at most LJ^(3/2)W/√R. No new sampling or high digit. This does not yet compel any positive-excess population to admit such a fit, or both curl coordinates to be individually nonzero. **OPEN.**


**December 7: [actual shallow mixed fourth trace reaches diagonal scale, with a same-mode calibration](https://github.com/Su-long-ai/math/blob/6ec5ac7707c4719955c54776ea8eab1f09260ef0/checkpoints/original-native-shallow-relative-pole-and-fourth-moment.md).** At the very prime dividing the physical score lag, ordinary (no higher digits) additive and multiplicative orthogonality force one radial shore; a pole on its real score chart prices the last vertex, giving O(m³) for all rectangles in every m-box. After blind unary target sampling, one shallow nonprincipal probe has a W/(L√R) source lower and LW/R^(1/4) separated upper, preserving the old witness. The lower is at sampling-noise size, not an excess-specific contradiction. **OPEN.**


**December 7: [uniform fibres of the full literal shallow mixed phase](https://github.com/Su-long-ai/math/blob/1642bdb0d716a0694c4c12a43508aaf6ee38e299/checkpoints/original-literal-mixed-uniform-two-way-fibres.md).** Not just its numerator: at the same genuine prime the actual pair (H′,I) with I nonzero and one physical source leaves at most 180 targets, for *all* values of H′. In reverse it leaves at most 90 sources. A forced pole on every component rules out hidden exceptional curves; no high digit, shifted scalar or second prime is required. The output pair itself still costs an unpriced name; this is not the unrestricted eighth-moment bound. **OPEN.**


**December 7: [two same-prime numerical readings determine the opposite row up to 18](https://github.com/Su-long-ai/math/blob/d9dba71fdd33910ffb88f17c7b8a96b5bab72154/checkpoints/original-native-two-source-numerator-and-sixteen-screen.md) and [true two-plane pricing against separated offsets](https://github.com/Su-long-ai/math/blob/1f5abd60a18c496d0bcb36627ff9f2ece193110d/notes/original-native-two-plane-and-separated-numerator-rigidity.md).** At the same superlinear p and old scores, every alternate numerical numerator can be kept nonzero simultaneously on the earlier joint stock. Even arbitrary source-plus-target offset guesses hit only LW/R^(1/3) for this numerator. Its moving rational correction is not a unary gauge; this does **not** give an upper for the literal full H′ or close the positive eighth moment. **OPEN.**


**December 7: [a same-prime joint signal survives subtracting the actual coarse-cell means](https://github.com/Su-long-ai/math/blob/fde383f2c5b5ced6b718b797f5d9dc6a0abe2fb6/checkpoints/original-native-joint-signal-beyond-empirical-coarse-cells.md).** The null may see true C, the score mod Qp and both full raw residues mod Q, and fit every cell after seeing the frequency. A source-only signal remains at W/(L√R) even after its actual conditional mean is removed. A joint six-walk bound on the same selected fully active probe gives LW/R^(1/3), even with separated adaptive gauges on both shores. The measured lower is still at the natural sparse-row size, below this upper. **Main proof OPEN.**


**December 7: [the old diffuse upper is now priced on the actual additional-prime graph](https://github.com/Su-long-ai/math/blob/b1543e186c5df147b1c57661ea078a47e5b16686/checkpoints/original-diffuse-secondary-score-atom-and-priced-old-operator.md).** A divisor count inside each old raw atom controls the combined real (raw Q, score mod p) box. Without deleting source-dependent targets, this yields a small-prime mixed upper LW/√Q at the correct new mass W≈T/(Qp) up to subpower; the corresponding old lower is W/(LQ). A difference of two nonprincipal large-prime probes vanishes on numerical zero ports and reaches W/(L√R) on this same stock, but that coupled probe is not covered by the old upper. **Main proof OPEN.**


**December 7: [the diffuse product and one superlinear prime now coexist on the same original octets](https://github.com/Su-long-ai/math/blob/351ff58e7034e24eeb352f39f4fd0f456abf4433/checkpoints/original-diffuse-common-small-large-native-stars.md).** All three lag differences of a genuine twelve-distinct-root star are divisible by the same Qp. A fully nonprincipal old-Q test has positive correlation above its exact self contribution there. Switching on a nonprincipal large-p test on the very same original octets beats the completed local null, but its deep-character average square is exactly the sparse self contribution. The large-p off-diagonal surplus is **not** proved: the two statements cannot simply be multiplied. **Main proof OPEN.**


**December 7: [the anchored cubic surface prices arbitrary hyperplanes](https://github.com/Su-long-ai/math/blob/85ac35e3d02a3d5ca1a9574822208a1c42524e34/notes/support-arbitrary-hyperplane-surface-incidence-price.md) and [its exact scope in the concentrated branch](https://github.com/Su-long-ai/math/blob/7b7ae24c3f5e2c68bd6f805df650ed0e4808ffd7/notes/support-concentrated-branch-large-excess-exclusion.md).** For putative excess T≥n^(5+δ), arbitrary genuine hyperplane concentration is now excluded for δ>1/7, not just δ>3/11. The entire concentrated alternative is excluded for δ>max(1/7,C₀/6) when M≤n^C₀. This still requires δ>1/3 at M=n^(2+o(1)). The diffuse alternative is not excluded. **Main proof OPEN.**


**December 7: [true edge-anchored exact square-curl pricing](https://github.com/Su-long-ai/math/blob/019e4b1716394515e918d9c1ee3023969b91fc54/notes/original-edge-anchored-square-exact-curl-lists.md), [why two native slope lookups agree](https://github.com/Su-long-ai/math/blob/4c25fe9dc371c1b11cf6592dba25dbcc8a300716/checkpoints/original-real-two-port-walsh-covariance-and-self-slope.md), and [a positive concentrated-branch exclusion](https://github.com/Su-long-ai/math/blob/49a7fbc784bf49d63c56d1ddf10a8d4a4e3cf8e2/notes/support-concentrated-branch-large-excess-exclusion.md).** Lists at one actual edge cannot cover many real squares below the n^(2+2δ) threshold; a single universal two-port sign test has large covariance, but its mean is explained by the same physical missing slope. Separately, when M≤n^C0 the concentrated alternative is now excluded for δ>max(3/11,C0/6), including δ>1/3 at the critical M≈n² scale. The diffuse alternative and the unrestricted theorem remain **OPEN**.


**December 7: [the same shallow rational curl at four real large primes, with near-sharp label entropy](https://github.com/Su-long-ai/math/blob/f995be89c48fbca3ee3a27014e3c282928959eca/checkpoints/original-rainbow-shallow-order-and-two-early-prime-entropy.md).** A dense collection of sixteen-distinct-root rectangles has almost maximal multiplicative order for the same exact cross-ratio at all four genuinely attached primes. Three already-read rows expose two names: their two shallow residues identify the final actual row up to its true slope multiplicity, without requiring their product to exceed its height. Near the actual roster scale even one supplied residue leaves subpower ambiguity on average, but that first value itself costs essentially a full prime digit. This is a global physical counting/entropy result, not the missing n⁵ upper. **OPEN.**


**December 7: [an exact global price for source-dependent six-step curl lists](https://github.com/Su-long-ai/math/blob/25810598876bb60e4d6aece26aedf8c4840dde83/checkpoints/original-real-ceva-sixwalk-and-pinned-rational-menu.md).** On the original integer graph, three genuine source/target slope pairs give three planar points; the product-one six-step condition is their collinearity. Real incidence plus positivity at the individually fixed first source pays any marked graph whose six-step ratios have at most J possible values per source, even with different names at each source: W ≲ L n⁴ + L J^(1/6) n^(4/3) T^(2/3). It also sharpens the actual global-character sixth moment. No such short menu is yet forced on the full excess. **OPEN.**


**December 7: [a genuinely centered sixteen-root cycle test, without endpoint gauges](https://github.com/Su-long-ai/math/blob/9c434d28717c89da2e56fd64ffaff446d6d7acdd/checkpoints/original-rainbow-sixteen-root-centered-both-signs.md).** After a priced pre-frequency thinning, many actual four-edge cycles have sixteen distinct original roots and four distinct native prime names. With one common integer index their signed cycle sum attains both positive and negative physical square-root signals, while all fixed moments stay at that same scale up to arbitrarily small exponent loss. The result includes the primitive-character cut and uses no repeated edges or row-phase maximization. Neither sign is an excess-specific contradiction. **OPEN.**


**December 7: [the true whole-bank upper now reaches its sparse square-root scale](https://github.com/Su-long-ai/math/blob/2a02a787c5f06b60f7857c8568f0752689350fa1/checkpoints/original-pooled-color-last-walks-and-early-rank-obstruction.md).** Traversing an actual closed walk, its first appearance of a prime gets its name from a physical edge and its last appearance reads the remaining edge by an integer decoder. This gives every fixed moment on the same original population. Even two adaptive unary gauges cannot exceed its physical square-root scale except for arbitrarily small exponent losses on the typical high modes. The lower already attains that scale with just one source gauge; early low-dimensional source calibrations cannot explain it. No contradiction or positive fifth-power upper follows. **OPEN.**


**December 7: [one common mode on a bank carrying the original marked stock](https://github.com/Su-long-ai/math/blob/1b3f6d291712304586fbc116727d6aa583af1a22/checkpoints/original-one-index-pooled-native-primes-and-empirical-null.md).** Each actual eight-root edge is charged to at most one large prime dividing its original nonzero lag. One polynomial-height integer now indexes the whole native bank's high Mellin characters; the additive frequency can simply be +1 everywhere. A single gauge per actual four-root source, independent of the edge's prime, still supplies the pooled square-root signal; the higher-digit reference is exactly zero even keeping every actual shallow cell weight. This saves the one-prime mass loss, but does not exceed the true sparse sampling scale or give the fifth-power count. **OPEN.**


**December 7: [a mixed phase beats the complete reference at one original superlinear prime and survives deep lifts](https://github.com/Su-long-ai/math/blob/67a594626501deea3aae5c4d46938fb9c605f93d/checkpoints/original-superlinear-primitive-and-same-tame-wild-persistence.md).** On the same original weighted octets one shallow additive/tame mixed mode exceeds its true source-conditioned complete reference; keeping that choice fixed, many primitive higher multiplicative digits at the very same old prime still beat the correctly lifted reference. No higher divisibility of the original lag is assumed. The actual integer target roster is sparse, and a matched saving for that roster remains missing. **Main theorem OPEN.**


**December 7: [a genuine global price for physical rectangle areas and a high-lift spectral test](https://github.com/Su-long-ai/math/blob/bd9f66062db0c7df0ab4e877109b9684ffe3874c/notes/original-gap-area-source-pair-pricing-and-native-lifts.md).** At each exact score the two true gap coordinates have few points on any real line. This pays a marked graph when, for each pair of source rows, its four-edge rectangles have a short menu of integer areas, even if different pairs use unrelated names. On the original native mixed stock, almost every extra high-digit determinant modulation kills the known signal by an excess-dependent power. Its survival at the old mode alone remains consistent. **Main theorem OPEN.**


**December 7: [a sharper upper at the actual primitive surface mode; diffuse pointwise-filter floor](https://github.com/Su-long-ai/math/blob/3cbe2f0cfaa2046c9378da5f565a3cc270af820c/checkpoints/original-sharper-same-mode-envelope-and-cover-floor.md).** On real moving curves the same original fully active witness now has an upper of order (T/Q^{4/3}) up to the displayed carrier/subpower losses, not merely (T/Q^{5/4}). It is still above the lower. For the diffuse branch, complete-native tests show why a pointwise cover-hole argument cannot produce an excess-specific gain. **Main theorem OPEN.**


**December 7: [both native branches have a pooled fully primitive mixed signal](https://github.com/Su-long-ai/math/blob/af48d39dee8fcdf30f05a209d3d9c72456695027/checkpoints/original-both-native-branches-primitive-mixed-signal.md).** The previously missing diffuse lower now uses an actual moving branch of the two-observable map and a finite-field test uniform across sources. In either case the same old primes and same genuine weights give one common fully active mixed mode, without a target-head gauge. Neither lower exceeds its own upper: the real excess/global price is still open. **Main theorem OPEN.**

**December 7: [fully primitive mixed lower without a target-head gauge, on the moving-surface branch](https://github.com/Su-long-ai/math/blob/20a8e8125ba02dec464a943be7441f9c5e436f3b/checkpoints/original-pooled-primitive-mixed-lower-on-native-surfaces.md).** One common frequency in both observables at every prime survives on actual pooled targets; the source does not see their label before choosing its phase. This lower is on the same weighted native stock as its upper, but is smaller by at least a quarter power of the modulus in scale. The other raw branch and the global integer count are distinct. **Main theorem OPEN.**

**December 7: [unconditional growing mixed alternate upper on a genuine positive stock](https://github.com/Su-long-ai/math/blob/f7318a9f8334ec9771bf8a7f0186550d55009725/checkpoints/original-unconditional-growing-mixed-alternate-upper.md).** The same native primes and same weighted octets now support the mixed upper and joint broad-box law even on moving algebraic surfaces. A target-only orientation handles pairs from different surfaces without a surface-label loss. What is still missing is an excess-specific signed lower or a global price for the actual records. **Main theorem OPEN.**

**December 7: [one actual surface, three simultaneous rich heads, and the native genus-three threshold](https://github.com/Su-long-ai/math/blob/ec90339e69cbdc183582e8a2f87092c7f5a1c5bd/checkpoints/original-same-surface-multihead-and-genus-three-gate.md).** On the concentrated alternative the same true rows lie on one surface with three simultaneous high-rank head families (all four for pure cubes). All surfaces of native genus at most two in any pair score have been paid. Higher-genus moving families and the excess-specific diffuse sign remain open. **Main theorem OPEN.**

**December 7: [joint native additive/multiplicative mixing or high rank of actual point differences](https://github.com/Su-long-ai/math/blob/4f537e451d1f2a84f1069c7ba2b4efb7ef4a2dd0/checkpoints/original-joint-growing-native-port-and-actual-hit-rank.md).** For every fixed cubic, absent a rich positive-genus carrier, the alternate additive word and the decodable scalar integer jointly fill broad boxes at many common primes on the same genuine weighted octets. A rich carrier needs logarithmically many independent differences of its own observed points. Neither controls the global number of octets yet. **Main theorem OPEN.**

**December 7: [alternate native mixing and an anchored high-rank obstruction](https://github.com/Su-long-ai/math/blob/1e117a2fd5bae302704d2f74c32d117e2679e3fc/checkpoints/original-alternate-native-mixing-and-anchored-rank-gate.md).** On diffuse true rows a new additive–multiplicative port cancels at the actual old prime. For pure cubes the other branch needs rich positive-genus carriers forcing logarithmically large rational rank, also when no point at infinity is rational. Neither gate is closed. **Main theorem OPEN.**

**December 7: [a growing common native divisor and the actual mixed-sign scale](https://github.com/Su-long-ai/math/blob/29eeb5a72f84450e7879ad14f015fb8b197407c5/checkpoints/original-common-growing-prime-vector-and-gauss-scale.md).** Many fixed primes divide the same true level on one original population. The literal signed lower and upper meet at the natural Gauss scale, and the genuine scalar integer fills polynomially many joint code cells. This is not yet an upper on the number of such integers. **Main theorem OPEN.**

**December 7: [the original same-prime upper no longer has a geometric alternative](https://github.com/Su-long-ai/math/blob/e69213e8d7bae75b06bbac5211ae58d50898272e/checkpoints/original-same-prime-upper-without-a-curve-alternative.md).** Two actual pairings prove that the low-degree obstruction cannot trap the original rows in both projections. At one and the same prime the positive mass and the nonprincipal upper are now both established. A matching signed lower above the natural cancellation scale is not: **the unrestricted eighth-moment theorem remains OPEN.**

**December 6: [a fifth-power bound for any first-row trace forecast, and two disjoint true splitting banks](https://github.com/Su-long-ai/math/blob/73183fe632469c79c74d3556bbe0159aee20a1dc/checkpoints/original-relative-trace-and-projective-quartic-banks.md).** The same physical determinant matrices give a complete subpower receiver for one prescribed projective point. Under hypothetical excess, two exact quartics must each have superlinear odd-valuation support; each is a local square at the other’s primes. The prime names and any signed excess over the real contact model remain unpriced. **Main theorem OPEN.**

**December 6: [one fixed translation at every canonical prime; a separate four-axis signed signal](https://github.com/Su-long-ai/math/blob/30001150261b19309c0e1aea6d48c5fb49b3d0eb/checkpoints/original-fixed-translation-and-genuine-double-primitive-banks.md).** On almost all hypothetical excess, the two small fixed Kummer choices give one rational elliptic translation after quotienting by 2-torsion, even on singular score reductions. A different two-bank construction pays every partial character term on its real weights; the full contact term has no contradicting upper. Small raw-modulus ambiguity can genuinely be of order \(n/Q\). **Unrestricted theorem OPEN.**

**December 6: [two actual recuts pin the last three residues; primitive labels need further distinct primes](https://github.com/Su-long-ai/math/blob/e947f95ad0381b178eb04f4394df6d94744a3b27/checkpoints/original-two-true-recuts-and-outside-squarefree-support.md).** On a positive hypothetical excess stock the same small paid modulus and five genuine roots give bounded joint residue lists for the three remaining roots. The full common divisor of two calibrated integers is separately priceable; their large private parts are not. Even a fixed small primitive ratio needs new squarefree support beyond any prescribed two-root prime list. **Unrestricted theorem OPEN.**

**December 6: [what five true inputs determine, and which prime products remain unpriced](https://github.com/Su-long-ai/math/blob/e8d5af1698ceb14862138340bb06d1188b5710ad/checkpoints/original-global-bits-biquadratic-places-and-early-packet-budget.md).** On hypothetical excess, almost the full excess exponent survives as global arithmetic bits even after five inputs are given. A second true observable is an explicit biquadratic norm modulo squares; a superlinear prime product has exact one-place valuations. A smaller common product can now be priced from either four-root shore, but not the larger private products on the same records. **Unrestricted theorem OPEN.**

**December 6: [a single decodable integer, a controlled prime window, and a mixed phase on the same octets](https://github.com/Su-long-ai/math/blob/2f5cb6c81e7a1f9b72fb38df8785b8612536471d/checkpoints/original-elliptic-medium-window-single-integer-and-mixed-mode.md).** Under hypothetical excess, on a positive proportion the same fixed elliptic multiplier forces a superlinear product of medium primes dividing one branch of the integer. A nonprincipal companion survives on the original weights; the correct joint field model also has this signal. The prime names and any excess over that model are still unpriced. **Main theorem OPEN.**

**December 6: [exact fifth-power budget with a fifth raw root, and an obstruction to covering every pair](https://github.com/Su-long-ai/math/blob/1cb2f566013d0b1d0428c7bc5ba2eb7a5a9dab90/checkpoints/original-exact-five-root-classes-and-mahler-obstruction.md).** For any fixed power class, every two-shore forecast with a specified fifth root now costs at most \(M^{o(1)}n^5\) true octets. A private eight-root Mahler grid needs polynomially many such forecasts; it is not an excess example. Only a cover of the *excess* could close this route. **Unrestricted theorem OPEN.**

**December 6: [the correct fifth power for arbitrary separated native squareclass forecasts](https://github.com/Su-long-ai/math/blob/47944e44d2a9f31148805ec5db537ea2638f0130/checkpoints/original-native-separated-squareclass-count.md).** A native integer squareclass predicted by a product of arbitrary functions of its two four-root shores occurs on at most \(M^{o(1)}n^5\) real octets; allowing the left forecast one right-hand root gives \(M^{o(1)}n^{5/2}\sqrt T\). These are positive global counts, not a proof that such forecasts cover the original stock. **Unrestricted eighth moment OPEN.**

**December 6: [one native integer already reads the eight actual roots](https://github.com/Su-long-ai/math/blob/14d879e613c0cf085a53d732124cc3ca8c9ca873/checkpoints/original-native-integer-and-calibrated-rational-codes.md).** Any one of three *unreduced* elliptic-trace numerators has only \(M^{o(1)}\) live original octets, with no supplied lag or roots. Two unmodified rational observations, or one boundedly recalibrated rational trace, also suffice up to \(n^\xi M^{o(1)}\) on the re-run hereditary stock. There is no global fifth-power bound on which integer names occur; **main theorem OPEN.**

**December 6: [what two or three actual pairing traces determine, without naming the lag](https://github.com/Su-long-ai/math/blob/c4e59253988949c96b476c36b56bbeeea5d06c9d/checkpoints/original-absolute-and-projective-trace-shapes.md).** For pure cubes, a pair of physical elliptic traces leaves only a common raw scale and subpower ambiguity (at most \(nM^{o(1)}\) octets). For fixed nonpure cubics, three such traces leave at most \(M^{o(1)}\) absolute octets on the generic stock. The attained trace packets remain unpriced; **unrestricted E8 OPEN.**

**December 6: [four actual roots now price one curvature modulus; its new prime divisors split in four prescribed source fields](https://github.com/Su-long-ai/math/blob/e545f955c87773ba5f54ed5bb12f12a46099e8dd/checkpoints/original-four-root-price-and-moving-splitting.md).** On the re-run hereditary excess stock a fixed four-root source and modulus leave at most (n^ε) opposite shores. Each interior prime product exceeds (n^{1+δ-ε}), though its names are unpaid. The full field law already explains a separate pure-cube signed excess over the square-only baseline. **Unrestricted E8 OPEN.**

**December 6: [four native marks on one reduced curvature cross-ratio, and an unordered global field price](https://github.com/Su-long-ai/math/blob/488687e49a09c3f562ce1d39a626d928f71ceab8/checkpoints/native-four-curvatures-and-global-moduli.md).** Three actual incidences are superlinear, with a weaker closing edge; the two horizontal names can coincide. One global cubic class or suitable quadratic word restricts the true modulus to a subpower list, but the allowed classes themselves disperse on the same original positive stock. This general fixed-cubic result is separate from the pure Fermat-point route. **Unrestricted E8 remains OPEN.**

**December 6: [a true matching forces a joint elliptic denominator; an independent K3 argument clears rational carriers early](https://github.com/Su-long-ai/math/blob/cbb2fa4f19b5053479129a4b6bcef4f7d9e8b87a/checkpoints/native-orbit-sign-joint-divisor-and-early-k3.md).** The elliptic implication is for pure cubes and keeps all-conjugate sign separation. A counterfamily on the very same curve rules out a generic bounded-degree gcd shortcut. The double-sextic carrier clearance applies to the general cubic but does not cover arbitrary dispersed records. **Main E8 proof OPEN.**

**December 6: [independent global elliptic points agree at both old and fresh primes on one genuine matching](https://github.com/Su-long-ai/math/blob/0c1f3acb9f2f2359f23fd17ddc931b13f6016858/checkpoints/native-three-bank-elliptic-rank-and-depth.md).** For pure cubes the old reductions agree to extra formal digits, while at separately marked primes, coprime to the actual lag, the common elliptic point has large order. The same-source positive mass and global noncoincidence are proved; no contradicting upper or five-root price for these fresh names is known. **Unrestricted E8 remains OPEN.**

**December 6: [two actual growing conductors and locally split global quadratic fields](https://github.com/Su-long-ai/math/blob/c418edb8799555239189b54c8c3b518a99c0a04c/checkpoints/native-second-growing-conductor-and-global-classes.md).** One true four-root source already decodes its partner from a single field class, while a growing set of genuine alternate-face primes splits a logarithmically large independent family of such fields. Five-root forecasts pay the failed polynomial tests, not the successful prime names. **Unrestricted E8 remains OPEN.**

**December 6: [two genuine superlinear prime marks coexist, and their true upper-chord differences decode](https://github.com/Su-long-ai/math/blob/7bd624a1867af0f9261945b6f68b15e667c6e7e9/checkpoints/native-two-mark-curvature-packets.md).** After two unary restrictions the second-prime chords form an actual partial permutation with no repeated nonzero displacement. This rules out short source-dependent grids and small displacement menus, but the conductor names are not paid by five roots. **Unrestricted E8 remains OPEN.**

**December 6: [the exact matching excess has a provably dispersed physical raw defect](https://github.com/Su-long-ai/math/blob/bfd7eecd73ee86792893e6cd8883de3e81fae9ff/checkpoints/native-exact-matching-raw-defect-and-nonlinear-grids.md).** One shared small slope menu detects dispersion on the true exact four-edge collisions, not on independent root marginals. Short nonlinear grids are also paid, while modular two-digit collisions can be maximally misleading. The unrestricted cross-grid/label problem and **main E8 proof are OPEN**.

**December 6: [local matching energy is quadratic on arbitrary short arithmetic-progression rectangles](https://github.com/Su-long-ai/math/blob/3fa8a2f5684bb5726fa8ee75ef1610eb347f72c8/checkpoints/native-local-ap-matching-and-second-prime-bank.md).** This actual-conductor result supplies its own local cubic instead of assuming a curve. A hypothetical excess must survive removal of even a power-sized collection of such rectangles; the cross-rectangle remainder and **unrestricted E8 remain OPEN**.

**December 6: [one actual matching must have superquadratic exact score energy](https://github.com/Su-long-ai/math/blob/875ea1788ed0ed8067bf1bfea71617b90bc0dbef/checkpoints/native-matching-energy-and-crossed-raw-carriers.md).** A fixed-power excess forces this on an original screened matching for some real conductor bigger than n. Such excess survives deletion of every short cover by rational true factor/score curves, including some positive-genus raw supports. Crossed physical carrier charts also have a rigid symmetric survivor. The unrestricted matching complement and **main E8 proof remain OPEN**.

**December 6: [hereditary raw dispersion and genuine positive-genus boundary cuts](https://github.com/Su-long-ai/math/blob/29ce09a1d5b81e3c41e400260f9f0cb105ddb481/checkpoints/original-raw-diffusion-and-boundary-unit-cuts.md).** A hypothetical fixed-power cubic excess forces an explicit saving in the ordinary additive energy of every large root subpalette, with a weighted conditional version. An independently verified boundary-unit test also pays some true positive-genus projected curves. Neither diffuse raw roots nor the availability of native signed tests supplies the missing global upper; **unrestricted E8 is OPEN**.

**December 6: [all bounded-degree rational product-gap/score curves are globally paid; interruption work reconciled](https://github.com/Su-long-ai/math/blob/51a411390ddf7452d8f445ddfa9ddc71388c4b3e/checkpoints/original-rational-product-score-and-interruption-sync.md).** On each actual nonzero level any one such curve holds at most one free root up to divisor loss, including mixed-term parabolas and multi-pole rational curves. A subpower list per level costs at most the target fifth power across all levels. General surfaces need not project to curves; **the unrestricted scalar proof remains OPEN**.

**December 5: [five true four-cycle holonomies, simultaneously local and global](https://github.com/Su-long-ai/math/blob/d7284d353a4070232208ac9c125591f8399396d7/checkpoints/original-native-five-holonomy-and-global-lattice.md).** On 16 actual different integers the five rational holonomies are independent at every integral power order, yet all five can equal 1 to any prescribed fixed precision at the same actual prime dividing the level. The additive curl is rationally nonzero and locally zero. The positive count is the native birthday baseline, not a surplus. **Unrestricted scalar theorem OPEN.**

**December 5: [genuine native-prime gauge and two-word congruences](https://github.com/Su-long-ai/math/blob/e18332428da2d32b4c2759da7d92f2394351009e/checkpoints/original-native-gauges-and-projective-word-packets.md).** On actual primes dividing the original level, a physical polynomial gauge can erase a nominated signed single-edge lower while leaving cycle sums unchanged. The separate exact growing curl determinant retains a large fresh divisor for every edge. This sharpens the necessary same-prime, gauge-invariant lower; **main proof OPEN**.

**December 5: [the two original words have a two-dimensional image](https://github.com/Su-long-ai/math/blob/5bf5c754aa0bb4afb16c878154b786c791ee2619/checkpoints/original-two-word-dominance-and-private-panels.md).** Even on the rich exceptional surfaces, a true source-dependent bounded-degree curve cannot contain the full (H,V) image. At a typical measuring prime even a power-sized menu of these curves is too small. The actual denominator supplies fresh primes, but not the same positive prime law needed for closure. **Main proof OPEN.**

**December 5: [same overheight prime bank on a supercritical stock](https://github.com/Su-long-ai/math/blob/02495a29bae4079612dc97b4c7a0826442fad3b8/checkpoints/original-common-overheight-prime-bank-and-unshifted-scores.md).** All three missing roots now have actual matches at the same globally fixed primes, with unique matching positions in early true per-level lists. Those positions still need pricing. A separate exact result gives integral independence for 202 genuine, unshifted pair and higher-score values. **Main proof OPEN.**

**December 5: [all integral power orders on 112 true pair ports](https://github.com/Su-long-ai/math/blob/bd274aeae1f27afb8b2a487b7b639cabb25320ac/checkpoints/original-robust-integral-valuation-lattice.md).** Under a fixed-power excess the actual prime-valuation rows generate the entire integer lattice, even after an arbitrary small-product set of primes is removed. This rules out shared higher-power relations, not just squares. Short partial divisor lists now have a true positive counting price, but their supply is open; **main proof OPEN**.

**December 5: [five known roots and true companion CRT over integer height](https://github.com/Su-long-ai/math/blob/97ecc9faf509b6f683841f2649b944c3db4a3d8a/checkpoints/original-five-known-and-real-companion-overheight.md).** Reference quintuples can now be fixed once per true signed level. On almost every hypothetical excess record they supply actual coprime raw gap divisors whose product uniquely identifies each missing integer, when the divisor names are given. Their global naming cost is not bounded; **main proof OPEN**.

**December 5: [integer squareclasses and genuinely supplied divisor packets](https://github.com/Su-long-ai/math/blob/2ce8b8b440edb29eabf98b3ab89ac65052fd1e14/checkpoints/original-integer-squareclasses-and-simultaneous-native-packets.md).** A fixed-power excess forces independence of 112 real pair-factor squareclasses outside a power-small exception. Across four known and four unknown roots, all 64 linear/quadratic ports simultaneously carry pairwise coprime squarefree packets of positive-power height. This is an integer result on the original weights; the packet names and the total cost of surviving rows are not yet paid. **Main proof OPEN.**

**December 5: [three genuine four-root-prime mechanisms](https://github.com/Su-long-ai/math/blob/b7d712ceb1409a2cd74e7780a909398b97c19059/checkpoints/original-true-four-shore-native-prime-mechanisms.md).** In addition to 112 unshifted signs at one typical prime, all four crossing columns admit simultaneous native character tests at separately sampled small primes. A genuinely level-dependent prime can instead be handled on a two-by-two crossing rectangle when its actual residue collisions are paid. Independent primes cannot be identified for free; **main proof OPEN**.

**December 5: [all 112 unshifted signs for every fixed cubic](https://github.com/Su-long-ai/math/blob/12e04dff6da5795aee2adbd6f365205a4f178bfc/checkpoints/original-native-unshifted-pair-signs-and-physical-calibrators.md).** The previous nonpure one-edge exception is removed by an exact four-root Gram identity. Even given the actual opposite four roots, the 24 within-quartet signs are asymptotically uniform for energy-typical exact subtotals. The forced complementary sign at an adaptive prime dividing that subtotal is not a fixed-prime lower. **Main proof OPEN.**

**December 5: [native unshifted signs on the original scalar octets](https://github.com/Su-long-ai/math/blob/d967a05f886634654b5a54524035498457bb1620/checkpoints/original-native-unshifted-pair-signs-and-physical-calibrators.md).** Under fixed-power excess the 56 actual raw pair-sum/difference signs are jointly uniform at one typical prime; the 56 cubic-value signs are separately uniform, and for pure cubes all 112 are jointly uniform. There are no auxiliary shifts. A second theorem allows physically supplied calibrating octets for all-cut extensions. No prescribed old-prime signed lower or global pricing follows; **main proof OPEN**.

**December 5: [all 127 physical signed-subtotal color patterns](https://github.com/Su-long-ai/math/blob/b3ef3175031b145ea342661292847079c40ec842/checkpoints/original-all-cut-color-universality.md).** At one common measuring prime a hypothetical fixed-power excess realizes every low-index character pattern on the original subtotals. Fixing any five actual roots leaves 96 of the 127 colors freely selectable, with many real completions. This includes all 36 endpoint rectangle curls simultaneously. It does not pay for exact values or give an unmasked signed lower; **main proof OPEN**.

**December 5: [one global prime and all 56 five-root replacements](https://github.com/Su-long-ai/math/blob/83f574b1e6bdf750952956c1216ae0a837c5e76f/checkpoints/original-one-named-prime-and-five-root-switches.md).** At a single named prime the raw and chord observables can both have one specified large composite order on a still-supercritical stock. Whichever five actual roots are held, polynomially many disjoint real triples survive with different actual ordinary sums and phases. The unknown is the total over those varying triples/phases, not a prime name per octet in this regime. **Main proof OPEN.**

**December 5: [large-order field dispersion and 70 actual four-root cuts](https://github.com/Su-long-ai/math/blob/eb8959ee2cf304fb95f141f203c46291a69a515f/checkpoints/original-global-field-and-all-raw-cuts.md).** One global list of O(Q^0.40) possible superlinear primes supports near-full score dispersion at physical chord anchors. With a common calibrated mark, any five specified raw roots have subpower multiplicity at given prime and exact phase. On the same marked stock, holding any four original positions and their prime allows polynomially many replacements on pairwise disjoint actual endpoints. The missing price is for the prime/phase or the unrestricted remaining three-root count; **the main proof is still OPEN**.

**December 5: [one sublinear global prime menu and physical rainbow switches](https://github.com/Su-long-ai/math/blob/61243509252c2636adac029c339bb6f87d1632f2/checkpoints/original-global-prime-menu-and-commuting-cycles.md).** One preselected progression with fewer than n candidate primes, all individually larger than n, carries substantial true marked incidence. A supplementary low-degree modular prediction from five known roots now has a provable global price. The prime names are cheaper but their local test ambiguity has grown; the unrestricted theorem is **OPEN**.

**December 5: [one unshifted test on bare superlinear prime names](https://github.com/Su-long-ai/math/blob/61643bc4e2f1143658d256ec649e4f3f5239333c/checkpoints/original-unshifted-bare-prime-bucket.md).** A positive proportion of each thick full true displacement product now supplies arbitrarily many (fixed in advance) distinct prime names with the same test and no extra bucket labels. Enough of those names alone read the actual eight integers at subpower multiplicity. What remains is to pay for the names, or prove the corresponding normalization-matched aggregate bound; the unrestricted scalar theorem is **OPEN**.

**December 5: [single-statistic original-root decoder and sharpness on actual integers](https://github.com/Su-long-ai/math/blob/c30f066a864265396797c981ffa136e70b181e66/checkpoints/original-single-statistic-and-true-sharpness.md).** On almost all hypothetical scalar excess, one exact additive separator now determines all eight original integers at subpower multiplicity, without supplied levels or prime names. A different single separator gives a coefficient-uniform rational-curve bound without assuming any excess. Conversely a four-nonzero-frequency peak is already present on proved fifth-scale integer inputs, even with a true large old prime. The outstanding issue is to price the **number of possible single-statistic values or their genuinely measured prime names**, not to decode given values; there is no unrestricted scalar proof.

**December 5: [bilateral four-root mark, four nonzero Fourier slots, and over-height native CRT](https://github.com/Su-long-ai/math/blob/33d35dc76a821dfbbda98cef7af0434ac0c83263/checkpoints/original-bilateral-marks-and-nonprincipal-lower.md).** On the same original weighted eight-root sample the fresh-prime signed lower now avoids all coordinate-zero characters, and finitely many specified paired slopes. Separately, every thick original same-level product supplies many physical pairs with different-valued genuine prime marks whose product reconstructs the exact horizontal rational. The marks still depend on the pair and are not globally priced; the fresh lower has no matching upper on its geometric measure. The pure stable three-line trace now costs only subpower-many true rows per level. **The unrestricted main proof remains OPEN.**

**December 5: pure-cubic three-direction packets are paid on the original roots; unrestricted theorem still OPEN.** The historical [one-/two-direction cut](notes/quadratic-directions-in-cubic-fibres.md) did not handle a cubic Galois orbit. The [three-direction Albanese trace](https://github.com/Su-long-ai/math/blob/aa6a409c5f5e5a9c3a52f0d57495ed7dbe757aa8/notes/original-pure-cubic-three-direction-albanese-trace.md) now pays **every reducible six-direction scheme** at a separated true pure-cubic row, and its noncancelling full-support nontangent third-point version. A stable triple has one small-menu *sum*, not three rational lines; a rank-two tangent calculation bounds each trace fibre by a curve. The associated [Fermat CM fixed-field height argument](https://github.com/Su-long-ai/math/blob/0843fed73f4858c9b7f5d5023731ced99a881446/notes/original-pure-cubic-all-rational-lines.md) independently recovers the old rational-line bound, not a second new line elimination. The irreducible sextic and nonpure polynomial remain, and there is no forced supply of these packets in an arbitrary excess.

Independent actual cuts: [critical-height smooth/canonical raw surfaces of degree at least 18](https://github.com/Su-long-ai/math/blob/08571ea8e0274235c7e1055637e15e73c041a935/notes/original-critical-height-raw-cubic-divisor-cut.md); [pure bounded-degree one-pole curves with one genuine fixed head](https://github.com/Su-long-ai/math/blob/8fd4eedc70688b5e95a03b90e98f8789fc2346cc/notes/support-walsh-one-pole-degree-obstruction.md); [three-reference complete horizontal history](https://github.com/Su-long-ai/math/blob/fc82734de8cc893649a1297307e526a8bd9fab2e/notes/support-original-horizontal-history-compression.md); [true two-midpoint cubic normal form and genus-four limitation](https://github.com/Su-long-ai/math/blob/0303f121fffbb8de23ada5d2024085be9b3a3411/notes/support-native-two-midpoint-cubic-lift.md). No supplied-reference, fixed-surface or signed result certifies the scalar theorem. Next: genuinely irreducible positive stock, compulsory coupling of different directions/rows without a free splitting field, and sparse-carrier supersaturation rather than full-variety collision counts.

**December 5: the test-value alphabet can now be fixed before seeing any input, at polylogarithmic cost (main still OPEN).** The [short-window theorem for arbitrary small fixed excess](https://github.com/Su-long-ai/math/blob/61158f405e02d3c2cde1f9462133d9a1dc42a42a/notes/support-low-excess-short-horizontal-window.md) survives [thinning to an oblivious polylogarithmic list](https://github.com/Su-long-ai/math/blob/e47a34764445fc049826d7af22bedeebce2c80e6/notes/original-oblivious-sparse-horizontal-tests.md). On most actual polynomial-scale measuring primes this list still receives at least near-uniform genuine horizontal mass from each hard original roster. One can select multiple distinct compatible labels on the same original stock, but the prime names, unlike the test values, are not thereby globally priced. In a [different normalized seven-row experiment](https://github.com/Su-long-ai/math/blob/2e5c5cd25193f032992a194d877cc3b393379842/notes/original-four-witness-before-target-prime.md), a genuine common marking prime is a divisor of the four sources’ nonzero minors **before any target is read**. Four source witnesses have not been paid in the single-pair theorem. On the fixed-singleton obstruction, [all four true signed-head slices](https://github.com/Su-long-ai/math/blob/f52f46fc42f7397adb0ceb32da0416cdcdc92eb7/notes/original-all-signed-head-local-slope-obstruction.md) must support their own multi-slope branches; the [Guth–Zahl four-web cut](https://github.com/Su-long-ai/math/blob/37da3a2148d024a0267d1ac9c4006d7023204b32/notes/support-four-head-walsh-carriers.md) reduces rich carriers to bounded degree. A real multi-slope example warns that web geometry alone is not a contradiction.

A separate [small native-prime nonprincipal lower](https://github.com/Su-long-ai/math/blob/8e2d1ccbdb3997e2f5ea448b119db1a1313b481a/notes/support-native-transpose-mixed-nonprincipal.md) uses the actual transposed three-recut product and its specified angular/unit normalization. Do **not** identify it with a large-old-prime single unreversed word or a complete-character Haar diagonal. No matching proof of the unrestricted scalar bound is known.

**December 5: a prescribed-prime hit or a near-full algebraic carrier, even for tiny fixed excess.** [Robust inverse-sieve dichotomy](https://github.com/Su-long-ai/math/blob/2cebf8a437b0ca187a8e3da52f309dfc14e973c9/notes/original-robust-walsh-prescribed-horizontal-dichotomy.md): if too few original pairs have the actual prescribed nonzero horizontal residue, a single moderate-degree integer surface contains at least \(1-\epsilon\) of the same roster. A logarithmic prime bank yields polylogarithmic degree and only polylogarithmic loss in the alternative. This uses Walsh’s support hypothesis only **after** proving it from the actual marked-edge graph. Known original-root estimates exclude every component except those containing both distinguished lines with multiple boundary slopes at both. No exclusion of all such components is known. [Several genuinely different primes at the same preassigned horizontal value](https://github.com/Su-long-ai/math/blob/24edd6ce6ce2acea46fa300509d7b81e48cae432/notes/original-simultaneous-prescribed-horizontal-primes.md) are unconditionally supplied in a stronger-excess range, with separate thresholds for preassigned arbitrary and out-of-range values. Neither is unrestricted closure.

**December 5: a positive horizontal prime supplier on the original eight roots (range theorem, not closure).** [The original scalar equation pays the full and partial isotropic aliases globally](https://github.com/Su-long-ai/math/blob/0041025149e2825ae6ec9cd13cd2b37308b6ff64/notes/original-global-fresh-horizontal-alias-budget.md). For stock $B\ge n^{5+\delta-o(1)}$, a prescribed horizontal test outside its real value range is hit at a genuine fresh prime on $B/M^{o(1)}$ actual records for $\delta>1/3$; any prescribed nonzero rational test works for $\delta>1/2$. A sufficiently high true width also suffices for the out-of-range test. All matches stay inside their actual original level and old-prime roster. This supplies one true mark, not a short list of its names, an old-prime multiplicative lower, or control for every tiny excess. The main proof remains **open**.

**December 5: the actual prime marks decode every physical root, even without being given the level (main proof OPEN).** On a full-exponent original positive stock, [a bounded globally fixed list of degree-seven projections](https://github.com/Su-long-ai/math/blob/6fedd0d1286c63af6e85b94ac2c9272532b8a1e0/notes/original-projective-eight-root-decoder.md) has distinct true superlinear prime witnesses on each record. Its names determine at most **eight complete ordered eight-root records globally**, without an exposed row, head or \(t\). The test explicitly includes the known level in one coordinate while counting inside each true exact-level roster. The same complete rational projectors give a square-root Haar upper bound for the entire weighted edge sum across levels, even with arbitrary fixed complex edge coefficients. This does **not** bound how many names occur or force a comparable nonprincipal lower in that measure. The original unrestricted bound remains open.

**Prescribed actual old character, not independent Haar.** A [native finite-field test](https://github.com/Su-long-ai/math/blob/de8091354ff5c7eadbe949ba5f8c18d8b077bbda/notes/original-prescribed-old-character-anchored-projector.md) reads the literal unreversed phase at its exact anchor. On a positive stock with fresh genuine edge marks, the same old \(p\) and **any prescribed nonprincipal old character** yield a square-root weighted bound for ordinary evaluation parameters, even with the mark mask applied at those same parameters. A genuine coherent quadratic discriminant on that stock is *not* the literal B09 observation. No bound or lower at the special old anchor is inferred. For actual exposure witnesses see the [fixed-edge global decoder](notes/original-projective-eight-root-decoder.md); the main theorem is still OPEN.

**Positive arithmetic: wider actual rectangles and restricted gap-score carriers (main still OPEN).** Genuine full-private rectangles now supply additive and the *unshifted* multiplicative curl at layer width \(U>n^{3/2+\eta}\), with [the corrected full-pool degree accounting](https://github.com/Su-long-ai/math/blob/6f2879d38ec0b2f524f927fd96d4f7ba05e9deed/notes/support-short-C4-biregular-curl-threshold-three-halves.md). Their [witness-only recut](https://github.com/Su-long-ai/math/blob/8f97a58d210322ff6691904bb892f1bd1c16a340/notes/support-short-C4-exact-witness-recut-density.md) is another exact eighth-moment record, but the density loss prevents free iteration. For the [actual fresh-prime fixed-horizontal test](https://github.com/Su-long-ai/math/blob/61b1e8287ce596ceb290507b435bdaa29208ca5d/notes/support-fixed-horizontal-phase-isotropic-bank.md), the remaining obstruction is simultaneous gap–gap–score aliasing, not the exact prescribed phase. Any sampled carrier of degree \(D\) passing either the [missing-boundary](https://github.com/Su-long-ai/math/blob/20228363936d405a50e5ac5240575d23d4200ac0/notes/original-two-chord-surface-boundaries.md) or the [one-slope valuation test](https://github.com/Su-long-ai/math/blob/d9f118e882602544bfdf36ec2c435c32aabc9303/notes/original-one-slope-gap-score-carrier.md) costs \(M^\epsilon D^2n\) real rows per level without a coefficient-height assumption. Both axes and multiple possible valuation allocations remain. The [original weighted raw displacement bound](https://github.com/Su-long-ai/math/blob/6482be24cc15a7adabed42c6e32528130537d0b4/notes/support-native-elementary-masked-raw-cube.md) does not on its own supply repeated full four-root differences.

**December 5, original positive source versus its spectrum (main proof OPEN).** The [complete-projector weighted Haar bound](https://github.com/Su-long-ai/math/blob/aa7947ef5613611e4cad907ed607d8d4664ab1ff/checkpoints/multi-prime-entropy-upper-closed-complete-projectors.md) does not require a short menu of prime names. The [native-invisible genuine moment secant](https://github.com/Su-long-ai/math/blob/1c1c6fa7cff20390446a64be92047b71db6213ab/notes/original-native-invisible-moment-secant.md) can lift the very same unreversed old phase to a full-Haar word satisfying a near-random moment upper bound; even a native principal word has such a lift. Full-Haar upper and actual positive lower are **not** coupled by representability. See also the [unit-shift obstruction on the original positive measure](https://github.com/Su-long-ai/math/blob/9b03ee739b844b6d8f009b84c6319ba091588ddd/notes/support-native-projector-unit-shift-variance.md). In the genuine exact-\(t\) direction, [prescribing the old principal value **and its actual simultaneous reversal**](https://github.com/Su-long-ai/math/blob/59a424423475f20af008a42a89958abdf4f349c9/notes/support-b09-exact-reversal-principal.md) leaves at most \(M^{o(1)}n\) physical targets per source. [Supplied native gap curves](https://github.com/Su-long-ai/math/blob/adae3ead3c1c8a71f062178e3e700b1c42f169de/notes/support-b09-exact-T-all-gap-curves.md) are also paid at cost linear in their total degree. What is not supplied is joint concentration in these **same** labels, nor the requisite lower at the literal native frequencies. Do not substitute the other short-rectangle pairing for simultaneous reversal.

**Original secant source, locked-prime branch removed (main proof OPEN).** On the same genuine eight-root population, [a bounded fixed list of projections supplies a joint vector of distinct primes which reads the exact secant between the two true moment records](notes/original-true-moment-secant-projectors.md). Given one row and those names there are divisor-many possible companions. A separate [moment-plane proof](https://github.com/Su-long-ai/math/blob/f286b53de1a3d40d052122aa0c0cb3bf8e00a568/notes/support-moment-plane-basepoint.md) pays the formerly exceptional pairs with both raw moments equal modulo a varying shared prime, by identifying the peer four-crossing product, an exact resultant, and a sampled-prime incidence estimate. The remaining vector still changes with the actual pair; neither a short menu nor the fifth-power global bound follows.

**Original multi-prime quadratic supplier (main proof OPEN).** [A common fixed list of as many quadratic projections as desired](notes/original-repeated-quadratic-marks-projective-decoder.md) now marks *each* of the two actual four-root rows on the same full-exponent positive stock. Their attached, generally different, superlinear prime vectors each determine the exact rational ratio of the second and first raw moment differences, without first exposing a physical root. At fixed original nonzero cubic level this gives only divisor-many physical completions, by [the shifted two-square identity and exact signed-ratio terminal](notes/original-own-quadratic-chord-defect-marks.md). The row-dependent names still have no global price. This is neither a bounded prime menu nor a proof of the unrestricted scalar target.

**Separated prime banks pay any rich single port (main proof OPEN).** [Fresh positive extraction with smaller first prime and larger transverse prime](notes/original-separated-banks-double-incidence.md) puts the actual parent population above the finite-field line-density floor. Consequently one use of [Lewko's true prime-field incidence theorem](https://arxiv.org/html/2609.27023v3) rules out a near-full affine-profile witness in just **one** original chord port across this full-exponent corpus, regardless of the other slots or slope. This includes raw lines and bounded-degree generically finite chord coordinates on their declared live charts. The [independent two-projection check](https://github.com/Su-long-ai/math/blob/530847ed878cfd416afeae2524022443a0804742/notes/support-unrestricted-two-port-double-st.md) preserves the ambient-density term at equal scales. It is still not established that truly diffuse integer original records admit a fifth-power scalar payment or that the unconditional positive corpus supplies a sufficiently strong signed trace.

**Original positive scalar progress: moving two-port slopes.** [Rich true cells with *any* algebraic relation between their two slopes can be paid across all original primes](notes/original-algebraic-slope-palette.md). For locus degree \(D<q\) the direct witness cost is \(L(Dn^5+D^2 E_8/A_{\min})\), including power-growing menus with the stated margins, by an elliptic invariant and an incidence six-cycle count. This extends the [equal-slope payment](https://github.com/Su-long-ai/math/blob/7d35fa7d499d9f2f6d58f96147e26acdadea506d/notes/support-cp-word-moving-slope-six-cycle.md); the [raw/mixed rank-one carriers](https://github.com/Su-long-ai/math/blob/83dffd8feea27e4f8cb9c3d17596857be79acd18/notes/support-cp-word-raw-affine-rank-one-global-payment.md) have separate physical payments. Keep the genuine whole-cell/witness ratio. Independent two-dimensional slope populations and lack of automatic original scalar-to-rich-profile transfer are not closed. **Main estimate OPEN.**

**One complete unreversed word, all thick rosters (scalar OPEN).** [The full rational checkerboard has power-small square-holonomy density and a rational-quadratic Haar fourth Schatten bound](notes/support-single-full-word-rational-haar-fans.md). The proof supplies eight-target actual shared-head fans from the genuine four-row statistic, uses a rational two-torsion count and decodes both unread lower roots by intersecting two actual denominator cubics at many primes. No extra orientation or normalization is substituted. [All finite character orders](https://github.com/Su-long-ai/math/blob/ec7ee30941b0f33498a406643cb1b840a0d957ad/notes/support-single-full-word-all-order-rational-haar.md) have a companion bound. Distinguish rational prime Haar from a character at the single old \(p\mid t\): an original-weight coherent nonprincipal lower there or a direct global scalar bound is still missing.

**Actual multireference CRT supply (main proof open).** [A single gauge-free fourth-power support recovers a complete true target up to subpower multiplicity, without exposing either of its two diagonal roots](notes/original-four-recut-private-divisor-packet.md). On the original thick bin a bounded number of genuinely different references each supplies power-sized pairwise coprime divisors on specific raw cubic-score differences. Naccarato's rational two-torsion theorem bounds the exceptional targets; both modulus products exceed the actual root height. This is not a preselected short menu of supports or an original positive scalar upper. [Four genuine native mixed cuts](notes/original-four-native-recuts-and-denominator.md) keep (p\mid\pm t) throughout; [the two-direction additive average](https://github.com/Su-long-ai/math/blob/c935303e123b4a6effdf79939f6dc01ba5f6c189/notes/support-native-two-direction-additive.md) and [true centered old-mode lower](https://github.com/Su-long-ai/math/blob/f17c2e26d11fdfe08d879df8a375c78fed5b63aa/notes/support-old-coarse-double-axis-centered.md) concern different normalizations and do not supply a contradiction. Separately [the original weighted word sum cannot concentrate on short exact translation menus](https://github.com/Su-long-ai/math/blob/1630c9702821d85c41fe9f9accf6a4299700d0f6/notes/support-cp102-global-exact-translation-dispersion.md).

**Current harmonic checkpoint.** [Two different true phase carriers and an elliptic squareclass bound](notes/original-one-key-opposite-affine-and-rectangle-anticoncentration.md) now show a power-small largest additive rectangle atom on the *same* positive auxiliary bins, with a power-saving averaged operator upper for any chosen multiplicative character. The opposite affine family is paid using Naccarato's rational two-torsion theorem on the actual curve. [The original sixteen-root nongauge lower](https://github.com/Su-long-ai/math/blob/b071fa249a3c02dfba1808a9004f0c9297cccaff/notes/support-true-nongauge-shifted-one-key.md) is existential at amplitude `W/q²`; it is not a same-strength Haar lower. **Still open:** comparable frequency mass or a global arithmetic payment, not the existence of a genuine auxiliary phase.

**Latest verified partial results.** [Changing modular quadrics and bounded-complexity reciprocal bundles](notes/original-changing-modular-forecasts.md) are power-thin even when each auxiliary prime chooses its own formulas, on the original one-key weighted source. [The one-key doubly nonprincipal source (§4)](https://github.com/Su-long-ai/math/blob/193f2c75f7da110e2664322e20434b81aa0518a9/notes/support-one-tag-shifted-double-modes.md) now works at arbitrarily small fixed auxiliary exponent. Separately the [natural signed loop trace](https://github.com/Su-long-ai/math/blob/7182d50c77431e78a6047cffbf0887ae130adb9d/notes/support-same-q-mixed-loop-trace.md) has a power-saving upper with the unchanged actual angular word, and the [balanced K4 token alone](https://github.com/Su-long-ai/math/blob/5973757098236ede120db6da0f96a259ac12c354/notes/support-balanced-k4-five-root.md) decodes from five visible roots, without an unbalanced own-prime receipt. These are different verified interfaces: the missing compatible harmonic lower or global budget for the actual tokens is **OPEN**.

**Current main evidence:** [all exact quadric gap–gap–score surfaces at target per-level scale](notes/original-every-quadric-gap-gap-score-surface.md), [short relations excluded among witnessed primes of the colored K4](notes/original-witnessed-prime-independence-on-colored-k4.md), and [a genuine doubly nonprincipal auxiliary mode for every fixed excess](https://github.com/Su-long-ai/math/blob/797c789fcdd44d2e9808bd1fec0c2b0a56446e60/notes/support-one-tag-shifted-double-modes.md). The last result retains the original scalar/padded row weights and exact t, with specified additional one-sided phases; the measured smaller prime is not the old large native conductor. The first result pays **given exact** quadrics, not arbitrary changing modular surfaces. The K4 still needs a price for the actual gauge-free prime support. The arbitrary cubic scalar eighth remains **OPEN**.

**Current verified checkpoint: [three distinct curvature primes and transverse additive interaction](notes/original-three-curvature-primes-and-transverse-additive.md).** On one original eight-root corpus two different own primes are poles and a different transverse prime is a zero of the *full* multiplicative checkerboard; each lives on its designated edge only. At that same transverse prime the horizontal part of the additive word avoids any short list predicted from the complete first row. On the **other**, ordinary-gap sampler, the [three distinct additive poles](https://github.com/Su-long-ai/math/blob/f74ff097c69ce8eab7b2b23ff5aa22e5bd331649/notes/support-first-order-gap-alias-and-three-additive-poles.md) and [multiplicative unit at its transverse prime](https://github.com/Su-long-ai/math/blob/c29925961f06327810bda4980bb5ac44f4feadf8/notes/support-ordinary-pole-mellin-unit.md) coexist; the two suppliers are not interchangeable. The unrestricted eighth moment and its original signed-lower or equivalent global counting step remain **OPEN**.

**Working checkpoint: [true-neighbour inverse sieve at every hard level](notes/original-gap-tangent-neighbour-inverse-sieve.md).** The squared matching-product cancellation is now paid at \(M^{o(1)}U^{3/2}\sqrt n\), not just on high-width or critical-height special cases. On the surviving original rows the genuine complete additive and multiplicative phases have large denominator primes in the same fixed orientation. This is not a centered signed lower or a solution of the scalar eighth moment.

**Latest genuine phase supply.** [Two large factors of the reduced literal checkerboard denominator](notes/original-positive-primes-in-exact-moving-checkerboard.md) and the [opposite-denominator graph refinement](https://github.com/Su-long-ai/math/blob/383623812107fb9a2889caba19241e8cb430b51a/notes/support-transverse-true-denominator-graph.md) put a third real prime in its **numerator** on the same full-exponent positive source. One exact rational mixed value per complete first row now suffices by itself; no such sufficiently short exact menu or old-conductor signed lower is known. The separate [additive pole or squared matching-product contact](notes/original-two-phase-poles-or-square-matching-product.md) works on the same kind of genuine curvature-marked roster with a different transverse sampler. The arbitrary scalar eighth remains **OPEN**.

**Original positive marks (current).** [Large prime divisors of the ordinary defects on both true rows](notes/original-both-ordinary-marks-and-shared-cubic-axis.md) can be supplied on the same original eight roots as a shared smaller cubic prime and a distinct large transverse cubic mark. The two ordinary primes need not agree and do not divide the shared cubic level on the private tail. Separately, [the original Fourier band at a superlinear cubic-native prime](notes/original-superlinear-first-band-and-two-prime-rings.md) supplies the old reciprocal rows and genuine two-prime rings. Neither result pays the cost of the prime names after a shorter prefix, or closes the scalar eighth.

**New positive supplier:** [two superlinear actual prime axes and ambient CRT score isolation](notes/original-superlinear-two-axis-ambient-exactification.md). In a hypothetical fixed-power excess the same genuine eight-root records carry both primes, and two actual diagonal chords plus their prime names decode the opposite chords even below cubic height. The missing budget includes the two names when only the diagonal is exposed. The unrestricted scalar eighth remains **OPEN**.


**Current primary checkpoint: [unchanged original whole-record operator, genuine multi-prime rings and exact one-product receiver](checkpoints/original-whole-record-operator-and-exact-product.md).** The arbitrary scalar eighth remains **OPEN**. Across all original bank dyads the fixed same-prime mixed checkerboard gains a fourth-root of the relative excess even with independent whole-record gauges on both sides; no recut or second mode is needed. A single *integer* matching product on the opposite old quartet suffices at divisor cost after the explicit globally affordable resonant set, not a single modular residue. The missing bridge is a comparable positive-to-signed lower or an actual short integer-product supplier.

**Preceding checkpoint: [original short-source common-character dispersion and the one-ordinary-congruence prime-power cut](checkpoints/original-short-phase-and-linear-prime-power.md).** The original scalar eighth remains OPEN. The same typical native character disperses both true short-C4 marginal phases on high bands, including two-sided adaptive vertex gauges above the 9/5 exponent. This is not decorrelation of their ratio. One genuine original quartet with a common large prime-power divisor of its ordinary and cubic defects is now paid without raw second moments. A true unrefined book with the exact old weights can have negative centered double-nonprincipal mean after its repeated-centre diagonal is subtracted.

**Preceding checkpoint: [three true references, exponent ledger and public evidence](checkpoints/third-reference-and-public-evidence-ledger.md).** The fixed-holonomy incidence graph improved to \(M^\varepsilon(N^{5/3}+nN)\): on the largest level \(n^{7/2}\to n^{10/3}\), with \(n^3\) still needed there. The principal denominator, genuine second chord, full-weight scope and actual graph orientation have been checked. The arbitrary-set scalar eighth is **OPEN**.

**Latest: [all-prime principal curves and two true modulus contacts](checkpoints/all-prime-principal-and-physical-matching.md).** At every good native prime the exceptional plane-dominant two-reference principal component is excluded; this proves the full clean \(N^{3/2}\sqrt n\) graph upper, not \(nN\). Two separately matched raw chords on one half suffice for the varying \(D\ge M/n\) cut, with the opposite half unrestricted. The scalar eighth remains **OPEN**.

**Current audited checkpoint: [regular transition and one-sided physical modulus](checkpoints/regular-transition-and-one-sided-modulus.md).** The explicit short-C4 rank-drop component is now paid at target scale; the regular component remains open, and two authentic fixtures rule out forcing even a single prescribed relative sign from the two principal tests alone. A true large raw modulus on only one quartet is absorbable at \(D\ge M/n\) on fixed-power excess; downstream stationary coverage is not a comparable positive lower. The long-cycle aggregate upper is separate from the missing weighted lower. **Main theorem OPEN.**

**Main-integrator correction, 2026-12-04 — unrestricted scalar eighth remains OPEN.**

**Short-C4 enumeration guardrail.**  A complete opposite transition pair
[
(E_{02},E_{13})
]
already fixes all four matching roots, the six exact physical edge scores, and hence the remaining target chords (e_{03},e_{12}) up to (M^{o(1)}) fixed-score cubic lifts. Therefore
[
(E_{02},E_{13})
Longrightarrow M^{o(1)}
	ext{ full hollow C4 completions}.
]
The recent sequential “first opposite pair, then a second (n^{3/2})-size unread transition book” exponent ledger was a variable-order mismatch and is withdrawn.  In particular, do not use the claimed extra (n^{-1/2}) or (n^{-3/2}) factors in `integrator-c4-regular-codegree-critical-curve-two-half-powers.md` or `integrator-c4-exact-critical-modular-principal-bezout.md` as completed counting arguments.  Their algebraic observations remain usable only after reparametrization at the correct transition-graph edge level.

The lawful short-C4 object is the graph on complete fixed-(t_0) transitions: a graph edge is one opposite transition pair and determines the full C4 up to subpower multiplicity.  The root-injective B09 principal graph theorem still gives a genuine (n^{-1/2+o(1)}) regular-sector saving at top scale; generic double-principal geometry is still codimension two; oversized simultaneous-principal components still lie on the exact Jacobian carrier (mathfrak J_{m hol}=0).  The next theorem must cut **transition graph edges ((E,F))** directly, not a fictitious post-edge high book.

**Main-integrator update, 2026-12-04 — unrestricted scalar eighth remains OPEN.**

**Long signed cross-word normalization is now repaired without thinning the cycle family.**  Let
[
b_e=rac1{n^2N_{g(e)}},qquad B_C=prod_{ein C}b_e
]
on the complete overlapping true weighted (2k)-cycle family.  Put the physical edge space in (ell^2(E,b)) and the cycle space in (ell^2(mathscr C,B)).  The ordinary position pullback
[
(mathsf P_jf)(C)=f(e_j(C))
]
then has
[
|mathsf P_j|^2
le
sup_erac1{b_e}sum_{C:e_j(C)=e}B_C
ll_k n^{-2k}.
]
Equivalently, in counting coordinates the incidence coefficient is the square root of the product of the other (2k-1) physical atom weights.  Composing with the physical all-(delta) block inserts every distinguished atom exactly once:
[
sqrt{B_C/b_i},sqrt{b_ib_j},sqrt{B_{C'}/b_j}
=sqrt{B_CB_{C'}}.
]
For (C=C') this is exactly (B_C).  Hence the full overlapping weighted cycle moment is retained with no fixed-word localization, edge-disjoint packing, or fractional-packing loss.  The previous edge-disjoint normalization correction remains valid; it is simply bypassed by using the correct weighted Hilbert incidence.  The only remaining signed check is structural: identify the centered literal-B09/scalar contribution as a bounded sum of the already-typed physical blocks on this weighted cycle Hilbert space.  No additional copy/moment normalization loss remains.

**Main-integrator correction/update, 2026-12-04 — unrestricted scalar eighth remains OPEN.**

**Short private C4.**  The generic crossed-principal geometry is now paid at the top dyad.  For every depressed cubic, the two literal root-disjoint B09 principal holonomies have differential rank two even after fixing the original switch (t_0) and one exact connector score (h).  Together with the exact source-(mu) / three-scalar recovery, every principal component whose image in the ((M_1,M_2)) source-(mu) plane is at most one-dimensional contributes only
[
M^{o(1)}n^5
]
at (Uasymp n^2).  The surviving principal branch is therefore a **dominating / characteristic-zero Jacobian-rank-drop carrier** on which both principal equations fail to cut the source-(mu) support.  Do not spend more work on generic principal incidence.

**Long signed branch.**  The fixed-word copy gate is genuinely closed: for every fixed true cubic increment word, one physical state belongs to only (M^{o(1)}) true private necklaces, and sandwiching the root-injective all-(delta) physical Schur operator gives a chain-level
[
M^{o(1)}n^{-1}
]
contraction with original reciprocal-row weights and literal B09/carry decorations intact.  However the stronger claim that a global edge-disjoint cycle packing closes the cross-word gate is **withdrawn**.  In a dyadic block with (m) physical edges and row scale (G), an edge-disjoint (2k)-cycle packing carries only (asymp mG^{-2k}) multiplicative cycle weight, while the full weighted cycle moment is (gtrsim(m/(Gn))^{2k}).  Their ratio is
[
M^{o(1)}rac{n^{2k}}{m^{2k-1}},
]
a large negative fixed power on the true long branch.  Edge-(L^1) preservation is not cycle-moment preservation.  The live cross-word task is therefore word concentration, a weighted fractional packing, or a direct overlapping-cycle trace.

**Positive-to-nonprincipal / A4.**  Generic center fibres are already finite once the correct two outer states and genuine labels are retained, but this does not close the scalar exponent.  The exact C08 normalization audit still shows that even a perfect cleanup of every bounded-degree exceptional centre locus leaves the generic joint-collision upper short by (n^{10-8delta-o(1)}) for small excess.  The broad fixed-outer ((S,Z,Q)) alternative therefore remains a higher-order/operator problem, not a missing local fibre theorem.

**Main-integrator refresh, 2026-12-04 — unrestricted scalar eighth remains OPEN.**  The current frontier has tightened in all three live directions.

**P0-A / superwide private C4.**  A1's two curved layers remove the original hard direction from the code: on the nonzero curved-increment branch, fixing
\[
(t,\ell,\ell^+)
\]
determines the full hollow C4 with \(M^{o(1)}\) multiplicity, and the original switch \(D\) is recovered rather than supplied.  Thus the surviving superwide short branch is a D-free three-label physical code, with the zero-layer lanes already paid for \(U\ge n^{3/2}\).  The same carrier retains the hard-hard block-offset model, native root injectivity, switched levels and B09/Cayley data.  Do not return to unlabeled rectangle estimates; the missing theorem must cut the support in at least one of the real curved/B09/switch labels.

**P0-B / supplier aggregation.**  Local five-root decoding is not the bottleneck.  Two new aggregation cuts are available.  First, for a fixed nonexact physical high-center base pair, polynomial center reuse can occur at only \(O_P(1)\) root-scale bank primes: otherwise the exact target-resultant coefficient vector vanishes over \(\mathbf Z\).  Second, at one such exceptional prime, retaining one absolute B04 voltage together with the already-present additive derivative makes the generic center fibre \(M^{o(1)}\); the only unequal-gap escape is one explicit modular cubic-difference curve.  Hence the nonstationary reuse residual is localized to finitely many prime channels, one explicit exceptional curve, and the exact target-resultant carrier.  The stationary common-cell branch is locally exactified already; its remaining small-excess issue is positive extraction/weighted aggregation, not another decoder.

**P0-C / signed centered closed-word contraction.**  Bank-first global root injectivity extends the historical all-\(\delta\) full-frequency Gram theorem to the current root-scale \(p\asymp n\) carrier:
\[
\deg^\pm_{\rm all-\delta}\ll_P n,
\qquad
\|K_{\rm all-\delta}\|\ll_P n^{-1}.
\]
This remains true for arbitrary contraction-valued Hilbert decorations, so literal one-character B09 phases, opposite transitions, exact carry, voltage and deterministic masks do not reintroduce a row-aggregation loss when each physical state is embedded once.  A2 also proves that on an even parallel closed ladder the alternating local B09 holonomies factor exactly into two one-chain invariants; the principal selector has an exact trivial \(p^{-1}\) term and a genuine nonprincipal closed-word Fourier remainder.  The remaining non-isometry is the physical-state \(\to\) closed-word-prefix incidence/copy map, or equivalently a direct trace/Schatten formulation which avoids that copy.  Do not multiply the local \(1/p\) B09 energy factor and the all-\(\delta\) \(n^{-1}\) Schur factor unless this intermediate map is proved contractive.

**A2 bridge.**  Parallel three-transition private chains are simultaneously hard-hard rectangles in all six interval directions and retain four genuine full-support holes.  This puts the long top branch inside a six-direction induced-domino hard-hard carrier; score-only Singer saturation is not a valid model for the hole-preserving carrier.

**Canonical main-integrator frontier, 2026-12-04 — unrestricted scalar eighth remains OPEN.  This block supersedes the older root-injective-localization and generic-C4 descriptions below.**

**Private \(C_4\): only the superwide hard-level branch remains.**  On a hollow \(C_4\) at original switch \(D=t_0\), re-pairing a physical fixed-\(D\) transition is an exact involution.  If
\[
w_D(q)=r(q)r(q+D),
\qquad
\mathcal R(D,t)=\sum_q w_D(q)w_D(q+t),
\]
then
\[
\sum_t\mathcal R(D,t)=R_D^2,
\qquad
\mathcal R(D,t)\le M^{o(1)}R_D.
\]
The companion switched level is exactly the vertical displacement in this re-paired transition space.  Consequently, with
\[
H=|\{t:R_t\ge U\}|,
\]
the entire short branch satisfies
\[
\mathcal I_2^{\rm hp}(U)
\le M^{o(1)}H^2U,
\]
and is already at the target \(M^{o(1)}nU^2\) whenever
\[
\boxed{H\le M^{-o(1)}\sqrt{nU}}.
\]
Thus every surviving short counterexample is **superwide**:
\[
\boxed{H>M^{-o(1)}\sqrt{nU}}.
\]
The same carrier is bank-first globally root/score injective at one native \(p\asymp n,\ p\mid t_0\), contains two root-disjoint parallel B09 transition cells, twelve switch-shifted connector chords, and has subpower full-state recovery from one physical edge score plus the three switched levels.  The hard-hard rectangle kernel is an exact sector of the original scalar eighth, so positivity alone cannot improve it; the next theorem must retain one real cubic label on this superwide sector.

**Five-root supplier: the remaining obstruction is global aggregation, not local decoding.**  The high-center cross-base derivative route now pays every local algebraic branch: vertical components give a q-gap five-root terminal; nonvertical split or nonsplit components give the q-side
\[
\lambda_q(d)=Q_\kappa(d)/\operatorname{gap}(d)
\]
five-root terminal; internal \(\lambda_q\) collisions are the same terminal; self-high-order, cross-denominator and tangent boundary cancellations have absolute \(M^{o(1)}n^5\) global cost.  Independently, the stationary \(q^2\)-cell branch is now locally complete: the known exact scalar recovers the exact ordinary defect through the genuine q-adic Taylor identity, repeated derived endpoints are five-root thin, and forgetting the stationary anchors/levels has only \(M^{o(1)}\) projection fibre.  Hence no extra prime or raw-moment decoder is missing on those clean local branches.

The live supplier P0 is:
\[
\boxed{
\text{convert the dense locally-paid base-pair / stationary-pair corpus back to the original weighted high-center positive mass}
}
\]
without losing center/outer-book overlap multiplicity or reciprocal-row weights.

**Bank-first root-injective localization is closed.**  Freeze the globally root-injective native-prime masks before hard-dyad selection, normalize a counterexample subsequence by its actual excess exponent, and dyadize in \((p,t,R_t,R^{\rm inj}_{p,t})\).  An excess-carrying band has
\[
R^{\rm inj}_{p,t}=M^{-o(1)}R_t.
\]
Therefore the private long-necklace extraction and the short \(C_4\) branch may both be run on the marked working graph while inducedness/privacy is checked in the full original ambient graph.  The corrected modular B09 \(O(n)\) two-reference codegree is legally available on the same physical carrier.  Do not restart the old per-\(t\) density-retention problem.


**Main-integrator update, 2026-12-04 — bank-first root-injective hard dyad closes the localization gate.** Normalize a counterexample subsequence by its actual excess exponent
\[
\sum_{t\ne0}R_t^2=n^{5+\Delta+o(1)}.
\]
Freeze the bank-equalized globally root-injective first-prime masks **before** fixing the hard dyad, then dyadize simultaneously in the native mark (p\mid t), the original mass (R_t\asymp V), the marked mass (R^{\rm inj}_{p,t}\asymp U), and the ratio (U/V).  For every fixed power (n^{-c}), the sector (U/R_t<n^{-c}) is power-smaller than the raw marked same-(t) source; after the standard diagonal exponent normalization one retains
\[
U=M^{-o(1)}V
\]
on an excess-carrying cell.  The original paid private-(C_4) theorem therefore gives full-ambient (\Gamma_t) sparsity at the same marked scale, while the working graph uses only (A_p)-roots.  Hence the private long-necklace extraction, full-support holes, full transition words, parallel ladders and the corrected modular B09 principal graph all live on the **same globally (p)-root-injective carrier**.  The old per-(t) density-retention P0 is removed.  See [bank-first root-injective hard dyads](notes/integrator-bank-first-root-injective-hard-dyad.md).  Remaining: centered/nonprincipal proof order and the dimension-two modular rank-one B09 escape.  Main scalar eighth OPEN.


**Main-integrator update, 2026-12-04 — root-injective mask / private-necklace compatibility is now typed.** Once a hard scalar (t) and genuine prime (p) have a globally (p)-root-injective physical subset whose eligible working graph retains at least (n^{-delta/32+o(1)}) of the original hard edges, the existing private-long-necklace proof runs unchanged: its working graph was already allowed to be non-induced, while every chord/hole test is made in the full original ambient (Gamma_t). Thus the mask cannot create fake holes; witness conflicts only improve; all (6k) selected roots remain in the same (A_p); and the corrected modular B09 principal graph legitimately has (O(n)) two-reference codegree on the resulting ladder. The remaining gate is now purely **density-retention localization**: show the global root-injective bank lower supplies that retained-edge fraction on enough of the same excess-carrying hard scalar fibres. See [root-injective private-necklace compatibility](notes/integrator-root-injective-private-necklace-compatibility.md).


**Main-integrator correction, 2026-12-04 — B09 principal graph has a prime-scale gate.** The literal one-character ladder condition is a congruence in the chosen good (mathbf F_p^	imes), not a characteristic-zero equality. The earlier unconditional promotion to an exact B09 correspondence is withdrawn. The valid two-reference theorem is finite-field: if
[
ho_p=max_{ar x}#{xin A:xequivar xpmod p},
]
then outside a dimension-(ge2) modular common component the physical common-principal degree is
[
O_P(|A_p|ho_p^4).
]
Hence on a globally (p)-root-injective / bounded-lift carrier one recovers the desired (O_P(n)) codegree and
[
e(G_{p,m prin})ll_P N^{3/2}n^{1/2}+N.
]
At a generic root-scale prime this does **not** follow for the raw A2 ladder. The dimension-two escape is only a **modular rank-one B09 correspondence**; one prime does not exactify it. The live bridge is therefore: rerun the A2 long-necklace/parallel-ladder extraction inside the already-proved globally root-injective marked positive corpus, prove a same-carrier (M^{o(1)}) residue-lift bound directly, or exactify the modular correspondence using independent prime/selector information. See [corrected principal graph audit](notes/integrator-parallel-b09-principal-codegree-inverse.md). The scalar eighth remains OPEN.

**Canonical main-integrator update, 2026-12-04 — unrestricted scalar eighth remains OPEN.** The long-necklace one-power gap now has an exact two-center normalization audit. A positive TT* over two hard levels produces
[
mathcal C_U=sum_{t,t'inmathcal T_U}R_{t'-t},
]
but this quantity is **forced large** by hard-level membership:
[
mathcal C_Uge rac{(sum_{tinmathcal T_U}R_t)^2}{R_0}.
]
So the missing (n^{-1}) cannot come from a bare positive common-level correlation bound. The canonical correction is the centered Gram
[
K^circ(t,t')=R_{t'-t}-rac{R_tR_{t'}}{R_0},
]
obtained by projecting the translated chord vectors away from the original chord vector. Under
[
dmu(alpha)=|S(alpha)|^4R_0^{-1},dalpha,
]
this is exactly
[
K^circ(t,t')/R_0=operatorname{Cov}_mu(e(-alpha t),e(-alpha t')).
]
A1's three switch Fourier factors satisfy (widehat W_i(alpha)dalpha=(R_0/U)dmu(alpha)), so the C4 centered score--Ceva residual and the A2 two-center residual now live on the **same (|S|^4) probability space**. This identifies a genuine common P0: retain the physical Ceva/ladder operator and prove the missing one-power contraction only after the forced principal scalar mode has been separately paid. See [centered hard-level two-center kernel](notes/integrator-centered-hard-level-two-center-kernel.md) and the corrected [two-center TT* audit](notes/integrator-long-startup-two-center-ttstar.md).

**Top-dyad A2 refinement.** Low three-transition full-label support is already target-scale; every unclosed top word has (Kgg nM^{-o(1)}), hence automatically supplies the original six-edge high-(R) (K_4), two genuine startup holes, and (K^{2-o(1)}) endpoint-disjoint parallel common-level bundles. Surviving adjacent rooted books also have strongly broad ordinary-defect supports, with product (>n^{1-o(1)}), while the same-defect square multiplicity has the Lai--Wu fixed-power (L^8) saving. The two holes do **not** pointwise force nonprincipal B09 holonomy; a true integer counterexample is integrated. Thus the top long branch is now a weighted centered multi-position problem, not a support/existence problem.

**Main-integrator update, 2026-12-04 08:xx UTC+8 — unrestricted scalar eighth remains OPEN.** A second A2 bridge now turns broad parallel full-label support into a genuine same-level physical carrier. Fix a bounded cubic increment word and choose one actual endpoint-private witness chain per exact full-label word. If the support size is (K), then a fixed physical root lies in only (nM^{o(1)}) selected chains and a fixed initial witness score supports only (M^{o(1)}) chains. Hence for (Kge n^{1+eta}), all but (O(KnM^{o(1)})) of the (K^2) ordered chain pairs are root-disjoint and have distinct initial scores. Every such parallel pair yields, position by position, (m+1) pairwise root-disjoint four-root records on one common exact nonzero level (Delta); for a three-transition block this is a four-record same-level bundle. The relative raw-state word is exactly the difference of the two full-label words. Thus the surviving broad long-necklace sector now produces **both** an original high-(R) clique and (K^{2-o(1)}) genuine common-level record bundles. This is a legal carrier for fixed-level/B09 tests, but it is not yet a coherent nonprincipal lower. See [parallel full-label common-level bundles](notes/integrator-parallel-full-label-common-level-bundles.md).

**Main-integrator update, 2026-12-04 08:xx UTC+8 — unrestricted scalar eighth remains OPEN.** The long-necklace full-moment branch now has a genuine multi-center bridge back to the original scalar weights. For any bounded consecutive cubic-increment word (D_0,dots,D_{m-1}), with partial sums (p_j), the number of actual full ((1,2,3))-transition label subwords is
[
ll M^{o(1)}
min_{a<b, p_a
e p_b} R_{p_b-p_a}.
]
Thus polynomially broad exact label support forces **every** difference of distinct partial sums into the corresponding original high-(R) superlevel. For three consecutive transitions, either a proper partial-sum collision gives an explicit short cubic return, or the four partial sums form an original scalar (K_4) with all six pairwise differences high. This is the first exact A2 full-label (	o) A1 six-scalar bridge. It does **not** turn the long induced hole into a genuine private (C_4): the local fourth corner is still absent, so the next theorem must use alternate representations / hollow transfer rather than relabel the clique as a switchable rectangle. See [integrator full-label block high-(R) clique](notes/integrator-full-label-block-high-r-clique.md); finite regression checks 128,290 nonzero three-step increment words.

**Main-integrator refresh, 2026-12-04 03:xx UTC+8 — unrestricted scalar eighth remains OPEN.** The historical large-first-prime cross-row coherence obstruction is now **paid**. On the full-frequency C01 Gram relation, after fixing one physical input state, all row differences and all Mellin scalings together satisfy
\[
T(U_1)=T(V_1)=C,\qquad \Phi(U_1)\Phi(V_1)=K.
\]
At the historical \(p\asymp M\asymp n^2\) scale, a fixed pair-score residue has only \(O_P(n)\) physical pairs and a fixed pair-score/potential cell has at most six residue pairs, hence only \(O_P(n)\) physical outputs across **all** \(\delta\). With the true conditional-state atom cap \(n^{-2}\), Schur gives
\[
\|K_{\rm all\text{-}\delta}\|\ll_P n^{-1}.
\]
This closes C01 checkpoint 12's cross-\(\delta\) aggregation and, on the same historical carrier, removes A3's superlinear rooted-row-fan alternative for broad \(\tau\). Do not transplant this to root-scale \(p\asymp n\).

**Private \(C_4\) critical geometry is no longer opaque.** Zero tangent-bracket lanes and derivative-singular incidence-root lanes are globally fifth-scale. On the remaining derivative-regular chart, the coupled-curl critical determinant factors into a six-tangent Ceva relation; the switched critical carrier further splits into that Ceva branch plus one explicit \(4\times3\) incidence-grid rank drop. For \(\kappa\ne0\), both are expressed on one Cayley grid
\[
\zeta(r)=\frac{1+cr}{1-cr},\qquad c^2=-3/\kappa,
\]
with Ceva edge labels \(Z_{ij}=\zeta_i\zeta_j\) and switch rank drop governed by the first Laurent modes \(\zeta,\zeta^{-1}\). A1 now completely solves the **label-only** Ceva geometry: the distinct-triple graph is a left translate of the union of the two involution classes in \(PGL_2(\mathbf F_p)\), degree \(p^2\), with every nontrivial singular value \(\le p\). The live short-branch theorem is therefore a **switch-weighted exact-score/Ceva transfer**, not another finite-field label incidence theorem. Completing the Kummer companion row to the whole field is a proved no-go: its norm is \(\asymp p^2\).

**Long-necklace compression has strengthened.** The book-light sector remains paid. On the hard private branch, a full transition label
\[
L_j=(\Delta J_j,\Delta Q_j,\Delta d_j)
\]
has subpower physical fibre, and a fixed entire transition word has only \(M^{o(1)}\) private codes; the first two labels already recover the true hard scalar and a physical shore prefix up to subpower ambiguity. A one-center startup is normalization-sharp by exactly one factor \(n\), so the next theorem must be genuinely two-center/multi-turn. Fixed-score bounded-degree transition curves are already \(M^{o(1)}n\)-thin.

**Supplier refinement.** The stationary cross-level branch supplies a regular same-slot root class modulo \(pq^2\), not merely singular raw \((H,Q)\) information, but its modulus depth is still subcritical. A3 has also proved the scalar-resultant inert-prime supplier and the three-slot square-plus-score terminal. The generic p-score-unit residual remains open; however the padded broad-\(\tau\) **row-synthesis** obstruction on the historical large-first-prime carrier is now paid by the all-\(\delta\) theorem above. The remaining supplier work is genuine coverage/correlation on the original scalar atoms, not row-pair synthesis.

**Integrator refinement, 2026-12-04.** Weighted closed-cycle provenance is now **paid**: on a hard exact level,
\[
\sum_{C_{2k}}\prod_{e\in C}\frac1{N_{g(e)}}
\ge M^{-o(1)}(A_t/n)^{2k},
\]
after physical slot/conflict/rainbow thinning. The remaining signed gap is not cycle existence or row-weight loss; a shared graph-gap projector can be normalization-sharp, so one still needs a genuinely nonseparable multi-edge/two-port contraction beyond the current
\[
\min(A_t^2J_t^3,\ nJ_t^4)
\]
four-word bounds.

**C4 refinement, 2026-12-04.** The three ordinary and three quadratic Hamiltonian curls of the twelve-root atlas are independently real, but their two vertex-gradient freedoms are generically coupled away by the six physical cubic score equations. Outside one bounded-degree critical determinant, the six curls plus the four physical score positions modulo translation determine the entire six-edge raw \((J,Q)\) state, hence all twelve incidence roots, with \(O_P(1)\) fibre. Thus the generic short-branch entropy is in the **six curl coordinates**, not in extra gradient variables; the remaining saving must use the induced holes, rooted-book popularity or modular arithmetic.

**Deep-square correction, 2026-12-04.** A second square matching on a target is scalar-attached: a \(q^2\)-matching already forces \(q^2\mid t\), and on the clean cofactor branch equal \(q^2\)-lift indices satisfy
\[
k=\ell\iff q^2s^2\mid t.
\]
The rich \(q,s\) produced by the common-depth-two root-cell inverse are not automatically square factors of the same hard scalar. On a derivative-regular scalar-attached branch, a nonzero lift-index escape is exactly a distinct-\(s\)-row same-score collision modulo \(s^2\). The supplier P0 is therefore **scalar-attached square selection plus this depth-two collision**, not generic rich-cell mate-index overlap.


**Canonical frontier, 2026-12-04: main theorem OPEN.** Read [main integrator synthesis](checkpoints/main-integrator-synthesis-2026-12-04.md) and [adversarial frontier index](checkpoints/adversarial-verifier-current-frontier-index.md) before older entries. The signed route is now typed through the full two-transition literal B09 coefficient: on a genuine closed physical word/cycle, opposite B09 phase, graph-gap phase and exact carry are Hilbert diagonal unitaries, so the normalized \(5M^{o(1)}/p\) energy gain retains the original \(1/(n^4N_gN_h)\) weight exactly once. The live signed obstruction is therefore **weighted closed-word/cycle extraction before outer-anchor squaring**, not denominator freezing, role selection, or second-transition placement.

**Positive frontier, 2026-12-04.** The private \(C_4\) residual is switch-closed: on a minimal bad dyad all three genuine scalar levels are high, every fixed exact level triple has only \(M^{o(1)}n^2\) hollow lifts, high triple fibres force all six differences of \(\{0,t_0,t_1,t_2\}\) to have high scalar mass, and all six physical secants carry broad rooted proper books. For general \(2\ell\), the entire book-light sector already satisfies the desired \(M^{o(1)}n^3(U/n)^{2\ell-2}\) code budget; the remaining long branch has simultaneously high rooted-book cyclic products on both translated rosters and every turn is a genuine two-book hollow corner with deterministic center transport.

**Supplier frontier, 2026-12-04.** The historical \(p\)-active \(p\asymp M\) five-root strip is paid. The generic \(p\)-score-unit branch is not: fixed score rows have essentially full raw-defect image, a second same-slot root-scale Cauchy measurement is blocked at the exact-score diagonal, and target-selected primes are useful only when they all divide one common low-height exact selector. The live supplier target is a prefix-visible low-height certificate or a second diagonal-free physical measurement.

**Verified positive/signed frontier, 2026-12-03 (target OPEN).** [Current durable checkpoint](checkpoints/bare-resultant-and-true-companion-same-edge-index.md): a private original four-cycle re-pairs on its same twelve roots at two other nonzero levels, but not necessarily at the same prime. On the original eight-root energy, two predicted raw moments on a native thin prime, or on a sufficiently large product of the known scalar's factors, would pay fifth scale even in the singular decoding case. A genuine critical-height pure-cube family gives \(\gg n^{2/9}\) raw words with the exact scalar and five roots fixed at one clean native \(q\); an actual extra supplier is indispensable. Original scalar summation, unpredictable private rectangles, and the weighted signed lower remain open. Read the checkpoint for corrected CP20 two-independent-outer-record typing.

**Latest verified, 2026-12-03: main theorem OPEN.** The December 3 peer six-difference reduction now has an independent hard-level successor in this repo: original excess forces many true induced necklaces up to bounded adaptive length, with every off-cycle corner certified missing from the full difference set, and only \(n^{1/k}\) tunable overhead. It does not count those necklaces yet. On the signed branch, true common-frequency relative fourth fibres cost actual \(O(n)\) rather than \(O(p)\), even at the historical \(p\asymp n^2\); the positive input still falls a factor \(n\) below the needed fourth lower. See the [latest proof/verification index](checkpoints/bare-resultant-and-true-companion-same-edge-index.md).

## Verified current proof frontier — 2026-12-03

The unrestricted scalar eighth moment remains **OPEN**. [Current main synthesis](checkpoints/bare-resultant-and-true-companion-same-edge-index.md): all nonzero additive and all nonprincipal multiplicative frequencies of the literal four-root resultant now have true weighted bounds; the original moving-denominator B09/A02 phase is still different. [Actual B09 port](https://github.com/Su-long-ai/math/blob/b8b5d81f5b319290a27edb6d43a7f96fdab92992/notes/support-actual-b09-port-numerator-and-additive-denominator.md): the full two-factor Mellin numerator and the full additive denominator separately have square-root-scale operators, not their quotient. The [native-weight audit](https://github.com/Su-long-ai/math/commit/ed28a21ae8b01dfaf1989ce94a99c6f63c37ea7c) distinguishes the older \(p\asymp n^2\) first prime from the newer root-scale \(p\asymp n\) cells. A conditional one-prime gain is not the global scalar conclusion.

## Latest integrator checkpoint — 2026-12-02 B09/A04/A01 alternate-pairing transport

The unrestricted target
\[
E_8(P,A)\ll_{P,\varepsilon}M^\varepsilon |A|^5
\]
remains **OPEN**.

B09 checkpoint 11 now proves the missing A04→A01 prime transport on the generic eight-root covariance atom. The crossed B09 transitions have nonzero residues and are not divisible by the original first prime, but a second pair-sum matching of the same eight roots has exact levels \(+pK,-pK\), an exact score anti-diagonal, and the unchanged rank-one covariance coefficient. The original \(1/(N_gN_h)\) stays inside the coefficient. The p-dependent one-anchor operator reaches the required \(n^{3+o(1)}\) endpoint.

Regression: 952 exact atoms checked, 708 generic; main CI run [46921831909](https://github.com/Su-long-ai/math/actions/runs/46921831909) passed.

**Next live task:** compose this p-dependent one-anchor estimate with B09's full no-loss paired-Bessel decomposition over all nonzero-level phase slices, and audit exact Fourier normalization, bounded phase-slice multiplicity, and the original row weights. No scalar-eighth closure is claimed.


## Latest integrator checkpoint — 2026-12-02 (main head 24167a6; B09 checkpoint 7 integrated)

[Main-agent synthesis and exact next frontier](checkpoints/integrator-main-agent-synthesis-2026-12-02.md). The unrestricted scalar target
\[
E_8(P,A)\ll_{P,\varepsilon}M^\varepsilon |A|^5
\]
remains **OPEN**.

A05 supplies a superlinear packing of edge-disjoint fully rainbow even cycles in its native bipartite graph; traversal carries alternate \(+t,-t\). Each cycle can be rainbow in cross-transition row \(\rho\), exact midpoint \(\Sigma\), and tangent-refined \((\Omega/g,\ell)\). B03 adds a fixed-anchor exact lift-pair fibre of at most four; its global role is variation across anchors/cycles.

B04 has both controls: a high-height pure-cube identity pair with different edgewise \(t_i,T_i\), and a generic-cubic common-selector pair with \(p=20231,t=2p,T=p,\eta=0\) and nonzero commutator \(728\). The latter is an odd, root-overlapping finite witness, not an A05 even-cycle aggregate. B08.20 shows high-height fixed-lift rainbow supports can still be a matching.

B09 now extends its no-loss paired Bessel estimate to A04's full opposite-residue, zero-sum-lift eight-root pair and supplies an exact A02 fixed-outer code dictionary. The local kernel preserves the original \(1/(N_gN_h)\) weights with no fibre loss. The remaining global target is A01's medium/small-row endpoint:
\[
\frac1{n^4}\sum_{g\ne h}\sum_{t\ne0}\frac{C_g(t)C_h(t)}{N_gN_h}
\ll n^{-1+o(1)},
\]
or the corresponding B09/A02 endpoint-energy majorant at the same scale. B10's pairwise alternative-root assertion is false; main records the exact \((0,1,1)\) witness and a passing correction regression.

**Live priorities:** (1) sum B09 endpoint energies over original row pairs, exact lifts, and A02 code values with \(n^{-4}/(N_gN_h)\) preserved; (2) pull B04's shared-anchor jet invariant back to A05's exact two-increment/turn-cofactor code on actual even cycles; (3) exploit B03's fixed-anchor lift-pair labels globally; (4) close A05/A02's affine-center \(\beta=0\) aggregation.

Last updated: 2026-12-02 (UTC+8)

## Latest checkpoint: first-prime heavy marks are smooth generic secants

[Generic first-prime smooth secants](checkpoints/generic-first-prime-smooth-secants.md): the one-prime heavy-mass inverse can be strengthened at no exponent cost. After shrinking only the fixed constant in the first-prime interval, the retained heavy records may be required to satisfy (p\nmid hqR) and a nonzero chord slope determinant (Delta=(x-y)(z-w)((z+w)-(x+y))). The two first chords lie on the same smooth projective finite-field score cubic; at most two singular score residues occur and their total normalized mass is negligible. Thus the remaining A01/A02 interface is a genuine cross-prime dispersion/incidence problem on smooth nondegenerate secants, not a singular/vertical cleanup. **Unrestricted scalar fifth scale and generic nonzero fixed levels remain OPEN.**


## Latest checkpoint: heavy levels are broad in defects and resultants

[Heavy-level defect/resultant dispersion](checkpoints/heavy-level-defect-resultant-dispersion.md): combining the fixed-ratio heavy-mass inverse with the existing two-phase moment and fixed-resultant divisor theorem shows that a genuine high branch cannot concentrate on a short ordinary-carry menu. After trimming, its retained n^(4-o(1)) marked records have effective ordinary-defect support n^(delta/2-o(1)) per heavy level and effective (ordinary,square) and resultant support n^(1+delta/2-o(1)); globally they occupy n^(3-o(1)) scalar/ordinary cells and n^(4-o(1)) full moment cells. Existing resultant cuts also let a fixed-power scalar excess be reduced to additively and gcd-reduced widely separated resultants. **Unrestricted scalar fifth scale and generic nonzero fixed levels remain OPEN.** Next: exploit the broad resultant/defect graph with the exact quartic identity or a signed large-sieve estimate retaining the first-prime mark; do not pursue a subpower short-carry forcing statement on this branch.

Last updated: 2026-12-01 (UTC+8)

## Latest checkpoint: sharp commensurate levels, composite whole-circle families, anisotropic exits

[Commensurate fixed levels, composite-prefix eighth and physical selectors](checkpoints/commensurate-fixed-levels-composite-eighth-and-physical-selectors.md): the exact cubic level now has a sharp linear count for all four distinct commensurate critical clusters, even with common pitch and independent residues, and a strict off-line saving on the degree-six graph. The full eighth also closes on a sparse composite-prefix carrier for separable derivatives at exponent 1/3 and all cubics at 1/4. A genuinely random critical selector instead satisfies the stronger weighted diagonal eighth simultaneously on all its subsets. Some nonperturbative unbalanced rank-three boxes are excluded; no result here forces one of these structures for an arbitrary support. **Unrestricted scalar fifth scale and generic nonzero fixed levels are OPEN.**

See the [dated upstream/peer recheck](notes/upstream-dec1-scalar-tools-and-limitations.md) for comparable formal hypotheses and prior ordinary-sum/difference results. Next: actual deterministic double-stride compression, missing short-carry forcing, and unrestricted anisotropic determinant lattices.

## Previous checkpoint: uniform balanced three-coordinate exclusion and fixed-ratio core

[Balanced rank-three cubic progressions and the high-fold physical core](checkpoints/balanced-rank-three-and-fixed-ratio-physical-core.md): for any integer translation and strides, a three-coordinate box with each side at most n^(2/3+epsilon_0) has a fixed-power deficit in actual cubic roots at M comparable to n². The multiscale proof covers every intrinsic weight and treats nonprimitive and unbounded steps. Separately, any fixed-ratio spectral excess forces a single near-linear true-root subset with all prescribed bounded signed folds small. Neither statement forces a balanced box for arbitrary input. Unrestricted T₈ and generic c_t remain open.

## Latest checkpoint: entire scalar moment, genuine heavy-level mass and closure of weight nine

[Full-circle footprints, nested heavy mass and the ninth-weight exit](checkpoints/full-circle-pair-footprints-and-weight-nine-exit.md): the complete scalar eighth is bounded by M^eta n^4 |uA+vA| for any chosen nonzero ordinary slope. A hypothetical fixed-fraction Fourier counterexample on any A now needs almost all the power-scale mass of the n^4 true four-root records on few heavy levels with a specific large prime. Every primitive canonical surface through weight nine on the balanced rank-three carrier is now paid. Main theorem and generic nonzero c_t are still open.

## Latest checkpoint: true positive norm and mixed weight-nine exits

[New norm and mixed weight-nine exits](checkpoints/critical-quartic-shapes-and-mixed-weight-nine-exits.md): an actual positive norm makes the first quartic forecast divisor-thin for every fixed nonzero depressed linear coefficient. In pure cubes large marked cells need both a large common cube divisor and high rank on an explicit smooth genus-two shape. Rational implicit cubics, smooth double contact and two genuinely mixed quadratic-in-root carrier profiles are also paid. Arbitrary-input coverage and the scalar main theorem remain open.

## Latest checkpoint: actual cross-window partners, adaptive moment selectors and polynomial root graphs

[Broad true partners, five-pin selectors and polynomial root graphs](checkpoints/broad-true-partners-and-polynomial-root-graphs.md): for arbitrary A at critical height and fifth-scale energy, small menus of cell tuples based on all four opposite roots capture only a power-small proportion of true collisions. The heavy ternary translate graph must remain geometrically broad. A three-pin divisor and off-score double count pays every supplied bounded-degree polynomial forecast of the square defect by the ordinary defect, even when chosen after five actual slots; concrete Pell families prevent a generic bounded-degree forecast from being assumed. The balanced rank-three carrier now pays all native quadrics and arbitrary-height polynomial root graphs h x=C(k) under its intrinsic hypotheses. Complete scalar n⁵ and generic nonzero c_ell remain open.

## Latest checkpoint: arbitrary residue apertures and actual overlapping roots

[All-residue real cubic apertures and overlapping patterns](checkpoints/cubic-aperture-and-overlapping-patterns.md): at M≈n² every n-point subset of every specified translation of an explicit comb with n^(364/267) sites now has the requested n⁵ bound. Independent true set-unions of arbitrary fixed patterns have a sharp diagonal asymptotic even without prior separation, including full-width patterns below a stated size cutoff. A new norm test pays some genuinely mixed rank-three surfaces. No all-input cover or main proof is inferred.

**Unrestricted scalar cubic eighth and generic nonzero-level target: OPEN.**

## Latest checkpoint: deterministic dispersed combs and sharp broad placement asymptotic

[Dispersed digit combs and hard-core macroscopic clusters](checkpoints/dispersed-digit-combs-and-hard-core-clusters.md): the original n⁵ eighth holds deterministically for any n selected sites in an explicit broad comb of volume n^(8/7), including two interleaving full-span coprime strides for pure cubes. Separately, for prespecified small patterns placed at uniformly sampled separated macro centers, the original unweighted eighth has a diagonal asymptotic 24n⁴+O(X^eps n³) in mean. There are new deterministic cuts on true heavy ternary scores and on exceptional rank-three carrier curves/surfaces. Neither averaging nor a digit model is assumed for unrestricted A; the main theorem is open.

## Latest checkpoint: diagonal eighth and true moving fixed scores

[Diagonal-scale scalar eighth on typical actual windows](checkpoints/diagonal-eighth-most-actual-centers.md): for every fixed cubic and individually fixed allowed pitch, the original scalar 4+4 moment is O(X^eps n⁴) at almost every physical center of an index window of width O(n), simultaneously for every n-point subset of that window. For wider preselected patterns the mean on bounded derivative conductors is O(X^eps(n⁴+G n²H²)), with no truncation for unit pitch. New estimates count actual partners of prespecified large moving scores and exceptional rank-three macro presentations. Neither arbitrary-center scalar n⁵ nor arbitrary-input nonzero-score n is claimed.

## Latest checkpoint: all-cubic sharp sixth for most centers on every pitch

[Sharp original sixth for most centers of every prescribed pitch](checkpoints/sharp-sixth-most-fixed-pitch-centers.md): for every fixed cubic and any preselected n-point index set of width up to n^(3/2), almost every macro center at each allowed pitch attains the sharp n³ sixth, and hence n⁵ eighth. An actual change of the last opposite pair avoids norm singularities. This is not uniform in an adversarial center. Other verified results cover the heavy true ternary-score graph, signed finite-field-to-real mixing, a global gcd-free rank-three example, and shifted fixed-score resultant classes. The unrestricted theorem remains open.

## Latest checkpoint: weighted macro-cluster eighth and joint physical carrier cuts

[Whole-circle scalar eighth on macro clusters and genuine joint carrier mixing](checkpoints/physical-macro-cluster-and-two-face-mixing.md): a 6th/12th interpolation proves the full eighth for arbitrary occupied unit-pitch macro clusters of width n^(11/9) at the critical height, and for coprime pure-cube pitches with dH≪N. Bounded four-block overlap handles certain polynomially many clusters. Joint CRT curvature excludes new balanced rank-three carriers; an actual middle-amplitude example rules out blanket near-unit boosting, not a fixed-power excess. The unrestricted theorem remains open.

## Latest checkpoint: whole-circle ultra-high scalar inverse

[Global long-range inverse on true scalar ultra-high levels](checkpoints/true-ultrahigh-level-global-inverse.md): without assuming supplied combs, the entire |F|≥n−O(1) tail pays the eighth endpoint at arbitrary height; at M≈n² the wider |F|≥n−n^τ band even saves a fixed power. New parallel-row and signed-chord estimates apply to actual roots and exact repeated records. Intermediate amplitudes, the unrestricted eighth and generic fixed defects remain open.

## Latest checkpoint: full pencils and all-denominator translated combs

[Full incidence pencil and scalar combs](checkpoints/full-pencils-and-all-denominator-combs.md): every full physical pencil stays connected on finite shape-base covers; two soft values give the refined moderate-density bound and one physical plus two soft pays at all densities. For any fixed cubic and arbitrary roots, a complete translated denominator-q comb of measure ≤n⁻² satisfies the true eighth endpoint, and every label progression of length ≥n² has target average. The unrestricted global eighth and generic fixed label remain open.

## Latest checkpoint: all-density closure for the explicit unmarked CM nonic family

**Main scalar eighth and generic fixed defects remain OPEN.** [Proof and exact certificate](checkpoints/complete-explicit-cm-and-binary-limits.md). A full integer parameter norm is a divisor of the already pinned two-root sum to the ninth power times a fixed constant. This eliminates the earlier density cutoff for this component without assuming a rank bound. Also recorded: a two-physical-limit criterion, a rank-three two-window subclass, and limits of adaptive packet and post-lock arguments.

## Latest checkpoint: S16 on the explicit CM physical pencil and true return profiles

**Main scalar eighth and generic fixed defects: OPEN.** [Proofs, reproducible certificates and next discriminating steps](checkpoints/cm-degree-sixteen-and-frequency-returns.md). The explicit CM family has geometric slice group S₁₆, lowering its unmarked sixth-scale density threshold to M^(25/144). Aggregate return bounds, a genuine irrational flat-dual obstruction on selected slices, a fixed-input moving-prime filter, and an abstract flat posterior distinguish what still requires actual arithmetic gluing.

## Latest checkpoint: shifted-chord pruning and four nonic smoothings

**Unrestricted scalar eighth and generic fixed defects remain OPEN.** [Proofs, exact tests and next steps](checkpoints/shifted-chords-and-four-smoothings.md): two transverse score constraints at a moving prime, a genuine mixed two-book area bound, the limitation of even signed arbitrary-level TT*, hereditary delocalization at excess-carrying levels, and all four triple-boundary isogenies smooth to actual even nonics. None alone supplies the missing unrestricted inequality.

## Latest checkpoint: effective heights, hereditary matching and the triple boundary

**Unrestricted scalar eighth moment and generic fixed defects: OPEN.** [Recent cuts and actionable successor](checkpoints/effective-heights-and-triple-boundary.md): effective-height rational arcs and a sharp minor-arc caution; hereditary compression of shared conductors in a hypothetical counterexample; triple-boundary degenerations force actual exchange-evenness; fixed elliptic modulus and three forbidden Kummer branches give all-density cuts under their stated hypotheses. These strengthen, not replace, the [integral-pencil checkpoint](checkpoints/integral-pencils-and-root-conductors.md).

## Latest checkpoint: integral pencil lifts and actual root conductors

**The unrestricted scalar target for every positive epsilon remains OPEN.**

* [Genuine one-place genus-one nonics](notes/genuine-nonic-integral-anchor-pencils.md) with the remaining invariant shape quotients are now paid at the absolute sixth scale for \(n\ge M^{1/3}\), including the critical square-root scale, with no small coefficient or large-score assumption. Each of two independent *physical* anchor pairs contributes at least three sheet degrees. Their finite branch values do not meet after generic dilation; the degree-nine integer-ordinate count replaces the former undemonstrated larger-sieve hypothesis. No chart covering arbitrary triples is known.
* [Effective common conductors](notes/large-common-conductor-scalar-cut.md) allow arbitrary composite shared divisors on two actual disjoint chords. A polynomial family of exact eight-distinct collisions rules out pointwise forcing of such a conductor.
* [Sampled scalar eighth bounds](notes/root-conductor-large-sieve-scalar-cubic.md) pay narrow arcs around every reduced rational of denominator at most \(M^{3/2}/n\), including prime powers and arbitrary fixed cubics. At the critical square-root scale this also pays the whole set \(q\le M,\ |\alpha-a/q|\le 1/(qM^2)\). A dilation example saturates the target on its complement, so that complement cannot always have a power saving.
* [Durable next steps, numerical evidence and original-source comparisons](checkpoints/integral-pencils-and-root-conductors.md).

## Latest checkpoint: all one-place rational charts and geometric evaluation restrictions

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* [Uniform removal of all one-place rational charts](notes/one-place-rational-charts-rigidity-and-score-cubeclasses.md): any bounded-degree geometric genus-zero chart with a single boundary place is now paid at absolute sixth scale, even if it is genuinely sheared or not defined over \(\mathbb Q\). The log area contraction on \(\mathbb P^1\) has at most one simple pole and must vanish. This gives a fixed finite normalized menu; cubic rotation acts freely on it, and even a single true rational point on a geometric chart forces its score into a uniform list of \(O(D^2\,27^D)\) rational cubeclasses. The binary norm pays the entire list, also for sufficiently small logarithmically growing degree. No claim of a chart covering generic leaves is made. In a separate effective check, [the linear cyclic quotient axis](notes/rational-even-nonic-cyclic-axes-excluded.md) has no rational noncube one-place genus-zero even nonic at all, with or without quotient shift.
* [No geometric Galois intermediate field](notes/genuine-nonic-shape-monodromy-no-galois-subcover.md) for a moving genuine genus-one nonic shape family, upstairs or in its cubic-invariant plane quotient. The varying contact gives a genuine unramified sheet on every nonboundary divisor, ruling out all intermediate Galois ramification there. The score-one affine complement is simply connected. Evaluation degree is at least three; degree three has geometric \(S_3\). This is not yet generic independence of different anchor covers. The [real anisotropic point count and thin-cover benchmark](notes/sheared-chart-anisotropic-count-and-thin-cover-threshold.md) quantify the separate arithmetic savings needed.
* [Actual smooth descent at score primes](notes/fermat-score-ramified-good-reduction-and-jets.md) and [uniform physical-jet support](notes/fermat-uniform-source-jet-support.md) give original-field good reduction at primitive nonflex score-prime points, and outside explicit boundary witnesses put genuine physical jets into one integral scale. [Polynomial boundary-depth witnesses](notes/normalized-shape-boundary-depth-witness.md) quantify valuations at the fixed limiting normalized sections. The [pure reduced residual menu](notes/fermat-pure-reduced-residual-flex-sextactic-menu.md) is finite for genuine flex/sextactic lines and conics with **no** higher \(T\)-terms; arbitrary nonpure residuals are not classified by it.
* [Eisenstein overlap of true different cubic derivative rows](notes/native-cubic-score-rows-eisenstein-overlap.md) applies when the genuine cube-score residues agree. A sharp separation index and a true fixed-defect ternary subcut do not imply a small menu for disparities with different score residues. Main signed/gluing and arbitrary-height free good-prime mixing remain open.
* Exact rational cyclic-axis ideal/lift and sextactic-conic checks passed. [Durable checkpoint](checkpoints/cubic_5737_and_cycles.md#follow-on-all-one-place-rational-charts-and-geometric-evaluation-restrictions).

## Latest checkpoint: positive-genus shape quotients and quantified elliptic tail discs

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* [Pure elliptic shape quotient cut](notes/pure-elliptic-shape-quotient-cubeclass-cut.md): a cubic score twist has a free action on the actual one-place elliptic shapes. All non-invariant components and all invariant components with positive-genus normalized quotient are now paid at \(M^\eta n^3\), independently of prime or chart height. Height-controlled points on one fixed genus-one quotient cost polylog by its Mordell--Weil lattice; higher-genus quotients have a fixed finite menu. A variable lift field admits only boundedly many rational score cube classes. The genuinely variable-score components left by this argument are invariant genus-zero quotients; no classification asserting that a generic sheared component has positive quotient genus has been made.
* [Quantified leading-drop elliptic discs](notes/fermat-leading-drop-adelic-tail-depth.md): exact Cartier comparison \(r a_D=e v_p(\alpha)\) and remaining hyperplane degree \(9-3r\) give actual disc depth \(v_p(\alpha)/6\); distinct tails have a genuine two-endpoint mismatch gain. The whole finite-prime disc controls the physical jets at its own scale. [Complex projection discs](notes/fermat-leading-drop-complex-base-discs.md) have local basepoint multiplicity \(9-3r\) and the analogous two-point root separation estimate. A global product comparison for these varying elliptic metrics and bounded analytic complex jet domains is still open.
* [Frobenius support cut](notes/fermat-stable-frobenius-native-support.md): when the prime splits the fixed normalized inventory but the true score unit is a local noncube, an actual smooth affine integral point forbids **both** a leading drop and any bad elliptic normalization, including multiplicative reduction. The semistable graph selects a geometric image fixed by the square of Frobenius; the cubic twist contradicts the absence of invariant rational images with at most two branches over the same flex in degree at most nine.
* [Exact pole semigroup and adjoint inverse](notes/sheared-degree-nine-pole-semigroup-and-adjoint-inversion.md) give a quadratic conductor and cubic inverse coordinate numerators. Their norm is a genuine ambient quartic of Weierstrass \(x\)-degree 18. This gives a sharpened numerical all-prime cut under the weighted physical coefficient bound \(H_{\rm phys}\ll Q^{18}\), not an automatic small-height condition.
* Independent arithmetic regressions passed. The successor keeps the unsolved genus-zero invariant moduli and real--finite height comparison distinct from the still-open general mixed-derivative signed fourth. [Durable checkpoint](checkpoints/cubic_5737_and_cycles.md#follow-on-positive-genus-shape-quotients-and-quantified-elliptic-tail-discs).

## Latest checkpoint: all score-depth cuts, stable boundary menus, and rational small-centroid nonics

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* [True double-score ramification](notes/sheared-degree-nine-double-score-ramification-closure.md) closes the critical fixed-prime \(v_p(L)=2\) case for arbitrary-height genuinely sheared large-centroid degree-nine charts with the stated regular units. Weighted Weierstrass division handles low normalized order; stable pointed genus rules out the remaining five- and six-cut osculations. No light-row assumption is needed for this depth-two result. Together with [depth one](notes/sheared-degree-nine-simple-score-ramification-determinant.md) and [the cubic-modulus average](notes/sheared-degree-nine-cubic-modulus-large-sieve.md), all genuinely score-ramified native marks in this shared chart are paid at critical root density, also on the supercritical native-prime bands.
* [Stable Fermat boundary](notes/fermat-boundary-stable-leading-reduction.md) forces each nonboundary component to have only one real geometric place if the leading term drops: the positive intersection of a connected tail requires the unique marked origin. The failure modes of the leading section now have fixed torsion and full reduced-section menus, and the actual reduced elliptic \(j\) is governed by an isogeny of degree \(1,2,3\). All actual integral affine points then specialize to bounded-order torsion on the stabilized source. [Good-reduction descent](notes/elliptic-normalization-good-reduction-descent.md) strengthens potential good to actual good over the original field; it supplies a chart-independent polynomial witness for bad normalization primes away from the score. A [quantified invariant-flow determinant](notes/sheared-degree-nine-invariant-flow-jet-threshold.md) improves the denominator bookkeeping for free primes but is still an explicit conditional height statement. The arbitrary-height unattached good-prime estimate is open.
* [No rational noncube small-centroid degree-nine curve](notes/rational-native-nonic-small-centroid-excluded.md): the actual cubic centroid trace/norm eliminates all three cases (zero shear, cyclic shear, noncyclic shear); the last uses exact rational polynomial membership, independently checked by lifting. Along with the earlier degree-six exclusion, this leaves only \((6,8,9)\) at degree nine for a surviving rational polynomial noncube chart. No existence of that chart or general chart coverage is inferred.
* [Uniform ternary fibres in genuine native square rows](notes/native-square-rows-uniform-ternary-fibres.md) give a sharp weighted sixth moment with no short physical span for one regular row or bounded common-derivative rows. An [actual owner-pitch and short-mate popularity cut](notes/true-owner-pitch-and-short-mate-popularity.md) forces a genuine product of ordinary gap popularities in large same-prime gluing mass. Different derivative books with high/imbalanced support are not paid by these two arguments.
* Exact arithmetic checks passed for the stable/isogeny constants, double-depth exponent and Kummer/quadratic branches, native row identities, and the rational small-centroid nonic elimination. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-all-score-depth-and-stable-boundary-menus-with-rational-small-centroid-nonics).

## Latest checkpoint: arbitrary-height fixed primes, sextic obstruction, and weighted true books

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* **Arbitrary-height genuine shear at fixed native primes:** the [quartic multiplicity and Weierstrass determinant](notes/sheared-degree-nine-native-fixed-prime-determinant.md) proves \(O(1)\) matches per specified score-unit prime in the named genuine degree-nine shared chart, even at bad reduction. The [weighted cone determinant](notes/sheared-degree-nine-simple-score-ramification-determinant.md) also pays \(v_p(L)=1\), and [cubic-modulus averaged large sieve](notes/sheared-degree-nine-cubic-modulus-large-sieve.md) pays \(v_p(L)\ge3\) at critical scale. The different unresolved aspects in this batch are \(v_p(L)=2\) and a freely varying unattached good prime on arbitrary high charts. [A confluent source-jet selector](notes/sheared-degree-nine-source-jet-detector.md) handles different free primes under an explicit effective denominator/radius condition \(\rho<5/4\); the generic bound on that condition is not established.
* **No rational one-place sextic image at a noncube pure score:** [exact four-parameter sextic elimination](notes/rational-native-sextic-images-excluded.md) and the mod-7 projective obstruction kill the whole degree-six case, not just [the independently checked cyclic case](notes/rational-cyclic-native-sextics-excluded.md). With the [actual score cubeclass norm trim](notes/native-ternary-star-cubeclass-and-polynomial-degree-cut.md), the first possible degree of a surviving genuine rational polynomial ternary chart is now nine. This does not require or claim a curve cover of arbitrary stars. [Lean](GoldbachResearch/RationalSexticProjective.lean) certifies both finite projective obstructions and [the elementary spacing algebra](GoldbachResearch/AdelicSpacingAlgebra.lean) is independently formalized; the QQ elimination is checked separately with Singular.
* [Polynomially many true theta branches and two-star output books](notes/polynomial-native-theta-and-fourth-books.md) retain the exact fourth lower with complete real subproducts, exact recovery, and a material short-gap choice. [Ternary third-digit stars](notes/native-third-digit-stars-and-exact-book-aliases.md) have a uniform divisor-size cap in supplied actual lanes after deleting the image levels; [the seventh-digit recovery code](notes/book-native-difference-seventh-digit-code.md) needs no terminal row to restore both actual scores when the true anchor data are known. [Same derivative and genuinely mixed derivative overlaps](notes/same-native-book-derivative-coupled-overlap.md) retain the real lattice area term, and [independent native conductors](notes/native-fourth-books-independent-conductor-overlap.md) trim a real cross-prime sector. Distinct derivative classes at one freely moving native prime still do not have the generic required weighted saving.
* [Reduced literal normal intercepts](notes/central-normal-intercept-reduced-ratio.md) save one normal-height factor in the central/finite-ratio sector. [Ramified quadratic fixed-terminal cuts](notes/ramified-quadratic-terminal-three-shift-cuts.md) move beyond affine lines for supplied coefficientwise charts; [an actual growing pure two-profile witness](notes/pure-two-profile-same-native-glue-witness.md) verifies nonemptiness after true native direction and ordinary-degeneracy cuts, not heavy mass or a fixed-terminal curve.
* Exact arithmetic and QQ elimination checks passed; default Lean build passed (2784 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-arbitrary-height-fixed-primes-sextic-obstruction-and-weighted-true-books).

## Latest checkpoint: genuine shear under height control and exact fixed-terminal rigidity

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* [Genuinely sheared degree-nine low-height cut](notes/sheared-degree-nine-low-normalized-height-adelic-cut.md): the codimension-nine Hilbert statement gives a real integer observable in the actual three coordinates whose Weierstrass \(x\)-degree is at least 135 while its physical degree is only 32. Quantitative minors pay its coefficients on a common low-normalized-height model, and the two-endpoint adelic theorem handles all good native square matches (bad source primes have a separate integer profile upper). This genuinely allows non-even shear. No claim that arbitrary polynomial chart height implies this hypothesis.
* [Exact fixed-terminal three-shift inverse](notes/fixed-terminal-three-shift-inverse-and-affine-rigidity.md): genuine same-native fourth surplus forces a fixed terminal pair to carry many distinct exact \(D\)'s with simultaneous binary-score lifts \(D,D+V_1,D+V_2\). A source trim of absolute \(O(M^\eta n^3)\) and the second Hankel identity rule out **every rational affine line** in the pure cubic fixed-terminal fibre meeting the surviving output, at split and nonsplit native primes. Coefficientwise regular one-place charts are cut separately by pole degree and the two constant score shifts. A generic fibre has not been shown to lie on these families.
* [Four true third-digit lanes](notes/same-native-third-digit-lattice-completion.md) now give a full \(O(M^\eta(1+M/r^3))\) exact completion per actual shared anchor. The dense rank-three congruence lattice forces opposite actual terminal coefficients, reducing its nonlinear score condition to an explicit nonzero divisor problem. The [two-owner jet](notes/same-native-anchor-jet-and-terminal-cofactor.md) and cofactor cut use both genuine terminal residues; a true same-score finite example shows that a common anchor or two lower residue digits do not force the needed cofactor agreement. [Literal small normals](notes/small-literal-third-digit-normals.md) can be summed with no lane menu, with an [extra own-prime gain](notes/own-prime-third-digit-normal-savings.md) when there is a true unit derivative at that prime. A [light modular holdout](notes/same-native-sixth-modulus-local-holdout.md) has false low-digit completions even with a separate own prime, but their exact scalar carry removes the excess. Neither theorem supplies a small generic menu of lanes.
* [True rainbow completion cycles](notes/same-native-owner-rainbow-completion-cycles.md) erase the mates and owner and still recover them from exact terminal scores, with all real long roots distinct. [Exact rectangle-tail completions](notes/carry-free-cycle-rectangle-tail-completions.md) save two holes from a true side with a carry-free chart and the supplied square and scalar levels. This does not eliminate long ordinary Schur cycles with independent carries.
* [Pure cube translated conductors](notes/pure-cube-translated-score-conductor-fourth.md) give a pooled shifted-class upper at the genuine large independent conductor scale. [Noncritical depth-two conductors](notes/same-native-square-translated-conductor-cut.md) have a separate smaller threshold using the actual squared native pitch. [Pure two-axis equal-score examples](notes/common-score-two-axis-residue-coupling-obstruction.md) disprove a pointwise same-class inference even for many true disjoint square diagrams; [a variable-\(k\) holdout](notes/translated-residue-spread-different-closures-general-cubic-fixture.md) also has different ordinary closures, with its fixed-finite-example and varying-polynomial limitations explicit. None gives a benchmark-size lower counterexample.
* Nine focused exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-genuine-shear-under-height-control-and-exact-fixed-terminal-rigidity).

## Latest checkpoint: entire pure even degree-nine shared square-contact chart closed

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* **Complete pure even-\(t\), degree-nine shared regular native square-contact bound:** [two-endpoint adelic polynomial spacing](notes/adelic-two-endpoint-polynomial-spacing.md) handles the arbitrary-height cross-profile chart-good primes, including a free native label not known in advance. Its new ingredient is simultaneous use of both endpoints: when two local root balls are disjoint, the sum of their reciprocal multiplicity gains is at least two. At the real place the same gain is an interval shrink; at finite primes it enlarges true progression pitch. The product formula transfers \(p^2\) to one endpoint's normalized width, at most \(O(M^{4/9}/p^2)\). Each chart has subpower many such exceptional endpoint values, not a per-prime cap subsequently multiplied by the full prime band.
* [All-amplitude fixed native lifting](notes/even-degree-nine-all-amplitude-fixed-native-prime.md) now pays the finitely many chart-bad attached primes, including negative coefficient denominators, high positive amplitude and coalesced split-root disks. [The pure axes](notes/even-degree-nine-fixed-native-prime-pure-axes.md) have the same bound without an affine reciprocal. Therefore the entire shared pure even degree-nine square-contact stratum costs \(O_\eta(M^\eta n^3)\), **including nonflat and varying-rank charts**. This does not imply a generic pair lies on a shared chart, and nonzero shears of the true \(t\) are not covered.
* Exact arithmetic regressions passed, including a degree-nine example with actual opposite real and local profiles. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-entire-pure-even-degree-nine-shared-square-contact-chart-closed).

## Latest checkpoint: all score-ramified native primes and coherent fourth cuts

**The unrestricted \(M^\eta n^5\) scalar cubic target and generic \(c_\ell\ll M^\eta n\) remain OPEN.**

* [All actual score-ramified native primes](notes/even-degree-nine-regular-native-ramified-all-scales.md) now cost absolute \(O_\eta(M^\eta n^3)\) in the true pure mixed even-\(t\) degree-nine chart, including nonflat variable charts and negative weighted denominators at arbitrary polynomial chart height. In saturation the integral source cannot retain two regular unit flex roots; at negative scale it would make the physical \(z\) nonintegral. Unsaturated exact field norms give a unit cubic after adjusting the original pitch. [Nonsplit unit-score reduction](notes/even-degree-nine-nonsplit-native-local-cut.md) gives a distinct simple-lifting theorem at the positive adapted scale: it uses a nondegenerate tangent-plane form for square-sextic reduction and an exact simple-discriminant quintic exclusion when the raw \(W\) constant term vanishes. These are not bounds for generic unramified same-residue cross-profile sums.
* [Large translated score conductors](notes/noncritical-cubic-large-score-conductor-fourth.md) pay a genuine marked fourth stratum for any fixed cubic with nonzero derivative discriminant, via simultaneous true center/length lanes and a product-of-derivative-loss inequality. [Coherent translated residues](notes/coherent-translated-score-residue-fourth-cut.md) allow class menus with a bounded-degree coupling graph. Exact common \(D\) alone doesn't couple the two pairs' classes; the correct mixed \(\int(\sum_r |G_r|^2)^2\) remains different from the controlled sum of fourths.
* [Independent short-area charts](notes/independent-short-area-charts-and-active-square-lightness.md) use actual light residue cells and geometric rich lines to pay the depth-two sixth source under a true small chart cover, even with different axes and origins. An exact Sidon digit grid proves that ordinary complete carry-free intersection graphs alone do **not** force this cover. The established same-native fourth gluing now includes a genuine exact arithmetic witness with all eight output roots distinct.
* Focused exact checks passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-all-score-ramified-native-primes-and-coherent-fourth-cuts).

## Latest checkpoint: complete affine flat cut and a same-native fourth surplus

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* **Complete theorem for the whole true mixed affine reciprocal:** [the universal cut](notes/even-degree-nine-affine-reciprocal-complete-cut.md) excludes every score-ramified prime \(p>3\), **including arbitrary denominator primes**. For negative first and subcritical second scales, the [three exact p-adic branches lemma](notes/even-degree-nine-padically-separated-critical-branches.md) makes the two/three repeated contacts incompatible with their actual critical-value separation. At both remaining critical scales, the exact field relation and the two cyclic critical-value differences have an invertible transverse derivative; the last \(K\)-leading profile uses one adapted root scale and a divided critical value. The actual mixed score cubeclasses are supported only at \(2,3\), so they have absolute \(O(M^\eta n^3)\) mass. Together with the previously paid axes and constant reciprocal, **the entire pure even-\(t\) degree-nine flat case is now closed in the regular square-contact extraction**. The [nonflat ramified leading profile](notes/even-degree-nine-nonflat-ramified-leading-profile.md) is a distinct structural result, not a bound in all generic nonflat charts.
* [Same-native shared-score gluing](notes/same-native-prime-shared-anchor-fourth-surplus.md) converts the actual depth-two source to eight-distinct true scalar fourth tuples with **all four** opposite chords carrying the *same* native \(r^2\). The erased score is recovered exactly by a binary divisor bound, not an extra light-cell factor. This gives mass \(\gg M^{-\eta} n^{4+2\varepsilon}/(QJ)\), above the true raw diagonal \(M^\eta n^4/Q\). The [erased-anchor carry countermodel](notes/erased-anchor-score-carry-and-true-completion.md) shows why ordinary CRT recovery and an eight-cube equality cannot replace exact certification of the shared score; genuine retained length ratios can be cut, not inferred. The new [native product slope codes](notes/native-normalized-product-slope-codes.md) further constrain actual anchored shapes under supplied real numerical or powerclass menus, not generically.
* [Ambient quadratic lattice envelope](notes/ambient-native-fourth-via-quadratic-lattice-envelope.md) gives a genuinely pointwise smooth phase upper with independent gap/center pitches, and a new exact large-conductor application without assuming the input was already compressed. [Its positive weighted majorant](notes/weighted-ambient-native-fourth-mixed-majorant.md) keeps two of the actual roles and identifies which true score differences can enter the major term. The unrestricted sparse weighted phase argument still does not reach the required scale, and the carrier comparison has not produced a generic conductor.
* Focused exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-complete-affine-flat-cut-and-a-same-native-fourth-surplus).

## Latest checkpoint: integral ramification excluded and genuine off-class cuts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Integral ramification exclusion](notes/even-degree-nine-linear-reciprocal-integral-ramification-exclusion.md): a true mixed affine reciprocal chart **cannot be integral at any \(p>3\) supporting its actual score cubeclass**. The proof treats every normalized valuation direction: the [minimum-shear direction](notes/even-degree-nine-linear-reciprocal-ramified-min-exclusion.md) uses exact weighted jets and two small quadratic residue forms, and all other minima use the exact vanishing of transverse linear terms along the nuisance locus, not a generic specialization. Classes supported only at \(2,3\) cost absolute \(M^\eta n^3\); generic denominator support is not yet bounded. Separately, [weighted scale analysis](notes/even-degree-nine-linear-reciprocal-ramified-fractional-scales.md) excludes every fractional negative scale, and [integer leading geometry](notes/even-degree-nine-linear-reciprocal-ramified-leading-discriminant.md) forces a repeated leading cubic at the remaining true ramified primes.
* [True shared-state gluing](notes/two-short-opposite-chords-from-shared-own-state-gluing.md) yields actual **eight-distinct** scalar equalities with two simultaneously short opposite-root gaps, using two independently real nearby square-prime witnesses and subtracting their common own pair. Native and own labels and the erased roots are recovered, so the lower loses no hidden multiplicity. Its roughly fourth-power exponent still misses the full fifth scale; no obstruction for an arbitrary glued family is proved.
* [Mixed affine core classes and true common conductors](notes/true-folded-mixed-classes-and-common-conductors.md) cut genuine *different* corrected-center classes when the real conductor or a mixed core agrees. [Projective multiclass cuts](notes/true-folded-projective-multiclass-cuts.md) give \(M^\eta[1+(M/(PQ))^{2/m^{t+1}}]\) fixed-\(D\) fibres of supplied bounded products of \(t\) true line powers, with their exact nonproportionality and nonvanishing conditions. These are coefficient-uniform rectangular determinant cuts after imposing the actual native lattice. They do not create a small class-menu in the unmarked fourth mean.
* [Adaptive true chord predictors](notes/true-chord-polynomial-residuals-and-product-slope.md) remove short residual bands after two independently exposed native chords, nonlinear square-level stripes, and a genuine paired product-slope graph. These retain exact companion scores and actual prime pitch, not a pointwise signed approximation. In the general fourth mean no one such predictor is forced.
* Focused exact checks passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-integral-ramification-exclusion-and-genuine-off-class-cuts).

## Latest checkpoint: saturated square witnesses, true folded codes, and affine degeneracies

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Saturated native-prime windows](notes/locally-saturated-own-pair-gram-windows.md) retain the two actual own-pair states in shorter prime windows at no new diagonal or repetition cost, by peeling both actual witness degrees locally before selecting an interval. Completed tags can keep real mate proximity and a genuine congruence simultaneously. A [whole ordinary-defect row deletion](notes/whole-ordinary-defect-prune-in-state-gram.md) keeps nonzero true defect (or excludes a small supplied menu) at the actual weighted scale. [Crossed exact edges and normalized synchronization](notes/exact-crossed-state-edges-and-normalized-sync-cuts.md) have separate divisor upper bounds if genuinely supplied; ordinary state overlap does not force them.
* [Corrected real center-score powerclasses](notes/true-folded-center-score-powerclass-codes.md) remove equal cubeclass across two actual folds for all depressed cubics, via primitive Eisenstein factorization and a uniform nonzero Thue bound. The exact score stays \(D\); only the tag is corrected to \(A^3-B^3\). The equal-class prune survives adaptive signed masks in absolute \(L^1\). Separately, [actual two-fold closure and slope cuts](notes/true-two-square-closure-and-slope-cuts.md) pay a global short ordinary window, fixed nonzero actual closure differences at full height, and matching exact rational slopes without any supplied global slope list. Unrestricted unequal classes and dispersed scores are not controlled.
* [Definite same-sign completion](notes/same-sign-native-definite-completion-cut.md) avoids the entire homogeneous binary-centre case by exposing the right slot, and pays the resulting short supplied length menus or genuine larger common-depth bands by divisor norms. It leaves the critical generic common-depth-two branch open.
* In the mixed affine reciprocal sector, the [unit shear](notes/even-degree-nine-linear-reciprocal-unit-shear.md), [unit field normalization](notes/even-degree-nine-linear-reciprocal-unit-field.md), and the [two](notes/even-degree-nine-linear-reciprocal-q-denominator.md) [denominator-degenerate loci](notes/even-degree-nine-linear-reciprocal-a-denominator.md) now have separate exact finite-score-class certificates. [The generic ratio front-end](notes/even-degree-nine-mixed-affine-ratio-reduction.md) reduces what remains to one quadratic and one linear rank pivot, with true scoreclass \(H=k/z^2\). Projected finiteness over the rationals, and the separate general non-flat positive-rank chart bound, are not established.
* Focused exact checks passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-saturated-square-witnesses-true-folded-codes-and-affine-degeneracies).

## Latest checkpoint: true own-pair overlap, fourth cuts and affine reciprocal branches

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Actual own-pair Gram](notes/actual-own-pair-state-gram-across-square-primes.md) keeps the original own prime \(p\) and **two real roots in each state**: a genuine six-distinct scalar-zero \(p,s^2\) hexagon has two disjoint own-pair states that each also occur in original exact \(p,q^2\) witnesses at the same other nearby prime. The whole equal-target-root block, not just identical states, is subtracted before the weighted positive extraction. A small completion tag can additionally preserve the same actual remaining own \(p\)-row. This is not one original \(q\)-hexagon containing both states or a second full matching.
* [Fixed genuine folded score and high square-root pitch](notes/true-rectangle-high-square-divisor-score-fibres.md) remove the marked branch with \(K=1+M/G^2\) up to close to \(n^{1/3}\) for fixed nonzero \(k\) or \(n^{2/7}\) for pure cubes, with the stated strict parameter losses. The local argument includes singular prime powers, keeping the actual \(q\)-digit and binary center norm. [Locally popular exact lengths](notes/native-fourth-popular-length-mask.md) have the sharper \(S_R\ll M^\eta W^2\min(Pn^2/R,E_{\ge R}/R^2)\) aggregate fourth bound with no coincident-start loss. These are pre-integration true cuts and have absolute \(L^1\) transport to adaptive phase masks under their stated hypotheses.
* [Supplied actual score progressions](notes/actual-chord-score-ap-fourth-cut.md) now give a genuine fourth bound even at arbitrary integer pitch, using a cubic real interval and singular-safe native root lanes; no such progression inverse is asserted. The [true phase isolation construction](notes/nearby-prime-true-phase-isolation-fixture.md) shows one real bank can have a genuine signed joint-minor peak while many prescribed nearby actual primes have light comparable raw banks but small phases at that same point. This is only a pointwise obstruction, not a counterexample to the exact integral.
* For the genuine pure even-t degree-nine affine reciprocal, both [field axes](notes/even-degree-nine-linear-reciprocal-a-axis-closure.md) (including [the opposite axis](notes/even-degree-nine-linear-reciprocal-b-axis-closure.md)) and the [full mixed unsheared case](notes/even-degree-nine-linear-reciprocal-mixed-unsheared.md) now lie in fixed finite actual score cubeclasses or the previously paid cyclic stratum, at absolute \(O(M^\eta n^3)\). Elimination includes the linear denominator-zero cases; the genuinely sheared mixed branch and generic non-flat positive-rank charts remain open.
* Focused exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-true-own-pair-overlap-fourth-cuts-and-affine-reciprocals).

## Latest checkpoint: genuine weighted bridge and scalar prime specialization

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Weighted nearby-square overlap](notes/weighted-hexagon-overlap-of-nearby-square-banks.md) now forces a **genuine six-distinct scalar-zero hexagon**, with its original-style native \(p,s^2\) matches and all three regular native \(s\)-derivatives distinct, having **one** actual \(s^2\) edge whose endpoints lie in two different active \(q^2\) rows at a second nearby true prime. Both endpoints have power-many original actual native \(q^2\) witnesses. The proof uses the exact square of a Hermitian completion matrix with no zero chords, dyadic true endpoint witness degrees, and balances target weights before charging diagonals. This does not supply a second complete matching or preserve every optional source filter.
* [Scalar divisor orthogonality](notes/scalar-divisor-orthogonality-for-native-length-banks.md) replaces unproved planar cone transfer by bounded scalar projections onto true length divisibility bands. Weighted \(L^3\), the actual quadratic fixed-length \(L^4\), and exact two-chord exposure give the absolute genuine depth-two upper \(M^\eta Q^{1/5}(1+M/Q^2)^{6/5}E_\square^{4/5}\). At the required scale the actual square-marked ordinary energy must exceed \(n^{2+(5(\delta-a)+b)/4-o(1)}\), stronger than the earlier pinned threshold at small excess; the high-energy case is not controlled.
* [Adaptive actual prime dominance](notes/large-q-signed-adaptive-prime-dominance.md) bounds the repeated-index errors in **aggregate absolute \(L^1\)**, including the cubic/singleton pattern. It then keeps a fixed proportion of the genuinely signed four-distinct minor-arc mass with one adaptively chosen true \(q\) per phase and own bank, or all but \(O(1/J)\) with \(J\) such primes. It gives no uniform translated-grid bound for the adaptive mask or an upper for the maximizing bank.
* [Constant flat reciprocal](notes/even-degree-nine-constant-reciprocal-flat-cut.md) now reduces the actual pure even-t degree-nine sector to the closed cyclic form or a fixed finite set of **actual score cubeclasses**, by an exact two-stage resultant certificate. [Torsion diagonal contact](notes/even-degree-nine-diagonal-torsion-corollary.md) also covers all rational rank-zero diagonal Jacobians and all true torsion contact classes; its sole nontrivial rational torsion possibility lies in already cheap cubeclass 4. The genuinely linear flat reciprocal and other noncollinear positive-rank charts remain open.
* Focused exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-genuine-weighted-bridge-and-scalar-prime-specialization).

## Latest checkpoint: complete cyclic degree-nine square-contact closure

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [The full actual cyclic degree-nine branch](notes/even-degree-nine-cyclic-coupled-spacing-closure.md) is now closed at the absolute shared sixth scale \(O(M^\eta n^3)\) for regular true \(q^2\) contacts at \(Q\gg M^{1/4}\). This supersedes the partial high/low shape height windows for this branch. The same native \(s\)-pitch \(B\) and rational parameter denominator \(E\) obey \(E\ll B^{2/3}D^{1/9}|N|^{2/9}\); the coupled real widths then contradict large matching prime squares or give a nonzero quadratic that actually recovers the finitely many critical-band primes. Native primes dividing shape factors are included, using genuine unit ratio or a simple Hensel class on \(t^2\). No coefficient height, common scale or real/local profile is prescribed.
* Together with the [whole z-parallel contact cut](notes/even-degree-nine-diagonal-contact-line-cut.md), this resolves **both coordinate directions** of the true pure even-t degree-nine hyperplane-class contact branch in the regular square-contact extraction. The z-parallel theorem does not need the square contact. General noncollinear contacts, sheared charts, and genuine arbitrary scalar collisions are not thereby covered. At smaller fixed-power prime bands the cyclic count has the explicit factor \((1+M/Q^4)^{3/2}\).
* [Coupled-spacing exact regression](experiments/even_degree_nine_cyclic_coupled_spacing_checks.py) and [actual secant/rotation regression](experiments/stationary_near_mean_interlacing_checks.py) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-complete-cyclic-degree-nine-square-contact-closure). The remaining generic depth-one exact signed mean and depth-two weighted aggregates stay open.

## Latest checkpoint: cyclic shape spacing and native diagonal-center norms

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [High cyclic rational shape spacing](notes/even-degree-nine-cyclic-high-shape-spacing.md) handles the full shared regular even-\(t\) \(B=\ell=0\) degree-nine sector when the rational shape height exceeds \((M/Q^2)^{3/4}\) with a fixed margin. The exact global \(s\)-pitch and real diameter work across opposite profiles, including the native divisors of the shape (simple Hensel on the actual \(t^2\) chart). [Low cyclic shape spacing](notes/even-degree-nine-cyclic-low-shape-spacing.md) independently admits unrestricted common scale and handles heights below \(M^{15/76}\) at critical \(Q\) with fixed slack. The intermediate cyclic height range remains in these separate cutoffs except on shapes with enough exact single-prime factors in \(D\) (in particular squarefree away from fixed primes).
* [Uniform cyclic shape menus](notes/even-degree-nine-cyclic-twist-uniform-shape-menu.md) strengthen fixed-score Faltings finiteness to \(O(M^\eta)\) chart shapes at each exact score: the genus-two Jacobian's moving cyclic twist has a fixed split \((1-\tau)\)-kernel, giving rank \(O(1+\omega(L))\), and Uniform Mordell--Lang completes the bound. This does not bound true partners on each native elliptic chart. [Unrestricted chart-good different residues](notes/even-degree-nine-chart-good-residue-cut.md) do give an absolute shared sixth cut at polynomial chart height; same parameter residue modulo \(q^2\) across profiles and arbitrary chart-bad primes still require distinct inputs.
* [Actual diagonal-center norms](notes/true-rectangle-diagonal-center-norm-and-gcd.md) remove the entire homogeneous center branch, which is not the earlier diagonal resonance. After a true pinned score, the large center gcd sector uses divisor-thin rational center ratios and the genuine \(q\) or \(pq\) ratio pitch. Fixed or short center-norm menus and a positive small nonzero norm window are also paid. No generic small norm or large gcd is inferred. The previous reducible pure-cube column cut now has a fully marked six-root exact fixture.
* [All nine opposite short gaps and near ordinary means](notes/stationary-near-mean-interlacing-and-coloured-cuts.md) give exact depth-two prunes across all true matching permutations. The secant comparison and a real three-anchor upper remove noninterlacing over a substantially wider true near-horizontal window. The rotated genuine cubic witness shows exact planar interlacing is not automatic from a small native-pitch scalar defect. It is not asserted to survive all original deletions.
* [Two fixed true square rows and one fixed anchor](notes/anchored-rows-with-many-true-secondary-square-primes.md) now support many genuine nearby secondary square primes on actual distinct shifts, while escaping the stated short derivative directions. The true multiplicity in the original depth-two upper gives a grid average degree near \(n^{1/4}\). This is an actual structural inverse, **not** a second matching in the original scalar hexagons.
* Focused exact checks passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-cyclic-shape-spacing-and-native-diagonal-center-norms).

## Latest checkpoint: general reducible columns and true effective-pitch pruning

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [General depressed-cubic reducible columns](notes/general-cubic-reducible-native-columns.md) removes all rationally reducible column polynomials at \(O(M^\eta n^2(1+M/Q^2))\), even for polynomial-height integral \(k\). The two separate singular loci \(3r^2+k=0\) and \(3r^2+4k=0\) both give a true \(q^2\) simple-root shift and a fixed moving length squareclass; each has a genuine regular six-distinct fixture. Repeated exact \(K_b\) columns are also pruned. Thus the actual high-codegree multiquadratic width argument now applies to all depressed cubics after the real deletions, still with its supplied start/box requirements.
* [Large effective diagonal square pitch](notes/true-rectangle-large-effective-square-pitch.md) yields a new relative actual fourth cut with **no short defect-value menu**. If the true negative center is \(B=m\rho^2\), \(0<|m|\le K\), and the positive diagonal difference is divisible by \(\rho\), the genuine nonzero closure attaches **both** original prime labels. The negative fixed-\(m\) graph has a divisor-size codegree, and the exact coefficient-positive Fourier majorant gives \(S\ll M^\eta K^2 n^{9/2}/(P^{5/2}Q)\). This removes the large pitch on the excess record, not the small effective \(\rho\) generic signed mean. A [single own digit](notes/true-rectangle-one-extra-own-digit-lock.md) forces two exact \(p^2q\) difference marks at only one \(P\) cost; a genuine general-cubic holdout proves an extra closure digit alone does not give the next other-defect digit.
* [Actual even-degree-nine integral isogeny transport](notes/even-degree-nine-controlled-division-kernel.md) gives the shared-curve sixth cut with fixed 2-division algebra or just one rational 2-torsion point, without a fixed \(j\) or coefficient height. [Diagonal contact divisor lines](notes/even-degree-nine-diagonal-contact-line-cut.md) close the **entire** \(z\)-parallel line case when \(D_V\) has hyperplane class, via either this kernel or the exact fixed Mordell score-class code. The \(s\)-parallel case is cyclic, and arbitrary noncollinear contacts are not assumed away.
* Exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-general-columns-effective-pitches-and-diagonal-contact-lines).

## Latest checkpoint: nonflat contacts and native rectangle reductions

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [True nonzero diagonal defect](notes/true-rectangle-nonzero-diagonal-defect-window.md) has an absolute \(O(M^\eta n^2)\) actual rectangle count at every fixed nonzero value, even the full physical height. This cuts a power-width neighborhood of each diagonal resonance at the genuine depth-one fourth benchmark and works also for prescribed varying center-remainder channels (e.g. an integral polynomial of the true diagonal sum, even at height \(M^2\)). Both actual matching primes share an exact first-digit relation with the real moving closure. The independent four-distinct signed mean is not bounded, and the arbitrary joint digit menu is not counted for free.
* [Two-column genuine sextic](notes/pinned-two-column-sextic-width-cut.md) gives a real determinant-width saving once both actual starts are supplied, with a rigorous quadratic shear on short long-column windows. The entire pure-cube reducible column-polynomial sector is removed at the original depth-two benchmark, by a genuine binary cube difference and square-part norm. The weighted multi-column extraction and true-start dispersion have only their stated high-codegree hypotheses.
* [Canonical noncube quotient and nonflat contacts](notes/even-degree-nine-noncube-quotient-and-cyclic-shapes.md): the true \(s=0\) cubic field gives the complete rational \((3,4)\) quotient formula. A cyclic sector has a genus-two twist of rational shape parameters at each fixed score, and a genuinely moving immersive contact label over the algebraic closure. The derivative of its complementary general \(D_V-H\) class is precisely the top coefficient of \(W^{-1}\bmod V\) times the log contraction. When that coefficient is nonzero, bounded-height rational chart count per score is subpower by the controlled diagonal Jacobian; this is a count of charts, not a per-chart integer-point bound.
* [Low-height complete regular square-contact cut](notes/even-degree-nine-low-height-cross-profile-cut.md) counts the full shared true even-\(t\) degree-nine window (including opposite profiles and source-attached bad primes), with freely varying low normalized coefficient heights. It uses actual rational projective height separation and a uniformly good simple Hensel identity, not a guessed global denominator. No such height or common curve is forced by a generic collision.
* Exact focused checks passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-nonflat-contacts-and-native-rectangle-reductions).

## Latest checkpoint: calibrated affine branches and integer degree-nine profiles

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Calibrated affine branch velocities](notes/elliptic-affine-branch-velocity-and-nonpencil.md) give the absolute geometric first-triple cut even at some immersed multiple points: if the affine span of at most three invariantly calibrated preimage velocities at one actual point contains zero, their common log contraction value is zero. This includes parallel unequal self-tangent speeds and noncollinear calibrated triple points, but **not** an ordinary transverse node. In the even-\(t\) degree-nine quotient it removes all repeated factors of the true square part and any factor common to the true squarefree part. For a varying globally immersive one-parameter family, genuine affine evaluation is étale; if \(C^2>m\), comparison of distinct contact labels at infinity proves that the generic affine point lies on more than one image curve of the family, so it is not an affine pencil.
* [Even degree-nine true quotient profiles](notes/even-degree-nine-integral-parameter-square-contact.md) canonically normalize the rational \((3,4)\) quotient and clear the actual parameter denominator once per curve. The same archimedean interval and \(p\)-adic disc family have relative integer width \(O(M^{1/3})\), irrespective of the leading denominator. Good \(q\) outside a finite set attached by a true pair of difference-polynomial resultants forces \(q^2\) in the genuine parameter difference. Thus the same-profile regular good-prime sector has no distinct mate for \(q^2\gg M^{1/3}\) by a power. Opposite intervals/discs, the attached bad primes, and nontrivial shears remain open.
* Both exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-calibrated-affine-branches-and-integer-quotient-profiles). Neither result implies a generic curve selection or resolves the genuinely signed depth-one mean.

## Latest checkpoint: absolute ramified elliptic record cut and the natural contact label

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Ramified one-place elliptic record cut](notes/ramified-one-place-elliptic-global-cut.md): at a fixed smooth cubic score the genuine single boundary contact is locally constant, by the fixed pushed divisor class on the smooth cubic surface and finite multiplication fibres on its elliptic boundary. Nonimmersion at a finite point makes the pulled log contraction vanish there; nonimmersion at the sole pole forces both transverse variations to vanish to the requisite orders and gives a zero there. In either case the holomorphic elliptic one-form is identically zero, and the **whole** evaluation family has dimension at most one at a fixed score. Across all scores it lies in a bounded-degree surface of actual signed triples, giving \(O(M^\eta n^3)\) at six roots and \(O(M^\eta n^5)\) at eight roots, without a shared target curve, a fixed \(j\), or \(q^2\). The argument works for arbitrary fixed integral cubics after depression.
* In particular the **entire** true degree-nine small-centroid pole pattern \((s,z,t)=(3,7,9)\) is now harmless, even the noncyclic part, since \((z/t,s/t,1/t)\) vanish with orders \((2,6,9)\). The immersed \((6,8,9)\) infinity chart and immersive nodal branches are not cut by ramification. For an immersive pole a natural single contact label \(\lambda=u_0/v_0^m\) controls the contraction at the pole. Any supplied bounded-degree algebraic relation \(F(L,\lambda)=0\) gives the same global record cut without supplying individual curves; in the degree-nine \((6,8,9)\) flex chart \(\lambda=64/(27A_t)\) for the true \(t^2\)-coefficient. No such relation is inferred in the unrestricted branch.
* The [local exact regression](experiments/ramified_log_contraction_checks.py) passed, including a deformation that leaves the ramified stratum and therefore cannot be charged by this proof. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-ramified-elliptic-record-cut-and-contact-label). The generic nonzero ordinary-defect mean and immersive independent configurations remain open.

## Latest checkpoint: degree-nine pole patterns and nonsplit true length cycles

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [True degree-nine one-place pure elliptic charts](notes/one-place-elliptic-degree-nine-poles-and-cyclic-cut.md) have precisely the pole patterns \((s,z,t)=(3,7,9)\) or \((6,8,9)\). The first forces \(t=T_3(s)+bz\), and **every rational chart of this pattern with geometrically cyclic centroid projection is impossible**. For \(b=0\) an exact triple-contact jet produces an octic with no root modulo 13; for \(b\ne0\) the true trace/norm identity gives a rational quadratic factor of a pure cubic, followed by an impossible lone degree-four term in both branches. In the second pattern the actual even-\(t\) subcase is a double cover of a rational \((3,4)\) plane parameterization, with a genuine degree-nine polynomial and squarefree part of degree three. The sheared and generic noncyclic cases are not covered; the completed degree-six cut is unchanged.
* [Nonsplit high-codegree witness and column fields](notes/nonsplit-pinned-c4-and-fixed-column-fields.md): an exact \(p=5,q=103\) true \(C_4\) has 18 distinct positive roots, all four length-ratio squareclasses different, and nonzero cubic rectangle defect, with real native row separations and the three genuine \(q^2\) contacts at each edge. Its height is large, so it is a finite obstruction to a formal split/balance implication, not a critical-scale counterexample. A fixed column supplies two precise quadratic character restrictions on actual length prime divisors and actual norm parity. One exact signed column-field class has divisor-small fibre; short supplied menus at actual \(z\)-anchors meet the six-root budget. Polynomially many true neighbours force logarithmic field rank, but no uniform distribution for their large conductors is inferred.
* Two new exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-degree-nine-pole-patterns-and-genuine-nonsplit-length-graphs). The generic signed depth-one mean and the remaining weighted depth-two branch stay open.

## Latest checkpoint: Faltings closes the nonzero-b degree-six elliptic branch

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Fixed high-genus shape curve](notes/singular-sextic-shape-faltings-cut.md): every actual rational singular one-place degree-six \(b\ne0\) pure-cube chart has two normalized shape parameters on one fixed absolutely irreducible degree-22 plane curve. Its degree-ten projection has 32 distinct simple finite branch points by an exact discriminant certificate, giving geometric genus at least seven. Faltings then forces a fixed finite menu of original score cubeclasses, and the binary cubic norm gives the **absolute \(M^\eta n^3\) sixth count**, without a \(q^2\) condition, fixed \(j\), or fixed 2-division field. The menu is ineffective; no claim to have enumerated it is made.
* [Exact trace and norm form](notes/singular-sextic-trace-norm-and-cubeclass.md) gives the short elimination, forbids the rational zero centroid shift by discriminant \(33\), and directly reads the actual score class. For nonzero \(b\) the centroid cover is not geometrically cyclic; its elliptic modulus is not inferred. The exact real algebraic holdout (not defined over \(\mathbb Q\)) distinguishes this from a blanket nonexistence assertion.
* Combined with the [quadratic-jet theorem](notes/singular-elliptic-jet-global-square-contact-count.md), this closes the **whole shared singular degree-six pure elliptic branch** for actual regular square contacts. It does not force arbitrary triples to share any geometry, control the degree-nine singular case, or close generic depth one/depth two. Both exact algebra regressions passed, including the finite-field absolute-irreducibility and characteristic-zero ramification computation. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-fixed-high-genus-shape-curve-closes-nonzero-b-sextics).

## Latest checkpoint: complete shared quadratic-jet square-contact cut and canonical elliptic normalization

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Global quadratic-jet count](notes/singular-elliptic-jet-global-square-contact-count.md) closes the **entire shared pure singular \(b=0\) degree-six elliptic chart with regular actual square contacts**, even across different local branch profiles and all positive \(\beta\). The exact good-prime pitch \(R^3V\) for \(g_*=R^6V\) saves \(\sqrt V\); after the true chart-count square this pays the enumeration of \(V\). Dyadically summing the surviving jets by slope, and attaching genuine labels only after both actual points, gives an ambient \(M^{7/5+\eta}\) outside the bounded exceptional jet primes at \(Q\gg M^{1/4}\), or \(M^{37/25+\eta}\) even at \(Q\gg M^{1/5}\). The exceptional \(q\)'s are divisor-attached from an actual chart and cost \(O(1)\) real mates per source. No arbitrary common curve is forced.
* [Canonical degree-six elliptic normalization](notes/singular-elliptic-sextic-canonical-normalization.md) derives a rational Weierstrass model directly from true pole orders \(2,3,5\). Its chosen coordinate is unique, and a monic polynomial over the actual \(s\)-lattice makes the normalized rational points **integral after one fixed scaling**, without a guessed rational denominator. This supplies an absolute shared-chart sixth bound for controlled 2-division algebras, including rational 2-isogenies with arbitrary \(j\), and a \(|\operatorname{Disc}K|^{0.112}\) field loss otherwise. For real \(b\ne0\), the canonical hyperplane \(\ell+b=0\) is impossible by a checked positive sum of squares. The generic \(b\ne0\) coefficient surface and moving kernel field remain open.
* Two new exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-full-shared-quadratic-jet-count-and-canonical-normalization). The unselected nonresonant signed depth-one mean and generic nonshared/common-field-uncontrolled depth-two count remain open.

## Latest checkpoint: real elliptic jet curvature, denominator profiles, and true codegrees

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Real elliptic jet curvature](notes/singular-elliptic-jet-curvature-and-denominator-branches.md) treats **all** bad common numerator primes by their overlap with the genuine quadratic coefficient. The full real \(s\)-diameter divided by its arithmetic pitch is \(\ll \min\{\sqrt{M d_H}/d_R^2,M/d_H^{13/2}\}\ll M^{15/28}\). This removes the **whole shared singular rational \(b=0\) degree-six** branch of real regular square contacts at \(Q=n^{1/2+\beta}\), \(\beta>1/28\), with no large score or support restriction. At **every** fixed \(\beta>0\), all pairs in the same genuine denominator profile cost just \(M^\eta n^3\): integrality gives the extra factor \(d_H/O(1)\) in their common pitch by simple-root lifting, including exact \(2,3,5\) cases. Distinct denominator profiles at small \(\beta\) are not automatically in one class.
* [True clone codegree dichotomy](notes/pinned-length-codegree-dichotomy-and-split-c4.md) replaces the local-degree hash modulus by the real dyadic dictionary codegree \(L_I\), retaining \(M^{-\eta}d_I^{2m}/L_I^s\) actual cycles. A high codegree instead forces \(M^{-\eta}E_I d_I L_I\) genuine four-cycles with a two-turn upper. The real 18-distinct-root \(p=5,q=103\) fixture has both row/derivative separations but nonzero rectangle score defect; no automatic physical balancing, asymptotic size, or high-codegree obstruction is inferred. Its **entire** split length squareclass sector, and any genuinely short supplied squareclass menu after the real \(z\)-pair, is removable below the original six-root threshold before extracting the remaining graph.
* Two focused exact regressions passed, plus the prerequisite good-prime and hash checks. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-real-elliptic-curvature-denominator-branches-and-genuine-codegrees). The unselected nonresonant signed depth-one mean and high clustered degree outside a short length-squareclass list remain open.

## Latest checkpoint: compressed true cycles, general-cubic length graphs, and elliptic square-contact pitch

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Clone-path voltage compression](notes/clone-path-dictionary-voltage-compression.md#5-shorter-parameters-by-averaging-hashes-after-ordinary-cycle-extraction) gives a true modular cycle family with \(s\) nonadjacent missing turns and **no ambient height or grade penalty**. In the unlifted-first variant, conditional rank-\(s\) balancing has exact probability \(\ell^{-s}\) at \(\ell\asymp_m d_I\), and every competing path has a genuinely fresh edge even conditioned on balance. The fixed dictionaries then decode all missing turns via exact Vandermonde equations. De-duplicating the matching restores \(d_I^{2m-s}\), for any \(s\le\lfloor(m-1)/2\rfloor\), and retaining true \(p,q,i,j\) rows gives upper \(M^\eta J_{p,q,i,j}^{m-s}\) there. The clustered turn count remains unbounded at small generic excess; no physical moment equation is claimed for these hashes.
* [General-cubic pinned length graphs](notes/general-cubic-pinned-length-graph-norm-cut.md) remove the **whole** homogeneous center sector at original \(M^\eta n^2\) cost for every fixed cubic, even when its normalized linear term is nonzero. The remaining true graph and ratio cuts carry over. Any supplied exact coupled-center norm label or its centered \(q^6\)-pitch variant yields a divisor-size actual edge fibre after an ordered \(z\)-pair. For \(k\ne0\) and \(q\nmid4k\), the norm residue modulo \(q^4\) determines the actual ordinary length difference and selects one matching. The genuine six-distinct regular example verifies that the deleted zero-norm case is not vacuous.
* [Singular elliptic jet square contact](notes/singular-elliptic-jet-square-contact-pitch.md) forces an exact valuation staircase at good common numerator primes, improving the real one-dimensional pitch to \(B\gg |L|^{1/6}/\sqrt{g/G_*}\). Matched actual \(q^2\)-roots multiply the pitch even when \(q\mid HJ\) (bounded simple-root branches); regularity already forbids \(q\mid G_*\). Thus all shared one-place rational singular \(b=0\) genus-one jets with \(|L|\ge M^{3-\epsilon}\) and \(g/G_*\le M^\tau\), \(\epsilon/6+\tau/2<\beta\), contribute at most \(M^\eta n^3\) in the actual depth-two sector. This cut allows freely varying short Weierstrass squareclasses. It does not assert shared images on generic sextuples or close small-score or bad-common-support jets.
* [True rectangle scalar codes](notes/true-rectangle-scalar-code-pivots.md) reconstruct the moving closure and all actual roots after the other two chords from one integer code, always chosen nonzero by the actual common root sign. The centered side labels lie on the full \(p q^3\) or \(p^3 q\) pitch; a nonresonant cubic forecast is divisor-thin, with a separate target-scale \(q\)-unit parabolic subcase. These are genuine exact cuts for supplied lists, not proof of a short generic menu or a replacement for the signed joint-minor mean.
* Four exact regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-clone-hashes-general-cubic-graphs-and-elliptic-square-contact). The generic nonresonant depth-one mean and the true clustered ordinary-turn branch remain open.

## Latest checkpoint: true rectangle resonances, varying-j integral transport, and signed divisors

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [True four-root rectangular discriminants](notes/true-rectangle-discriminant-pivots.md) give four exact projection cuts. The entire own-lane homogeneous center resonance has absolute \(M^\eta n^2\) tuple count. The two actual diagonal resonances now cost \(M^\eta n^{5/2}\) with **no small gcd assumption**: the true effective square pitch uses a divisor \(\rho\) with \(\rho^2\mid B\), so the anchored actual pair itself is in one square-modulus class before its mate is counted. All resonances are negligible at the marked fourth scale under \(3a+3\beta<2\delta\) with margin. The nonzero discriminant side is divisor-thin for each supplied actual pivot pair, not for all pivot possibilities.
* [Two actual matchings at depth one](notes/paired-score-same-sign-length-ratio-fourth-cut.md#5-a-lower-gcd-cutoff-for-the-alternate-own-p-pairing) cut the high gcd in the **alternate** true \(p\)-chords at \(CM/Q\): their primitive lengths must coincide modulo \(q\) and lie in a shorter physical range, so the original true \(q\)-lengths coincide and the nonzero pinned score factors. The broader signed ratio count and off-diagonal finite holdout preserve both genuine matchings. This is an exact subcount and a signed minor cut, not a bound for a raw pointwise alias magnitude.
* [Varying-\(j\) integral elliptic charts](notes/varying-j-integral-secant-models.md) use a polynomial discriminant map of the genuine five-anchor quartic, preserving **true integrality** after fixed denominator scaling. The Helfgott–Venkatesh bound gives an absolute divisor-size completion for rational 2-isogenies or a fixed 2-division algebra even while \(j\) varies, and a \(D_K^{0.112}\) field-discriminant loss otherwise. The actual eight-distinct fixture has \(R=40\), \(R'=-200\) and lies on two smooth true charts with different \(j\). This supplies a new variable-modulus geometry, not a forced selector.
* [Multi-hole completion](notes/two-missing-turns-from-both-column-moments.md#3-a-stronger-pitch-bound-by-choosing-one-true-a-length) uses actual \(p q^2\) length slots and a nonzero coupled norm at the original pinned shift to replace the prior \(n/P\) factor by \(1+M/(P Q^2)\). One can recover \(s\) nonadjacent missing turns from their first \(s-1\) real lengths and both B moments. [Disjoint signed scalar divisor deletion](notes/affine-record-disjoint-signed-score-divisors.md) works at the original odd affine-record measure by reflecting true roots, even when both marked scores are same-sign sums and no opposite pair shares that prime. No automatic transfer to a smaller locked measure is asserted.
* [Colour-selective true voltage cycles](notes/colour-selective-voltage-two-hole-recovery.md) replace the unused A-square balance by two separate B-square balances for alternating A colours, with the **same voltage size**. Independent B matchings restore the complete true projected cycle exponent after averaging; repeated actual lengths and scores are removed. The two omitted nonadjacent turns of different colours now have **no free height choice**, including an exact donor for the zero-norm case, and upper \(M^\eta\sum_q J_q^{m-2}\). This is a changed true family, not an implication of the earlier voltage.
* Four focused [exact regressions](experiments/) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-true-rectangle-resonances-varying-j-integral-transport-and-signed-divisors). The generic nonresonant depth-one mean and the high ordinary-energy depth-two sector remain open.

## Latest checkpoint: both-column turn recovery and true off-diagonal quartic cuts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Both-column moment completion](notes/two-missing-turns-from-both-column-moments.md) recovers two nonadjacent missing A-turns in a true three-moment length cycle from the genuine B-column square and cubic balances. Cyclic distinct lengths force a choice of holes with nonzero total boundary weight. Four real mate centers then reduce to a nonresonant polynomial-size binary norm, with its bounded zero-norm branches paid separately. This improves the actual cycle upper to \(M^\eta (n/P)\sum_q J_q^{k-2}\), still insufficient at generic small scalar excess.
* [True \(R\ne R'\) marked fourth-bank cuts](notes/paired-score-same-sign-length-ratio-fourth-cut.md): after two exact actual chord scores are exposed, a supplied length-ratio menu or a genuinely high ordinary length gcd in the remaining same-sign pair gives a sharp definite norm completion. The high-gcd sector is removed as a positive exact subcount; the all-native tuple version also has a small **signed** joint-minor contribution by the exact mask Fourier test, not a pointwise absolute bound on independent aliases. The growing-prime depth-one off-diagonal fixture retains two unit \(p\)-rows and distinct \(q\) derivatives, and makes no bulk claim. Independent pinned nonzero differences handle opposite same-length cases and the stated valuation cut.
* [Original five-anchor elliptic weighted quartics](notes/five-anchor-weighted-quartic-elliptic-cuts.md): all genuine singular rational quartics in the resonant chart (including perfectly square discriminants) are absolutely divisor-thin, as are smooth quartic charts with the verified fixed-\(j\) arithmetic input. This is at the original \(M^\eta n^5\) marked target, and applies to off-diagonals and fixed general cubics. The genuine smooth varying-\(j\) frontier and selection of a short forecast list remain open.
* Two [exact regressions](experiments/) and [Lean identities](GoldbachResearch/TripleSecantAlgebra.lean) (2780 build jobs) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-both-column-turn-recovery-and-off-diagonal-quartic-cuts).

## Latest checkpoint: pinned ordinary energy, true voltage cycles, and virtual Newton slopes

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Actual pinned stationary rectangles](notes/pinned-stationary-length-and-ordinary-energy.md) now fix both genuine \(z\) roots and one exact length before choosing distinct levels, with the same one-level capacity. Encoding the second column by a nonzero integer factorization forces \(E_{\rm ord}^*\gg M^{-\eta}T^2/(n^4 P^2 M^2)=n^{2+2\delta-2a-o(1)}\) at critical height, improving the prior necessary ordinary-energy threshold. This prunes a strictly larger near-Sidon input class; no bound for arbitrary high ordinary energy is claimed. Locking the true ordinary defect instead yields an eight-root joint degree \(1+3\) output after the real anchors cancel.
* [True voltage-balanced length cycles](notes/pinned-length-graph-true-voltage-cycles.md): after fixing a nonzero actual \(z\)-shift, regular \(q\), and real \(p,i\), each exact pair of lengths has only divisor-many centers. The dense graphs lift to give genuine cycles with distinct underlying lengths and exact alternating moments of degrees \(1,2,3\) balancing separately in both columns. The one-sided turn code reconstructs all omitted chords and true prime labels without a band cost. The explicit projected lower includes the full voltage-translation divisor; its current comparison with the true joint turn moments is insufficient at small excess.
* [Pure forecasts through the whole virtual cubic](notes/pure-secant-virtual-cubic-newton-slopes.md): after three actual anchors, a cleared cubic-field Newton polygon controls the entire nonzero score class even when the forecast vanishes at every virtual zero. A simple derivative gives \(v(m_\theta(r))=v(G(v))\) on the exact positive-cofactor branch. The slope condition forces every good score prime to have cube exponent, so in particular \(K^3=\lambda m_\theta(r)\) is an absolute sixth-scale selector without a gcd hypothesis. The excluded slopes are not claimed to fail asymptotically.
* [Genuine singular degree-six elliptic images](notes/singular-one-place-elliptic-degree-six.md): rational classes at noncube pure scores are integral multiples of the true hyperplane, so the first unresolved rational singular class has degree six. In the true \(b=0\) chart its rational jet is divisor-thin at fixed score, fixes the entire curve, and imposes an explicit actual CRT pitch. A real signed distinct-root point shows this case exists. In the \(b\ne0\) chart no finite point has multiplicity at least three, but the remaining finite double-point configurations are not classified.
* Two exact [regressions](experiments/) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-pinned-energy-voltage-length-cycles-and-virtual-newton-slopes). No conclusion about unrestricted off-diagonal, generic moving \(j\) sixth geometry, or the independent joint-minor signed fourth mean is inferred.

## Latest checkpoint: one-place elliptic images, fixed-j twists, and exact stationary rectangles

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [One-place elliptic triple curves](notes/one-place-elliptic-triple-incidence.md): the relative logarithmic contraction bounds image-curve dimension by one per exact smooth score even with **moving elliptic modulus**. Off a bounded-degree actual exceptional triple locus one true triple therefore selects a bounded list, with no curve or height supplied. The **entire** pure normalized common one-place genus-one eighth branch is negligible, even for singular images and every \(j\): a noncube homothety between two rational curves would induce an order-three automorphism of the normalization with two forbidden affine fixed points, so the score cubeclass cut pays that case. Nonrational targets have bounded intersections with a distinct conjugate. This does not force shared geometry or give a full same-score sixth upper.
* [Fixed-j rational point count](notes/fixed-j-rational-points-and-pure-secant-forecasts.md): a fixed 2-division/Kummer field, logarithmic minimal height in the true twist, and lattice packing give a subpower count on all polynomial-height quadratic twists and at \(j=1728\) on quartic twists. For \(j=0\), the short coefficient squareclass must remain in a fixed list. This absorbs those arbitrary true pure secant graph charts and provides a height-free sixth cut for those geometric one-place curves. Pure **smooth** genus-one images of unrestricted \(j\) are also cut at sixth scale by the coplanar orbits of the true 27 lines and Hodge index, reducing noncube-score rational curves to the explicitly counted degree-three flex planes.
* [Pure genuine hyperbolas and higher-degree selectors](notes/pure-secant-conic-hyperbolas-and-higher-degree.md): a ratio supported on known primes eliminates the true large gcd for \(a(r)K+b(r)\), with \(a\) linear and \(b\) at most linear; the leading-power argument also handles \(K^d\) forecasts with low-degree restriction at \(K=0\). [Quadratic graph pole charts](notes/pure-secant-quadratic-graph-pole-charts.md) instead retain both genuine denominator supports and distinguish the singular proper quartic (now divisor-thin by a binary norm) from a possible singular cubic with one pole. Two real six-root holdouts verify the extra-prime alternatives, not a lower bound on conic mass.
* [True different-score stationary rectangles](notes/stationary-level-rectangles-with-a-new-square-contact.md) are forced at the original extracted sixth scale when \(3a+4\beta<\delta\), retain both true \(p\)-rows, and add at least one new nonzero \(pq^2\) gap in a fully refined column. [Full-cell short lines and the coarse carry](notes/stationary-integral-grid-lines-and-carry.md) give the true lattice line upper, delete very short derivative directions by an aggregate actual count, and isolate an exact ordinary carry that prevents complete \(q^2\) promotion. A twelve-distinct actual integer rectangle preserves original depth and derivatives while both coarse-column new gaps have depth one; it is not a critical-height mean obstruction.
* Three focused [exact regressions](experiments/) and [Lean identities](GoldbachResearch/TripleSecantAlgebra.lean) passed (2780 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-one-place-elliptic-images-twist-heights-and-stationary-carries).

## Latest checkpoint: all cofactor conic projections, native gcd removal, and jointly minor aliases

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Any supplied true secant conic](notes/adaptive-secant-plane-conics-and-critical-gcd.md), or [a conic in any two actual cofactors](notes/actual-cofactor-projection-conics.md), now yields \(M^\eta(1+JV_0)n^3\) at the absolute sixth scale after three actual roots, for \(J\) supplied conics and last real derivative gcd at most \(V_0\). A cubic-field specialization gives a fixed nonzero divisor eliminant for the entire quotient; infinity orders on the true fixed-gap score curve forbid conic saturation, including the initially resonant moving pair. [Original mixed pre-deletion](notes/cross-contact-critical-gcd-and-conic-valuations.md) removes a large gcd on either genuine native in-block contact *before* Cauchy, while preserving the smaller extracted six-root lower. It does not transfer to the distinct cross-block contact. A separate top-tail cut works on that contact, but leaves a genuine intermediate range for a general cubic.
* [Pure-cube leading-square removal](notes/pure-secant-conics-cubic-score-class-closure.md) eliminates the entire critical-gcd assumption for leading \(K^2\) conics and affine lines, even in the cross-block position, by proving that the exact anchored score cubic is a cube outside a fixed prime support. The same proof now handles the projections \((K_1,K_3)\) and \((K_2,K_3)\) with pure leading last square. The two local alternatives for genuinely quadratic \(K\)-linear forecasts are explicit; they are not force-fit to the cubeclass argument. [Exact equality of any two true cofactors](notes/equal-secants-cofactors-absolute-sixth-cut.md) implies equality of all three and is unconditionally negligible for the fixed original cubic. A sufficiently tight relative near-cluster also has an explicit small absolute cut at real long positive heights.
* [Jointly classical-minor aliases](notes/jointly-minor-true-four-aliases.md): the signed four-distinct term retains its mass after excluding the union where **any** \(q\) alias enters a classical reduced arc. The union is disjoint after the exact overlap classification at denominator multiples of \(q\); its nonzero Fourier coefficients are small by Ramanujan sums. The signed mask average can be imposed on one common translate per good original independent auxiliary prime, not on every translate. [Actual \(q\)-trimmed transfer](notes/large-q-trimmed-distinct-alias-finite-transfer.md) preserves the true occupancy cutoff throughout and the earlier repeated-index collision bound, with no hidden heavy-\(q\) loss. The distinct signed mean, not individual grid samples, is still required.
* Four focused exact regressions and [Lean secant algebra](GoldbachResearch/TripleSecantAlgebra.lean) pass (2780 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-cofactor-conic-projections-native-critical-gcd-and-jointly-minor-aliases).

## Latest checkpoint: adaptive absolute secants, actual stationary derivative rank, and distinct aliases

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Adaptive exact secant cuts](notes/adaptive-exact-secants-and-absolute-sixth-cut.md): after any actual paired chord and one other true source root, either the third-point ratio \(r\) or a separate true cofactor ratio \(K\) can be supplied from an arbitrary \(J\)-menu, at \(O(M^\eta(1+J)n^3)\) absolute six-root cost. One simultaneous exceptional-anchor set pays all rational \(r\), by the irreducibility of a fixed true binary difference cubic and its monic rational-root exception. Two integer divisibilities give a fixed eliminant. This bypasses the \(q\)-sum in the stated bounded, deeply matched third-point sector; no automatic short menu is claimed. A genuine six-distinct signed \(r=2\) and \(K=405/1807\) regression and new Lean elimination pass.
* [Stationary exact score and derivative rank](notes/stationary-score-triangle-derivative-rank.md): the deep hexagons are pairs of true stationary triples under one exact score and real \(p,q\) labels. Two with the same derivative cost \(M^\eta n^3\) globally, so surviving excess forces power-many actual derivative directions in the same bin, and genuine disjoint rooted cliques. Two linked real stars determine original anchors from two exact scores, but their aggregate linked upper is missing. [Finite repeated-hub obstruction](notes/stationary-star-nontruthful-third-secants.md): both original six-tuples and their real difference can stay fully derivative-separated and at exact \(q^2\) depth while their true third secant parameters are all \(q\)-units. This refutes a formal implication, not a bulk critical-height assertion.
* [True private complement conductors](notes/native-mate-private-triple-conductors.md): an interval of bulk survives outside the whole real incident mate's conductor and the native axes. At an active incident prime, the exact other signed cube gives a known divisor after exposing only that mate, replacing an unknown prime enumeration. At least two corners are natively blind; three large coprime factors can be assigned, not all four fully private. [Moving-corner symbol independence](notes/moving-corner-cubic-symbol-ramification.md) is a ramified function-field statement for the true four-cube score, not statistical independence of actual local characters.
* [Exactly four distinct score aliases](notes/large-q-four-distinct-score-alias-reduction.md) are now the unbounded fourth-bank term at the stated original-record margins: all alias-index collision partitions are paid by true Fourier/divisor budgets on \(q\)-independent parent pools. A real fixed-prime chirp makes all \(q\) translated score aliases large on a minor-complement sample, so universally sparse pointwise alias crowd is false, with no continuous moment lower claimed. [Mixed-sign shifted examples](notes/large-q-mixed-sign-auxiliary-minor-obstruction.md) and [power-many exceptional auxiliary grids](notes/large-q-polynomially-many-auxiliary-exceptions.md) respect actual long, distinct, depth-one contacts and can share one fixed actual sparse support and fixed weights; they are not a many-grid averaged or exact zero-score counterexample.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-adaptive-secants-stationary-derivative-rank-and-distinct-aliases). Neither the generic exact stationary-bin sum nor the unrestricted four-distinct-alias signed term has been bounded.

## Latest checkpoint: classical-minor phase transport, actual Brauer conductors, and deep secants

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Real phase transfer for the depth-one hexagons](notes/large-q-hexagon-off-native-grid-transfer.md): the exact signed lower, native masks including their whole widths, and a joint bank-amplitude cutoff transport to every real translate of most truly independent large-prime grids. On the continuous torus, genuinely disjoint reduced rational arcs through denominator \(n^{3-\rho}\) absorb only a negligible **signed** part, by testing the exact indicator's Ramanujan coefficients. There is a separate absolute arc bound at smaller denominators even with independently translated grids. A true sparse input at one auxiliary prime makes large off-native samples, not an exact cubic zero-score surplus or a many-prime counterexample.
* [True fourth-energy benchmark](notes/large-q-row-bank-fourth-benchmark.md): the required weighted bank mean and its finite alias scale are explicit. Local affine height gives \(\mathcal E_4\ll M^\eta T P^{-2}(PQ)^{-\epsilon_0}\), still near a factor \(n\) short of the required cross-cell bound. A real dilation example reaches the critical fourth exponent on the actual classical-minor complement, but is not an obstruction after the full affine-record height minimization.
* [Actual signed triple Brauer reciprocity in pure cubes](notes/signed-triple-brauer-reciprocity-and-fresh-conductor.md): a complete tame formula with the nonunit charts, a finite wild matrix at \(3\), and genuine signed integer examples give the **one composite** rational relation at a fixed triple subtotal. At the true \(p,d\) square and true fully locked square, the cubeclass conductor of each chosen actual corner has large support outside any known source mask and the native primes, on the stated scales. Those native axes are mostly blind; no independent nonzero local character at every fresh prime or forced short cubeclass list follows.
* [Deep third secant lattice](notes/secant-third-point-deep-lattice.md): given actual source triple and regular \(q\), if the third intersection is also in the true \(q^2\)-lattice and its rational denominator is supplied, the actual primitive direction falls into at most two rational planes (lattice index \(q^6\)). A fixed source eliminant plus a binary norm or the direct rational flex congruence gives only divisor-many true targets per \(q\) and that denominator. The already genuine depth-two fixtures have unit third secant parameter instead; the new stronger condition is not forced, and no all-\(q\) summation is inferred.
* Two exact arithmetic regressions and the new [Lean secant algebra](GoldbachResearch/TripleSecantAlgebra.lean) (2780 build jobs) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-classical-minor-phase-transport-brauer-conductors-and-deep-secants).

## Latest checkpoint: finite two-place incidence and height-free true rational curves

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Height-free uniform multi-pole bound](notes/height-free-multipole-rational-curve-count.md): any given fixed-degree geometric rational curve with at least two infinity places has only \(O(M^\eta)\) bounded actual integer points. A sufficiently large set of such points reconstructs a unique Möbius-normalized rational map via a bounded polynomial system, with a basepoint-free resultant. Polynomial-height coefficients follow by bounded elimination and rational roots; the earlier two-chart norm then applies. No coefficient-height assumption on the curve, genus-one uniformity, or bound for an arbitrary union is used.
* [Finite actual two-place incidence](notes/two-place-triple-incidence-exceptional-locus.md): away from a bounded-degree exceptional locus of real signed triples, a full true triple selects only \(O_D(1)\) of the geometric rational two-place curves on its exact score surface, without a supplied list. The log contraction bounds the derivative of the map to the image's degree-\(D\) ideal slice, not just the raw parameter family. Exceptional triples cost \(O_D(n^2)\) and receive a separate sharp binary completion. This gives \(M^\eta n^3\) for actual equal-score six-root pairs lying on the same two-place curve. In pure cubes it also gives \(M^\eta n^5\) for eight-root pairs sharing such a normalized triple shape at possibly unequal triple scores.
* [Cubic twist and the three-place obstruction](notes/two-place-cubic-twist-obstruction.md): after split boundary deletion, any \(\mathbb Q\)-defined two-place curve has two conjugate equal pole orders. These cannot support the order-three scaling symmetry, so two surviving \(\mathbb Q\)-defined curves of the same normalized pure-cubic shape require a rational-cube ratio of their actual scores. An explicit geometric unequal-pole example shows why equality matters. With **three** places, a generic geometric point pair is already on a nodal rational tangent-plane section; that condition cannot supply a finite source list without more arithmetic input.
* [Exact two-pole/Pell regression](experiments/two_place_pole_and_pell_checks.py) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-two-place-incidence-and-height-free-multi-pole-bounds). None of these results forces a shared curve in unrestricted collisions.

## Latest checkpoint: global deletion of short rational boundary curves and one-class exact codes

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Absolute geometric deletion for *all* one-place triples](notes/one-place-triple-surface-record-cut.md): on a smooth actual cubic-score surface the log two-form cannot have a nonzero contraction along a rational curve with one point over infinity. This bounds the dimension of the varying-score locus by two and gives a polynomial of degree \(C^D\) vanishing on every such true triple. Exposing this triple **first**, followed by three freely chosen actual roots and one binary divisor completion, pays the entire \(M^\eta n^5\) cost without a supplied list, including moving cubic coefficients and degrees \(D\le c\eta\log M\). [Fixed boundary images](notes/fixed-boundary-rational-triple-curve-cut.md) extend it to rational curves with all but at most one distinct boundary image in a fixed finite set, including the entire split-rational-pole stratum. The extra residues cancel on the normalization, not in an artificial integer candidate set.
* [Pure-cube twist refinement](notes/bounded-degree-one-place-fermat-triple-cuts.md) gives, at fixed degree, a fixed finite menu of cubeclasses of the true signed three-root score for any rational one-place image defined over \(\mathbb Q\). The transport of the geometric finite inventory cannot be fixed by a nontrivial cubic scaling, since that scaling has no affine fixed point. Nonrational images contribute only bounded rational intersections per score. [Uniform multi-pole rational forecasts](notes/five-anchor-multipole-rational-curves.md) use a two-chart denominator identity and a bounded-field norm/units count; any supplied curve with at least two true poles, including many lifts from \((H,Q)\), is divisor-thin after five anchors. The exact eight-distinct-root one-pole example with score \(-10\) has a linear anchored fibre, not a counterexample to the new global deletion.
* [One honest combined squareclass](notes/one-squareclass-codes-entire-native-block.md) recovers the entire true four-root block and label pair, up to divisor multiplicity at fixed nonzero score. One globally chosen shift retains the actual \(p,d\)-marked mass, forces exact own-prime parity and isolates the two factor classes even without long gaps or horizontal entropy. An external odd part beyond both a source mask and the true native marks is forced quantitatively. [Rational forecasts from one native gap code to the resultant](notes/rational-resultant-to-native-gap-forecasts.md) distinguish generic multi-pole divisor-size fibres from the at-most-linear exceptional forecasts at the true marked scale. The original equality does not yet produce a short relation or menu of the combined classes.
* [Reduced native lattice projection](notes/anchored-row-wide-pad-det.md#4-combining-the-resulting-curve-with-the-true-row-lattice) improves the auxiliary-curve local count when that determinant is applicable. The ordinary mass assumptions alone do not force an imbalance of the actual third-row populations; no all-row upper is claimed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-global-rational-boundary-deletion-and-one-class-full-blocks).

## Latest checkpoint: polarized affine charts, native class spread, and row-wide determinant

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Polarized five-anchor forecasts](notes/five-anchor-rational-polarized-forecasts.md): every supplied bounded-degree rational graph in the true chart \(V=a+b+2c+2e,\ W=e(a+b)-(a-b)^2+4c^2\) is negligible at the original affine record. The sole new exceptional quadratic is handled by a native triple congruence cone, a uniform modular pitch \(\sqrt{|N|/\gcd(N,\beta,L)}\), and an independent real sublevel interval of width \(O(\sqrt{|N/\alpha|})\). The intrinsic large-gcd deletion works for moving primitive cubic coefficients, including pure cubes and split prime-power cones; it is not claimed at a smaller label lock. [Polarized implicit conics](notes/five-anchor-implicit-polarized-conics.md) give an absolute divisor-thin estimate on the genuine quadratic branch, also after a rational quadratic shear.
* [Shift curvature and actual native class balancing](notes/native-resultant-shift-curvature-and-balancing.md) force a power-size spread of actual signed ratio squareclasses on almost all of the original \(p,d\)-marked squared weight, after an exact low-count proportional resonance is removed. Except for bounded forbidden shifts, the four true native primes occur at exact odd depth, regardless of a foreign horizontal pole. A global growing shift list also gives mutually coprime fresh odd factors against arbitrary **jointly** supplied whole-pair masks. These are genuine arithmetic factors, but their numerical values are not observable from only the source block.
* [Row-wide \(q\)-adic determinant](notes/anchored-row-wide-pad-det.md) forces one bounded-degree auxiliary projection curve with no common residue of the three short digits once \(x,y,a,q\) and the actual third \(q^2\) row are known. The implicit-coefficient degree filtration and the genuine \(\lambda\)-factor both contribute to determinant divisibility. The full-width condition is \((1+2\beta)K_0>(4-16\beta-5\alpha)/6\) with \(K_0=0.423169\ldots\) and own \(p\asymp n^\alpha\); without own \(p\), it needs \(\beta>0.06931\ldots\). Within that regime the local cap is \(M^\eta n^{(1-2\beta)/3}\) or the smaller available line bound. This leaves both small \(\beta\) and the arbitrary true third-row sum unresolved.
* Three focused [exact regressions](experiments/) and new [Lean identities](GoldbachResearch/AnchoredDeepRowAlgebra.lean) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-polarized-charts-native-class-spread-and-row-wide-determinant).

## Latest checkpoint: implicit conics, native rational codes, and true row line covers

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Any supplied five-anchor conic](notes/five-anchor-implicit-conic-forecasts.md) in the actual \((H,Q)\) plane now costs \(O(M^\eta n^5)\), including after an arbitrary supplied rational quadratic shear of \(Q\). In the case when the conic goes through all three virtual points of the irreducible depressed cubic, the change \(V=3(1-\lambda)(a+b)-2H\) cancels the leading terms and gives an exact rational expression for \(H\). The reduced denominator gives a fixed eliminant; no long-root or sign condition is needed. In the unsheared geometry all affine lines in the genuine labels \((V,W)\) are likewise thin. One larger weighted-quartic subclass is settled; an exact smooth genus-one fixture distinguishes the remaining general weighted quartic from a rational-graph argument.
* [One rational rank-one gap entry](notes/true-rank-one-gap-codes-at-ordered-native-lock.md) determines the whole actual four-root block at fixed nonzero cubic score up to \(M^{o(1)}\) multiplicity. The true native \(q\) survives in shifted comparisons of this code; a weighted arithmetic sieve creates many pairwise coprime exterior odd divisors on their **numerators** at the genuinely ordered \(q\)-only lock, without assuming horizontal entropy. This also bounds the cost of a supplied short exact code menu at that smaller lock, but does not force such a menu or determine the divisors from one block.
* [Third center determinant](notes/anchored-deep-third-center-determinant.md): with an actual anchor chord, actual mate and exact third chord sum fixed, a primitive two-variable cubic gives a coefficient-sensitive upper, including the true \(p\) congruence. [Native third row line cover](notes/anchored-hexagon-third-row-lattice-lines.md): without fixing any exact length or center, the actual \(p,q^2\) lattice forces a short affine line list once the true third \(q^2\)-row is fixed. Each line is divisor-thin; the exceptional root choices and the singular \(q\)-row have separate global costs. Low-minimum rows can be summed explicitly. High-minimum rows and a large true row menu are not ruled out. [Third-length curve forecasts](notes/anchored-hexagon-third-length-curve-forecasts.md) additionally handle any supplied nonconstant rational length graph and the stated nonvertical low-degree curve sector without supplying the third row; the exceptional irreducible saturation reduces to a fixed definite quadratic norm.
* [Lean](GoldbachResearch/FiveAnchorConicAlgebra.lean) and [exact symbolic regression](experiments/five_anchor_implicit_conic_checks.py) verify the elimination identities, including the genuine genus-one example. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-implicit-conics-native-codes-and-third-row-line-covers).

## Latest checkpoint: all rational defect graphs after five real anchors

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Five-anchor rational square forecasts](notes/five-anchor-rational-square-forecasts.md): after four whole source roots and one real partner root, an arbitrary bounded-degree rational \(Q=T(H)\) is uniformly thin except for one explicit cubic family, forcing the true pair sum \(a+b\) to be constant. This classification uses integrality of both an actual double-gap product and the true pair sum, not a genericity assumption. The constant branch has the Hensel upper \(M^\eta(1+M g_0^2/(a+b))\) in the true original \(x\) lattice, including singular primes. A positive weighted phase and height contraction now remove large \(g_0\) intrinsically at the original affine record. Thus a short supplied list of arbitrary rational square forecasts, including the constant branch, is negligible there.
* The [actual resultant forecast](notes/five-anchor-rational-square-forecasts.md#5-a-true-resultant-rational-forecast-after-five-anchors) likewise handles arbitrary bounded-degree rational \(R=T(H)\) on the original affine record, without equality of the two resultants. If the virtual cubic divides the forecast, the other genuine opposite-gap product divided by \(a+b\) is the supplied polynomial; large gcd forces three actual absolute \(w\)-residue matches, and small gcd restricts the true pair sum to a divisor menu. This is not a claim that generic pairs lie on short rational graphs or that the relative deletion works at a smaller \(q\)-lock.
* [Two deep actual anchors with a fixed third length](notes/anchored-deep-third-length-and-sharp-fibre.md) give an extra coefficient-height determinant saving on its explicit length-menu sector, with a further gain after a true own-row \(p\) restriction. A genuine fixed-\(p=19\) family with both roots truly fixed supplies \(\gg n\) long exact petals across many large \(q\)'s, on a single quadratic defect graph. This meets the linear scale and is neither superlinear nor a growing-\(p\) or generic curve-cover obstruction.
* The [anchor-critical projection](notes/actual-anchor-critical-quadratic-projection.md) combines the doubled \(q\)-adic contact depth with its separate true \(p\)-matching, so independently supplied projection windows may use the full pitch \(p q^\gamma\). The necessary window is still not forced. [800 exact prime-power cases and a real constant-sum example](experiments/five_anchor_rational_square_forecast_checks.py), the [two-anchor integer regression](experiments/anchored_deep_third_length_checks.py), and [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) (2774 jobs), passed. [Durable next step](checkpoints/cubic_5737_and_cycles.md#follow-on-all-rational-defect-graphs-after-five-real-anchors).

## Latest checkpoint: fixed-score curve theorem and true deep contact geometry

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Fixed-score ordinary–square curve theorem](notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md): at any exact nonzero \(d\), four genuine distinct roots whose defects \((H,Q)\) lie on **any one supplied bounded-degree curve** number \(O(M^\eta n)\), including every density and curves in \((H,R)\) or \((Q,R)\). The exposed actual root gives an eliminant with a virtual parabola; outside bounded exceptional roots a nonzero product of two true gaps divides its fixed resultant. The virtual component is exactly \(12R\), impossible at zero on distinct roots. After exposing even a fifth actual root, every quadratic forecast \(Q=G(H)\), and the stated arbitrary-resultant-degree forecasts with a low-degree resultant-zero part, still have target-scale global cost. No proof forces an arbitrary high fibre onto a short curve list.
* [True deep contacts and fixed own-chord flowers](notes/depth-two-hexagon-fixed-own-chord-flowers.md): if the common-depth-two six-root branch retains the forced weight, it creates many independent real \(q^2\) petals sharing two actual \(p\)-matched roots; their remaining four roots have one fixed nonzero score and avoid short adaptive \((H,Q)\) curve menus. [Signed triple squared and cubic completion](notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md#1-signed-triple-factorization-at-exact-labels) includes the singular value and arbitrary signs after translating. The [anchor-critical quadratic](notes/actual-anchor-critical-quadratic-projection.md) gains a stronger residue when the third contact is deeper, without asserting a narrow output window.
* [Mixed deep-cell sixth and rich incidences](notes/depth-two-hexagon-mixed-cell-incidence.md) force many actual prime-square cells and genuine high-degree overlap of the same roots. [Carry-free actual two-pitch grids](notes/deep-prime-square-intersection-carry-free-grids.md) keep almost all the edges of one true rich pair, which may be taken in a short real prime band. A true second square matching on an original six-root equality would imply an absolute \(M^\eta n^3\) bound, but the incidence and potential coordinates do not imply that matching.
* [Weighted depth-one phase ceiling](notes/large-q-weighted-phase-ceiling.md) exhibits real long, light, derivative-separated banks with coherent native rational modes (up to \(q^4\) for one true \(q\)), **not** excess exact zero scores. The [true weighted rational-arc cut](notes/large-q-true-weighted-rational-arc-cut.md) controls absolute integrals on explicit small native neighborhoods by exact Hensel spacing and a real score-difference cutoff. General remaining arcs are not bounded. [Common true-axis square codes](notes/true-moving-axis-common-square-codes.md) also show that many independent actual rational values can be unit squares at superlogarithmically many shared true primes; the values' heights and the scope are specified.
* Three new exact regressions and the [Lean ring identities](GoldbachResearch/CrossedNormResultantAlgebra.lean) passed (2774 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-fixed-score-curves-and-true-deep-contact-geometry).

## Latest checkpoint: true native value transport and arbitrary locked height menus

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Arbitrary full-anchor height menus](notes/fully-locked-arbitrary-horizontal-menus.md): in the true fully labelled bin let \(W\) be total paired weight and \(D\ll M^\eta n^4\) its exact equal-height diagonal. Cauchy gives \(\sqrt{JWD}\) for any \(J\)-element target height list dependent on the first whole true block, even without the earlier polynomial-predictor restrictions. The reverse class-fibre theorem now gives a relative cut on its conditional sector with no forward root. This is not a bound at the different \(q\)-only lock or a proof that a short list exists unconditionally.
* [Native value transport at the \(q\)-only lock](notes/locked-q-native-cross-value-transport.md) averages the genuine source row correlation over two auxiliary primes before applying Cauchy. It works without horizontal entropy and gives fresh odd moduli where a cross A/B value agrees with a real typed gap/reflection product up to a bounded shift. [Native affine endpoint transport](notes/locked-q-native-affine-endpoint-transport.md) similarly attaches true local virtual endpoints or alternate roots to translated real top roots, using a source translation from its own actual top gap divided by \(q\) and optionally a coarser quotient. Neither congruence gives an exact virtual integer root or a known selector for the modulus.
* [Translated product class fibres](notes/translated-actual-channel-product-class-fibres.md) put the A/B factors of any bounded number of different integer shifts in one quadratic field, where each nonempty product has uniformly thin fixed squareclass fibres. A genuine good pole separates all six roots and all integer translates. Truncated actual parity supports allow a growing sublogarithmic number of shifts at the locked scale. [Private ordinary pole primes](notes/actual-resultant-squares-at-private-poles.md) give separate fresh unit squares of the *actual* resultants, with no cross-virtual integral channel there and no claim of odd pole valuations.
* [Superlogarithmic class rank](notes/truncated-squareclass-span-and-superlog-rank.md) uses an injective valuation pivot projection to count low-height classes in a prior span. It gives shared raw anchors and large real local kernels for each fixed receiver collection, but not a uniform basis for all power-many true colours. An [exact common-depth-two six-root fixture](notes/actual-depth-two-hexagon-fixed-five.md) shows that depth two is possible for a large regular \(q\), with the **fixed** own prime \(p=5\); it is not a growing-\(p\) or weighted obstruction. Four exact arithmetic regressions passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-native-transport-and-arbitrary-locked-height-menus).

## Latest checkpoint: reverse endpoint class rank and actual prime-power strata

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [All eight true odd channels private in each direction](notes/high-mixed-rectangle-completely-private-odd-contacts.md) on an original high mixed rectangle, even after arbitrary separately supplied known data of the two whole blocks. The row operator controls the real \(J\)-ridge explicitly. [One actual-root conditioning](notes/root-conditioned-bidirected-odd-moduli.md) preserves enough horizontal entropy to test against either full reversed role; an incidence allocation makes sixteen actual moduli pairwise coprime, with complete privacy against the other seven raw tags in their own direction. It also handles both directions of any fixed finite graph. Full privacy against **all** raw tags in the opposite direction is not claimed.
* [Reverse endpoint class rank](notes/reverse-actual-endpoint-class-rank.md): the two channels of each of four supplied real roots become disjoint valuation directions of polynomials in the unknown true horizontal value. A primitive sum of \(r\) independent square roots has high plane degree; the uniform integral-point bound gives \(M^{2^{-r}+\eta}\) heights, or \(M^{2^{-r-1}+\eta}\) with an odd denominator pole. Along with one forward fixed-height norm this gives a weighted two-sided prune on its explicit small-class sector. A real linear shift supplied by the locked bottom sum removes the determinant loss on another conditional sector. Neither is an upper on unrestricted locked pairs.
* [True large-\(q\) prime powers](notes/large-q-hexagon-prime-power-depth.md): two depth-three contacts force three, and the complete depth-three sector is unconditionally negligible at the true six-root scale. Common depth two would force ordinary additive energy \(\gg M^{-\eta}T/(nMP)\) and highly popular true ordinary gaps. A checked exact example has all strides at depth one with distinct unit derivatives and both total ordinary/squared defects only depth one. Thus no uniform extra ordinary Hensel digit follows. Three exact arithmetic regressions and [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) passed (2774 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-reverse-endpoint-class-rank-and-actual-prime-power-strata).

## Latest checkpoint: actual odd endpoint channels and true six-root norms

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Two actual endpoint channels](notes/actual-endpoint-two-prime-channels.md) factor the cleared score defect at a true outer root into a direct virtual endpoint test \(A\) and its two alternate cubic preimages \(B\). The two channels encode different local events; at regular \(B\)-only primes the actual endpoint's cubic score has three distinct inverse roots. At fixed regular true height \(h\) all three [supplied rational classes \([A],[B],[AB]\)](notes/endpoint-conjugate-norm-and-odd-classes.md) have uniformly thin integer root fibres. The \(B\) result uses two separated quadratics over the virtual quadratic field, with a nonzero inhomogeneous norm. [Odd-pole and actual discriminant cuts](notes/actual-vertex-odd-pole-and-norm-cut.md) distinguish reduced rational odd support from genuine numerator support.
* [True cross-block contacts](notes/true-cross-block-odd-endpoint-contacts.md) force substantial odd radicals in both channels of each of four genuine outer roles over the original mixed lower. The selected eight moduli are mutually coprime; this allocation does not assert raw support disjointness. At the much smaller direct \(q\)-row lock, a different two-root count gives both large channels at **at least three** of four partner roles in each orientation. [Many inner anchors with the same two real receivers](notes/many-inner-level-anchors-and-two-actual-outer-roots.md) instead force \(4m\) fully private moduli at one high exact level, with any subpolylogarithmic number \(m\) of real chosen anchors. The supplied numerical moduli recover the exact receiver scores and signed roots; anchors alone do not provide the moduli.
* [True locked-row typed radicals](notes/locked-q-endpoint-channel-radicals.md) use numeric tags that determine an entire real block, handle the quartic exceptional value \(B=d^2\) at its sharper row count, and remove joint zero-norm exceptions. At least one block in a locked pair then supplies distinct ordinary moduli typed as a real opposite-sign gap and a real same-sign reflection. Coprimality with the separate cross-virtual allocation is not inferred.
* [Large-\(q\) true six-root norms](notes/large-q-hexagon-actual-cap-banks.md) unconditionally prune repeated/critical row derivatives at \(M^\eta n^4/Q^2\). After exposing one actual score chord, any two supplied ordinary-length windows or joint lists are then counted by an exact binary norm, even when chosen adaptively. At the critical scale two widths of order \(n\) suffice, and the zero norm is bounded separately. No general extraction of those windows or unconditional six-root mean is established. Five exact [integer regressions](experiments/) and the new cleared [Lean identities](GoldbachResearch/CrossedNormResultantAlgebra.lean) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-actual-odd-endpoint-channels-and-true-six-root-norms).

## Latest checkpoint: true two-endpoint codes and a forced large-prime alternative

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Exact two-endpoint virtual edge codes](notes/two-endpoint-virtual-edge-and-score-codes.md) show that any supplied numeric value of \(D\) or \(L\) determines both integer ordinary defects up to divisor-many choices, even at their exceptional levels. Clearing the cubic denominators of \(J_d\) forces bounded primitive slopes for exact rational affine or polynomial comparisons. [Fixed products and Möbius](notes/virtual-invariant-product-and-mobius-codes.md) handle the remaining fractional-linear comparisons: any nonzero fixed product of two supplied polynomial evaluations at \(J_d\) has a divisor-size entire integer fibre. These are two-endpoint arithmetic results, not conclusions from private modulus membership.
* [Actual endpoint and virtual defect code](notes/actual-vertex-and-virtual-defect-score-code.md) does the same for one real signed root plus one virtual length, including the exceptional pure-cube binary norm. The reduced numerator alone and the lower-degree actual chord deficit also suffice. These force substantial fresh **ordinary** radicals in the original positive mixed count, not just sampled colours: the unmarked outer tag can exceed \(n^{1+\delta-\xi}\) outside the prime support of arbitrary supplied inner tags, and the converse has the separately proved \(QS\) loss. Odd-depth or a single large prime is not inferred.
* [Direct \(q\)-row lock](notes/locked-q-row-octagons-or-large-q-hexagons.md) yields weighted lower \(T/(P^2Q^2\log^{O(1)}n)\) on actual CRT walks. Either there are genuinely eight-distinct octagons or the unresolved shared-outer-end branch yields true six-distinct large-\(q\) hexagons above the sharp sixth scale. The derivative-aligned octagon cut reaches the right absolute scale, but a real counterexample has four distinct rows and exact ordinary depth one, so alignment/high depth do not follow.
* [Exact Galois classification](notes/galois-classification-of-true-virtual-contacts.md): the generic shared-centre branch forces one quadratic character, the other score-product branch forces a different one, and a mixed common-modulus arrangement forces all six virtual inverse roots. The pure cubic has a distinct arithmetic classification involving \(-3\). [Exact sign capacity](notes/virtual-axis-square-kernel-and-sign-capacity.md) identifies the complete single-axis quadratic kernel and the actual complete/two-prime progression counts; none implies sparse true-block equidistribution.
* [Quadratic cap banks](notes/quadratic-long-score-cap-banks.md) give a sharp weighted \(\ell^2 L^3\) bound for an entire supplied broad bank of genuine long chords. A true length window automatically assigns disjoint endpoint pools and yields a fixed mixed saving at critical height, even with cap widths \(X^{12/5}\). The unrestricted extraction of such a template is not proved. Six exact Python regressions and [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) passed (2774 jobs). [Durable next step](checkpoints/cubic_5737_and_cycles.md#follow-on-true-two-endpoint-codes-and-the-large-prime-alternative).

## Latest checkpoint: sharp narrow-chord counts and jointly transported actual anchors

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Local sixth and actual long-score bands](notes/short-ap-sixth-and-adaptive-long-score-bands.md): Fu–Guth–Maldague's short generalized Dirichlet estimate gives the sharp weighted sixth norm for arbitrary occupancy of a short root progression, uniformly on translated intervals at reciprocal curvature. At a high dyadic root scale \(X\), three genuinely long chord banks of scalar width \(X^{5/2}\), or two banks of width \(X^{7/3}\), give an absolute \(M^\eta n^5\) mixed upper even when the band centers are chosen after a fourth actual chord. There are also true short re-pair, relative-score and light-occupancy bounds. This cuts a specified #5737 triangle sector, not every actual long-chord configuration.
* [Fat short progressions](notes/fat-short-progression-sixth-decoupling.md) decouple **whole narrow score intervals** using the primary theorem at one-cap scale and a real cutoff transferred to the torus. For supplied 'fat' root progressions, including power-many separated patches with arbitrary feasible occupancy, the weighted sharp sixth and thus the fifth-scale eighth follow without a factor for the number of patches. No inverse covering a general excess by such groups is known.
* [Growing actual-anchor mark family](notes/anchored-invariant-mark-river.md): for any nontrivial product of paired shifts of the same real rational invariant \(J_d(h)\), one exact global class has a subpower-size \(h\)-fibre uniformly through subpolylogarithmically growing rank. The two true marked axes can be made to split all chosen directions; the same private \(D,L\) edge moduli transport their actual values and deliberately kill the own-anchor shift on its own edge. Given actual two-sided moduli, bounded rational reconstruction is possible. The moduli are not known from the anchors alone.
* [Odd pole and logarithmic actual rank](notes/odd-pole-and-transposed-logarithmic-class-rank.md): one regular shift of \(J\) is already uniformly thin because its pole at zero has odd order. Exposing the actual receivers before the final free anchor gives \(c\log n\) fully independent directions in the selected rich hierarchy. All values transport by a square rescaling; simultaneous **unit** protection for every edge of a logarithmic graph is not claimed (only fixed subgraphs at this rank).
* [Two-sided anti-axis switch cut](notes/opposite-axis-two-switch-joint-cut.md): two real transported light-cell restrictions suffice for the actual mixed upper \(M^\eta n^6/(PQS)\) (at most \(M^\eta n^5/P\) when \(QS>n\)). Normalized multistep paths preserve the upper only with weights independent of the closing edge; the current theta proves no matching normalized lower. All three [plot-free integer regressions](experiments/adaptive_long_score_bands_checks.py), [virtual invariant checks](experiments/anchored_invariant_river_checks.py) and [actual switches](experiments/opposite_axis_two_switch_checks.py) passed. [Durable next step](checkpoints/cubic_5737_and_cycles.md#follow-on-sharp-narrow-chords-and-jointly-transported-actual-anchors).

## Latest checkpoint: absolute class pencils and alternating true contacts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Polarized class pencils](notes/polarized-absolute-class-pencils.md): atop one exact nonzero \(d\), a fixed family \(-3h[h(h+t)^2-c_jd]\), \(t^2=-3k\), has a divisor-size \(h\)-fibre for **every** nontrivial combination of its absolute classes in \(\mathbb Q(t)\). A finite menu includes the previous combined class in the same fully sparse family. One genuine sign-pattern selection and a common change of basis make arbitrarily many **fixed** independent directions unit squares at both true crossed primes, at constant losses; this also limits arguments based solely on simultaneous local splitting. The natural pair \(NW,U_+\) is not blindly independent: its product class is identically trivial at a specific nonzero singular level.
* The two natural polarized classes and the old \(N\) are rational or quadratic-field **linear shifts of the same virtual score product** \(J_d(h)\), up to squares. Consequently the earlier real \(D,L\) private moduli transport all the natural class ratios, with \(W,NW\) ratios square in the base field even at an inert prime. This is a true cross-colour congruence, not an exact integer lift or a full coupled mean.
* [Anti-axis hexagons and exact path compression](notes/anti-axis-six-root-hexagons-and-theta-compression.md): the wrong-end repeat produces a true six-root \(p\) versus score-\(q\) hexagon. Its unrestricted weighted upper is short at small excess; a large true common other-axis divisor suffices, but there are genuine distinct pairs with that gcd equal to one. Each alternate matching in a long own-\(p\) cycle can nonetheless be fully rainbow on both axes by one-sided trace counting. The first and last *two true hidden score pairs* can recover both terminals divisorially, without any labels or \(d\); this does not yet enumerate the joint hidden paths at the fifth-power scale.
* [Exact Python identities](experiments/polarized_class_pencil_checks.py) and [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) passed (2774 jobs). [Durable next step](checkpoints/cubic_5737_and_cycles.md#follow-on-absolute-class-pencils-and-alternating-true-contacts).

## Latest checkpoint: combined quadratic classes and actual double-terminal paths

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Combined squareclass for every depressed cubic](notes/combined-mark-quadratic-class-bound.md): at a fixed nonzero scalar level \(d\), one prescribed rational squareclass of \(N_d(h)W_d(h)\) permits uniformly \(M^\eta\) integer ordinary defects \(h\), even when the normalized coefficient \(k\) varies within polynomial height. This uses two separated factors in a quadratic splitting field and a bounded-degree inhomogeneous norm; the exceptional resultant-zero case is included. No class-group conjecture and no comparable claim for \(N\) alone is used. Actual endpoint Legendre partitions make both factors unit squares at both retained crossed primes without a power loss. The earlier identical/finitely-predicted-class cut now works for this combined mark for all fixed cubics; the \(p,d\)-only and fully locked costs remain different (\(M^\eta n^5\) vs \(M^\eta n^4\)).
* [True own-\(p\) paths with both terminals](notes/axis-diverse-shared-root-theta.md): genuine shared-root sixth-moment counts force first-axis diversity at the first own root and second-axis diversity at the other own root, with a power saving measured on the original mixed lower. At a high exact \((p,d)\) this gives many actual internally disjoint odd paths with common \(x_*,y_*\); first \(q\)'s are mutually distinct and last \(s\)'s are mutually distinct. Their true hidden mates and these labels recover both endpoint integers by CRT independently of \(d\), and an exact alternating hidden-chord sum is constant on all arms. This does not assert global rainbow labels or estimate the weighted number of independent exact supplied paths.
* [Symbolic and finite regression](experiments/combined_mark_quadratic_class_checks.py) verified the resultant, factorization and 1768 nonzero local signatures; [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks the three new cleared ring identities (2774 build jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-combined-quadratic-classes-and-actual-double-terminal-paths).

## Latest checkpoint: actual root–colour theta and an asymmetric depth window

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Actual root–colour theta](notes/exact-root-colour-cycles.md): in one high \(p,d\) fibre, the two graph parts are an actual top endpoint and a full colour \((q,s)\). A residue-colour step really reuses the two crossed primes while a root step really shares an integer endpoint across distinct colours. There are power-many internally disjoint genuine paths between one common root and terminal colour. After an actual prime sunflower, each internal colour contains a prime private to its path. A bounded number of exposed first top mates and their independently supplied real labels can recover the common root and/or the exact complementary score by CRT **at integer height**; this pins the remaining first-edge bottom chords. No target-scale bound for the total number of exposed path anchors is known.
* [Asymmetric depth one](notes/low-sixth-asymmetric-depth-one.md): at \(M\asymp n^2\), the full \(T_6\le n^{3+\delta+\delta/16}\) condition permits \(Q=n^{1-\delta/8},S=n^{\delta/6}\). At fixed true square-gap quotient, integer factorization bounds common neighbours, so the total high-depth marked contribution is negligible without a separate ordinary-energy hypothesis. More generally the high-excess window with \(\delta>2/3\) works by the usual \(T_6\) interpolation. The same local double-direction smoothing holds for a normalized depressed cubic after a polynomial exception prune at the larger \(q\); no global discriminant is asserted for \(k\ne0\). Neither depth one in small-\(\delta\) high-sixth cases nor the original energy bound is supplied.
* [Exact local regression](experiments/asymmetric_depressed_direction_checks.py) passed. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-actual-rootcolour-theta-and-asymmetric-depth-one) describes the current exact reconstruction and the still-uncontrolled weighted graph.

## Latest checkpoint: exact direction discriminant and shared virtual centres

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Direction discriminant](notes/marked-primitive-direction-discriminant.md): for a true pure-cubic block, the degree-six direction scheme's quadratic sign class is exactly minus the product of its ten nonzero signed pair/triple cubic subtotals. The marked-axis extra triple collisions are negligible before the mixed comparison; each marked axis has one double direction and four simple ones. The quadratic packet has valuation exactly the true gap's depth, so it induces a transposition at **odd** depth. Odd depth is not asserted for general inputs; the note gives a precise conditional square-divisibility criterion.
* [Shared virtual centres](notes/shared-virtual-chord-moduli.md): two actual \(H\)-banks admit a private modulus at which both virtual chords have one common starting root and the two true defect marks are simultaneously squares. The quartic \(D\) and its companion factor \(L\) satisfy quantitative sparse \(TT^*\) class bounds and have provably coprime private factors, also coprime to the endpoint-pinned marks on the same edge. The pure-cube factor \(U\) forces both classes to be \(-3\) locally instead; no prime \(2\bmod3\) is guaranteed in its private factor. For pure cubes, two distinct real lengths cannot share an exact real virtual starting point. There is no inference from these simultaneous local certificates to the desired integer upper.
* [Exact arithmetic checks](experiments/shared_virtual_chord_checks.py) include both different local branches on the same real pair. [Direction regression](experiments/marked_direction_discriminant_checks.py) checks four exact degree-six fibres and [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks the cleared identities. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-exact-direction-discriminant-and-shared-virtual-centres) keeps depth, local splitting, and the generic weighted upper separate.

## Latest checkpoint: private direction and actual-root virtual moduli

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Absolute marked primitivity](notes/record-absolute-mark-primitivity.md): at the true affine record, each marked large crossed prime has one and only one coincident **absolute** scalar pair among all 28 actual pairs, and hence no other squared-root coincidence. The score-rescale restriction on \(g\) is explicit. The local allowed geometric witness survives; this is a genuine mass reduction before locking, not a pointwise impossibility.
* [True direction power sieves](notes/true-length-area-power-classes.md): at fixed exact \(d\), one rational direction \(u/v\) has only \(M^\eta\) actual blocks. Two arbitrary rich banks satisfy a sparse Gauss/Weil bound on a supplied (possibly separately moving) powerclass of their signed area or its cubic factor. Consequently every fixed small subgraph can have large private squarefree direction moduli, with the **same-edge** \(1\)- and \(3\)-order parts coprime. Their product gives an exact cancellation of the pure cubic length terms in the two actual centre equations; it does not make the remaining expression a square.
* [Actual-root virtual chords](notes/virtual-chord-centre-power-sieve.md): a complete \(TT^*\) kernel of norm \(O(\ell^{3/4})\) gives a power-saving class bound on \(d-f(z_j)+f(z_j-H_i)\) on two real rich banks. For one directed edge, all four actual roots of \(j\) receive separate large coprime local moduli on which their respective virtual mates realize the exact common score and supply an explicit square root of the first block's mark. Those mates are not claimed to be actual roots or exact integer solutions.
* [Reproducible actual pair](experiments/real_direction_and_virtual_centre_checks.py) verifies one exact common \(d\), two distinct direction moduli and all four distinct virtual certificates; the algebra also passes [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) (2774 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-private-directions-and-real-root-virtual-chords) isolates still-missing simultaneous integer lifting.

## Latest checkpoint: integer secants, area strips, overlapping primitivity

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Composed conics and singular cubics](notes/composed-secant-conic-and-singular-cubic.md) now close at \(M^\eta Jn^4\) with the original \(s\)-transport and no good-\(q\) assumption. Both true curve incidences give the **integer** secant \(Q=(d-U_2)/(H_2-u_2)\). A conic uses a nonzero resultant, a rational cubic with squarefree quadratic discriminant uses a uniform norm, and the linear-discriminant cubic uses integrality of the rational gap: if that gap is polynomial then the curve is the already controlled polynomial graph. Smooth genus-one curves are not covered.
* [True zero-carry area strips](notes/primitive-length-area-strips.md): one supplied area interval for \(\det((u_1,v_1),(u_2,v_2))\) has exact lattice spacing and exact fixed-length norm count. With a \(J\)-menu the actual weighted bound is \(M^\eta J(n^4/P)(M^{2\kappa}+M^\kappa Y/D_0)\), with **different** \(D_0=P\) or \(PQS\) according to which labels were locked. The visible zero-norm exception is negligible separately. Neither the wide complementary strips nor an automatic menu are claimed.
* [Overlapping score divisors](notes/record-overlapping-primitivity.md): at a true affine record, three prescribed positions of any signs cannot all share a scalar row modulo \(g\ge M^\rho\), up to \(O(TM^{-c})\). The proof uses exact coefficient multiplicity for light rows and coupled positive second/fourth row powers for heavy rows with the local height gain. Combined with [the disjoint mixed-sign cut](notes/record-mixed-sign-disjoint-primitivity.md) and the older opposite/opposite argument, each large marked prime is exclusive to its one actual opposite-sign pair among **all 28 unordered root pairs**. These cuts are imposed before label squaring.
* [Python secants](experiments/composed_secant_forecast_checks.py) and [exact strip checks](experiments/primitive_length_area_checks.py) passed, as did [Lean algebra](GoldbachResearch/CrossedNormResultantAlgebra.lean) through all 2774 build jobs. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-integer-secants-area-strips-and-overlapping-primitivity) records the generic remainder.

## Latest checkpoint: genuine curves and the missing integer carry

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Actual colour hierarchy vs. low-degree covers](notes/marked-classes-exact-versus-congruence.md#3-a-geometric-consequence-for-the-genuine-many-colour-extraction): in the genuine exact \(r\)-colour, \(m\)-block hierarchy, any subset lying on two degree-\(D\) relations in \((x,u)\) and \((x,v)\) has size \(O(rD^2+mD^3)\). The equations may be fitted after the fact and have arbitrary coefficient height; a bounded-minor integral relation plus both actual prime axes and root-cell injection gives the result. This also bounds every such spatial curve, but does not deduce a curve cover from high energy.
* [Two distinct model barriers](notes/marked-classes-exact-versus-congruence.md): a known affine line supplies one **exact** \(d\), many independent colours and four retained blocks per colour with a band \(p\) (zero own row), or two with a fixed \(p=433\) and nonzero own rows. A different model realizes power-many blocks per colour from actual integer roots, unit own rows and nonzero independent prescribed \(N_d(H)\) classes, even with both second prime-adic digits and an \(o(M^3)\) real error. But it realizes \(F\equiv d\bmod p(qs)^2\), **not** \(F=d\). Its true integer carries provably range over power-many values in the natural lift pool, so exactness is not forced by those partial observations.
* [Exact Python checks](experiments/marked_class_carry_checks.py) reproduce the affine contacts, the fixed own-prime variant and a genuine two-digit **unequal** carry. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-many-colour-curves-and-the-missing-integer-carry) records the exact quotient that any new estimate must retain.

## Latest checkpoint: genuine bad-denominator composed forecasts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Linear-score composed forecasts](notes/linear-score-composed-defect-predictors.md): at exact resonant \(L(v_1,H_2)=0\), keep **both** \(U_2=F(u_2)\) and \(d=F(H_2)\), not just the first. This closes the polynomial \(F(0)=0,\ \deg F\le3\) sector at \(M^\eta Jn^4\) without either unit-denominator restriction: the true second bottom cofactor is a moving binary norm; the identically zero norm gives repeated or opposite-sign roots; the apparent exceptional leading coefficient \(1/4\) is actually \(q\)-integral by the two true evaluations. Nonconstant denominators in rational \(F\) and nonzero constants in polynomial \(F\) pin the resonant top length directly. A higher-degree bad denominator also closes when the two-root \(q\)-adic lift cutoff times \(s\) reaches root height.
* [Exact arithmetic reproduction](experiments/linear_score_composed_predictors_checks.py) exhibits a genuine irreducible-resonance case where the previous lowest-form rule fails modulo \(q=11\). [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks the new polynomial identities; \(\texttt{lake build}\) passed (2774 jobs). [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-low-degree-and-high-depth-bad-denominator-resonance) keeps this forecast cut separate from the still-uncontrolled generic paired mean.

## Latest checkpoint: fully locked implicit forecasts and depressed whole classes

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Fully locked implicit forecasts](notes/fully-locked-implicit-defect-predictors.md) at \(M^\eta Jn^4\): the **entire** rational-root completion sector costs \(M^\eta n^4\) even without a forecast, using the true common crossed score modulo \(s\), the actual \(q\)-row, then the auxiliary integer-root divisor count. For noncomposed \(L(v_1,H_2)=0\), positive-dimensional quotient resonance is excluded by Galois transitivity on complete monic cubic fibres. A composed \(L=\Psi(d,H_2)\) also closes when its lowest homogeneous part is nonzero modulo the actual \(q\), by the true integer top cofactor and intersected \(qs\) cells.
* [True numeric mark ratios](notes/fully-locked-implicit-defect-predictors.md#4-numeric-whole-defect-multipliers-at-the-finer-normalization) \(N_2=cN_1\) for a supplied short list of \(c\)'s achieve the same finer bound for every normalized depressed cubic. Quartic resonance fixes \(U_2\) by comparing its two high coefficients; there is no inferred short list for arbitrary equal squareclasses.
* [General depressed exact class bound](notes/depressed-whole-defect-class-torsion.md): at fixed \(d,e\), the number of \(H\)'s is \(O_\eta(M^\eta h_d)\) with \(h_d=1\) on reducible \(X^3+4kX-4d\), and the cubic field class-group 2-torsion order otherwise. The proof isolates ideal parity and uses bounded-degree ideals and small units, not a pointwise subpower torsion assumption. The paired transfer is explicitly a **weighted** joint-energy problem (or closes on levels with \(h_d\le n^\lambda,\ \lambda<\delta-2a\)); the pure-cube lemma remains stronger unconditionally.
* [Precise durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-finer-implicit-forecasts-and-the-general-cubic-class-field-input). These results do not estimate the generic many-class integer complement.

## Latest checkpoint: cross-colour rational and implicit defect predictions

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [No shared prime needed](notes/global-horizontal-rational-predictors.md): any supplied list of \(J\) nonconstant bounded-degree rational functions \(v_2=P(v_1)\), even chosen after the two actual top edges and one actual bottom endpoint, costs \(O_\eta(M^\eta Jn^5)\). A variable denominator uses its exact integer quotient. For polynomial predictors with a reduced denominator of degree zero, degree three fixes a quadratic norm; degrees one and two imply an integer root of the monic cubic \(G\), and exposing the four top roots first then uses its fixed nonzero binary score, independent of the predictor's coefficients.
* [Genuine implicit whole-defect relations](notes/global-horizontal-rational-predictors.md#4-all-genuine-algebraic-predictions-in-the-whole-defect-from-three-anchors) supplied from three actual anchors also cost \(M^\eta Jn^5\). If the resultant degenerates, formal division by \(G_0(V)-U_2\) gives a nonzero plane curve on the second actual top edge. In particular this covers \(N_2=cN_1\) for a supplied nonzero rational multiplier \(c\), uniformly for the normalized cubic. It does not provide a small multiplier list for arbitrary squareclass equality.
* Thus the predicted dependences can be pruned in the \(p,d\)-only mean even across colours with all four actual prime contacts different, with \(J\le n^{\delta-2a-\xi}\). The finer internal \(M^\eta Jn^4\) cut still uses its own earlier timing and common axes. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-cross-colour-rational-and-implicit-defect-predictions) records what remains.

## Latest checkpoint: fully locked polynomial ordinary-defect cut

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Fully locked horizontal polynomial predictors](notes/fully-locked-horizontal-polynomial-predictors.md): over all actual \((p,q,s,d)\), equal whole ordinary defects \(H_1=H_2\) cost \(O_\eta(M^\eta n^4)\), genuinely below the fully locked lower at small \(p\) and near-root crossed scales. More generally the budget is \(O_\eta(M^\eta J n^4)\) for bounded-degree \(H_2=\Phi(d,H_1)\) predictions supplied from the first true \(q\)-edge and one bottom endpoint, with stated effective nonconstancy and unit denominators. The exact completion uses the quotient of two univariate polynomials and reduced resultant, plus complete treatments of its degree-one, two, and three divisibility exceptions. It works for the common-sign integral depressed cubic, not just pure cubes.
* The [internal-colour pruning](notes/fully-locked-horizontal-polynomial-predictors.md#3-total-budget-and-internal-diversity) retains the actual original mixed lower. In the resulting rich hierarchy, defects can be made distinct **within each** rich colour; for pure cubes, after the same \(d,e\)-fibre bound, squareclass products of any fixed length can be required nontrivial both within and across colours. The two actual primes of one colour split all its selected distinct true classes. This remains a necessary structure, not a generic upper or an impossible local splitting pattern.
* [Exact fixture](experiments/fully_locked_horizontal_predictor_checks.py) has genuine distinct top lengths and the reflected residue rectangle; [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) verifies the norm algebra. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-fully-locked-horizontal-polynomial-predictors) records the remaining many-class coupling.

## Latest checkpoint: genuine mod-seven cubic-chart obstruction

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [A stronger genuine four-exclusive witness](notes/genuine-mod7-cubic-chart-barrier.md) gives two truly marked actual blocks with all original public, long and primitive conditions while neither block lies on a degree-\(\le3\) polynomial chart at a rational parameter. The nonexistence uses exact finite coefficient comparison modulo 7 and a valuation rescaling in a totally ramified extension, so no coefficient-denominator assumption is hidden. The mod-29 secant test is unchanged; the public noncube check now uses 13. The modulo-7 obstruction alone is sharp in degree four. [Python finite certificate](experiments/mod7_cubic_chart_barrier.py) and [Lean](GoldbachResearch/Mod7NormalizedCubicCertificate.lean) check the finite step; the latter uses `native_decide` for its final finite table, no `sorryAx`.
* [Absolute exact ordinary-defect cap](notes/both-open-whole-defect-squareclass.md#3-exact-defect-fibres-after-summing-the-crossed-labels): \(O_\eta(M^\eta n)\) genuine four-distinct blocks at any fixed exact \((d,H)\) across all labels, simply by exposing one actual root then factoring the remaining signed triple's pair-sum product. This sharpens the earlier absolute row estimate and keeps the fully locked cap. It does **not** restrict the number of ordinary defects \(H\) at a single \(d\).
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-an-exact-escape-from-all-cubic-polynomial-charts): require a genuine sparse averaged estimate rather than covering every precise contact configuration by low-degree polynomial charts.

## Latest checkpoint: all pure-cube polynomial twisted-cubic charts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [All polynomial twisted cubics at exact nonzero pure-cube level](notes/all-pure-cube-polynomial-twisted-cubics.md): the bound \(O_\eta(M^\eta n)\) now covers the **entire** rational smooth twisted-cubic stratum with a single infinity point, including singular sections and high-height spans with only one actual point. There is no supplied height or span. Kawamata stratification of the fixed Fermat theta divisor leaves fixed two-dimensional cosets and subpower-many elliptic cosets. A surface swept by a one-dimensional family from one elliptic coset has a unique rational ruling through a general point. Interpolating its actual points gives either a curve cut or a low-height surface presentation which recovers the coset parameter. Actual evaluation then recovers low-height spans except on bounded-degree lower-dimensional images. This removes the whole pure-cube/affine-cube stratum from either side of the small-own-prime inverse at \(M^\eta n^5\).
* This is a geometric theorem about the chart stratum, not a claim that the generic fibre is covered by such charts. Plane polynomial cubics, higher degrees and general \(k\ne0\) are not covered. The [durable next steps](checkpoints/cubic_5737_and_cycles.md#follow-on-close-the-pure-cube-polynomial-twisted-cubic-stratum) keep the actual generic coupled mean open.

## Latest checkpoint: whole-defect squareclasses and polynomial twisted cubics

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [The whole-defect squareclass](notes/both-open-whole-defect-squareclass.md): one true mark \(N=H(4d-H^3)/3\) is a **nonzero square modulo both** actual open axes, and \(N\equiv Q^2\bmod |uv|\) with true crossed lengths. At exact \(d\), a supplied rational squareclass gives only divisor-many \(H\)'s. Equal-class pairs and short adaptive lists are controlled by the joint ordinary/cubic planar moment (including Lai–Wu at critical density). The same hierarchy can force arbitrary **fixed-length** multiplicative relations of classes to fail across distinct rich colours; local square tests do not imply a short global class bank. At fixed \((d,H)\) there is also an actual \(O(M^\eta(n+n^2/\max(Q,S)))\) bound across all crossed labels.
* [Auxiliary primitive-score cut](notes/auxiliary-score-divisor-record-cuts.md) extends the record estimate from actual opposite-sign chords to prescribed arbitrary two-score linear combinations on disjoint pairs, even same-sign pairs and coefficients depending on the modulus. In the four-colour hierarchy a designated large prime can now be required to avoid every other disjoint actual pair's squared-root collision, before taking the \(p,d\)-only square. This requires the stated moderate-size family of moduli; it does not remove an arbitrary squareclass family.
* [Polynomial twisted-cubic strata](notes/polynomial-curve-charts-in-cubic-levels.md): polynomial patches quadratic in one parameter cannot sweep a surface at fixed level. A family of smooth twisted cubics has a fixed span by the theta Gauss map. For an arbitrary supplied span (including singular spans for rational curves), their integral polynomial charts contribute \(O_\eta(M^\eta n)\). For pure cubes the same holds without supplying the span, either off the theta cosets or with polynomial-height spans, in particular curves with four actual box points. High-height singleton curves inside theta cosets and all unstructured points remain open.
* [Phase-flat contribution](notes/both-open-row-bank-alias-and-mark-degree.md#4-the-explicit-different-length-flat-phases-have-a-negligible-integral-budget): at critical density the explicit rational near-alias windows of the true different-length chirps are an absolutely small signed integral term, even after appropriate widening to relative quadratic major arcs. This is not a deletion of exact tuples or a minor-arc estimate for arbitrary sparse \(A\).
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-whole-defect-classes-and-polynomial-twisted-cubic-strata): attack the actual many-class generic coupled mean and the residual nonflat sparse phases. Lean checks the new ring identity, not the full arithmetic or geometric arguments.

## Latest checkpoint: the off-diagonal length and local-frequency barriers

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [True length-cube tag](notes/both-open-row-bank-alias-and-mark-degree.md#2-the-required-coupling-is-between-different-actual-lengths): a supplied actual \(L=h^3-g^3\) at exact \(d\), with \(L\ne4d\), gives only divisor-many actual lifts. The zero-norm \(L=4d\) branch is removable before full-label locking at the needed \(p,d\)-only scale. Fixed ordinary lengths do not capture the generic mass: their quadratic sampling frames are exactly unitary equivalents, the \(h=g\) diagonal is absent in the both-open profiles, and primitive modulations at four disjoint prime labels can be near-identical. A locally forced universal mark from all four crossed gaps first has degree four modulo the true cubic.
* [Dual discriminant and exact inert cancellation](notes/exclusive-contact-dual-discriminant-and-inert-cancellation.md): at a marked prime the raw character twist is supported on its one opposite pair, so the diagonal cubic's dual discriminant acquires a factor \(q^{64}\). Despite that singularity, complete inert sums with unmarked zero coordinate frequencies have exact elementary cancellation, including the prime-power unit sums. These identities fail to directly transfer through completion of sharply supported \(1_A\) weights, which can give every coordinate a nonzero local frequency. [Exact finite checks](experiments/exclusive_contact_dual_inert_checks.py) pass.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-labelled-off-diagonal-frames-and-inert-completion): estimate the true joint completion/prime average, or exploit the genuinely variable off-diagonal length ratios, rather than replacing the actual cubic by its fixed-colour residue profile.

## Latest checkpoint: depressed-cubic parabolic cuts and a genuine four-exclusive witness

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Parabolic residual lines for \(x^3+kx\)](notes/depressed-cubic-parabolic-residual-lines.md): the \(O_\eta(M^\eta n)\) fixed-level upper transfers to all parabolic points from any **supplied** line, regardless of height, and to the union over **all** support-two residual directions without supplying a line. On matched support-four directions the reduced slope difference and sum each have cubefree part supported on \(6d\), giving only \(O_\eta(M^\eta H^{2/3})\) actual line directions of height \(\le H\) at fixed \(d\). The off-matched low-height bound uses six lines per supplied direction and \(H^{4/3}\) directions. Unspecified high directions remain open when \(k\ne0\). The [six-Eckardt classification](notes/depressed-cubic-parabolic-residual-lines.md#5-the-precise-remaining-fano-rank-input-for-kne0) identifies the exact missing rank input on \(E_{k,d}^3\) and its dimension-two quotient; this part is a conditional reduction, not a general rank theorem.
* [Actual four-exclusive pointwise witness](notes/genuine-four-exclusive-open-pair.md): same true nonzero \(d\), same small \(p\), four distinct near-square-root prime contacts at depth one, all-cross score gcd control, full public exclusions, and neither block lies on an individual rational line or rational parabola. The last exclusion uses a mod-7 obstruction at \(d\equiv4\); the independently checked mod-29 test also excludes a common rational conic. This small Segre chart has only \(O(P^2 n^3)\) total actual tuples on **any** input: it defeats a pointwise forcing argument, not the required mean.
* The [CRT-only limit](notes/both-open-residue-transport-and-model-barrier.md#3-the-same-abstract-assumptions-cannot-give-a-uniform-single-colour-square-bound) now gives a genuine \(N^{4-3a-3\epsilon}\) one-colour square profile for an artificial score function, which exceeds a near-diagonal per-colour \(N^{3+o(1)}\) bound even with bounded binary fibres, proper light caps, and cubic residues at that colour. It cannot be made locally consistent across whole prime bands without using true cubic scores. Neither statement is a counterexample to the genuine averaged target.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-depressed-residual-lines-and-the-four-exclusive-pointwise-barrier): generic exact coupled means still require an eighth-moment saving across many truly different charts, or another method that uses polynomial-height integer scores. The [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks are the two exact score identities; [finite matched/sparse checks](experiments/depressed_parabolic_residual_line_checks.py) and [the four-exclusive certificate](experiments/four_exclusive_genuine_pointwise_checks.py) are separate.

## Latest checkpoint: paired both-open prime hierarchies

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Paired both-open inverse](notes/paired-both-open-four-exclusive-primes.md): keep \(p,d\) but sum the crossed labels before Cauchy. This gives true mixed octuples with **both** blocks carrying independent near-square-root contacts at four distinct primes, each a unit on all scores of the other block. In a record the two resultants are unequal with \(\gcd(|R|,|R'|)<M^{16\kappa}\). The original zero levels are removed before taking this square, so there is no unpruned diagonal baseline.
* The same exact \(p,d\) can hold [many disjoint rich colours](notes/paired-both-open-four-exclusive-primes.md#a-hierarchy-many-disjoint-colours-each-itself-a-rich-exact-fibre), each itself with many vertex-disjoint true blocks and integer crossed-score spread. A crossed-score difference within one colour is a multiple of \(qs\); between colours it is a unit at all four designated primes. This is a two-scale inverse, **not** a coupled upper.
* [Exact transport and its CRT-only limit](notes/both-open-residue-transport-and-model-barrier.md): preserving one endpoint on each crossed edge in a fixed retained score residue class already preserves both edges, so it cannot merge distinct integer lifts. A separate artificial score assignment satisfies genuine cubic congruences, true light root cells and bounded binary fibres at one fixed colour, yet has many heavy levels and high energy. It is **not** a cubic counterexample or a model of the four-exclusive-label hierarchy.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-paired-both-open-hierarchy-with-four-exclusive-prime-supports): target the coexistence of rich exact fibres and independent prime supports using true cubic-height relations, rather than treating the two congruence partitions as independent random phases.

## Latest checkpoint: all pure-cube parabolas removed in the small-p inverse

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [All pure-cube parabolic fibres](notes/all-parabolic-fibres-via-fano-and-quartic-height.md) have \(O_\eta(M^\eta n)\) actual line-free points per nonzero exact score, with no supplied residual line or height assumption and including charts with just one actual point. A cyclic-cubic Kummer rank bound and uniform Mordell–Lang control the non-Eckardt Fano lines. At a fixed residual line, the integral branch quartic and a low-height vanishing equation give either a bounded-degree curve cut or a polynomial-height recovery of the line from the singular locus. The old bounded-height theorem then applies. This removes the entire pure/affine-cube rational parabolic stratum in the strong small-\(p\) both-open mixed inverse, outside the already bounded line stratum. It is not a coverage result for generic or nonparabolic points, nor for a cubic with nonzero depressed linear term.
* [Record-long primitive both-open paths](notes/record-primitive-both-open-reduction.md) combine the exact two-axis extraction with the existing extremal short-length, narrow-score and common-divisor deletions. The original outer block now has **every** opposite-sign chord score a \(qs\)-unit, while the two near-square-root primes are assigned to genuine distinct crossed scores on the inner block. This is before any locked Cauchy; using the unweighted common-divisor gain on the locked inner pair would not match the lower scale.
* [Exact crossed displacement norms](notes/both-open-crossed-displacement-norm.md): at common nonzero \(\Delta=U-U'=V'-V\), zero-norm and equal-length branches cost \(O(M^\eta n^4/S)\) or the reverse \(Q\)-bound. A supplied menu of \(J\) length ratios costs \(J\) times this. Separately the forced true lower gives many distinct original **heavy exact levels** and length ratios for fixed \(\Delta\) and a fixed actual bottom pair; a bounded ratio menu is not automatic. The generic coupled displacement mean is open.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-all-parabolas-record-primitivity-and-common-displacement): seek a true two-axis displacement upper, allowing many length ratios and not inferring independence from congruences. [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks the projection discriminant algebra, not the geometric counting theorem.

## Latest checkpoint: both independent crossed axes forced open

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Both-open inverse with supercritical crossed product](notes/forced-both-open-supercritical-crossed-product.md): with smaller own \(p\) and \(q,s\) individually slightly above \(\sqrt n\), deleting collisions of the actual score \(P(x)\bmod qs\) on the same input makes \(q\nmid d\) and \(s\nmid d\) **forced**, retaining the complete marked mixed lower. This is for every fixed integral cubic at every polynomial density, regardless of whether its finite-field score maps are permutations. One exact \((p,q,s,d)\) then has \(\gg n^{\delta-\xi}\) true vertex-disjoint blocks for suitable bands; their resultants differ, roots also have distinct squared \(qs\)-cells, and the actual crossed scores may be required to spread in their one exact CRT coset. The [nonpermutation cubic check](experiments/forced_both_open_score_cells_checks.py) is finite and separate from the proof.
* [Uniform parabolas from a bounded-height residual line](notes/parabolic-residual-line-uniform-directions.md) now covers also quadratic ordinary-defect conics with at least two actual line-free points in the box. A projection of the Fermat cubic surface yields a plane quartic with full \(2\)-torsion over one fixed field, and the geometrically special residual directions have explicit genus-two or elliptic models. This gives a full closed marked cut for the stated parabolas, and on the older balanced open branch it controls \(p\)-nonautomatic or \(q\)-automatic lanes. It does not bound \(p\)-automatic/\(q\)-varying quadratic-defect means, singleton unbounded-residual parabola charts, or generic points.
* [Sharper closed-square Galois obstruction](notes/signed-row-separated-closed-square-galois-obstruction.md): a genuine exact secant example now survives signed/squared row separation and has primitive **within-block** chords. Its two ordinary carries are nevertheless opposite and a set of cross-repaired gaps share a common factor, so it does not survive all optional cuts or refute an averaged upper.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-forced-both-open-score-transport-and-the-remaining-exact-mean): target the genuinely high, separated **both-open** integer score fibre. The previously proved linear-defect parabolic mean remains an independent upper, not a generic covering.

## Latest checkpoint: full linear-defect parabolic mean and exact label locking

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Uniform mean for the full linearly varying parabolic stratum](notes/uniform-matched-parabola-homothety-mean.md): every actual homothetic rational pure-cube parabola cone has only \(O(M^\eta n)\) true points (not \(n^2\)); the cubic identity and sixth-power independence force one nondegenerate binary quadratic coordinate, then a pinned actual root gives divisor and norm bounds. The [uniform Legendre reduction](notes/variable-defect-parabola-elliptic-menu.md) gives subpower diagrams per moving leading ratio using rational full \(2\)-torsion and Tran’s uniform bound. Interpolating actual ratio height gives square mean \(O(M^\eta n^{22/5}/P^{4/5})\), removing **all** this pure-cube stratum, including automatic open lanes, at the balanced coherent normalization. The already proved constant-defect cut is separate; quadratically varying, singleton high-height, and nonparametrized points are not assumed covered.
* [Full four-contact label locking](notes/independent-cross-prime-four-contact-inverse.md#6-lock-both-crossed-primes-without-losing-all-integer-information): the actual \(p,q,s,d\) can all be retained in binary Cauchy. For smaller own \(p\) and nearly critical crossed primes, an actual pinned vertex and exact \(d\) determine its crossed mate’s combined \(qs\)-cell by complementary cube congruences. With true light \(qs\)-cells this removes all shared actual/composite cells across blocks, and even a growing adaptive class list. One exact fully marked fibre now contains power-many true blocks with pairwise disjoint combined cells and distinct resultants; it is not an upper.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-full-linear-defect-mean-and-fully-locked-separated-cells): try the exact large-occupancy pure-cube cells after the parabolic prunes, or independent algebraic arithmetic on the genuinely off-diagonal score. Do not interpret any current geometric stratum as a universal covering. The new Legendre polynomial identity compiles in [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) and [finite checks](experiments/uniform_matched_parabola_homothety_checks.py) pass.

## Latest checkpoint: two independent genuine crossed axes

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Four-contact structural inverse](notes/independent-cross-prime-four-contact-inverse.md): the full marked lower survives assigning a real prime on **each** crossed edge independently. At critical density an excess forces matched own \(p,p\)-strides and crossed \(q,s\)-strides with \(p\asymp n^{1/2+\delta/8}\), \(q,s\asymp n^{1/4+\delta/16}\). The three-axis squared cells are injective in the same actual input, yielding \(p^2qs\mid R\), actual unequal resultants and the full public predicate, with mixed lower \(T/P\) up to logarithms. Zero-score repeats give a real diagonal budget, so the proof does not allow both crossed primes at the square-root scale when the own prime also has that size. The small-own-prime variant above changes this.
* The same proof permits an independent smaller actual outer \(m\)-stride with lower \(T/(P n^\kappa)\) in its strict range. Exact Cauchy forces two vertex-disjoint four-contact blocks on the same \(p,d\); actual root rank neighbourhoods of bounded small power are excluded. Either crossed axis that divides \(d\) closes its own true rectangle, while neither open axis is assumed to divide \(d\). The raw totals are \(n^{4}/P\), \(n^3S\) or \(n^3Q\) in the corresponding one-axis case, or \(n^3\) when both close, with small losses; this is not a scalar square-mean upper.
* [Regular automatic \(p\) parabolas](notes/automatic-p-matched-parabola-depth-filter.md): exact coefficient identities exclude scalar valuation depths 2, 4 and 5 under the stated unit hypotheses. Depth ten and higher can be removed from the older coherent marked mean for this stratum, while depth one really has a local lift. This is neither a rational depth-one construction nor a generic mean.
* [Exact phase checks](experiments/independent_cross_prime_four_contact_checks.py) distinguish all four closure patterns. [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) verifies the true four-contact resultant identity.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-independent-crossed-axes-and-true-four-contact-residual): use the two independently marked nonzero crossed gaps, particularly when neither prime divides \(d\), to attempt a true joint exact-level estimate. Do not infer independent statistical behavior from the two PSD congruence partitions.

## Latest checkpoint: complete constant-defect parabolic cut and linear-defect closed cut

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [All constant-ordinary-defect parabolic conics](notes/constant-ordinary-defect-parabolic-square-mean.md) have \(O(M^\eta n^4)\) exact square mean across an arbitrary actual input, with neither direction nor curve supplied. The coefficient normal form gives either an absolute sparse Pell chord bank or a resonant constant-center family with divisor-many centers per nonzero level. The result extends to every fixed integral cubic by depression. It removes the entire stratum in either marked block, including the inner conic of the depth-six open witness. The narrower [moving-slope norm](notes/parabolic-chord-norm-square-mean.md) has subfamily bounds and a depth obstruction of its own.
* [Linearly varying ordinary defect](notes/matched-parabola-variable-defect-directions.md): a nonzero degree-bounded polynomial resultant confines the matched infinity directions to polynomial height from one actual point. At fixed nonzero pure-cube level there are \(O(M^\eta)\) such line-free conics and \(O(M^\eta n)\) actual points. This eliminates the entire linearly varying parabolic stratum of the closed marked branch via its raw square count, and the nonautomatic-\(p\) part of the open branch even after summing \(q\). It does not control automatic open lanes or quadratically varying ordinary defect.
* [Automatic q-axis shape](notes/automatic-q-parabolic-square-lift.md): a true squared-CRT-injectivity cut and one more exact residue digit force a missing square-root height gain when ordinary defect is constant. At moving carry they instead give a necessary polynomial form, not a bound on the scalar mean.
* [Genuine secant-Galois obstruction for disjoint ordinary rows](notes/closed-crt-square-secant-galois-obstruction.md): two exact nonzero closed squares with growing \(m\), simple true depths and primitive public conditions can both be line-free and meet a secant third point with no line of degree at most two. **Their row sets are negatives across the blocks**, so this witness is removed by the optional signed-row or squared-cell cut; it is not a witness in that finer residual, nor a mean counterexample.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-uniform-parabolic-strata-and-galois-limitations): automatic open lanes and nonparametrized genuine cubes remain. New [Lean coefficient identities](GoldbachResearch/CrossedNormResultantAlgebra.lean) build without sorryAx; finite symbolic certificates remain separate.

## Latest checkpoint: arithmetic separation of exact closed square pairs

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Two actual closed squares at the same level](notes/two-closed-crt-squares-separation.md): if the closed branch carries the coherent forced mass, a true square mean forces two distinct actual closed squares at the same exact nonzero \(d,p,q,m\). Light actual \(qm\) columns and divisor completion allow adaptive row lists, small root-rank neighbourhoods, and polynomially many normalized ordinary carries per first square to be removed. The remainder uses four distinct \(p\)-rows and four distinct \(q\)-columns and genuinely separated actual carries. The same fourth-scale budget removes common rational conics and nontangent secants whose third point has a line direction of degree at most two.
* [Parabolic integer progression and marked closed-path upper](notes/closed-crt-parabolic-infinity-cut.md): given a bounded-height rational infinity direction, the line-free parabolic conics on the same nonzero pure-cube level are counted by their rational residual lines. An exact quadratic integrality decomposition yields \(O(M^\eta(1+\sqrt{M/(pq)}))\) actual inner paths for transverse directions or nonzero leading signed defect, including an additional squarefree \(m\) by replacing \(pq\) by \(pqm\) under the stated conditions. This beats the coherent closed normalization even for a growing adaptive dictionary of these directions; no such dictionary is forced. Three new algebra identities compile in [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean); the [finite integer checks](experiments/parabolic_integer_progression_checks.py) are separate.
* [Lower-depth line-free open witness](notes/low-depth-line-free-coherent-open-path.md): at exact \(p\)-depth **six**, a genuine parabolic inner chart and a different rational outer chart give \(\gg n/\log n\) real public comparisons after varying \(q\) against one fixed actual outer and \(p,m=11\). Both blocks are line-free, with all own cross-gaps macroscopic and true unequal resultants. [Exact check](experiments/low_depth_line_free_coherent_open_path_checks.py): 64 endpoint-disjoint full-public comparisons across 12 \(q\). This does not bound or obstruct the global mean, a fixed \(q\), or growing \(m\).
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-exact-separated-closed-pairs-and-low-depth-open-paths): exploit the fully separated two-square integer geometry or obtain a coupled exact open upper; do not infer a generic upper from the parabolic or carry subcases.

## Latest checkpoint: line-free open paths versus global chart means

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Square mean for varying-score global algebraic charts](notes/global-algebraic-cubic-fibre-square-mean.md): a fixed bounded-degree \(k\)-dimensional chart on which the score varies has square mean \(O(n^{2k-1})\) on the actual Cartesian input. For \(k=2\) this controls the entire homothetic family of a fixed rational nonlinear curve, not just one dilation. Up to \(n^{1/2}\) supplied global surfaces can be removed from the balanced coherent pure-cube lower in its strict parameter range. This is a uniform mean exclusion, not a claim that actual remaining points are covered by such a library.
* [Both blocks truly line-free at a rich labelled level](notes/line-free-coherent-open-path-varying-q.md): a single actual input, exact nonzero level and fixed outer block can have \(\gg n^{a+\theta}/\log n\) mutually disjoint inner open paths after summing varying \(q\), with fixed \(p,m\), full public exclusions and unequal resultants. Both blocks avoid every rational affine line on their level. [Exact checks](experiments/line_free_coherent_open_path_checks.py) certify the identities, absence of line directions, and 81 disjoint paths across 16 \(q\). This disproves a sublinear pointwise upper **after summing \(q\)** even with lines removed, but not the fixed-\(q\) upper or the desired mean; \(m\) is fixed and \(v_p(d)=9\).
* [Separate cubic nonlinear chart](notes/cubic-polynomial-fixed-level-varying-defect.md) has genuinely varying ordinary defect on one nonzero score and no line directions on a fixed congruence class. It does not make a large additive energy.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-line-free-pointwise-obstruction-versus-global-mean): on the complement of supplied low-dimensional global charts, seek a true integer joint mean, not a new pointwise estimate summing all open \(q\) at fixed outer block.

## Latest checkpoint: the affine-line stratum is negligible in the forced paths

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [True rational affine-line square mean](notes/rational-affine-cubic-line-square-mean.md): for pure cubes at nonzero score, the entire actual four-distinct affine-line stratum satisfies \(\sum_d L(d)^2\ll M^\eta n^4\), not merely the pointwise \(M^\eta n\) bound. Two actual points on a line are projected to two same-sign slopes, and integer step divisors plus a nondegenerate quadratic list the full lifts. With Cauchy this removes both line-supported blocks from the forced path, the balanced independent/coherent stride inverses, and the two-path exact-level lower. The new local cleared quadratic compiles in [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) (full 1790-job build, no sorryAx in the declaration).
* [True coherent open fixed-label obstruction](notes/open-coherent-crt-fixed-label-obstruction.md): a single fully public fixed outer block can admit \(\gg n/q\) actual disjoint inner paths with the same \(d,p,q,m\), even on distinct \(m\)-columns with exact primitive one-edge \(q\)-valuation and \(R\ne R'\). This defeats a naive uniform \(n/(p m^2)\) pointwise estimate. The inner paths are on precisely the now-removable affine-line stratum; there is no averaged or full energy counterexample.
* [Closed polynomial root charts](notes/closed-crt-polynomial-root-chart-paucity.md): for an exact polynomial chart in the two actual CRT root coordinates, at fixed nonzero score the true mixed increments divide that score after denominator clearing, and cubic composition rules out a nonzero constant remaining mixed difference. This gives a scalar fourth square mean strong enough on actual same-chart closed squares. A [light Sidon-matrix obstruction](notes/closed-crt-matrix-sidon-obstruction.md) shows cell geometry and perfect score-difference lifting alone cannot replace actual cubic arithmetic; a separate real-root variant is a modular obstruction, not an integer-energy example.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-line-free-actual-crt-paths). The remaining pure-cube branch can be taken line-free even with coherent third modulus and full public predicate. Aim at a bound for actual nonlinear open/closed path energies; do not reuse the discarded affine examples as a global obstruction.

## Latest checkpoint: independent and coherent outer strides

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Independent outer stride](notes/mixed-crt-path-with-independent-stride.md): while retaining the full public predicate and actual \(R\ne R'\), a true inner \(p,p,q\)-path can be accompanied by two actual outer \(m\)-strides at its **same exact nonzero** score. The third axis \(m\) is smaller and coprime to \(pq\); an asymmetric choice reaches \(m\asymp n^\kappa\) for any fixed \(\kappa<\delta\) under \(T\ge n^{5+\delta}\). A single independently prescribed small modulus is also possible, with a different weight. The proof extends to every polynomial density and uniformly polynomial-height integral cubics after a finite sign/monotonicity partition. It does not assume the extremal density is critical.
* [Coherent third modulus](notes/coherent-third-modulus-crt-path.md): the outer \(m\) can also be forced onto the actual inner top contact with a further accounted loss. At common score the bottom score is then \(m\)-divisible; for pure cubes and squarefree inert-prime \(m\) this makes the bottom **actual length** \(m\)-divisible as well. The actual resultants satisfy \(p^2 q m^2\mid R,\ m^2\mid R'\), retaining the open/closed \(q\)-distinction. No genuine four-vertex \(p\times m\) square is asserted if the two \(m\)-classes coincide.
* [Closed-square actual length diversity](notes/closed-crt-square-actual-length-diversity.md): a sharp scalar fourth-energy bound on each fixed true length gives a conditional upper for physical squares, and a quantitative effective-diversity lower if that closed branch carries the forced mass. Distinct normalizations are proved for unrestricted, independent and coherent outer factors. There is not yet a generic upper on the length profile or on the true open branch.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-independent-and-coherent-outer-strides). Use the third divisor on the actual companion and the true crossed factors to try a scalar mean, not a fourth congruence-only projection. The refreshed literature comparison in the independent-stride note distinguishes the still-open scalar fibre from known two-/three-coordinate results.

## Latest checkpoint: true mixed CRT paths on the public off-diagonal

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [A mixed CRT path on the full public predicate](notes/target-scale-mixed-crt-path.md): at \(n\asymp\sqrt M\), any excess \(T\ge n^{5+\delta}\) forces \(\gg T/(P_0\log^2 n)\) actual collisions with an inner block containing two true \(p\)-stride edges and a crossed \(q\)-edge, \(p,q\asymp P_0=n^{1/2+\delta/8}\). The lower still holds with all public exclusions and actual \(R\ne R'\), using per-path divisor prunes rather than subtracting the entire target-scale complement. In pure cubes the fourth edge either closes an actual CRT square with \(p^2q^2\mid R\) or has \(q\nmid H,d\) and \(q\) divides exactly one crossed resultant factor. This is a necessary structure, not yet the corresponding mixed upper.
* [Two actual paths at a rich exact level](notes/popular-exact-levels-of-mixed-crt-paths.md): exact Cauchy transfer preserves a lower \(\gg T/(P_0^2\log^4 n)\) for internally and mutually distinct comparisons of unequal resultants. Many exact nonzero levels have polynomially many endpoint-disjoint paths with pairwise different raw resultants. On the closed branch each level can use one common ordered prime pair; the open branch has a true extra tag not dividing the subtotal. The stronger two-path marking is not asserted to meet every public exclusion.
* [Pair-injective extraction](notes/prime-pair-injective-stride-inverse.md) makes both original prime strides private on a common actual \(pq\)-injective set. [Regular light reduction at all polynomial densities](notes/regular-light-stride-reduction-and-sharpness.md) and [nondegenerate row banks](notes/nondegenerate-prime-stride-row-banks.md) show a sharp \(M^\eta n^4\) averaged exact upper would suffice even restricted to light regular rows with unequal local derivatives. A true interval shows the \(n^4\) scale cannot generally be lowered.
* [Deeper isolated modular obstruction](notes/critical-stride-hensel-depth-barrier.md) has pure-cube light rows, exact valuation one, and Sidon-scale ordinary row differences, but exceeds the proposed scale modulo normalized \(p^5\) and \(p^6\); it is not an integer-energy counterexample. [Exact-moment bin trimming](notes/exact-moment-weighted-prime-power-bin-pruning.md) removes a small adaptive list of global cube bins at depths four through six for most primes of the **same** \(A\). Arbitrary row-dependent centers are not covered.
* [Pinned gap curves](notes/one-root-adaptive-pinned-gap-curves.md) extend the fixed-level cut to a degree-two selector depending on one actual unknown-side root, on the stated long derivative-gcd branch. This does not force a selector on the paths. Four local CRT-path divisibility facts compile in [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) (1790-job full build, no sorryAx in those declarations); three exact regression files pass.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-public-off-diagonal-crt-paths-and-actual-mean). Target a true upper for the open-path versus closed-square exact common level, or exploit an independent smaller outer stride without losing the one-contact gain. Do not replace the estimate with a single modular energy.

## Latest checkpoint: target-scale prime strides and sharp restricted fibres

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Target-scale prime-stride inverse](notes/target-scale-prime-stride-inverse.md): at \(n\asymp\sqrt M\), a genuine \(T\ge n^{5+\delta}\) excess forces polynomially many nonzero exact levels with two different small prime strides and polynomially many **endpoint-disjoint actual light-class representations** on both sides. For pure cubes one side can be made private to its stride prime. This no longer assumes near-maximal \(n^6\) energy. A proved norm reduction shows the missing averaged **integer scalar** energy estimate is \(\sum_{p\asymp\sqrt n} E_p \ll M^\eta n^4\) over a full-order set of primes; the sharp curved lift does not prove it.
* [True affine projection witnesses and fixed-level curve cut](notes/long-affine-cubic-projection-witnesses.md): explicit genuine all-long critical inputs separate the scalar and lifted fixed-level overlaps by a factor \(\asymp n\), and need \(\asymp n\) adaptively supplied conics per first chord in the stated family. This has only linearly many blocks per level and is not a counterexample to the scalar target. Conversely, at any exact nonzero \(d\), an arbitrary supplied bounded-degree curve coupling the true ordinary and curved displacement limits the matching block to \(O(M^\eta n)\), even if chosen after the complete opposite block.
* [Ordinary-displacement curve cuts](notes/adaptive-ordinary-chord-difference-curves.md): fixed and one-root-adaptive nonvertical bounded-degree curves, and full-first-chord-adaptive nonvertical quadratics, each cost only \(O(M^\eta n^4)\) per curve in the mixed count. An explicit actual cubic gives a sharp exception to automatic divisor multiplicity with full-first-chord adaptivity. Higher-degree components away from lines and parabolic conics have a separate weaker bound.
* [Short-cluster and repeated-weight fixed-level bounds](notes/fixed-level-short-cluster-bounds.md): a nonzero repeated weight gives the target \(O(M^\eta n)\) pointwise; this closes at most three commensurate clusters at critical width and a true long-modulus branch. For four distinct critical clumps the marked bounds range from \(n^{4/3+o(1)}\) to the linear target on the double-vanishing Taylor sector; the general four-clump sector is still open.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-target-scale-strides-and-actual-projection-barriers). Three finite regression scripts and the embedded affine witness checks pass; these do not establish the unrestricted bound.

## Latest checkpoint: sharp curved-gap chord energy and primitive fibre expansion

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Curved-gap chord energy](notes/cubic-gap-curved-chord-energy.md): every actual weighted long-chord subset has sharp \(O(M^\eta (\sum w^2)^2)\) fourth energy after lifting to \((h^3+4kh,V)\), or equivalently \((V,L)\) with \(L=hS^2\). This proves divisor-many lifts for each genuine exact \((d,N\ne0)\) actual-center norm row. It is not the ordinary planar chord result or a bound for the scalar projection. [Finite checks](experiments/curved_gap_chord_energy_checks.py) include the absence of projected distinct-vertex four-cycles in nonzero \(L\)-fibres.
* [Primitive fibre expansion](notes/primitive-center-fibre-expansion.md): same-score actual center quotients have near-maximal fixed-order signed-sum and product expansion under independent weighted sampling. Even whole-outer-adaptive rational GAPs of rank \(o(\log\log M)\) and polynomial side lengths are too small, without imposing generator height. Independent bad-pair bounds do not transfer to root-shared cycles; the included model separates those laws.
* [Simple-pole and re-pairing obstruction](notes/repaired-center-simple-poles-and-primitive-overlap.md): the formal true square relation is unramified at \(\Gamma=\infty\); generic alternate center quotients are algebraically independent at fixed score. [One genuine family](experiments/repaired_center_overlap_checks.py) has long roots and bounded disjoint-score gcds but two same-block re-pairing denominators sharing a macroscopic factor. This is a pointwise counterexample only.
* [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean): two further chord identities pass full build (1790 jobs), with propext and Quot.sound and no sorryAx in those statements. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-curved-chord-energy-and-the-missing-projection-transfer).

## Latest checkpoint: primitive center denominators and outer-adaptive pole cuts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Primitive denominator reduction](notes/true-center-quotient-primitive-denominator.md): the extremal true center quotient has an effective original-gap denominator \(B_*\ge M^{2-8\rho}\), with only \(M^{6\rho}\) cancellation from the actual two-gap product. Its denominator cannot live in a supplied short list, even after the exact score or complete other block has been read. Common-denominator rational progressions of polynomial height are one such excluded model, regardless of length.
* [Whole-outer-block transfer](notes/outer-adaptive-pole-obstruction.md) gives small mixed gcd with an arbitrary preselected nonzero polynomial-height integer label of the **complete other block**, not just one chord. This removes marked rational images with coprime pole degrees even when both functions depend arbitrarily on the full outer block. The same argument covers suitably ramified Newton supports. It does not establish that a generic collision satisfies any such curve. [Finite exact regression](experiments/outer_adaptive_pole_checks.py).
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-full-outer-gcd-and-pole-ramification): seek a genuine forced pole/curve relation or a different multiplicity bound on the diffuse true score fibres. Do not replace the unrestricted comparison by an assumed outer curve.

## Latest checkpoint: true center quotient and primitive square-prime obstruction

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [True normalized center quotient](notes/normalized-true-center-quotient.md): for \(\Gamma=(uS_u^2+vS_v^2)/(uv)\) the exact \((d,\Gamma)\) row is subpower after removing the cubic-image exceptional subtotal at the absolute fifth scale. The three previously independent projections satisfy \(4d=r(4J-3\Gamma)\). True positive linear directions \(H=ax+by\) of an actual other chord have a fourth-scale squared profile. They can be compared to \(\Gamma\) at a dominant prime with \(v_p(N-uvH)=1\), retaining true local polarity. This does not say that \(v_p(N)=1\).
* [Primitive actual square-prime obstruction](notes/actual-center-norm-square-prime-obstruction.md): one residue-injective critical-size input for a given large \(p\) can contain linearly many true public \(v_p(N)=2\) tuples, even with long gaps, bounded common raw resultant gcd, and distinct classes. A genuine fixed-gap lattice inequality gives a saving for each specified \((u,v,p)\) but does not average to target. Thus a pointwise absence argument is false; a true weighted many-prime prune remains conceivable.
* [Lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks five further algebraic identities, including the true quotient's exceptional Eisenstein factor and the parabolic determinant reduction to cubic convolution. Local full build: 1790 jobs; new declarations have only propext and Quot.sound. [Exact rational checks](experiments/normalized_center_quotient_checks.py) and [CRT/lattice checks](experiments/actual_center_norm_square_obstruction_checks.py) passed. Nonalgebraic estimates are not claimed formalized.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-true-center-quotients-and-genuine-depth-two).

## Latest checkpoint: actual quadratic-center norm and shifted-product cuts

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Actual center-norm extraction](notes/actual-center-norm-positive-extraction.md): positive Fourier banking on the genuine antisymmetric chord label \((x-y)(x+y)^2\) forces a large divisor of \(N=uS_u^2+vS_v^2\ne0\) on a logarithmic fraction of an assumed excess, with true unit endpoints in the norm and the actual normalized \(r=-uv\) a local square. It need not rely on \(d-Hr\). An independent smaller prime dividing this same actual norm can also be composed with the dominant \(p\mid d-Hr\) comparison. Small-prime unit removal has a separately stated extremality hypothesis or an unconditional threshold.
* [Shifted-product character cuts](notes/normalized-resultant-jacobi-sieve.md) give fifth-scale bounds for genuine power-class and cubic-image tests including when the cubic comparison value is critical. [Mixed polynomial masks](notes/normalized-resultant-mixed-polynomial-masks.md) extend the cellwise mark to active mixed factors and improve the affine-in-one-label case. These uppers exclude even modest cell-adaptive lists for the dominant quotient; they do not supply such a list.
* [Exact valuation and ratio classes](notes/normalized-tag-ratio-class-and-exact-prime-valuation.md): the genuine dominant tag \(d-Hr\) may be restricted to \(v_p(d-Hr)=1\) and either actual local polarity of \(r\), or a fixed joint local gap/center/cofactor signature. There is a separate absolute fifth-scale cut for prescribed ratio classes \( [(d-Hr)/r]\), improving to \(M^\eta n^{9/2}\) per choice on the specified long primitive branch. No global norm identity for the synthetic tag follows.
* [Cubic-length quotient](notes/normalized-length-cubic-quotient-profile.md): on the stated nonexceptional actual blocks, exact \((d,J)\) is also subpower for \(J=-(u^3+v^3+4k(u+v))/(4uv)\). Its independent dominant length comparison and a shared \((J,r)\) bank give another genuine modular comparison of the true centers, not the same-prime synthetic tag.
* [Finite regression](experiments/normalized_jacobi_and_norm_regression.py) checks Jacobi multipliers, cubic critical fibres and exact positive norm banks. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-actual-center-norm-divisors-and-mixed-kernels) targets the actual norm's weighted large-prime distribution, not just another class assumption.

## Latest checkpoint: exact normalized resultant profiles

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Normalized resultant profiles](notes/normalized-resultant-profile-and-signed-mean.md) give a fourth-scale absolute deletion of the true re-pairing resonance. After that, each exact \((d,r)\) with \(r=R/(h_1h_2)\ne0\) has subpower many true lifts. This independently closes equal normalized resultants, fixed differences, bounded-degree exact comparison curves, and subpower reduced cofactor branches at fourth scale.
* The same exact squared-norm bound allows a **direct real signed test** \(p\mid d-Hr\ne0\), with \(H\) an actual ordinary factor of the other normalized resultant. At a hypothetical critical-density excess \(T\ge n^{5+\delta}\) it retains a logarithmic proportion of genuine marked tuples without any artificial shear. An independent shared bank \(q\mid r-r'\ne0\) costs only one more logarithm after summing its prime labels. A different normalization forces \(q^2\mid r\) and \(pq\mid d-Hr\), with its stated power loss. None of these divisibilities is being treated as an exact curve or a bulk upper bound.
* [Finite regression](experiments/normalized_resultant_profile_checks.py) checks the actual re-pairing identity, genuine fixed-\((d,r)\) resonance, and finite signed bank counts. [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-exact-normalized-resultant-profiles).

## Latest checkpoint: global adaptive cuts and the primitive crossed direction

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Global norm–resultant hypersurfaces](notes/global-cross-norm-resultant-hypersurface.md) give a fifth-scale upper for any supplied bounded-degree \(F(N,W,R/W,R')=0\) after only the first actual chord, without enumerating \(N\). The proof treats both elimination-resultant degeneracy and an algebraically moving fourth-gap identity. [Exact norm–subtotal cuts](notes/crossed-norm-subtotal-cuts.md) give fourth-scale upper bounds for supplied curves adaptive after chord 2, and prune both small coordinates of the true primitive norm direction.
* [Shared normalized-factor banks](notes/crossed-norm-shared-factor-banks.md) allow one or two actual endpoint congruences on each of \(R/W\) and its partner, on the same dominant \(p\mid N\) tuples. The genuinely matched shared bank has identical total profiles on its two sides. This sharpens the signed variance budget but still gives congruences, not an exact hypersurface.
* [Fixed-norm CRT barrier](notes/fixed-crossed-norm-crt-curve-obstruction.md): a verified positive two-dimensional grid at one crossed norm with three true prime marks requires polynomially many bounded-degree resultant curves. It is not a high-mass primitive counterexample: its common scale forces a bounded primitive direction denominator, and the new absolute pruning removes it.
* **Lean verification:** [CrossedNormResultantAlgebra.lean](GoldbachResearch/CrossedNormResultantAlgebra.lean) checks eight polynomial identities. Full local Lean 4.36.0 build passed (1790 jobs); printed declarations use only propext and, for some, Quot.sound, with no sorryAx. Analytic, ideal-theoretic and divisor estimates are not formalized in that module.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-global-adaptive-and-primitive-crossed-cuts): exploit the actual large primitive direction at high mass, or find a genuinely independent input. The norm and resultant congruences alone do not establish the required algebraic cover.

## Latest checkpoint: crossed norm and resultant compatibility

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Crossed norm and adaptive resultant curves](notes/cross-norm-adaptive-resultant-curves.md): in a different pairing of the four genuine chords, one coordinate of the algebraic norm is an actual factor of \(R\). At each supplied exact norm, a chosen bounded-degree curve in the *two true resultants* has first-scale \(M^\eta n\) cost, including the zero elimination resultant and zero binary norm branches. A verified positive family with distinct roots satisfying the public predicate attains linear size in one such fixed norm/curve, so uniform subpower for that marked fibre is false. This does not estimate the unrestricted off-diagonal.
* [Crossed residue banks](notes/crossed-norm-and-resultant-prime-bank.md): an actual positive resultant grid in the original pairing is compatible with the signed norm selection in the crossed pairing. A finite-field row/column bound gives independent prime labels \(p\mid N,\ q\mid(R-R')\) on the same nondegenerate true tuples, with only logarithmic aggregate loss when \(\kappa+6b<\delta\). Both tags are nonzero; no exact short curve list follows from the congruence.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-crossed-norm-and-true-resultants): either bound the joint achieved norm/resultant tag distribution, or supply an independent structural restriction. Do not treat residue alignment as exact resultant equality; the latter diagonal is already closed.

## Latest checkpoint: singleton norm shears, small-prime masks, and coupled discriminants

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Short cofactor shears](notes/short-shear-cofactor-prime-mean.md) control most integer slopes from a short common family while retaining the real cofactor difference. A single tiny rational or [fixed algebraic slope](notes/gaussian-cofactor-singleton.md) retains both exact labels and yields an unconditional dominant-prime signed lower. Each supplied exact Gaussian/encoded tag costs only \(M^\eta n^2\) after removing repeats and a fourth-scale same-gap branch. The tags are not supplied in bulk; the unperturbed cofactor slope still needs a separate estimate.
* [Paired discriminants](notes/three-tag-paired-discriminant-cuts.md) give a fourth-scale bound per supplied common square class and quantify why independent local square tests do not yield extra prescribed CRT residue classes. The same note gives genuine long, primitive three-tag witnesses. [Primitive cube norms](notes/primitive-discriminant-cube-norm-cut.md) reduce the per-norm count to \(M^\eta n\) in the actual pure-cube primitive square-class branch, including resonance. Neither governing marking has been forced.
* [Adaptive masks at small primes](notes/fixed-defect-weighted-sieve-masks.md) use higher moments and the exact ordinary-gap squared norm to rule out narrow modular patches or logarithmically short score lists on almost all the energy even at \(p\asymp n^{1/j}\). Arbitrary thick scalar carriers have not been linked to these ordinary-gap restrictions.
* [Durable successor](checkpoints/cubic_5737_and_cycles.md#follow-on-norm-tags-and-small-prime-restrictions): combine the true discriminant/norm compatibility with an upper, or prove the missing exact/coarse structural input. The analytic extracts do not by themselves prove absence of generic off-diagonal configurations.

## Latest checkpoint: signed dominant-prime averages on actual gaps

**The unrestricted \(M^\eta n^5\) scalar cubic target remains OPEN.**

* [Dominant-prime actual-gap mean](notes/dominant-prime-actual-gap-profile-mean.md): both ordinary-gap profiles have an exact fourth-scale squared norm. The additive large sieve bounds their centered prime variances without charging the eighth moment. This proves a genuine signed prime average for nonzero \(d-h_1h_s\), even for adaptable bounded-degree relation graphs on those two actual lengths. Two additional independent positive cofactor phases retain true nonzero cofactor mismatches in the two separate blocks; the product of all three prime labels can approach \(n^{1+2\delta}\) if \(T\ge n^{5+\delta}\), with only logarithmic loss after summing. It is not a modulus on a single tag and no matching survivor upper is proved.
* [Actual cofactor phase deficit](notes/signed-cofactor-prime-deficit.md): the different, synchronized \(d-h_s\Delta C\) still lacks an inner exact joint-energy bound. The outer variance is now controlled; all odd multiplicative characters cancel by true orientation switching. The remaining loss is the coincident exact cofactor labels, not the modular off-diagonal. [Inert-prime rank classification](notes/inert-joint-cofactor-score-rank.md) distinguishes rigid two-label coincidence in one pair comparison from valid higher-order rank two; actual witnesses disprove treating the opposite-cofactor sign as the same diagonal.
* [Contracted heavy carriers](notes/contracted-carrier-chord-stars.md): coarea on shared actual triples forces single-chord mass inside contracted coordinate boxes. A three-point determinant bounds genuine repeated-root stars in thin physical transverse slices, including a genuinely lower-multiplicity example. This does not force thinness or an interval model in an unrestricted carrier.
* [Durable continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-signed-actual-gap-mean-and-independent-cofactor-phases): next bound the compatible nonzero three-tag survivors, control exact cofactor-label energy, or seek an independent input. These are proven restrictions/extractions, not a claim of a full proof.

## Latest checkpoint: adaptive cuts on true gap and cofactor labels

[Adaptive gap–cofactor cuts](notes/adaptive-gap-cofactor-hypersurface.md) prove the fifth-scale bound for bounded-degree surfaces in a true gap and two true cofactors after four actual anchors, with a computable nonzero Laurent boundary test. Every bounded-degree two-cofactor curve passes it. Homogeneous cofactor relations, and each supplied joint tag consisting of the cofactor difference and total signed length, cost only the fourth scale. No step forces a short list of such tags for the unrestricted off-diagonal. The main cubic estimate remains **OPEN**.

## Latest checkpoint: actual cofactor weights and heavy-score carriers

**The unrestricted \(M^\eta n^5\) cubic target remains OPEN.** Two independent structures give rigorous reductions, with their remaining inputs separated.

* [Actual cofactor-score weights](notes/cofactor-score-psd-and-signed-banks.md): a true cooperative root weight on a third chord permits adaptive reflected cofactor-score shears. At a dominant modulus the positive-frame diagonal budget rules out separating that bank by one exact cofactor. A signed difference of two positive frames cancels this artificial diagonal exactly; a new divisor elimination gives the genuine joint three-chord triangle count \(M^\eta n^3\) and therefore the desired \(M^\eta n^4\) exact-zero term. Every supplied exact signed tag also has a fourth-scale bound, without forcing a short list. The signed nonzero modes remain; a genuine prime-angle example rules out pointwise positivity, not a prime-averaged estimate.
* [Heavy-score structure](notes/heavy-score-dual-and-penalized-carriers.md): the dual inequality forces additive energy on the representative heavy levels themselves. A true dense rank-one carrier of sufficient pitch is excluded in pure-cube penalized extremizers at arbitrary composite steps, including ramification. Balanced rank two does not follow from small doubling and spread alone; an actual such carrier would force high overlapping pair-score mass along its short transverse axis. A precise Taylor/divisor cut excludes that concentration in narrow physical root packets. A separate actual-anchor bound forces real single cubic chord scores on a positive subpower fraction of all differences of representative near-maximal heavy levels; it does not isolate every transverse fibre. This does not force a short packet or a rank-one carrier for the unrestricted input.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-adaptive-cofactor-weights-and-heavy-score-structures): the cofactor route now requires a signed prime-mode estimate with the real third-chord weights. The heavy-score route requires control of arbitrary spanning roots in potentially balanced carriers, or a structural route that does not assume near-maximal score multiplicity.

## Latest checkpoint: reflected row distribution and exact exclusions at large pitch

**The unrestricted \(M^\eta n^5\) cubic target remains OPEN.** The dominant reflected inverse is now simpler and sharper; bounds on the weighted generic remainder are still absent.

* [Reflected pair rows and prime averages](notes/reflected-pair-rows-and-dominant-moduli.md): unsigned ordinary, depressed quadratic, and cubic row labels with a signed scalar score have divisor-size nonzero same-row multiplicities. This gives \(O(M^\eta n^4)\) for every fixed reflected discrepancy, and removes the extremal/trimming assumption from the dominant-modulus inverse by summing the true nonzero labels before discarding repeats. The three independent inverses do not assert simultaneous congruences. For the ordinary reflected label, the large sieve gives error \(O(M^\eta(M+P_0^2)n^4/P_0)\) over primes of size \(P_0\), after keeping their shared zero Fourier mode separate. This proves a harmonic-scale distribution, not cancellation of the original moment.
* On the surviving ordinary reflected tuples, a fixed actual corner, outer score and exact reflected discrepancy now give just divisor-many completions in the pure cubic; its apparent zero eliminant is impossible by monotonicity. Exact score resonance and opposite equal signed lengths are separately removable after the prime sum. The four polynomial identities are [formalized and built in Lean](GoldbachResearch/ReflectedChordAlgebra.lean), with no sorry axiom in those algebra statements.
* [Fixed-corner rational curves](notes/fixed-corner-fermat-rational-curves.md): outside cube and twice-cube scalar exceptions, the rational degree-at-most-three curve route reduces to plane sections; prescribed rational sections at those heights cost divisor-many at fixed corner. The only integral one-infinity-place rational plane cubic is the twice-cube family, which is negligible with the **correct normalized budget** on unit CRT squares with \(pq\gtrsim M^{1/3}\). This does not control genus-one sections or the diffuse surface.
* [True-phase vertex obstruction](notes/true-phase-vertex-square-trace-obstruction.md): actual cube phases on balanced CRT cells can have \(|F|\) above the fourth-trace signal threshold but a large negative **vertex**-simple trace. This rules out a pointwise vertex-simple replacement using only scalar amplitude and cell degrees; it does not rule out an integrated theorem.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-reflected-row-distribution-and-arithmetic-cuts): retain normalized, nonzero, genuinely actual reflected discrepancies. Direct large sieve includes the shared zero mode only once; a mean upper including that mode cannot contradict the matched lower. Seek a joint score/ordinary selector or a true signed correlation bound, not another unweighted exact-gap estimate.

## Latest checkpoint: reflected length alignment with a dominant modulus

**The unrestricted \(M^\eta n^5\) cubic target remains OPEN.** A new extraction reaches a genuinely dominant modulus at the requested threshold, with a length-alignment pattern different from two ordinary CRT matchings.

* [Opposite auxiliary phases](notes/reflected-length-trace-with-dominant-modulus.md): on a maximizing input with \(T\ge n^{5+\delta}\), take \(p\sim n^a,q\sim n^b\) with \(a+b>1\), \(a+2b<1+\delta\). A nonnegative reflected convolution plus actual-root coloring and true product-cell injection gives \(\gg T/(p q^2)\) eight-distinct exact tuples per typical prime pair. The two actual marked chord lengths satisfy \(q\mid d_1,d_2\) and \(pq\mid d_1-d_2\ne0\) at a nonzero exact outer defect. This is reflection of an alternative root pairing modulo \(p\), not ordinary \(p\)-matching.
* The exact same-length branch is \(O(M^\eta n^4)\) by a divisor and binary norm, and the integrated repeat errors retain the correct prime normalization. Bounded prime label multiplicity gives an aggregate extraction \(\gg T n^{-b}/(\log n)^2\); it loses only the small \(q\) power. At \(M\asymp n^2\), the normalized **nonzero** length discrepancy \((d_1-d_2)/(pq)\) ranges through a polynomially sublinear list of integers. The [checks](experiments/reflected_length_trace_checks.py) verify the exact opposite-phase/length filter and the product-cell normalization.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-dominant-reflected-length-pitch): use the joint distribution of this nonzero length discrepancy and the genuine outer cubic score before taking any norm. Summing a separate estimate for every discrepancy still loses the required saving.

## Latest checkpoint: actual-edge coloring pushes the fixed-defect square beyond cube-root pitch

**The unrestricted \(M^\eta n^5\) cubic bound remains OPEN.** The new moment inverse reaches a genuinely larger range of CRT pitches at the original fifth-power threshold.

* [Actual-edge colors and aligned repeat costs](notes/edge-colored-crt-squares-beyond-small-moduli.md): on a maximizing input, color the actual inner edges, not vertices. The four-distinct-edge trace is bounded below by a positive Schatten term minus \(\sum_v \deg(v)^2\), even with parallel actual edges. For large-pitch typical primes, count forbidden outer repeats by fixing the **actual marked square** first, so their budget carries the same factor \((pq)^{-2}\) as the extracted mass. For \(a\ge b\), \(a+b<1\), \(2a+b<1+\delta\), this gives \(\gg T/(pq)^2\) eight-distinct exact tuples with nonzero common level when \(T\ge n^{5+\delta}\). The [finite tests](experiments/actual_edge_color_trace_checks.py) exercise both the chronological expansion and the variance on realized multigraphs.
* Comparable \(p,q\) can now give \(pq\) **above \(M^{1/3}\)** at critical density. This exceeds the explicit lower-completion range for the previous regular fixed-corner family; it does not imply a smaller generic fibre at those moduli. Repeated residue vertices have not been excluded.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-large-pitch-actual-edge-colored-fixed-defect-squares): switch the arithmetic test to the true fixed-corner cubic surface with pitch \(pq>M^{1/3}\) or estimate its weighted mean on external levels. Retain the actual square and aligned repeat budgets; a generic \(O(n^5)\) subtraction is no longer adequate at the new scales.

## Latest checkpoint: adaptive resultant curves and a regular fixed-corner obstruction

**The unrestricted \(M^\eta n^5\) cubic target remains OPEN.** The newest exact upper handles adaptive curves of two actual resultants after five anchors, not generic unequal resultants.

* [Adaptive resultant curves](notes/two-resultant-curves-from-five-anchors.md): after five actual anchors, any \(J\) prescribed polynomial-height bounded-degree curves \(G(R,R')=0\) with degree at most two in the second resultant cost \(O(M^\eta(1+J)n^5)\), at arbitrary density. A genuine unknown chord divides a nonzero eliminant against an irreducible cubic; reflection explains why degree two survives. One explicit cubic norm polynomial describes the higher-degree obstruction to the divisor step, and the map from the fixed-gap cubic to the two resultants is generically birational of projection degrees \(6,4\). This enables additional curve degrees under a tested norm restriction. [Exact algebra checks](experiments/two_resultant_curve_checks.py) cover 120 irreducible examples and the sharp boundary of the norm test.
* [Positive traces and the true off-diagonal](notes/positive-crt-traces-and-resultant-difference.md): finite matrix positivity simplifies small-modulus extraction and works for any prescribed pairs of partitions, without typical-degree or weight loss. The unpinched partial transpose directly at \(T\ge n^{5+\delta}\) yields actual paired blocks with a nonzero common score, distinct resultants, and \(p(qr)^2\mid R-R'\), for \(4(a+b+c)<\delta\). All three prime marks are determined up to divisors from the five anchors above. This therefore rules out reasonably long adaptive short lists of low-degree resultant curves, but supplies no list covering the diffuse off-diagonal.
* [All-unit fixed-corner obstruction](notes/fixed-corner-regular-crt-square-obstruction.md): a single actual set at \(n\asymp\sqrt M\) supplies \(\gg n^{2/3-a-b}\) long, genuine squares at a **fixed actual corner and fixed four outer roots** for each pair of selected sufficiently large inert primes. All four cells and both residue rows are distinct at the appropriate axes, exact resultant valuations are two and score valuations one, and the public exclusions and relative primitive gcd cuts are met. [A different construction](notes/one-corner-anchored-crt-square-family.md) also certifies as many distinct actual resultants in its fixed-corner fibre. These disprove a subpower fixed-corner completion claim, not the \(M^\eta n\) per-outer bound or the \(M^\eta n^5\) mixed mean.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-adaptive-two-resultant-curves-and-genuine-fixed-corner-families): the missing input is weighted dispersion across unrelated external levels or a proven sparsity/selectivity relation on large ordinary defects and unequal resultants. Do not replace it by false pointwise fixed-corner bounds or by a freely supplied resultant curve.

## Latest checkpoint: actual CRT squares at a fixed nonzero outer defect

**The unrestricted cubic \(M^\eta n^5\) bound remains OPEN.** The shorter trace below attacks the eighth target directly, without requiring the optimal sixth moment.

* [Mixed trace with actual outer roots](notes/anchored-crt-squares-at-fifth-threshold.md): integrate the four- or six-step actual-edge trace against \(|F|^4\) or \(|F|^2\). If \(T_8\ge n^{5+\delta}\), then most small prime pairs force \(\gg T_8(pq)^{-k}n^{-o(1)}\) eight-root equalities with distinct scalar scores, a true \(2k\)-edge CRT walk, and a **nonzero exact cubic subtotal** supplied by the outer actual roots. This works for \(k=2,3\) and \(k(a+b)<\delta\); arbitrary prescribed small coprime moduli have a weaker quantitative version.
* For \(k=2\) the matched actual square has \((h,D,\ell)\equiv0\bmod pq\) and resultant divisible by \(p^2q^2\). The outer block fixes \(\ell\ne0\), so only divisor-many prime labels are possible for it. This gives an explicit four-point arithmetic target weaker than sharp sixth-moment control. Neither a short ordinary-defect fiber nor a coarse shared-divisor upper meets the needed normalization.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-actual-crt-squares-at-a-fixed-nonzero-outer-defect): use the two distinct across-sign matching patterns on actual square endpoints together with the outer scalar level. Average the residual square count on the actual outer-level distribution; control repeated residue vertices separately if seeking genuine four distinct vertices.

## Latest checkpoint: primitive gap shapes and genuine different-class CRT hexagons

**The unrestricted \(M^\eta n^5\) cubic target remains OPEN.** The new exact families clarify what cannot follow from just the local matchings, and the arithmetic upper now cuts a small-shape stratum directly.

* [Primitive projective gap cut](notes/six-root-crt-hexagon-inverse.md#4-a-small-primitive-shape-cut-using-both-true-turn-moduli): the first true turn fixes the negative primitive gap direction to the positive direction modulo \(p\), and the second rotates it by the three-cycle modulo \(q\). When the positive triple is not constant modulo either prime, the two linear conditions give a lattice of determinant \(pq\). It has \(O(1+K^2/(pq))\) primitive directions of height \(\le K\), with the one-line case handled by primitivity. The pure/affine-cube Thue completion then gives \(M^\eta n^3(1+K^2/(pq))\), i.e. the sharp sixth scale for \(K\ll\sqrt{pq}\).
* [Genuine increasing-prime hexagon family](notes/genuine-primitive-crt-hexagon-family.md): an explicit secant construction gives six actual positive and pairwise far-separated roots with equal cubic sums, macroscopic ordinary and square defects, and both cyclic matchings at prescribed growing \(p,q\). The actual Vandermondes have bounded common gcd and **different** rational cube classes (certified mod \(7\)). All nine scalar chord polynomials after removing the required two matching factors are pairwise coprime. [Deterministic checks](experiments/genuine_primitive_crt_hexagon_checks.py) give 36 chord certificates and the exact integer identity. The construction does not give a bulk sixth- or eighth-moment lower bound.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-primitive-projective-shapes-and-exact-different-class-hexagons): generic large primitive shapes with genuinely different cube classes remain. Both turn congruences impose a real arithmetic incidence, not an exact shape identity. Any successful completion needs an average on the actual fixed-score shape distribution, or an independently forced structure beyond local matching.

## Latest checkpoint: six-root CRT hexagons and Vandermonde cube classes

**The unrestricted fixed-cubic \(M^\eta n^5\) eighth moment remains OPEN.** The sixth-root inverse narrows attention to an explicit matched arithmetic count, and a new multiplicative stratum of it is closed.

* [Six-root CRT inverse](notes/six-root-crt-hexagon-inverse.md): \(T_6\ge n^{3+\delta}\), forced by \(T_8\ge n^{5+\delta}\), produces six distinct actual roots with equal scalar sums and two cyclic matching congruences, at most small prime pairs. The sharper nonreal trace error is controlled by \(2N\) vertex dimensions using the positive inertia of the actual weighted transfer, not by the number of edges. The reduction also works for any prescribed small coprime moduli (with a quantitative weaker count), including deep prime powers. An independent spectral proof and exact small-matrix audit checked the inertia bound.
* [Vandermonde difference-product cube classes](notes/six-root-crt-hexagon-inverse.md#3-a-signed-symmetric-tag-and-what-remains): the ordered Vandermonde is congruent on both three-way matchings because the relative permutation is even. For pure or polynomial-height affine cubes, **one prescribed cube class of the same-side product of three differences** and one fixed signed triple score have only \(M^\eta\) actual lifts. Primitive gap shapes are bounded by the uniform diagonal ternary-cubic theorem; fixing the shape leaves a uniform binary Thue equation. This gives \(M^\eta n^3\) for the marked sixth-moment sector and \(M^\eta n^5\) for eighth collisions with that marked triple class after two singletons. For a fixed general cubic the same argument gives the weaker \(M^\eta(1+\min(n,M^{1/3}))\) fixed class/score bound, with a subpower exception for certain special shapes. The [finite checks](experiments/crt_hexagon_vandermonde_checks.py) cover 3,600 gap shapes and 600 signed CRT tags.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-six-root-crt-hexagons-and-vandermonde-classes): ordered Vandermondes congruent at the two actual primes need not share a rational cube class. The next independent target is a weighted average for the genuine nonzero-Vandermonde-difference hexagons, or a local signed score estimate strong enough to replace it. An \(M^\eta n^3\) hexagon average for arbitrarily small prime exponents would give the sharp sixth and hence the requested eighth bound.

## Latest checkpoint: a fifth-power CRT inverse and the actual reflection sieve

**The unrestricted fixed-cubic \(M^\eta n^5\) moment remains OPEN.** This is a structural inverse at the requested exponent, with a concrete modular link to a target-scale cut on the real square-sieve weights.

* [Degree-normalized CRT trace](notes/target-threshold-weighted-crt-walks.md#5-short-walks-at-small-prime-scales-eight-distinct-actual-roots): any \(T\ge n^{5+\delta}\) forces true eight-root alternating CRT relations at most small prime pairs \(p\sim n^a,q\sim n^b\) when \(4(a+b)<\delta\). The normalized multigraph trace needs no maximum degree cap and no single-edge cell assumption. It forces eight **different actual roots**, with count \(\gg T n^{-4(a+b)-o(1)}\) per good pair; it may repeat residue vertices. The earlier near-\(n^6\) hypothesis is not required. [Matrix and gauge checks](experiments/weighted_crt_walk_checks.py) exercise the spectral identities.
* [Marked actual candidate weights](notes/divisor-sieve-ordinary-moment-pencils.md): bounded-degree ordinary/square moment pencils with four actual anchors, and algebraic tags with valid exact eliminants, give \(M^\eta n^5\) bounds even for unrealizable fourth endpoints. For the native reflection condition \(3pD^2=(4m-p^3)H^2\), the naïve resultant vanishes identically, but integrality of \(m/p\) forces \(H\mid D\) if \(H\ne0\). This closes its entire exact branch by five-anchor divisors, and its modular average on test primes of size \(n\); [425 exact candidate and finite-field checks](experiments/divisor_sieve_ordinary_pencil_checks.py) included. Local square solvability alone does not force reflection or a pencil.
* [Coupling the two](notes/target-threshold-weighted-crt-walks.md#6-the-actual-connection-to-the-native-reflection-sieve): every actual CRT octagon has full ordinary and square defects zero modulo \(pq\), hence does pass the native reflection congruence and ordinary alignment at these small primes. The nonzero-tag average from divisor enumeration is still \(M^\eta n^{6-a-b}\), larger than the extraction scale. Excluding the exact-zero branch or applying the length-\(n\) sieve-prime estimate at the smaller primes would not resolve that loss.
* [Vertex-color trace](notes/vertex-colored-simple-crt-cycles.md) obtains longer truly vertex-simple cycles at larger prime ranges by a Hermitian Schatten argument. The universal origin peak can make a raw high-order count uninformative, so the [signed local score discrepancy](notes/simple-crt-cycle-signed-score-discrepancy.md) cancels polynomial score backgrounds and provably suppresses the origin and narrow rational neighborhoods. This is a signed comparison of exact weighted scores, not an unsigned count improvement.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-a-target-threshold-crt-inverse-and-native-reflection-connection): seek a weighted upper on the nonzero reflection tags with the actual two turn pairings, or a bound for the signed local cycle-score discrepancy. An upper for a larger unweighted gcd stratum with an \(o(T)\) factor alone does not match the normalization of the trace lower bound.

## Latest checkpoint: keep the exact phase through deep congruencing

**The unrestricted \(M^\eta n^5\) cubic target remains OPEN.** The new theorem is an absolute target-scale cut for an additional deep congruence, not a claim that the generic long primitive collisions satisfy one.

* [Exact primary phase plus deep modular labels](notes/mixed-exact-modular-sixth-deep-pitches.md): at \(g=\prod p^b\) of polynomial height with every odd prime exponent sufficiently large and regular actual roots, the mixed sixth is \(O(M^\eta(1+M/g)n^3)\), without any terminal residue-population bound. Retaining the original phases through each congruencing step forces only \(O(1+M/g)\) actual ordinary index defects in the final cells. The same proof composes across the deep prime factors of \(g\).
* The [moderate-valuation bound](notes/mixed-exact-modular-sixth-deep-pitches.md#moderate-valuations-and-the-complete-fixed-form-extremal-cut) costs \(R^3(1+MR^2/g)\), \(R=\prod p^{w_p}\), with allowed Wronskian valuations \(w_p\le b/10\). On the affine extremal records, when the global rank polynomial is primitive at the modulus primes, all large rank valuations fall in locally compressible residue progressions. This removes a single prescribed auxiliary deep-modulus atom at \(o(T)\), even on singular roots, for \(g\ge M\). The bound also extends to heterogeneous regular forms selected after two actual anchors, by the exponent argument and strong Hensel. An independent audit checked the retained phases, adjugate, CRT and extremal exponents; [240 adjugate and 50 terminal CRT checks](experiments/mixed_exact_modular_pitch_checks.py) verify the integer identities.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-keep-the-exact-primary-phase-at-deep-moduli): at the actual \(n^5\) threshold there is still no proved covering by such congruences. For native \(p^2\) or two distinct primes, use the existing averaged cuts when the direction or the auxiliary tag genuinely qualifies; do not substitute the deep, uniform result for a shallow prescribed modulus. Next tie a rank/defect restriction to the actual primitive six-root square-detector weights, or derive one from a weighted inverse on the exact scalar equality.

## Latest checkpoint: adaptive auxiliary equations and moving modular selectors

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** One auxiliary condition now suffices in a genuinely adaptive two-anchor count, but it is not forced throughout the diffuse primitive remainder.

* [Separable equations after two actual anchors](notes/two-anchor-separable-polynomial-cut.md): \(M^\eta n^3\) for six actual roots (and \(M^\eta n^5\) for eight) with one exact nonredundant, slot-specific polynomial relation in addition to the primary equality. The proof is coefficient-uniform and allows parallel slots, including all but one at a common slope. This bounds any genuine degree-bounded algebraic cut whose interactions can be exposed by freezing two roots, and adaptive nonzero binary norm constraints on two such labels. An independent audit checked the exponent and the uniform use of Wooley.
* [Prime-power and prime-average versions](notes/two-anchor-separable-polynomial-cut.md#5-one-auxiliary-prime-power-congruence-with-actual-occupancy): the deep regular congruence bound can use **actual** residue occupancy from the final weighted cells in Wooley's argument. A separate divisor argument gives the correct shallow \(p^2\) **average** at critical density without regularity, even with moving offsets, when the slot polynomials are fixed across the primes. It does not give the uniform shallow bound at a specially selected prime.
* [Moving modular defect filters](notes/moving-modular-defect-selectors.md): arbitrary primitive homogeneous directions on the actual ordinary/square defects, changing with a composite \(q=p_1p_2\asymp n^2\), have a target-scale average in the exact scalar fibre. Nonzero determinant incidence makes this independent of the choice of slope. The affine version uses three primes. Fixed-degree algebraic tags can already vary among roots at individual primes, by enumerating nonzero resultants and solving exact rational-coordinate equations on the zero branch.
* [Noncoverage examples](notes/fixed-two-anchor-primitive-ap-obstruction.md): one critical-size sparse set has \(\Theta(n)\) true tuples sharing the **same** two marked roots, passing public and long cross-primitive checks; a list of short score progressions needs \(n^{1-o(1)}\) members for squarefree steps and at least \(n^{2/7-o(1)}\) for arbitrary steps. This is only a pointwise obstruction for those anchors; other relations remove the example and no energy-scale counterexample follows. A [separate transverse line](notes/primitive-transverse-cubic-line-witness.md) independently checks all marked triple and resultant square/cube separations.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-adaptive-separable-and-moving-modular-defect-cuts): keep the exact primary phase to eliminate the terminal occupancy loss at deep regular moduli, and couple the resulting local estimates to primitive signed sieve weights. Exact or modular selectors are useful only with independently proved coverage at the target scale; do not infer such coverage from the displayed examples or a moduli average.

## Latest checkpoint: score congruences and the prime-square digit obstruction

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The long primitive extremal reduction is sharpened by two unconditional auxiliary restrictions and a quantified modular obstruction.

* [Positive periodic score filters](notes/positive-score-congruence-extremal.md): the \(6+2\) shift argument also works with a positive finite cyclic measure. Thus one prescribed large modulus class of any nontrivial fixed extra exact score form, including a dispersed subtotal progression, is \(o(T)\) at the affine extremal records if all coefficient-difference quotient moduli are large. No polynomial collection of adaptive classes is removed for free. The separate [absolute fixed-score progression mean](notes/fixed-score-progression-square-mean.md) allows a squarefree-step progression of \(O(n^2)\) terms, independent of its physical diameter.
* [Uniform moment-defect plane](notes/uniform-moment-defect-plane.md): a line of actual \((h_1,h_2,h_3)\) defects costs \(M^\eta n^5\), uniformly in polynomial-height cubic coefficients; a point costs \(M^\eta n^4\). The coefficient-uniform weighted two-phase sixth moment follows by the explicit prime covering and nonsingular congruence estimate in Wooley's proof, not just its fixed-coefficient statement. An anisotropic determinant cutoff \(\max(|a|M^3,|b|M^2,|c|M)\gtrsim M^6/n\), or a bounded number of actual lattice lines, is enough. It says nothing comparable for the fixed pure cube, whose coefficient height is far smaller.
* [Exact single-prime obstruction](notes/prime-square-low-digit-modular-obstruction.md): for one inert prime \(p\), genuine cubic lifts with one distinct unit root per residue have modular eight-root energy \(\gg n^6\) modulo \(p^3\), despite every nonzero chord being a unit modulo \(p\). This disproves a per-prime flatness argument; it is not a counterexample to the integer moment. For one actual fixed \(A\) at \(M\asymp n^2\), a derivative test for \(h(x^3-y^3)/u^2\) excludes **this specific** \(O(p)\)-wide low-digit concentration modulo \(p^2\) at all but a power-small fraction of primes \(p\asymp n\), even for moving centers. Other modular concentration mechanisms and the signed kernel average remain open. [Finite construction checks](experiments/prime_square_low_digit_obstruction.py) verify six actual primes.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-discrete-positive-filters-and-cross-prime-low-digit-spread): use actual cross-prime information to estimate the nonaligned weighted square-sieve terms on the now-long, primitive residual. A local occupancy cap or one-prime discrepancy alone cannot supply the required joint mean.

## Latest checkpoint: a target-scale extremal reduction to long primitive collisions

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The following is a reduction at the actual fifth-power threshold, not another near-\(n^6\) inverse.

* [Affine extremal reduction](notes/extremal-affine-long-primitive-reduction.md): maximize \(T/(M^\epsilon n^5)\) in the affine-closed monic cubic family (or just affine cubes). Every genuinely compressed actual root interval/progression then has a strict relative height gain. It eliminates all short ordinary gaps, and any two disjoint true chord scores sharing a divisor \(\ge M^\kappa\), for every fixed \(\kappa>0\) small enough. Uniform coarse root progressions follow by Lagrange interpolation modulo prime powers, including bad primes and nonunits. No derivative invertibility is assumed. The remaining proof must be uniform in polynomial-height representatives. [Finite exact tests](experiments/extremal_coarse_root_checks.py) cover 285,338 actual residue fibres.
* In the same reduction even **arbitrary fixed extra integer linear forms in the eight actual signed scalar scores** cannot concentrate in a window of width \(M^{3-\kappa}\) on the monic scale. Positive Fejér kernels and a \(6+2\) exponent convex decomposition transfer their count to one genuinely short scalar chord (or a localized root). This removes near cancellation and near equality of all two-chord scores, so the proper subtotals and absolute pair-score separations can be taken macroscopic up to a small power. The public excluded families are removed uniformly even when cubic coefficients drift. No polynomial-size list of extra forms is summed for free.
* [Absolute physical score windows](notes/fixed-score-interval-square-mean.md) and [one-short-side band localization](notes/one-short-side-cofactor-and-score-bands.md): on any fixed subtotal interval of width \(H\), the real square mean is at most \(M^\eta\min(n^6,Mn^4,n^5+n^{13/3}H^{1/3})\), so \(H\ll n^2\) already gives an independent fifth-scale bound. In particular, this is not the same claim as the wider mixed absorption by Fejér, which has target budget for fixed-cubic widths up to \(n^3\).
* [Actual divisor-dependent score windows](notes/anchored-vertical-score-spacing.md): the exact endpoint cube pitch, including nonunits and \(2,3\), allows adaptive windows centered after five actual anchors. The weighted root-metric criterion is sharp in requiring more than full actual score support; a real dilated progression already makes raw thickening too wide. No implication from a Fourier-phase mask to a physical score window is made.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-extremal-affine-compression-and-linear-score-transversality): work on the long, non-canceling, pairwise small-gcd exact scalar complement. A primitive ambient input by itself does not bound the nonaligned quadratic Gauss contributions of the signed square sieve.

## Latest checkpoint: signed quadratic rows and actual high-phase obstructions

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The new results concern exact actual-slot marked counts and genuine necessary conditions at an \(n^{5+\delta}\) violation, without assuming ambient residue flatness.

* [Signed quadratic pair rows](notes/signed-square-pair-label-mixed-operator.md): a nonzero scalar score difference between two pairs of equal signed square label has divisor-many four-root lifts, globally over the label. Factorization also treats difference pairs and adaptive quadratic labels of polynomial height. Mixed ordinary/quadratic kernels and nonlinear two-coordinate outer banks have true square mean \(M^\eta n^4\); full exceptional rows are handled using actual supports, not the physical length of the square-label interval.
* [Quadratic and cofactor power support](notes/signed-square-label-power-class-support.md): fixing one actual root leaves divisor-many possible partners in one class of a fixed nondegenerate homogeneous quadratic form; shifted quadratics have this support in every even power with at most two exceptional anchor values. The actual cubic cofactor has its own divisor-row operator. These yield target-scale comparisons of power classes of signed square or cofactor labels at every density; they are not a claimed common-class implication of the scalar collision.
* [Composite critical absorption](notes/composite-critical-pair-absorption.md): for \(F(X)=X^3+kX\), \(k\ne0\), smooth shared scalar divisors of two genuine chords no longer require invertible derivatives. The actual shifted derivative polynomial \((3X^2+k)(3X^2+4k)\) detects both sides of a regular–critical pairing. Effective local pitches plus an actual derivative-divisor mean give target absorption at \(g\ge M^2/n^{3/2}\), and a power improvement below \(n^6\) at critical density if \(g\ge M^{1/2+\delta}\), including fixed bad prime powers. No such exponent is asserted when \(k=0\). [Finite exact checks](experiments/critical_divisor_absorption_checks.py) cover 205,171 actual residue fibres.
* [Rational-grid transfer](notes/target-scale-rational-grid-transfer.md) and [centered parabolic-mode cutoff](notes/centered-parabolic-bank-joint-cutoff.md): a hypothetical \(n^{5+\delta}\) eighth moment has negligible mass on small-denominator rational arcs, with uniform shifted-grid tests and sharper bounds on actual root-scale and lower-amplitude pieces. At amplitude at least \(n^{3/4}\), retaining the true scalar phase in the ordinary-row norm shows all nonzero parabolic modular modes together contribute only \(M^\eta n^5\) on average. This isolates the unbounded zero mode, not an upper bound for it; an exact dilated interval provides a genuine obstruction to local lower domination by centered modes.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-actual-square-rows-critical-divisibility-and-high-phase-transfer): continue the unrestricted pure-cube and long-chord average, including the signed actual weighted detector after removing high divisibility, and seek a genuinely joint off-class input. The earlier marked closure at critical density remains valid.

## Latest checkpoint: actual matching and resultant off-diagonal strata

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The following analytically proved marked cuts include genuinely separated numeric resultants and work without a near-\(n^6\) energy inverse.

* [Actual cross-gap products](notes/cross-gap-powerclass-matching.md): take the whole power class of the product of two complementary actual signed gaps, not their separate classes. A co-anchor divisor mean plus a finite product noise estimate yields \(M^\eta n^5\) for every fixed power. This also controls whole resultant classes with predictable adjacent support, one or two opposite-sign singleton orientations, or reduced ancestor-support comparisons that need not preserve the resultant class. Large cells need no disjoint-modulus assumption. An independent small exact power-part cut allows a bounded quotient-class list even if only one side is flagged.
* [Moving adjacent cancellation](notes/adjacent-resultant-actual-cell-mean.md): reflection within the actual opposite pair converts cancellation into one simple or critical root congruence. A full effective pitch in any center, including composite regular and critical supports, gives the marked same-class target at all densities; in the pure-cube critical case the local exponent is one third, not one half. If full pitch follows without the class modulus, the weighted score bound itself also drops the class label. The independent intrinsic mass estimate \(M^\eta n^5(1+M/\Xi^{1/4})\) also removes one flagged block against arbitrary, even different-class, partners.
* [Ordinary-label operators](notes/ordinary-pair-label-mixed-operator.md) and [actual outer-pair banks](notes/own-outer-pair-mixed-banks.md): two pair-label vectors have true square-mean \(M^\eta n^4\). Bounded-degree relationships with two already fixed actual anchors and a nonlinear parabolic ordinary-plus-score bank give new target-scale cuts for unrelated original triple-product classes. Popular ordinary labels are negligible already in a putative \(n^{5+\delta}\) violation. Reducing the nonlinear bank modulo a prime aliases the twelfth moment; the resulting decoupled norm argument does not close the theorem.
* [Exact two-family witness](notes/resultant-two-family-separation.md): at a fixed nonzero exact cubic level there are \(\gg n\) different resultant quotient classes for each fixed first full block at \(n\asymp\sqrt M\). The two ordinary defects differ; both reduced resultant cofactors are \(\gg M\), neither block has a gap dividing its partner's resultant, and the precise public exclusions hold. Its total is only \(O(n^2)\): this obstructs pointwise subpower lists, never the target-scale bound. [Finite checks](experiments/resultant_two_family_checks.py) and [mixed-bank checks](experiments/ordinary_pair_label_mixed_checks.py) verify the chosen exact identities and samples, not their analytic bounds.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-actual-complementary-gap-classes-and-side-only-banks): the remaining generic contributions need a genuinely joint actual average, not a short list per fixed first block, a single low-rank hypothesis, or independent local square tests.

## Latest checkpoint: whole marked original cube-class stratum at critical density

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The full [same original cube-class bound](notes/weighted-original-cube-class-closure.md) is proved for a general fixed cubic. The exact six-slot weighted mean is \(O_{P,\eta}(M^\eta(n^3+\sqrt M\,n^2))\); Young gives \(O_{P,\eta}(M^\eta(n^5+\sqrt M\,n^4))\) for the marked eighth moment. In particular it attains the target scale at \(n\gtrsim\sqrt M\); affine cubes attain it in this stratum at all densities by the preceding norm bound. This supersedes the previously reported intermediate same-class cutoff.

* The two triples can use any distinct individual pair-sum cube classes, cancellation supports, orientations, and ordinary sums. The shared original class of their whole pair-sum product is the only required mark. In the auxiliary coefficient mean, retaining the *same actual root* gives a fixed nonzero difference and divisor estimates. In the large-pitch regime, assigning the largest *actual* residue cell allows weighted Cauchy across arbitrary overlapping composite moduli.
* A supplied graph of allowable pairs of original classes with subpower degree on each side gives the same target-scale conclusion at critical density, including unequal original classes. This does not force an arbitrary scalar collision into a bounded-degree graph. If all ordinary sums lie in boundedly many intervals of length \(O(H)\), the \(\sqrt M\) remainder improves to \(\sqrt H\), with the divisor losses unchanged.
* [Next](checkpoints/cubic_5737_and_cycles.md#follow-on-closure-of-the-full-marked-original-class-mean): generic unmatched original classes, actual resultant off-diagonal and restricted long-chord energy remain open. The marked result is analytical, not a formal Lean proof of the public cut.

## Latest checkpoint: polynomial cancellation at the same-class threshold

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The following bounds improve the actual signed-triple weighted reduction. They do not assume that two sides of a generic collision have the same class.

* [Full normalized nonunit modulus](notes/weighted-triple-full-modulus.md): use an entire cube-free coefficient in the three scaled cube moment, even when other coefficients share its prime factors. The reduced denominators and the ordered physical side lengths absorb all extra nonunit terms into the diagonal. This removes the former need for an exclusive prime divisor.
* [Actual gcd-normalized weighted mean](notes/weighted-triple-gcd-normalized-mean.md): summing exact gcds at fixed nonzero score costs only divisor factors, and \(L/g\equiv kS_0\bmod g^2\) gives a new \(g^2\) pitch. At critical density any \(g\ge M^{1/18}\) is now removable at target scale in the marked mean. Without any common-coefficient restriction, choosing the smallest or middle modulus closes the full region \(1/2\le\rho=\log_M\operatorname{rad}(d)\le4/5,\ c\le M^{5/6-\rho}\) for the original carry labels, including \(c\le M^{1/12}\) when \(\rho=3/4\).
* [Actual cancellation-prime heavy cells](notes/cancellation-prime-heavy-residue-mean.md): simple lifts give pitch \(p^3\operatorname{rad}(d)\); sixfold packing covers a regular cancellation prime \(p\ge M^{1/12+\xi}\) at \(\rho=3/4\). Critical primes have a separate composite-product bound \(q\ge M^{1/14}\), using a quadratic lift and the actual derivative residues. Arbitrary overlapping regular composite moduli are not estimated by the heavy-cell proof. [Finite exact checks](experiments/normalized_gcd_and_nonunit_checks.py) exercise residue algebra and the power bookkeeping, not the analytic bounds.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-nonunit-moduli-actual-gcd-and-cancellation-primes): treat distributed intermediate cancellation in the original class mean, while maintaining a separate generic off-class and resultant route. The same-label Hensel constraints do not alone give the unrestricted eight-root estimate.

## Latest checkpoint: composite mixed moments and simultaneous score labels

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** The new proofs concern actual marked weighted strata. No standalone marked restriction is assumed for the unrestricted collision.

* [Composite mixed cube moment](notes/weighted-triple-mixed-cube-mean.md): retaining one actual root and all three scaled pair-sum cubes gives a useful \(L^2\) bound via cube-free composite moduli, not a presumption that a large individual prime exists. At critical density the full low-cancellation branch \(e_1e_2e_3=dc^3,\ c=M^{o(1)}\) reaches weighted target scale for \(\operatorname{rad}(d)\le M^{11/14}\). On the full Hensel-pitch, bounded-largest-coefficient subbranch it reaches \(M^{5/6}\). Also the entire marked actual triple-gcd range \(g\ge M/n^{3/2}\) is handled, even when the two sides have different gcds. A joint carry-prime count also handles sufficiently large cancellation with CRT pitch \(cC_0^{2/3}\), with no dominant-prime assumption.
* [Simultaneous actual score comparison](notes/paired-triple-score-powerclass-cuts.md): prescribing \(J\) ratios of true signed power-free scalar scores with two or four actual exposed anchors costs \(M^\eta(1+J)n^4\). The same bound applies to rational score functions with two effective affine factors. This allows \(J\) up to \(n\) on a target-scale branch and makes no ordinary or square moment equality assumption. A fixed-four, exact public-predicate family already has \(\Omega(n)\) different realized ratios for all fixed powers \(m\ge2\); it is a pointwise lower bound, not an obstruction to a global weighted argument.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-composite-mixed-moments-and-two-true-score-norms): handle large cancellation when two actual pair sums, but not the third, share prime powers; continue independently on different original classes. Simply averaging the bare count after four anchors is literally the original eighth moment, not independent.

## Latest checkpoint: target-scale triple comparisons and the fixed-anchor obstruction

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** These are genuine target-scale marked bounds and a pointwise obstruction, not an assertion that a high-energy input lies in one marked class.

* [Corrected signed-triple labels](notes/depressed-triple-affine-cube-class-comparisons.md): \(E=3D-kS=S^3-t\) absorbs the fixed depressed linear term. A supplied class of an adaptive affine comparison, including \(E_Y-E_X\) between genuinely different original classes, costs \(M^\eta n^5\) for any fixed cubic. Nonresonant norm fibres are divisor-bounded; one-anchor choice makes the resonant locus itself cost no more than target scale.
* [Rational and algebraic comparisons](notes/rational-triple-powerclass-cuts.md): a simple affine factor of an arbitrary marked rational function can be isolated by resultants modulo cubes. With two finite branch points of order prime to three, an Evertse–Silverman argument works directly over their field, at a multiplier equal to its \(3\)-torsion size, in particular subpower in a fixed field. This includes non-split quadratic tags and also makes the missing class-group input for the original uncorrected class explicit.
* [Actual weighted six-to-eight reduction](notes/weighted-original-triple-class-mean.md): the same-original-class eighth moment reduces, by Cauchy and Young, to a true unshifted weighted sixth moment. At critical density this closes the whole \(\operatorname{rad}(d)\le M^{1/2}\) range, the near-\(M\) effective residue pitches, large square-prime classes, and true pair sums admitting a supported divisor \(q\ge M/\sqrt n\). The whole same-class stratum has bound \(M^\eta n^{31/6}\) at critical density, and reaches \(M^\eta n^5\) once \(n\ge M^{5/9}\), independently of how the classes split. No unweighted mean over discriminants is asserted to control arbitrary \(A\).
* [Exact fixed-five obstruction](notes/triple-cube-class-extraction-obstructions.md): one set of five actual anchors admits \(n^{2/3-o(1)}\) distinct affine comparison classes at critical density, with noncube residual signed score and the exact public exclusions. The stronger example even removes all choices for which any signed sum of three distinct roots is a cube. This prevents a uniform subpower list covering every true completion. The level-surface geometry also rules out extracting a nonresonant rational cube identity from the scalar constraint alone. Neither obstruction contradicts the global \(n^5\) bound.
* [Artificial high-rank model update](notes/growing-rank-artificial-cubic-spectral-obstruction.md#4-a-variant-without-thin-branching-at-any-small-prime): randomized generators preserve the true high-spectrum/energy properties and evade the thin-tree test at small primes. As throughout that note these are **not** real cubic scores. [Finite exact checks](experiments/triple_cubeclass_checks.py) cover the signed algebra and the two fixed-five witness families.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-true-weighted-triple-means-and-affine-cube-classes): bound the intermediate actual-weighted class range and continue a separate generic off-class argument. Do not reinstate pointwise short lists, naive pairing codegrees, or independence of two phases from one rational approximation.

## Latest checkpoint: genuine rank-three slices and a growing-rank obstruction

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** This checkpoint shows why an inverse using only generic harmonic/additive information is insufficient and isolates new cubic-specific exits.

* [Genuine planar chord slices](notes/three-direction-cubic-difference-slices.md): in a balanced rank-three box of volume \(n^{2+o(1)}\) at \(M\asymp n^2\), freezing the third coordinate gives \(n^{4/3-o(1)}\) distinct **nonzero actual** scores in the centered rank-two difference box. This need not give nonzero one-axis pairs. In the essentially coprime physical regime the long true gaps determine one primitive coefficient ray each. A shared divisor \(g\ge n^{5/3+\rho}\) is excluded directly by trimming large derivative-gcd roots and counting the genuine residue slices. Typical prime-like generators are sparse in true chords, but an adaptive exceptional generator is not ruled out.
* [Stronger true zero-modulus bounds](notes/large-modulus-zero-cubic-chords.md): for nonzero depressed linear coefficient the count improves to \(M^\eta((M^3/d)^{1/2}+M^2/d)\), via the derivative of the square congruence as the ordinary gap varies. The pure cube gets the same first term, with the explicit extra cube-factor \(c_3(d)\) in the second. These estimates concern zero residue, not arbitrary shifted rows in the rank-two difference box.
* [Artificial growing-rank score model](notes/growing-rank-artificial-cubic-spectral-obstruction.md): a sparse sample of a true integer digital box gives actual trigonometric high phases and near-\(n^6\) energy for **non-cubic** scores, meeting the earlier physical/spectral tests but with no efficient bounded-rank carrier for the full high set. This is neither a true cubic construction nor a counterexample to the theorem.
* [True prime-power tree inversion](notes/p-adic-score-residue-tree-cuts.md): a score family with branching \(\ll Kp^{\theta(k-h)}\) inside each residue ball supports only \(O(KM^\theta)\) actual cubic roots, including critical annuli. It rejects the artificial digit box without any rank bound. At \(\theta=1/3\), \(M\asymp n^2\), it gives a direct \(n^5M^\eta\) absorption cut for any marked chord family, even if each actual anchor chooses a different thin tree. No inverse currently forces this branching on the general off-diagonal.
* [Lean algebra](GoldbachResearch/CubicProgressionAlgebra.lean) formalizes the difference, norm, square, triple-product, divisor split and quintic lift identities. The analytic number-theoretic bounds are not formalized. The local configured Lean build passed (1,786 jobs); [finite checks](experiments/three_direction_arithmetic_checks.py) check selected algebra and the no-axis witness, not the asymptotic estimates.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-true-rank-three-slices-and-residue-trees): the remaining coprime-like rank-three slices need a genuinely joint cubic input. Keep a separate target-scale line of attack on different true signed-triple power classes and the resultant off-diagonal.

## Latest checkpoint: the critical rank-two model is excluded

**The unrestricted fixed-cubic \(M^\eta n^5\) target remains OPEN.** This closes an entire necessary model class at \(M\asymp n^2\), not the inference that all high spectra have that form.

* [Critical rank-two score progressions](notes/rank-two-integer-cubic-score-progression.md): every integer rank-at-most-two generalized progression of coefficient volume at most \(n^{2+\delta}\), even an improper one, contains fewer than \(n^{1-c}\) true values of a fixed integral cubic at height \(M\asymp n^2\), for fixed positive \(c,\delta\). This includes arbitrary adaptive exceptional generators, not just typical primes. A rank-two proper spectral carrier of the requisite volume is also excluded; bounded-rank carriers must have active dual rank at least three, with polynomially many meaningful rank-two slices.
* [The balanced local closure](notes/balanced-cubic-top-form-cuts.md) uses the coefficient height in the true top homogeneous form. After the exact congruence forces an \(x\)-progression, the remaining Weierstrass-type shape is cut by the [integer birational substitution \(w=tk\)](notes/balanced-cubic-weierstrass-blowup-cut.md), which moves its large quadratic coefficient into a degree-five top term and beats \(n^{1/3}\) per local box. This avoids any general uniformity or elliptic rank assumption.
* [Rectangular coefficient-sensitive determinant](notes/anisotropic-coefficient-sensitive-plane-curve-count.md): an independent, reusable weighted-lattice estimate retains the actual scaled coefficient height in unequal boxes. The rank-two closure does not depend on this broader formulation.
* [Actual zero-residue chord count](notes/large-modulus-zero-cubic-chords.md): a factor split into the ordinary gap and a positive quadratic norm gives \(M^\eta(1+M^3/d)^{2/3}\) ordered nonzero cubic differences divisible by any \(d\), including composite moduli. This cuts genuinely long axes of physical span about \(M^3\); it does not remove the diagonal or arbitrary nonzero residue obstruction for short high-rank axes.

* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-complete-critical-rank-two-exclusion): derive a stronger structural inference for the actual high set and address genuinely active rank at least three, while keeping the direct target-scale scalar power-class and resultant off-diagonals independent.

## Latest checkpoint: two balanced convergents and direct cube classes

**The unrestricted fixed-cubic \(M^\eta n^5\) target stays OPEN.** The spectral link still requires a demonstrated carrier; the arithmetic cuts below concern actual tuples.

* [Unbalanced box and weighted monomials](notes/balanced-cubic-carrier-local-determinants.md): paired consecutive denominators must now **both** have size \(n^{5+o(1)}\) in a critical rank-two carrier. In the truly balanced case, any genuinely populated auxiliary factor is confined to the stated low-weight cubic polygon and degree at least two in the index. A smaller effective congruence modulus can persist only through large resultant content. A linear index graph forces a prohibited earlier convergent.
* [Rational normalization cut](notes/balanced-cubic-rational-normalization-cut.md): the remaining balanced shapes with \(d_x=3,d_k\ge2\) cannot be populated genus-zero factors. A controlled-height rational normalization with multiple poles is cut by denominator resultants and binary norms; one pole yields a polynomial parameter cut by the exact strengthened modulus and the resulting leading coefficient. The surviving high-content shapes have **positive geometric genus**.

* [Triple pair-product power classes](notes/triple-pair-product-powerclass-cuts.md): for pure or affinely shifted cubes, the two actual signed triples having the same cube class, or small reduced cofactor, gives the target \(M^\eta n^5\) directly. The proof counts ideals and separated real unit ratios in varying pure cubic fields. Any specified square class has a coefficient-uniform saving below the square-root root count (including for general fixed cubic), using an unequal-box estimate and the uniform monic elliptic theorem. No global concentration on short class lists is asserted.
* [Same-five-anchor obstruction](notes/five-anchor-integer-selector-barrier.md): on the exact public permitted tuples, a legitimate integer family requires \(\gg_D\log M/\log\log M\) adaptive algebraic curves of any prescribed bounded degree, while the same five anchors and exact first level are held fixed. This rules out constant lists, **not** a subpower list or a bound on averages.
* [Planar graph versus scalar projection](notes/weighted-local-cubic-graph-and-scalar-filters.md): the weighted planar weak-\(L^6\) mechanism gives useful scalar cuts with genuine residue alignment. Its coarse pair-label orthogonality fails algebraically in the scalar projection, even at unbounded congruence depth. None of these statements subtracts the entire unrestricted off-diagonal.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-two-balanced-convergents-and-direct-cube-classes): the next needed inputs are an independent argument on the balanced high-content curve class and an average control of true triple power-class off-diagonals.

## Latest checkpoint: the real-arc denominator and its predecessor

**The unrestricted fixed-cubic \(M^\eta n^5\) target is OPEN.** These are uniform exclusions of concrete near-\(n^6\) spectral-carrier models, not the final moment estimate.

* [Rational window and no skipping](notes/real-cubic-bohr-rational-gap.md): prime-power profiles track both an output congruence and a genuine root pitch. Combined with actual phase concentration and the thin-comb bound, any surviving critical rank-two carrier has a continued-fraction denominator \(q_1\) in \(n^{5\pm\rho}\), for any fixed small \(\rho\) and sufficiently small inverse losses. No typical-modulus or squarefree hypothesis is used.
* [Weighted paired determinants](notes/balanced-cubic-carrier-local-determinants.md): such a denominator cannot have \(q_0\le n^{9/2+1/300}\) as its immediate predecessor. The same actual roots provide an exact congruence and a small real residual; the two monomial column operations force local bounded-degree curves. An unequal-box estimate and coefficient-primitive resultants (including uniform control at bad primes) together save even for composite denominators.
* **Sharper local endpoint:** the same branch is excluded for \(q_0\le n^{41/9-\tau}\) for every fixed small \(\tau>0\). For a rational polynomial graph \(x=R(k)/D\), the exact equality strengthens the modulus from \(q_0\) to \(D^3q_0\). It gives enough progression pitch to cut an entire first-degree factor in a physical box; second-degree factors reuse the resultant pitch before applying the unequal-box estimate.

* [Critical modulus tests](notes/critical-cubic-modulus-square-obstruction.md): the small-numerator class of rational multipliers admits a separate third-derivative exit. Conversely, a small collection of independent local square tests and the Eisenstein norm condition can leave the full critical number of **candidates**, but these are not actual cubic differences.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-balanced-denominators-and-local-determinants): the remaining rank-two model has two large consecutive denominators, and a generic high spectrum is still not known to have any efficient bounded-rank carrier.

## Latest checkpoint: dual spectral energy and sharp interval spread

**The unrestricted fixed-cubic \(M^\eta n^5\) target stays OPEN.** These conclusions concern necessary structure near \(n^6\), not the final exponent.

* [Fine-grid dual spectral reductions](notes/fine-grid-cubic-spectral-carriers.md): the genuine high phase set itself has large additive energy, witnessed by many actual cubic differences. At a fine prime grid, taking the lifted dual lattice of a proposed proper carrier excludes **every fixed-rank balanced progression** of near-threshold volume, with no typical-period assumption. Only the carrier, not its Fejér enlargement, must be proper.
* In the critical regime \(M\asymp n^2\), deleting genuinely heavy root blocks and then averaging real intervals sharpens the necessary spread to \(n^{4-o(1)}\) interval pieces in the limit of vanishing inverse losses. A small-total-width union of \(n^{4-\rho}\) arbitrary intervals captures only a power-small fraction of the near-maximal threshold measure.
* A rank-two unbalanced carrier either fails the uniform deck deletion or produces a genuine \(n^{4\pm o(1)}\)-length real frequency progression on which many positions are high, together with a narrowed phase arc for actual cubic roots. Very well rationally approximated steps are cut when the thickened carrier fits a thin comb. A single narrow arc is insufficient, as whole root progressions can align at rational steps whose denominators grow.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-fine-grid-dual-rank-and-sharp-interval-spread): use the same-input rational and dual conditions, then treat the remaining truly long progression or diffuse spectrum. This work does not force an efficient fixed-rank progression cover.

## Latest checkpoint: spectral comb and Bohr-box exclusions

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** This is a different inverse route: use real large-value spectra, rather than assume a low-degree selector on the CRT off-diagonal.

* [Spectral local and comb estimates](notes/spectral-comb-and-bohr-rectangles.md): the genuine near-maximal high set must disperse through \(n^{3-O(\delta+\sigma)}\) real intervals at scale roughly \(M^{-2}\). The cube-polynomial interpolation spacing and a moment-preserving deletion of dense residue fibres exclude every one-period comb of normalized width about \(n^{-2}\), uniformly in its period. Coarse density/separation without the polynomial input is insufficient, as the explicit separated Sidon-comb spectrum demonstrates.
* The same note gives **balanced rank-two and rank-three Bohr exits** for typical large integer periods, without primal residue equidistribution. Rank three uses a positive two-coordinate Fejér filter, then a noncoplanar four-point determinant with an auxiliary prime. It requires a bounded-multiplicity dual projection. Fixed-input arithmetic rules out any significant intersection with these models; no proof forces them for a generic high set.
* **Compressed p-row models:** even if every starting root is allowed a different modular shift and dilation, most large integer periods cannot cover near-maximal compressed p-strides by short windows. The local \(p\)-unit AP gain is preserved in the collinear step. This does not justify assuming that an adaptive BSG container has a typical generator.
* [Continuation and exact test notes](checkpoints/cubic_5737_and_cycles.md#follow-on-frequency-combs-and-typical-bohr-periods): the next needed mathematical input is extraction of a controlled Bohr model or a signed bound for the genuinely diffuse high spectra.

## Latest checkpoint: adaptive resultant differences and long hidden-row selectors

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** These are strict upper bounds for several more genuine arithmetic strata, not a claim that all surviving resultants follow a short list.

* [Five-anchor resultant differences](notes/crt-five-anchor-resultant-differences.md): after hiding three actual roots, choose a cross-gap *within* the block with two hidden roots. It divides both an irreducible cubic and a quadratic in the third hidden root; a nonzero resultant restricts it to divisor-many values. The cubic defect and the prescribed resultant difference cancel a second quadratic exactly, leaving degree-six completion. This works for any fixed integral cubic and a small adaptive list allowed to depend on all three primes. Reducible anchor polynomials are handled separately with a genuine p-label saving.
* [Hidden-row curve selectors](notes/crt-hidden-row-resultant-curve-selector.md), [fixed-cubic extension](notes/general-cubic-hidden-row-selector-trim.md): all affine and quadratic selectors can be cut, including vertical lines, in compatible dominant-prime ranges. Derivative-divisor colors replace pure-cube gcd colors for any fixed cubic without sacrificing a near-maximal moment; local interval caps permit removal of all short gaps. Local Hensel projection contains open sets, so the needed selector does not follow from local CRT.
* [Dominant-prime compressed cuts](notes/dominant-prime-compressed-partner-cuts.md): an averaged displacement bound \(K^4+n\) per fixed actual first block, a prime-unit rank-one stride gain, and exclusion of low normalized span at any GAP rank. Balanced thick rank-two BSG chunks truly create many \(K_{2,2}\) double shifts; the current witness-upper still exceeds its lower by \(P\).
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-long-gap-selectors-and-compressed-partner-averages): seek an actual averaged relation for the long, nonvertical, thick-rank or large-resultant branch. The listed partial conditions are not assumed in the main theorem.

## Latest checkpoint: exact cubic task audit and verified local algebra

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** The exact task is neither a different weaker moment nor a claim that the broader result is already proved.

* [Exact public cut and its complement](notes/exact-cubic-cut-and-complement.md): every excluded stratum costs \(O_{P,\eta}(M^\eta n^5)\) on the monotone positive tail, including a three-root \(P\)-sum represented by a fourth root **outside** \(A\). The density gate is also harmless. Thus the exact public task is equivalent to the unrestricted fixed-cubic eighth moment over all \(A\), at the stated exponent. The independent recent Goldbach literature still uses the weaker ambient-height estimate.
* [Local CRT algebra](GoldbachResearch/CRTHiddenRowAlgebra.lean): Lean 4.36.0 checked the Newton identity and gradient factorization and the hidden-row secant formula and uniqueness. All 1762 build jobs passed; none of the four statements uses `sorryAx` or native reduction. The small-prime gradient divisibility is **tautological** once the two lower defects are known to be divisible by \(qr\), not a newly imposed local constraint.
* If the near-saturated weighted octagon inverse is run at \(a+b<1/2\), its aggregate surviving lower exceeds the complement bound, so it genuinely extracts the **exact public permitted** tuples. The larger-dominant-prime inverse cannot assume this same subtraction. Its representing-triple branch does have a separate CRT-cell bound.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-exact-statement-and-complement): the fully spread actual off-diagonal energy, not the predicate's elementary exclusions, is still the missing theorem.

## Latest checkpoint: two noncommuting matchings force genuine resultant off-diagonals

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** The new geometry finally forces the generic resultant off-diagonal, rather than presuming it can be ignored.

* [Partial-transpose CRT trace](notes/crt-partial-transpose-octagons.md): three independent primes give an identity and two opposite cyclic matchings on the same eight distinct actual roots. The dominant prime sees four distinct rows, and the two smaller primes can be chosen with arbitrarily small fixed positive exponents. This uses real multivalued cells and removes repeated roots without the global \(n^5\) estimate.
* [Resultant off-diagonal and hidden row](notes/crt-resultant-offdiagonal-and-hidden-row.md): split into two true four-point blocks of one nonzero exact cubic level. Each actual resultant is a unit at \(p\) and divisible by \((qr)^2\); the two resultants are congruent modulo \(p\). Summing over \(p\) before the fixed-resultant divisor bound forces \(R\ne R'\) and large reduced cofactors. A five-anchor Vandermonde secant formula hides one \(p\)-row and excludes adaptive short lists of the two lower lifted defects; this does not force the labels to lie in such a list. The Newton consequence at \((qr)^2\) and the dominant-prime Hensel flexibility clarify what is not forced locally.
* [Other three-prime cuts](notes/three-prime-directional-cubic-cuts.md): positive cube and direction averages force two different simultaneous three-match structures, with the actual lower powers retained modulo the prime product. [Prime-power root injection](notes/prime-power-injective-root-lifts.md) applies to the same fixed input over a full prime range.
* [Integer witnesses](notes/asymmetric-crt-taxicab-octagon-witness.md): macroscopic nonzero-defect octagons can survive all matching-prime valuation-one and prime-square injection constraints, on one capped set for all relevant pairs. The three-prime experiment likewise checks two distinct nonzero resultants and independently reconstructs four hidden rows. Neither witness saturates the near-maximal lower bound.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-noncommuting-matchings-and-actual-resultant-off-diagonals): preserve the two exact block resultants on the same level and seek a non-tautological, input-averaged relation between their lifted defects. Bounding only the local residue shell or discarding the true off-diagonal is insufficient.

## Latest checkpoint: proper CRT octagons and adaptive ordinary-defect cuts

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** The previous simple-graph ambiguity between two meeting squares and an octagon is removed by a second weighted trace. This is stronger geometric information under a near-maximal moment hypothesis, not yet a scalar upper bound.

* [Weighted CRT octagons](notes/crt-weighted-psd-simple-octagons.md): for every fixed \(0<b<a\) with \(a+b<1\), near-maximal energy forces \(\gg n^{6-3(a+b)-14\delta}\) genuinely simple residue octagons per typical pair \(p\asymp n^a,\ q\asymp n^b\), with eight distinct actual roots and exact cubic score zero. The cells may have many actual roots. A column-simple PSD trace and exact integrated repeat errors preserve the result at highly unequal scales, so the elementary remaining upper misses by only \(n^{b+O(\delta)}\). The matrix argument also works for each fixed integral polynomial of degree at least two.
* [High-\(p\) exclusions](notes/crt-weighted-psd-simple-octagons.md#6-excluding-adaptive-compressed-residues-on-high-p-strides): after true \(p^2\)-injection one can delete adaptive lists of compressed residues in a next \(p\)-chord and all actual same-score affine-line pairs. A \(p\)-adic degree test covers some higher-degree parametrizations without claiming a classification of arbitrary curves.
* [Asymmetric eight-cycle arithmetic](notes/crt-asymmetric-octagon-length-curves.md): an adaptive length-curve resultant removes narrow ordinary-defect bands, including ordinary-defect zero, and any one prescribed noncubic polynomial defect. In the [symmetric path examples](notes/crt-eight-path-score-fibres.md), a family of line-based actual examples has \(\asymp\Delta\) disjoint paths in one endpoint-and-score fibre; this prevents using an unconditional pointwise bound on that information alone.
* [Meeting square cuts](notes/crt-figure-eight-arithmetic-cuts.md): exact length curves, a one-leg band, and short row-overlaps have strict bounds in their relevant ranges. A Padé determinant averages near-full matching against other primes for the same actual input. These also strengthen the earlier magnetic inverse independently of its weighted replacement.
* [Three simultaneous prime cuts](notes/three-prime-cubic-box-inverse.md): a different positive tensor trace gives many true all-distinct cubic-zero residue boxes across three primes. A real proper box with nonzero ordinary defect shows carry terms cannot be discarded. [Lifted column widths](notes/crt-lifted-column-width-inverse.md), [quotient flags](notes/crt-quotient-flag-tradeoffs.md), and [pinned path moments](notes/crt-path-pinned-moment-cuts.md) give independent local cuts and exact limitations.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-weighted-octagons-and-three-prime-boxes): seek a fixed power saving at the large \(p\) scale, independent of the small \(q\) exponent; no further arbitrary pointwise fibre claim is assumed.

## Latest checkpoint: genuine magnetic CRT eight-cycles

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** A near-maximal pure-cube eighth moment now forces exact collisions with stronger prescribed residue geometry in the original eight slots.

* [Magnetic nonbacktracking trace](notes/crt-magnetic-eight-cycle-inverse.md): for \(1/3<\kappa<1/2\), \(P\asymp n^{1-\kappa}\), many inert prime pairs each force \(\gg n^{6\kappa-14\delta}\) ordered exact cubic-zero relations with eight distinct actual roots on a simple CRT graph. The support is either a simple octagon or two squares sharing exactly one residue vertex. A finite magnetic Ihara–Bass determinant controls the negative part of the cyclically nonbacktracking trace, and an averaged modular fourth moment replicates the common high set at essentially the full \(pq\) scale. Extra intersections and repeated roots are divisor-pruned. This is a necessary-structure lower bound, not the missing upper bound.
* [Long CRT walks](notes/crt-alternating-trace-inverse.md): at smaller \(\kappa\) a positive alternating trace gives almost entirely active long walks with all three actual moments zero after independent CRT gauges. Their active circuit rank is bounded independently of walk length, so some participating simple cycle is genuinely long. The finite 16-edge example rules out splitting the relation into individually zero cubic scores.
* [Hybrid spectral window](notes/hybrid-stride-level-window.md): same-prime close-frequency boxes have an actual sample repulsion bound for different numerator indices, via the derivative mean; it does not supply the missing signed dispersion across primes.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-magnetic-crt-eight-root-classification): upper-bound the weighted common-vertex square-score energy and the same-endpoints length-four path-score energy, with the actual CRT graph and root memberships kept.

## Latest checkpoint: adaptive two-cut moments and hybrid spectral dispersion

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** The new upper bounds below keep real root memberships and prove exact auxiliary constraints; the hybrid branch still needs a signed estimate.

* [Two independent horizontal cuts](notes/two-independent-horizontal-cuts.md): two given linearly independent labels with pair-partitionable endpoint coefficient columns reduce an eight-root cubic count to \(M^\eta n^4\), uniformly in coefficients and offsets. One may instead choose the two equations after seeing two actual anchors, achieving \(M^\eta n^5\) after summing the anchors. The argument permits one separate bounded-height polynomial label per endpoint, including mixtures of ordinary and squared labels, and the one-cut Lai–Wu benchmark extends to each fixed cubic by depression and Haar maps.
* [Sparse quadratic–cubic shift moment](notes/quadratic-cubic-cut-small-doubling.md): Wooley's translation method with the actual small set \(A+Z\), a signed divisor bound for the shift-kernel fourth moment, and weighted VMVT prove \(M^\eta K^{10}n^4\) for an extra weighted quadratic cut, \(K=|A+A|/n\). The same bound holds for a genuine nonlinear law \(D_2=f_2(D_1),D_3=f_3(D_1)\) with degree bounds \(2,3\) and zero constant terms; it is not a sum over all \(D_1\). An unconstrained square-defect coordinate fails this shift-kernel budget even on a complete model.
* [Hybrid spectral dispersion](notes/hybrid-stride-level-window.md): arbitrary row-bin centers can be removed through actual common-level windows and Fejér amplification. A substantial windowed near-maximal mixed part forces many \(u/p^3+b/p\) with sizeable amplitudes on the same true large-root set; near critical stride \(p\) the subsamples can be made \(\gg n^{1+b_0/4}\) and \(P^{-2}\)-separated. That beats the trivial diagonal in a Gram approach, but an absolute square-root kernel is still at the exact threshold and no signed generic bound is known. Neither the windowed nor unwindowed total is closed.
* [Lean algebra](GoldbachResearch/PinnedTensorAlgebra.lean) verifies ten exact statements, including the carry offset score identity, Vandermonde lift, two-weight singular polynomials, norm-circle symmetric identity and mod-13 tangent exclusion by kernel reduction. Lean 4.36.0 built all 1760 jobs; no theorem uses `sorryAx` or a native reduction axiom. These are prerequisites only, not a formal proof of the general residual.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-two-cut-spectral-and-shift-kernel-routes) distinguishes the exact arithmetic selectors from the remaining actual generic problems.

## Latest checkpoint: genuine smooth carry obstruction and primitive slope witnesses

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** The working carry and prime routes now have concrete limits that survive genuine integer lifts.

* [Line-free smooth carry obstruction](notes/line-free-smooth-carry-obstruction.md): one proper sparse rank-two root box has \(\gg L^{3/4}\) **distinct realized tensors at the same nonzero cubic level**, with primitive roots, positive growing ordinary defect, no actual rational-line tuples, all four leading digits distinct, and smooth degree-six digit curves. This rules out reducing arbitrary carries to a subpower list by removing only lines, singularities or unrealizable labels. It does **not** refute the desired weighted \(L^2\) bound; the witness count is much smaller.
* [Primitive four-triangle collisions](notes/primitive-norm-triangle-collisions.md): actual non-tangent collisions with four different norm triangles, exact ordinary valuation one, and every signed resultant a unit at the selected inert prime occur on the same \(A\) for all primes in a relevant scale. The construction does not saturate the aggregate. The cosine refinement re-pairs selected collisions into four actual vertical chords on signed roots and eliminates exact zero ordinary sum, but the generic upper remains one \(P\) factor above its normalized lower.
* [Fixed-input row phases](notes/stride-cross-residue-averages.md): signed derivative averaging rules out even modulus-dependent bin centers given by bounded-degree small-coefficient polynomials of the root residue. Arbitrarily different centers in each row and arbitrary dilations, or true compressed-energy concentration no longer of bin form, are still outside the result.
* [Low-height digit planes](notes/fiber-rank-two-gap-actual-line-and-plane-cuts.md): without enumerating any scalar carries, all primitive planes of height at most \(L^{1/2}\) cost \(M^\eta L^2\) by a lattice-plane count and the coefficient-uniform binary Thue bound. The note also gives an alternative modular count for actual rational lines. Well-conditioned high-height planes remain.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-weighted-carries-and-primitive-triangles): count **weighted** generic carry fibres or improve the same-input norm/stride average. The previous sharp small-carry/root-box theorems remain unchanged.

## Latest checkpoint: all-rank pinned tensors and polynomial carry budget

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** The structure of the sharp root-box bound is now independent of the number of axes when that rank is fixed.

* [Arbitrary fixed-rank pinned tensors](notes/pinned-cubic-tensor-root-boxes.md): one nonzero complete cubic coefficient tensor has \(M^\eta\) times box volume many nondegenerate digit lifts, for any number of axes \(r\ge2\) and any aspect ratios. A bounded integral projection to the two largest axes invokes the sharp two-axis proof; each further axis is lifted by a rank-three Vandermonde linear system. The low-direction and lower-tensor branches are separate. Small carry multiplicity gives the same whole \(n^5\) exponent on near-full boxes, also for a fixed general cubic with its relevant lower tensors pinned. This is not an inverse statement for arbitrary roots.
* [Polynomial carry bound](notes/fiber-rank-two-gap-degree-six-projection.md): a balanced two-axis box of side \(L\), largest normalized pitch \(h\), and \(K=1+L^3/h\) has nonzero fibres \(M^\eta(L^2+K^3L^{17/9})\). Thus \(K\ll L^{1/27}\) is allowed at the target. Across all carries, short rational lines are counted once on the actual fixed cubic level; the remaining smooth degree-six curves project birationally into unequal lattice-width coordinates. This is not a result for arbitrary underspread or translated boxes.
* [Actual joint prime cuts](notes/stride-cross-residue-averages.md): at the same true level, vertical \(p\) can divide that level exactly once while \(q\) divides a distinct norm gap exactly once, each being a unit at the other integer. True CRT injection permits bounded-degree adaptive restrictions depending on both primes. A signed derivative mean also excludes the constructed common cube-bin obstruction for most moduli for a fixed \(A\); separate bins for different residue rows and full compressed energy are not controlled.
* The [per-slope normalization](notes/nonvertical-cubic-slope-inverse.md#within-one-norm-graph-an-exact-nonzero-horizontal-defect) includes its \(1/P\) aggregate-to-label loss. It does not imply independent near-maximal doubling on each nonvertical graph. The mixed vertical/nonvertical conclusion is unchanged. See [next steps](checkpoints/cubic_5737_and_cycles.md#follow-on-all-rank-tensors-and-real-carries).

## Latest checkpoint: separated rank-two fibre target and coupled slope tests

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** A genuine pure-cube root-box family now reaches the full exponent, not just a saving below \(n^6\).

* [Separated rank-two root boxes](notes/fiber-rank-two-gap-carry-and-energy.md): at fixed mixed digit coefficients the nonzero fibre is \(O_\eta(M^\eta UV)\) for all aspect ratios, with a common rational shift of the first coordinate allowed when the coefficients are pinned. The [zero cubic digit coefficient](notes/fiber-rank-two-gap-zero-coefficient.md) uses homogeneous cubic-surface arithmetic; the [nonzero coefficient](notes/fiber-rank-two-gap-nonzero-coefficient.md) uses a smooth degree-six curve and a uniform \(V^{11/6+o(1)}\) count for its leading digits. Singular cases and lines are separate. A subpower carry count and near-full volume give the entire moment \(M^\eta n^5\), including all repeated roots. Even arbitrary carries in a balanced unshifted near-full box give \(M^\eta n^{23/4}\) via localization. No such box structure is known for a general \(A\).
* [Nonvertical norm-slope inverse](notes/nonvertical-cubic-slope-inverse.md): near \(n^6\), many exact shared levels have both vertical prime-stride representations and nonvertical representations whose two distinct integral norms agree modulo independent inert primes. The two families can be chosen jointly disjoint with their respective horizontal residue conditions. The single-slope aggregate also forces actual eight-distinct collisions and nonzero ordinary defect; the per-slope energy retains a power of the prime scale in its normalized lower bound. The graph in each residue slope is a union of at most three-class components, not a complete residue weight.
* [Genuine single-prime obstruction](notes/compressed-prime-cubic-modular-obstruction.md): one fixed prime can have all good-stride regularity and square-step injectivity but still give concentrated normalized cube differences modulo \(p^2\), a factor about \(p\) above uniform. The constructed set depends on that prime, so it does not refute any averaged bound for the same input across different primes.
* [Executable continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-separated-root-boxes-and-coupled-nonvertical-slopes) lists the remaining carry and generic same-input average problems. The exact private proof and the arbitrary sparse fibre remain unresolved.

## Latest checkpoint: independent prime strides and sparse progression barriers

**The unrestricted cubic \(M^\eta n^5\) target is OPEN.** In the pure critical case \(n\asymp M^{1/2}\), near-maximal energy now forces additional genuinely independent constraints on actual endpoint configurations. None is a contradiction yet.

* [Independent prime strides](notes/independent-prime-stride-inverse.md): near \(n^6\), the same exact signed cubic level must carry almost \(n\) pairwise endpoint-disjoint quadruples in each of two independent prime stride families, with no crossing divisibilities. More strands are possible if the prime product stays below \(n^{2-o(1)}\); a true diagonal obstructs scaling the positive test to larger products. Polynomially many individual compressed stride scores also have nearly maximal additive energy and a small-doubling subset via BSG. At high strides one can enforce exact prime valuation one of the level and the chords on both sides, using an averaged square-stride norm bound.
* [Rank-one modular concentration](notes/modular-AP-determinant-Fejer.md): nonzero determinant witnesses tied to actual cube differences, with an auxiliary index divisor, exclude a rank-one model for large Fourier peaks for almost all primes at scales above \(M^{7/4}\). The bound permits a controlled number of parallel rows, but does not convert many diffuse peaks or a balanced rank-two Bohr model to rank one.
* [Fixed-level parametrizations](notes/fixed-level-parametric-audit.md): no compressive two-dimensional ridge family and no degree-two polynomial parametrization. More generally a polynomial surface map with basepoint-free leading forms cannot have normal image. The nonnormal and thin parameter-grid cases remain, and the result does not bound the unrestricted fibre.
* [Exact energy search](notes/cubic-eighth-energy-adversarial-experiment.md) separates eight-distinct collisions from inherited smaller ones. Independent of the search, a [Behrend construction](notes/near-fifth-energy-without-short-ap-cover.md) reaches \(n^{5-o(1)}\) genuinely eight distinct even though no polylogarithmic list of \(O(n)\)-term root progressions covers positive density. Its large core is still localized and stretches to one progression of length \(n^{1+o(1)}\); it is not a generic counterexample.
* [Executable continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-prime-strides-and-dispersed-spectral-peaks) describes the exact remaining tests. No new statement is made about the private Lean residual's verification status.

## Latest checkpoint: complete root progression covers and coupled grid cuts

**The unrestricted \(M^\eta n^5\) target remains OPEN.** One new family now has an unconditional saving for the whole critical-density eighth moment, with no model for the cubic-score set.

* [Three-phase root progression cover](notes/root-ap-cover-three-phase-saving.md): if \(n\asymp\sqrt M\) and the roots have a disjoint complete AP cover of total length \(O(n)\) and minimum block length \(n^{1/3+\nu}\), the whole pure-cube eighth moment is \(O(n^{6-\delta(\nu)})\), for arbitrary steps and starts. The proof combines all three simultaneous coefficient phases with actual large root divisors of neighboring steps. A fixed general cubic has the analogous saving at length \(n^{2/5+\nu}\). No such covering is known for arbitrary sparse expanding inputs.
* [Translated cubic sieve](notes/translated-cube-sieve-ap-cover.md): if a balanced rank-two box captures actual chord scores, counting cubes in all translates \(P+y^3\) can save a fixed power on long root covers. A general-rank composite Fejér completion controls modular alias costs without assuming the projected boxes are individually proper. The inverse-theorem implication needs an explicit chord-multiplicity hypothesis; it is not an unconditional structural reduction of arbitrary \(A\).
* [Coupled grid cuts](notes/cross-column-direction-and-curve-cuts.md): repeating a cross-row slope across two columns costs \(M^\eta n^6\) in genuine \(K_{3,3}\), chosen power-class relations also give savings (even square classes via graph codegrees), and an adaptive bounded-degree curve carrying one third-column label gives \(M^{1/3+\eta}n^7\). These conditions have not been forced in general.
* [Next executable directions](checkpoints/cubic_5737_and_cycles.md#follow-on-root-cover-spectral-savings-and-cross-column-cuts) distinguish the root/AP-cover route, the generic same-tuple CRT route, and the cross-column arithmetic selector problem. None proves or changes the claimed state of the private Lean residual.

## Latest checkpoint: true length hypersurfaces and same-view spread

**The full \(M^\eta n^5\) target remains OPEN.** No claim below changes the private theorem's last reported residual.

* [Actual length hypersurfaces](notes/algebraic-length-hypersurface-cuts.md): for any fixed integral polynomial of degree at least two, an arbitrary bounded-degree relation in the last two genuine signed lengths, selected after two complete chords, gives \(M^\eta n^5\). This also handles a fixed hypersurface in all four signed lengths. For cubics a fixed polynomial may instead couple the ordinary and square defects with both secant coefficients. A fake cusp that can make a five-anchor polynomial specialization identically zero has no actual nondegenerate pure-cube completion by Fermat for exponent three.
* [Five-anchor movable secants](notes/moving-secants-five-anchor-degree-two.md): any subpower family of Möbius selectors in the unchosen sixth root, each chosen after five actual endpoints, gives \(M^\eta n^5\). Arbitrary adaptive conics in the two coefficients give \(M^{1/6+\eta}n^5\) (critical \(n^{16/3}\)), with exact \(M^\eta n^5\) on the primitive branch. The nonunit estimate uses a primitive missing length and a genuine anisotropic integer curve bound, not a uniform-solvability hypothesis.
* [Same-view spread](notes/same-view-secant-spread.md): near-saturation of the moment forces broad coefficient and cross-row length-ratio spectra **across levels**, even with a shared outer root. A short adaptive list of cross-row ratios would save in genuine \(K_{3,3}\) lifts, but the fixed-score equations alone do not force any polynomial relation among their nine within-column row slopes.
* [Rank-two composite power sieve](notes/rank-two-power-sieve-and-score-lattice.md): rigorous modular properization still gives only the square-root scale for the cube count. A stronger true quadratic-center lattice cut removes small shortest-vector strata of marked chords; the natural dual phase core and the well-conditioned lattice stratum remain. [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-true-length-hypersurfaces-and-same-view-spread) specifies the next missing inputs.

## Latest checkpoint: adaptive secant curves and joint-modulus grid barriers

**The generic cubic \(M^\eta n^5\) target is OPEN.** The following are exact cuts or proved limitations, not an upgrade of the whole residual.

* [Actual secant coefficients](notes/algebraic-secant-coefficient-cuts.md): all true tangents (every density, no primality or length restrictions), all third points at infinity, and any fixed bounded-degree algebraic curve in the quadratic and cubic secant coefficients cost \(M^\eta n^5\), for every fixed integral cubic. For pure cubes the curve can depend arbitrarily on the first two actual pairs; an affine line can depend even on a fifth exposed root. Exact substitution after enumerating the missing length is essential; it improves the previous all-tangent \(n^{29/5}\) bound to the target.
* [Secant third parameters](notes/secant-third-denominator-lifting.md): moving sparse labels and projected loci can select actual secants. For a fixed projective third point of denominator above \(M^2\), its noncontained actual secants all lie on one line; denominator above \(M^{3/2}\) forces an affine plane and an \(O(n)\) fibre. These are multiplicity bounds, not a bound on the number of large-denominator third points.
* [Modular grid obstruction](notes/cubic-grid-modular-flatness-and-crt.md): one actual \(n\asymp\sqrt M\) set can have full-length 24-distinct grids at scale \(n^8/\log^{18}M\) modulo **every** prime in \((M,2M]\), but zero exact distinct grids. If the **same tuples** must survive two primes, the mean false count is only \(M^\eta n^6\) for good prime pairs. A saving for that joint count remains necessary.
* [Thick GAP observer cuts](notes/thick-gap-observer-and-coefficient-cuts.md) remove new genuinely thick rank-two presentations, and [large common base scales](notes/common-base-scale-cubic-collisions.md) give target-scale cuts without tangency (e.g. all first-block common gcd \(\ge M^{5/8}\) at critical density). Neither an arbitrary BSG progression nor every primitive grid is treated. [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-adaptive-secant-curves-and-joint-prime-grids) records the next missing inputs.

## Latest checkpoint: quadratic directions, rational conics, and true tangents

**The generic high-degree direction remainder and the full $M^\eta n^5$ bound are OPEN.** All statements below use actual integer endpoints, not a local lifting proxy.

* [Quadratic directions](notes/quadratic-directions-in-cubic-fibres.md): in any fixed nonzero pure-cube level, blocks lying on a line of degree at most two contribute at most $M^\eta n$. The rational residual-line count now also covers polynomial-height lines with **no** integer point. Denominator primes are absorbed by a primitive diagonal cubic, not enumerated independently.
* The same note gives the exact target $M^\eta n^5$ globally for pairs on a common geometrically integral rational conic, and for nontangent secants whose third point has a direction of degree at most two. Neither test covers all pairs: there are explicit actual counterexamples to universal conic coverage and a nondegenerate direction sextic with full $S_6$.
* [True tangent pairs](notes/tangent-eight-collision-resultant.md): the missing length divides a resultant of two actual-coordinate polynomials, and its **square** divides one of them. A uniform monic cubic lift plus the four-short-chord case gives $M^\eta n^{29/5}$ at $n\asymp\sqrt M$ without nonunit restrictions. Long regular tangents already cost $M^\eta n^5$; summing all poorly distributed prime factors at that scale is still open.
* See [executable next steps](checkpoints/cubic_5737_and_cycles.md#follow-on-conjugate-directions-conics-and-tangency). The cited uniform diagonal-cubic theorem is used only on genuinely homogeneous primitive ternary curves, not on arbitrary affine cubic fibres.

## Latest checkpoint: fixed levels on rational lines

**The non-line residual and the general $M^\eta n^5$ bound remain OPEN.**

* [Rational affine lines](notes/affine-line-cubic-fibre-cut.md) now have the desired **pointwise** bound in every nonzero pure-cube level: the lines meeting the positive nondegenerate integer fibre number only $M^\eta$, even if a line has just one observed integer point. The normalized minors lead to two coefficient-uniform diagonal cubic point counts. Thus these lines contribute at most $M^\eta n$ blocks per level.
* The same note gives the **global** target $M^\eta n^5$ for all pairs on full affine lines for every fixed general cubic by a weighted directional cube sieve; the pointwise general-cubic version covers the constant ordinary-defect line subfamily. A checked integer point of level $-30$ has **no rational line** by reduction modulo 11, so the line result is not a proof for every fibre.
* [Lean algebra](GoldbachResearch/PowerSieveAlgebra.lean) verifies the depression, the moving and ratio discriminants, and the line expansion and nonzero quadratic coefficient. [The finite genuine-grid search](notes/genuine-integer-score-grid-experiment.md) finds a real 24-distinct integral-root grid at $M=116$ with distinct ordinary chord lengths; its large gcd is captured by a known cut. It makes no asymptotic claim.
* See [next exact directions](checkpoints/cubic_5737_and_cycles.md#follow-on-fixed-level-affine-line-loci). The positive three-root branch with the same ordinary sum for a general fixed cubic is also verified by [depressed factorization](notes/moving-horizontal-power-sieve.md).

## Latest checkpoint: moving discriminants and multilevel score boxes

**The main cubic $M^\eta n^5$ bound remains OPEN.** New results preserve actual sparse membership and give the target on several new arithmetic strata; they do not show that those strata cover the generic case.

* [A weighted bilinear power sieve](notes/bilinear-power-class-sieve.md) saves a full $n$ on six independent signed-cubic roots when one scalar level has a known power class or lies in a prescribed cubic image. The class can move independently with the two sample groups. A fixed number of such tests on a single chord's ordinary length can also be absorbed in the full mixed eighth moment.
* [A moving horizontal square sieve](notes/moving-horizontal-power-sieve.md) keeps the true discriminant $3h(4U-h^3)$ and reaches $M^\eta n^5$ when the missing length is an additively, multiplicatively or rationally predicted pair of suitably sparse independent labels. It does not need one fixed length or residue-uniform roots. A weaker $M^\eta n^{23/4}$ bound works for a wider class of algebraic predictors. The unrestricted all-length sum still has no saving.
* [Multilevel labelled boxes](notes/multilevel-cubic-score-boxes.md) are forced by a nearly maximal moment; a saving in one actual box count would imply a fixed power below $n^6$. Conversely, [primitive numeric grids](notes/cubic-grid-local-primitive-barrier.md) can satisfy full-length real solvability and every $p$-adic condition while all earlier CRT masks fail and private squarefree factors are large. These are **not** actual integral grids; the result locates exactly why local solvability alone cannot finish that route.
* [A sixth-moment inverse and algebraic cuts](notes/sixth-moment-inverse-and-triple-curves.md) force many actual cubes in a translate of an extracted small-doubling set if the sixth moment is near $n^4$. At a fixed positive cube level, each bounded-degree curve in the ordinary-sum/pair-sum plane costs only $M^{1/3+\eta}$ lifts. Geometry controlling the genuinely extracted set, or a small curve family forced by the actual collisions, remains open.

## Latest checkpoint: disjoint cubic grids and simultaneous arithmetic cuts

**The main $M^\eta n^5$ bound remains OPEN.** This is a new intermediate route to any fixed-power improvement below $n^6$, not a proof of either bound for the general sparse case.

* [The grid transfer](notes/high-density-disjoint-cubic-grids.md) shows that an excessively large pure eighth moment forces actual simultaneous $K_{r,s}$-shaped score grids with every displayed root distinct. For $K_{3,3}$, any bound of order $M^\eta n^{8-\rho}$ would save a fixed power in the original eighth moment; just bounding unrelated short cycles does not count these grids.
* [Joint CRT masks](notes/cubic-grid-aggregated-crt.md) combine pairwise value gcds, divisibility of nontrivial affine masks, and the gcd of a cell's outer and inner lengths. Accumulated effective modulus $M^{1/2+\delta}$, even from many small factors and allowing nonunit roots, saves in the grid count at the critical density.
* [Vertical power classes](notes/k33-vertical-powerclass-cuts.md) remove all multiplicative dependencies modulo each of any fixed finite family of prime exponents; for example, a relation modulo cubes involving two cells costs $M^\eta n^6$. Even a single prescribed cubic class costs $M^\eta n^{36/5}$ at critical density. All nine cells can be required to carry large private pairwise coprime factors. Those factors can determine the common level by CRT **once supplied**, but their joint enumeration remains open.
* Two cells of the same absolute ordinary length cost $M^\eta n^6$. More generally an adaptively prescribed list of companion-length ratios gives a binary norm cut, including a separate resonant accounting. See [continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-simultaneous-disjoint-grids). The generic grid, fixed-level fibre, and true signed phase remain open.

## Latest checkpoint: scalar localization and actual-mark phase conditioning

**The main $M^\eta n^5$ bound is still OPEN.** These are independent cuts of the actual four-chord expansion; no exponent improvement for the entire generic remainder is asserted.

* [Scalar cubic-value bands](notes/cubic-scalar-band-localization.md) bound the true chord Fourier norm using a graph between unequal-width height bins. At comparable macroscopic endpoint heights a band of width $M^2n$ is removable in exact mixed energy even when its ordinary lengths are spread. At critical density a band of width $M^{9/4}$ also works with just one macroscopic endpoint.
* [Actual-mark conditional CRT equidistribution](notes/marked-phase-conditional-equidistribution.md) permits windows depending on the individual marked value (not just fixed angular slopes). The error is target-scale after subtracting the full first-coordinate mean's comparison and the density-weighted exact counts. The pure marked-phase marginal still contains true shifted/scaled exact levels; $m=0$ is the actual sixth level, not a false congruence.
* [Adaptive affine scalar residues](notes/mixed-affine-residue-classes.md) bound the exact subcount at $M^\eta n^4(1+JK)$ when at most $J$ partner classes of mass at most $K$ are permitted for each visible pair and modulus. The modulus may be any divisor of the true remaining common cubic value, and the two residues need not be zero.
* See [continuation and tests](checkpoints/cubic_5737_and_cycles.md#follow-on-scalar-bands-and-phase-variation). Prior arithmetic and signed cuts remain in force, and no third-party task or version status has changed.

## Latest checkpoint: weighted triples, joint shifts and oblique modes

**Main pure-cubic and general-cubic targets remain OPEN.** We now have additional arithmetic and analytic cuts that keep real endpoint membership; none covers the generic remaining configuration.

* [Weighted signed triple prediction](notes/weighted-signed-triple-predictors.md) works when local square ratios differ, at an effective modulus $q/\gcd(q,C)$ for known cubic sum $C$. Two equal weights still give a divisor-size lift count, including the resonant conic. Distinct weights give a uniform cubic-curve bound, or a divisor-size bound when the slice has the exhibited rational singularity. [Lean algebra](GoldbachResearch/WeightedTripleAlgebra.lean) verifies the conic and the weighted Taylor congruence, not the analytic lift bounds.
* [Other signed-triple and normalized-resultant cuts](notes/triple-product-and-normalized-resultant-cuts.md) use product divisibility or a common pair-sum product without any shared square class. Low-denominator strips in $R/h$ can be removed from the exact eight-point count even with large $|R-R'|$; an exact parametric example escapes the unshifted strip in all 36 re-splits. [Two shifted chords in a joint adaptive affine plane](notes/joint-shift-affine-plane-cut.md) give a uniform $M^{1/3+\eta}$ anchored completion bound for large or small noncube shifts. A small number of such planes suffices for a critical-line rectangle saving; coverage remains open.
* [Signed oblique CRT windows](notes/marked-oblique-modes-and-arc-packing.md) now cover any bounded-variation window in a fixed nondiagonal angular direction, using at most two sieve primes with no Sidon assumption. Its **density-weighted exact share** must be retained. The true physical angle, its shifted exact levels, and cancellation across the whole primitive range remain open. Pairwise major-difference sets alone have trivially small mass in the critical one-prime regime.
* [A refined scalar inverse](notes/structured-chord-spectrum-inverse.md) aligns many genuine minor-arc large values of the cubic exponential sum with the actual extracted small-doubling set and its sumset. An abstract dense Sidon graph does not imply a rank-one cover, and only some thick rank-two progressions reduce to the proven thin-row cut.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-weighted-triples-and-oblique-frequency) distinguishes the independent remaining routes. Public [#6162](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/6162) is a narrow-major-arc proof, not a proof of the full cubic target.

## Latest checkpoint: primitive long examples and predictable triangle defects

**The full residual remains OPEN.** Neither the examples nor the structural cuts settle general nondegenerate fixed-level fibres or the main $M^\eta n^5$ moment.

* [An explicit binary cubic identity](notes/primitive-k4-affine-witness.md) gives actual twelve-distinct long rectangles with uniformly bounded pairwise horizontal and vertical gcds, not by common scaling. The algebra and a specialized gcd certificate are [Lean-checked](GoldbachResearch/PrimitiveRectangleWitness.lean); fifteen pairwise resultant checks are separate exact computations. [Packing the binary family](notes/primitive-rectangle-packing-and-planar-cut.md) gives $\gg n^2$ different scalar rectangles in one expanding critical-density root set. This family has exact ordinary glue and is **not** an obstruction to the conjectured exponent. There is also a checked finite example with every triangle ordinary defect nonzero and pairwise gcds at most two; no asymptotic claim for that nonplanar case.
* [Two predictable triangle ordinary defects](notes/primitive-rectangle-packing-and-planar-cut.md#saving-from-two-predictable-triangle-ordinary-defects) bound the actual twelve-distinct lifts by $M^\eta n^4D_1D_2$, where the numbers of permitted defect values may depend on the already visible endpoints. [Unit square residue geometry](notes/signed-triple-square-residue-cut.md) supplies new such lists by passing from modulus $d$ to ordinary sums modulo $d^2$. A directly marked eight-point stratum reaches the target when $d\ge\sqrt M$.
* [Normalized composite cut](notes/normalized-composite-mixed-absorption.md) removes mixed exact-energy pairs even when original derivatives are nonunits, using potentially different moduli **after** dividing root gcds but retaining the true common original divisor for the Fourier bound. One large root gcd alone is also removable at the exact target threshold $M/n$.
* [Current executable frontier](checkpoints/cubic_5737_and_cycles.md#follow-on-primitive-witnesses-and-signed-triangle-cuts): select a new arithmetic reason for predictable ordinary defects or save in the genuinely nonplanar signed/primitive remainder. No interval regularity, generic scalar BSG extraction or mere nonemptiness is being taken for a proof.

## Latest checkpoint: arbitrary short bands and near-coprime long rectangles

**Main eighth-moment bound remains OPEN.** These results are unconditional cuts of actual configurations, not a proof for the complementary near-coprime case.

* [Uniform length-band energy](notes/cubic-length-band-energy.md), using the local Hughes–Wooley foliation before enlarging endpoint pairs, removes a single width-$n$ band from mixed four-chord energy for arbitrary $A$, at any length. At $n\asymp\sqrt M$, a band of width $M^{1-\sigma}$ marked on one rectangle edge costs $M^\eta n^{6-\sigma/2}$ without a square sieve; marking two edges or re-pairing a whole triangle into three short chords improves this to $M^\eta n^{6-\sigma}$.
* [Composite divisors and scaled chords](notes/5737-structure-audit.md): at critical density, any two of the six vertical values sharing **any** integer divisor of size $M^\delta$ can be removed from the rectangle count at $M^\eta n^{6-\delta/16}$, even for smooth divisors and for original nonunit endpoints. A single chord with large root gcd can also be removed. For the remaining six long chords, nearly the full horizontal lengths provide pairwise coprime moduli; their exact K4 lattice and fixed-modulus count are known, but summation over the moduli with real root membership is open.
* [Integer height versus scalar additive structure](notes/cubic-scalar-progression-cuts.md): a scalar progression of length at most $n^2$ with arbitrary pitch is harmless in mixed exact energy. No abstract small-doubling theorem yields such a progression cover. [Thin-row genuine rank-two progressions](notes/rank-two-cubic-progression-intersections.md) are independently controlled at the weaker fixed saving for the critical-line rectangle, including an example that provably cannot be covered efficiently by short rank-one progressions.
* [Continuation](checkpoints/cubic_5737_and_cycles.md#follow-on-near-coprime-long-lengths) specifies the remaining primitive long configurations, not a restart of the previous reductions. The current finite residue/lattice regressions pass.

## Latest checkpoint: #5737 recovered and strengthened

**Full residual remains OPEN.** The quantitative source is public [Discussion #5737](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/5737). The three-form rectangle bridge really is valid, but a fixed power saving in its count only improves the critical-line exponent below $n^6$; it does not give the $n^5$ goal. The [source readback](notes/source-5737-audit.md) distinguishes the source's modular $u=v$ diagonal, the support-rectangle overlap, and the already closed equal-resultant diagonal.

* The [matrix audit](notes/5737-matrix-transfer-audit.md) proves the original bridge and overlap counts and lowers the underpopulated-layer error from $Ln^{17/3}$ to $Ln^{11/2}$. Even with $Q$ close to its unavoidable $n^4$ scale, the improved unfiltered transfer is insufficient.
* A [new endpoint-disjoint cycle transfer](notes/quantitative-disjoint-cycle-transfer.md) reduces that error further to $M^eta n^{5+1/k}$ for any fixed $k$ and restricts the high levels to genuinely propagated, all-distinct cubic cycles. It needs a new upper bound on their count, not on arbitrary alternating sums of labels. The explicit score-442 mixed-sign cycle and the rectangular label relation are verified in [Lean](GoldbachResearch/DisjointCycleWitness.lean), not asserted as a bound.
* [Mixed removal of a short chord](notes/direct-energy-bridge.md) gives a direct target-scale cut at length $n^{3/4}$ for arbitrary $A$, $n^{5/3}$ for ordinary Sidon $A$, and at small cubic values under interval nonconcentration. In the marked modulus, [selected high-denominator affine frequency classes](notes/marked-affine-frequency-cuts.md) can be bounded signed, but the absolute-phase spectrum is already too large. [Explicit regular Sidon sets](notes/square-root-regularity-obstructions.md) also rule out three tempting stronger uniform intermediate estimates; none is a counterexample to the exact energy bound.
* The immediate successors and precise arithmetic inputs are in [the new checkpoint](checkpoints/cubic_5737_and_cycles.md). The prior equal-resultant and signed-removal results remain in force.

## Latest checkpoint: signed phases and heavy levels

**Main cubic moment still OPEN.** [Latest continuation state](checkpoints/cubic_cross_energy_phase_geometry.md) separates proved cuts, barriers, and the next analytic/graph steps.

* **Actual weighted cancellation:** [folding the Gauss expansion by reduced denominator](notes/reduced-denominator-signed-cut.md) handles the signed frequencies of denominator $dD$ for $d\lesssim\sqrt{|A|}$ at critical density and macroscopic length. [Taking frequency magnitudes first provably loses](notes/gauss-phase-necessity.md), even after exact zero removal. The large-$d$ signed term remains open.
* **Arithmetic and geometry:** [adaptive anchor and congruence cuts](notes/anchored-defect-incidence.md) ([variable modulus](notes/variable-modulus-defect-cut.md)) now control more real mixed pairs. The [common-divisor absorption](notes/large-prime-chord-cut.md) has been extended to general cubic polynomials and to composite moduli on derivative-regular classes. No theorem yet concentrates the remaining heavy levels into these cuts.
* **Independent structures:** [heavy levels force rainbow graphs](notes/heavy-fiber-rainbow-cycles.md); the full-propagation count is the missing input in that approach. [A single prime-power replacement is false as a target bound](notes/single-modulus-obstruction.md), though averaging three distinct prime factors gives a valid target-scale comparison. These do not contradict the original integer energy target.
* **Endpoint membership successor:** the [enlarged unweighted kernel bound is sharp](notes/signed-sieve-kernel.md#5-sharpness-of-the-unweighted-order-for-the-enlarged-macroscopic-lengths). A [new marked-length modulus comparison](notes/marked-length-modular-test.md) retains the *actual* final endpoints and reduces the problem to a signed modular average at target error; its low reduced denominators and sieve-imprimitive modes are now bounded at target scale by signed divisor grouping; the near-maximal primitive frequencies remain open.
* **Verification:** the six algebraic declarations in [CrossEnergyAlgebra.lean](GoldbachResearch/CrossEnergyAlgebra.lean), including the integer 12-root witness, passed the default Lean 4.36.0 build and an axiom audit without `sorryAx`. Mathematical bounds in the notes are distinct from these algebraic formalizations.

## Active off-diagonal continuation (November 30, UTC+8)

Main target still **OPEN**, actively being pursued. These additions bound actual mixed collisions with unequal horizontal defects, not a revival of the false uniform local $(\ell,h)$ divisor hypothesis:

* [Large-prime absorption](notes/large-prime-chord-cut.md): at $P\ge\max(\sqrt M,M/|A|)$, two of the four scalar chords sharing any prime $p\ge P$ can be removed at target scale **by absorption into the whole energy**. If three or four share it, the independent bound is already $M^\eta|A|^5$.
* [Length arithmetic](notes/length-ratio-mixed-energy.md), [adaptive resultant labels](notes/adaptive-resultant-labels.md), [weighted defect cuts](notes/weighted-horizontal-cuts.md): divisor enumeration and quadratic norm bounds control actual off-diagonal families with large common horizontal divisors, sparse ratio/product labels, and weighted defect relations. For each nonzero fixed cubic level and every bounded-degree curve in $(h,q)$, the number of blocks lying on that curve is $O(M^\eta|A|)$; the curve can be chosen per first block. No proof that these cuts cover generic high-energy configurations.
* [Primitive witness](experiments/primitive_horizontal_witness.py): explicit full-length, middle-density collision with unequal horizontal defects and pairwise bounded common divisors of horizontal **and** vertical gaps in the displayed splitting. This is an obstruction to classification by emptiness, not a lower bound against the energy target.
* [Modular Hölder combination](notes/modular-cross-energy.md): an independent known-input bridge for explicit expanding sets, including a finite-field construction at $|A|\asymp M^{5/12}$. It does not suppose each scalar collision matches horizontal defects.
* [Exact divisor--square formulation](notes/divisor-square-sieve-cross-term.md): the elementary sieve diagonal is already $M^\eta|A|^5$; the remaining input is the **signed mixed quadratic character sum**. A stronger proposed residue-flatness bound is false even for long, distinct, unequal-defect candidates in the middle-density expanding regime: the variance can reach $|A|^9/\log^2|A|$ instead of $|A|^6$. The exact signed Gauss/Fourier representation remains valid and has not been bounded at target scale.

* [Signed kernel](notes/signed-sieve-kernel.md): at $|A|\asymp\sqrt M$ the actual interval already has normalized unweighted second moment $M^{-1+\eta}$, by keeping the length diagonal and using complete character sums. Independent norms alone still do **not** control the cubic-weighted moment. Details and the exact signed successor are in the checkpoint.
* [Random and separated benchmarks](notes/random-and-separated-benchmarks.md): uniform random sets attain the size of the elementary lower bounds in expectation; the separated-center criterion also gives deterministic multi-cluster families. Neither statement is worst-case.

Current executable next step and status distinctions are recorded in [the off-diagonal checkpoint](checkpoints/cubic_cross_energy_continuation.md). This work does not remove the private main theorem's last reported `sorry`.

## Current mathematical frontier (supersedes older plans below)

**Task** `L-goldbach-cut-5b31165ddb202c44682a5942`. **The full residual is open.** The private main theorem's remaining `sorry` is reported by the handoff; that file is not in this checkout. The following are unconditional paper results for the stated public models, not an asserted patch to the private theorem.

* **Equal-resultant diagonal, all densities:** at fixed $(\ell,R\ne0)$ there are $O_\eta(M^\eta)$ actual endpoint blocks by signed divisor shapes followed by a quadratic translation equation. Consequently its energy is $O_\eta(M^\eta|A|^4)$, including $|A|<\sqrt M$. Some unequal-resultant pairs are also controlled, including small resultant-difference sets, small reduced cofactors, and cross-gaps dividing the partner's resultant. [Proof and exact ranges](notes/fixed-resultant-shapes.md).
* **A tempting pointwise premise is false.** The natural local four-variable $(\ell,h)$ fibre can contain $\gg M^{1/2}$ distinct resultants on a single level, even after removing every rational line, on an expanding middle-density set with macroscopic cross-gaps. This neither refutes the conjectural linear-in-$|A|$ bound nor contradicts the proved fixed *whole* ordinary-defect estimate. [Linear example and resonant-branch removal](notes/ordinary-defect-lines.md); [nonlinear counterexample, Vieta orbit bounds and precise limit](notes/nonlinear-fixed-h-counterexample.md).
* **Further controlled off-diagonals.** Every resonant pairing and its mixed collisions cost at most $O_\eta(M^\eta|A|^5)$. Away from resonance, a signed pair-sum cubic label has divisor-size multiplicity; any partner band of width $O(|A|)$ is harmless. [Norm proof and literature benchmark](notes/pair-sum-norm-bands.md). In the $(h,q)$ plane, at most $|A|$ **arbitrary real affine lines** are harmless for any fixed integral cubic on the positive domain, with no condition on the partner. [Fourier positivity proof](notes/quadratic-projection-lines.md).
* **Long chords:** full length and twelve distinct endpoints do not imply emptiness, even with the reported set-level expansion. Six-chord configurations with a repeated absolute horizontal length cost $O_\eta(M^\eta|A|^4)$. There is a scalar difference-set test, and narrow length families satisfy the target four-chord energy estimate. Lai–Wu's actual expansion concerns the planar lift, not the scalar projection. [Statements, exponents and source](notes/long-chord-bridges.md).
* **Independent alternatives:** [localized progression and affine-placement bounds](notes/localized-cubic-moments.md) close explicit classes without the private reduction. A blanket linear-in-$|A|$ fixed-level theorem remains at least as hard as Wooley's interval Hypothesis $\mathcal R(1)$, even after imposing the public density, expansion and local large-$h$ restrictions; [padding proof, including the precise long-chord caveat](notes/fixed-level-padding.md).
* **Polynomially parametrized configurations:** at fixed nonzero cubic level, the mixed energy with a block lying on a rational-polynomial curve of degree up to $D$ on its simultaneous level is $O_\eta(D^3 M^\eta |A|^5)$ (nonzero local $h$). An explicit eight-point collision has no such curve on either block in any of its 36 splittings, even allowing arbitrary degree. [Proof and separating examples](notes/nonlinear-fixed-h-counterexample.md).
* **Rebuilt quantitative bridge (independent of the private reduction):** the target for $T$ is equivalent up to its zero-slot budget to the ordinary scalar energy of all nonzero cubic chord values. At the target threshold generic BSG permits $K$ of order $L^{1/2}$, whereas the available projected bound can still pay $n^6$ at $n=M^{1/2}$. [Exact reduction and numerical obstruction](notes/direct-energy-bridge.md).
* **Not established:** no bound for the aggregate of arbitrary separated nonresonant resultants, nor an inverse theorem producing a suitable small **planar** difference set from excessive admissible **scalar** energy. No claim is made that the private square-sieve diagonal is this resultant diagonal. Recovering the hidden reduction is optional, but a quantitative input addressing one of these gaps is still needed.

**Lean scope:** [FiberAlgebra.lean](GoldbachResearch/FiberAlgebra.lean) formalizes the shape/translation kernel, pair identity, projection identities and explicit counterexample formulas, not the divisor estimates or the full analytic theorem. The exact checked-in sources passed the default `lake build` (Lean 4.36.0, pinned mathlib, 1738 jobs); all 11 new declarations have printed axiom sets without `sorryAx`. Only the imports, not previous theorem bodies, were narrowed in the existing module.

Finite regression checks (not proofs): `python experiments/resultant_projection_checks.py`, `python experiments/fixed_h_vieta.py`, `python experiments/chord_projection_checks.py`. The older records below are historical; in particular do not resume the already-closed equal-resultant regime or assume hypothesis (F).

## Primary target

\`L-goldbach-cut-5b31165ddb202c44682a5942\`

Recovered state from the latest research checkpoint:

- Lean main file: **1 remaining \`sorry\`**.
- Closed regimes: large \(\varepsilon\), sparse \(A\), and ultra-dense \(A\).
- Remaining regime:
  \[
  0<\varepsilon\le \frac12,\qquad
  M^{\varepsilon/2}<|A|<M^{1-\varepsilon/2}.
  \]
- Fixed ordinary-defect \(h\) fibers admit a uniform divisor-type bound; the unresolved loss is the global sum over \(h\).
- Degenerate single/double \(P\)-subsum cases were previously separated (\`#4972\` in the recovered checkpoint).
- The surviving core was further reduced (\`#5737\`) to 12 distinct endpoints and six full-length cubic chords
  \[
  v_i=a_i^3-b_i^3,\qquad |a_i-b_i|>M^{1-\sigma},
  \]
  with recorded relations
  \[
  v_1-v_2=v_4,\qquad
  v_1+v_3=v_5,\qquad
  v_1-v_2+v_3=v_6.
  \]
  The exact \(\sigma\)-to-\(\varepsilon\) bookkeeping still needs to be recovered from the working proof.

## Recovered residual refinements

A later cross-conversation recovery restored two conditions that were missing from the first checkpoint:

- the small-additive-structure branch is already closed, so the final residual may assume
  [
  |2A-2A|>M^{\varepsilon/2}|A|;
  ]
- the small ordinary-defect branch is already closed by summing the uniform fixed-(h) estimate over
  (|h|\le M^{\varepsilon/4}), so the final residual may assume
  [
  |h|>M^{\varepsilon/4}.
  ]

The small-(|2A-2A|) branch uses
[
T(A)\ll M^\eta |A|^4|2A-2A|,
]
with (eta=\varepsilon/2).

These are important constraints on any new proof: the remaining case is simultaneously middle-density, additively expanding, and large-defect.

## New deductions in this repository

### A. A useful conditional reduction

For a cubic-difference level \(l\), let \(c(l,h)\) count admissible four-variable blocks with linear defect \(h\). Put
\[
r(l)=\sum_h c(l,h).
\]
Whenever the eight-variable count is bounded by
\[
T_{\mathrm{nd}}\le \sum_l r(l)^2,
\]
the following two estimates would finish the desired exponent:

1. fixed-fiber multiplicity:
   \[
   \max_{l,h}c(l,h)\ll M^\eta;
   \]
2. defect-support bound:
   \[
   \#\{h:c(l,h)>0\}\ll M^\eta |A|
   \quad\text{uniformly in }l.
   \]

Indeed,
\[
r(l)\ll M^{2\eta}|A|,
\]
and since \(\sum_l r(l)\le |A|^4\),
\[
T_{\mathrm{nd}}
\le (\max_l r(l))\sum_l r(l)
\ll M^{2\eta}|A|^5.
\]
After replacing \(\eta\) by \(\varepsilon/2\), this is the target shape.

This is a **conditional reduction**, not yet a proof: the exact admissible block definition has to be matched against the private Lean statement.

### B. 12-distinctness alone does not kill the six-chord system

For \(A=\{1,\dots,24\}\), with every chord length at least \(5\), the following twelve endpoints are all distinct:

\[
\begin{aligned}
v_1&=24^3-10^3=12824,\\
v_2&=22^3-16^3=6552,\\
v_3&=4^3-23^3=-12103,\\
v_4&=20^3-12^3=6272,\\
v_5&=9^3-2^3=721,\\
v_6&=1^3-18^3=-5831.
\end{aligned}
\]

They satisfy
\[
v_1-v_2=v_4,\qquad
v_1+v_3=v_5,\qquad
v_1-v_2+v_3=v_6.
\]

Therefore any proof that tries to conclude the six-chord core is empty from 12-distinctness alone is false.

### C. Long-chord threshold remains promising, but only empirically

For interval tests \(A=[1,M]\), the experiment in \`experiments/six_chord_scan.py\` finds 12-distinct solutions at moderate chord thresholds, while none were found in the tested small range once the threshold was near \(M^{0.8}\). This is only a computational lead. It must not be used as a theorem.

## Current highest-value next steps

1. Recover the exact private Lean residual and the precise definition of the \`#5737\` fiber.
2. Identify the exact \(\sigma\) coming from \`CubicShortIntervalRigidity\`.
3. Try to prove the defect-support lemma above, or show by computation that it is false under the exact local nondegeneracy conditions.
4. For the six-chord core, exploit **full-length**, not merely 12-distinctness.
5. Keep zero-branch and nonzero-branch arguments separate; do not reintroduce the already-known \(O(M)\) foliation loss.


## Update — 2026-11-30 03:3x CST

### D. Exact four-point cubic resultant identity

For one ordered block ((a,b;c,d)), define
[
h=(a+b)-(c+d),quad
q=(a^2+b^2)-(c^2+d^2),quad
ell=(a^3+b^3)-(c^3+d^3).
]
Then the exact identity
[
oxed{h^4+3q^2-4hell
=12(a-c)(a-d)(b-c)(b-d)}
]
has been proved algebraically and added to `notes/four-point-cubic-resultant.md`.

Consequences already proved on paper:

- the left-hand side is invariant under a common translation of all four endpoints;
- if (h
e0) and the cross-side endpoints are distinct, fixing ((h,q,ell)) leaves only (M^{o(1)}) endpoint quadruples, by factoring the nonzero resultant;
- fixing (h), the two internal pair differences, and (ell) leaves at most two endpoint quadruples.

A Lean formalization of the polynomial identity and its translation formulas is now in
`GoldbachResearch/Resultant.lean`, pinned to mathlib v4.36.0; CI is being used as the kernel check.

### E. Exact meaning of the fixed-(h) barrier

The recovered `b056` result is a bound for the **whole eight-variable slice at fixed ordinary defect (h)**, not a pointwise four-variable fiber theorem.

Fixing (x_4,y_4), the remaining six variables are two triples. With the whole ordinary defect fixed, they have both a fixed linear-sum difference and a fixed cubic-sum difference. The triple identity
[
s^3-v=3(x_1+x_2)(x_1+x_3)(x_2+x_3)
]
then yields the (M^{o(1)}) representation bound and hence the successful
[
M^eta |A|^5
]
fixed-(h) slice.

After summing over (h), the linear condition disappears. The residual becomes the nonzero shifted cubic sixth correlation
[
sum_v r_3(v)r_3(v-L),qquad L=y_4^3-x_4^3
e0.
]
A hypothetical uniform bound
[
sum_v r_3(v)r_3(v-L)ll M^eta |A|^3
]
would close the target immediately, but this is essentially a sharp shifted cubic sixth-moment problem and cannot be assumed from standard theory. See `notes/fixed-h-to-shifted-sixth-moment.md`.

### F. Highest-priority route now

The best current route is to keep the lower-moment/resultant information through the energy/square-sieve reduction and then use the new Lai--Wu 2026 chord machinery, rather than collapsing to a generic cubic sixth moment.

In particular:

1. use the nonzero resultant to control local vertical/chord fibers;
2. recover or redo the pre-`#5737` quantitative extraction of a large chord set with anomalously small difference set;
3. localize full-length chord horizontal coordinates;
4. apply Lai--Wu Proposition 5.5 to the vertical diagonal and Proposition 5.9 to force difference-set expansion.

The remaining missing datum is quantitative, not conceptual: the exact pre-`#5737` exponents (set size, difference-set ratio, and (sigma(arepsilon))).


## 2026-12-02 integrator update — proper cross-transition row coloring

For the A05 physical cycle edge \(r_i=(X_i,X_{i+1},c_i,d_i)\), reorder its roots as \((x,y,z,w)=(d_i,c_i,X_{i+1},X_i)\) and define
\[
u=P(z)-P(x),\quad v=P(w)-P(y),\quad v-u=t,\quad
\rho=u\bmod p=v\bmod p.
\]
After the already-paid \(\rho=0\) deletion, the fixed-root/fixed-\(\rho\) fibre is \(M^{o(1)}\): the partner in one chord has at most \(3\lceil M/p\rceil\) physical lifts, and the other chord has a fixed nonzero cubic difference with at most \(2\tau(|D|)\) completions. Thus same-\(\rho\) records sharing any physical root form a conflict graph of subpower degree.

Greedy thinning preserves \(n^{1+\gamma-o(1)}\) records and makes \(\rho\) a proper edge-color on every retained physical cycle (adjacent edges have distinct \(\rho\)). This is not global rainbow; disjoint same-row records remain. The weighted fixed-lag same-row estimate is therefore reduced to root-disjoint pairs, with the original \(1/N_g\), exact \(\Sigma\), and common \((p,t,T,\eta)\) retained.

Exact regression: experiments/integrator_adjacent_cross_transition_row_checks.py (72 records -> 34 and 90 -> 43 on two exhaustive \(X^3\) cells). Main scalar eighth remains OPEN.


### Janzer upgrade of the new row colour

The new conflict thinning gives at most one selected edge incident to any graph vertex with a prescribed cross-transition row \(\rho\). Therefore equality of \(\rho\) is an admissible forbidden-edge relation with local parameter \(s=1\) in the Janzer even-cycle theorem used by A05. Running the conflict version with \(\rho\) added to the existing palette makes every extracted cycle globally rainbow in \(\rho\), not only adjacent-edge proper. Repeating after edge deletion preserves the property. Thus same-row pairs remaining in the packed family are necessarily across different cycles and root-disjoint.


### Auxiliary branch catch-up (2026-12-02)

- B03: genus-two moving exceptional curve, reciprocal injectivity except four constant branches, fixed-\(\Sigma\bmod p\) slice \(\le21n\), and projective Fermat-cubic height \(\gg p^{1/3}\); transfer to B01's actual gap/window height remains open.
- B06: one supplied normalized-chord AP has \(O(n^{1+o(1)})\) endpoint pairs; the AP-bank extension remains open.
- B07: conditional near-\(N\) two-prime open-repeat saving \(N^{3-\delta+o(1)}\) per good pair; the matching/q-bank transfer is missing.
- B08: square-product plus tangent-generator cube-class criterion for rational affine lines; finite search only, nonlinear families open.
- B09: current external conic incidence theorems do not directly control the colored one-record lift.
- B04's projective tangent chart and B10's subgroup identity-cycle negative control are incorporated in the main synthesis. The scalar eighth remains OPEN.


## 2026-12-02 late integration — traversal signs, turn codes, shared-anchor jets

The latest A03, B03, B04, and support-integration branch heads were re-read. The scalar eighth remains OPEN.

**Critical correction:** A05's graph is bipartite and its cycles are undirected. Traversal alternates native forward/backward edges, so the signed exact level is \(t_i=(-1)^{i-1}\sigma t\). The exact adjacent identity is
\[
\frac{\Sigma_{i+1}-\Sigma_i}{2}=P(d_i)-P(c_{i+1}),
\]
with no \(+t\) offset. The earlier same-\(+t\) specialization was invalid as an integer identity on a generic bipartite cycle. The modular \(\rho\)-difference statement remains valid. The main integrator note now records the corrected signs, quotient-lift alternation, and corrected two-edge fibre proof. B04's mod-\(p\) conic regressions are unaffected, but its exact lift formulas must use the inverse correspondence and signed carry on backwards edges.

**New exact algebraic reduction:** the A05 packing contains \(\gg n^{1+\gamma-o(1)}\) edge-disjoint cycles of fixed length. Pigeonholing their cycle-vertex incidences over at most \(n\) roots gives one physical anchor on \(\gg n^{\gamma-o(1)}\) cycles. For return germs \(F,G\), the second-order commutator is governed by the scalar \(\chi(F)=a_F/(\lambda_F(\lambda_F-1))\) when \(\lambda_F\ne1\). If both multipliers are one, the first possible term is fourth order and is governed by \(\psi(F)=b_F/a_F-a_F\) when \(a_F\ne0\). Three common-endpoint path germs with a common multiplier have a fourth-order determinant criterion. Exact rational regression is in experiments/integrator_shared_anchor_jet_checks.py.

**Independent support results copied from the support-integration branch:**
- Prescribed turn modulus \(m\le n^{\gamma-\epsilon}\) on the original \(p\asymp n^2\) A05 graph, without requiring \(m\mid t\); each actual turn is an \(m\)-chord and a \(p\)-unit.
- A traversal-signed three-edge path is determined up to \(M^{o(1)}\) by its two exact midpoint half-increments; its turn-cofactor pair can avoid a pre-supplied subpower menu of bounded-degree curves.
- A separate curved-score chart on the smaller-prime \(p\asymp n^{1+\delta/2}\) clique gives common quadratic digit charts and physical vector-parallelogram rejection. It is a different witness and is not glued to the native high-prime graph.

Durable files: notes/integrator-two-transition-cycle-code.md, notes/integrator-shared-anchor-jet-invariants.md, notes/support-oriented-midpoint-path-code.md, notes/support-native-prescribed-turn-modulus.md, notes/support-affine-local-gap-lattice.md, notes/support-global-curved-score-packet.md, and the corresponding exact regressions.

Next: use the \(\gg n^\gamma\) actual return germs at one anchor. Prove that their \(\chi\)-values (or, in the tangent branch, their \(\psi\)-values / higher jets) cannot all concentrate on the commuting locus under the common exact \((p,t,T)\), common lifted shift, and actual-root provenance. The two-increment path code is an input, not yet a bounded-degree parametrization of the full-cycle jet. Preserve \(1/N_g\); no scalar-eighth closure is claimed.

B04 has additionally found a common-selector directed 4-cycle/3-cycle pair at (P=X^3+X), (p=20231), (t=2p), (T=p), (eta=0), with nonzero commutator coefficient (15135). The pair sits in an injective critical-scale core (n=142,M=p-1), but remains low-height (minimum projective height 3) and has five-root cross-cycle overlap; two high-height even root-private cycles remain OPEN.

## 2026-12-02 late integration — B08 high-high cycle, B09 anti-diagonal, padded dual-prime inverse

Catch-up was completed against main \`7a518be\`, B04 \`4a7c57e\`, B09 \`3994d61\`, support-integration \`c51a683\`, and the current A01/B01/A05/B07 branch heads. The scalar eighth remains **OPEN**.

### 1. B08: a genuine high-high bipartite \(C_{10}\) now exists

Main now contains \`auxiliary/B08/checkpoint-08-bipartite-high-high-c10.md\`. For \(P(X)=X^3+X\), \(p=20231\), \(t=2p\), \((g_0,h_0,T,\eta)=(1,2,p,0)\), the explicit bipartite \(C_{10}\) has ten distinct physical supports, ten distinct graph endpoints, twenty private companions, and thirty distinct physical roots. Both projective switch heights exceed \(\sqrt p/4\), with minima \(59,37\); both \(\alpha,\beta\) ratios vary injectively; the five B04 colors and integer \(\Omega\) are rainbow; all ten exact turns are \(p\)-units with gcd \(2\). This corrects B08 checkpoint 07: merging the left/right graph copies invalidated its DAG claim.

Scope is still finite. The full A05 palette \((h,A,B,C,R,\Omega,N)\) has not been certified on this \(C_{10}\), and no growing high-high cycle family is proved. The useful next question is to count the two low-height branches inside the actual A05 maximal-band \((p,t,T,\eta)\) cell, then determine whether their removal leaves the Janzer edge-density threshold.

### 2. B09: exact zero-sum anti-diagonal compresses the local endpoint energies

B09 checkpoint 08 proves that the opposite-residue tensor atom has the exact integer relation \(t_++t_-=0\), hence
\[
T(V_0)+T(V_1)=T(U_0)+T(U_1)=C.
\]
For every fixed cubic pair-score value \(m\), the physical two-sum fibre is \(M^{o(1)}\), including the exceptional depressed level via a positive-definite norm equation. Therefore the full fixed-\(C\) anti-diagonal has only \(n^{2+o(1)}\) inner pair-pairs; fixing \(\beta=T(V_1)-T(V_0)\) gives an \(M^{o(1)}\) fibre.

Consequently both no-loss Bessel endpoint energies on a fixed outer-pair slice are \(n^{2+o(1)}\), with the original \(1/(N_gN_h)\) still outside. On a fixed A01 common-neighbor fan, the complementary-score sum gives an arbitrary complex vector \(b_V\) with \(\sum_V|b_V|^2\le n^{2+o(1)}\); A01's one-anchor genuine-prime color inequality then gives the \(n^{3+o(1)}\) class-square scale.

This is the strongest current local A01/B09 interface. The remaining step is global linearization of the original covariance into these shared-root class-sums, preserving \(1/(N_gN_h)\). B09's conic modulus must not be silently identified with A01's auxiliary prime colors \(p_i(V)\).

### 3. Support integration: an all-density, all-amplitude padded two-prime inverse

The latest support-integration note \`notes/support-padded-all-density-dual-prime-inverse.md\` is an inverse theorem, not an upper bound. It preserves at least \(n^{5+\delta-o(1)}\) distinct true ordered eight-root collisions at two independent prime banks \(p,q\asymp P_0\), with \(pq\mid t\), same native row-size dyadic, smooth generic components at both primes, and original-band positive score/level spectra. It removes the former fixed-ratio amplitude restriction and retains the full excessive energy.

It does **not** prove \(P_0\asymp M\), an upper bound, or scalar-eighth closure. Keep this two-prime witness distinct from the smaller-prime curved-score clique and the native A05 high-prime graph.

### 4. Quantifier correction: fixed finite jets cannot force arbitrary long cycles to be nonflat

The support-integration finite-group voltage argument shows that, for every fixed jet order \(d\), choosing a sufficiently large but still bounded even cycle length \(2k\) (with \(k\gamma>1+c\), in particular \(k>(1+2d)/\gamma\) at \(p\le n^{2+o(1)}\)) permits \(n^{1+\gamma-o(1)}\) edge-disjoint cycles whose actual selected \(d\)-jets compose to the identity. Thus a large shared-anchor family alone cannot force nonzero \(\kappa_2,\kappa_3\), or any other prescribed fixed jet. This does not prove a full formal identity component and does not make every cycle flat. Restrict future jet work to a short prescribed length, an arithmetic subfamily with additional controls, or genuinely full-series information.

### 5. Other branch interfaces caught up

- B01 proved a phase-or-lift dichotomy: a superlinear exact-line family must have either \(n^{\sigma/2-o(1)}\) distinct cofactor phases or that many first-lift values. The transfer to signed cancellation / two-anchor physical windows remains open.
- B03 now retains the fixed-anchor exact lift pair \((k,m,U,V)\) and a separate \(K=0\) cross-level branch; a common tracker across anchors is not yet proved.
- B07 has a many-exact-layer / weighted external-turn reuse route. The high-prime native-turn graph and smaller-prime curved-score witness remain separate carriers; no automatic gluing is allowed.
- A01's rank-one chirp bound is false for arbitrary physical coefficients; the surviving object must retain the quotient lift \(k(c)\), tiny \(N_G\), and \(1/N_G\).
- A09's positive/weighted surface-energy and generic spectral-incidence routes have reached their known barriers. The new B09 anti-diagonal is sharper locally; the remaining issue is signed cross-code/global transfer, not another positive-energy estimate.

### Main-agent priority

1. Make the B09 exact anti-diagonal into a global A01 covariance identity/inequality before absolute values, and prove the summed endpoint-energy bound at the \(n^{5+o(1)}\) pre-\(n^{-4}\) scale while keeping every \(1/(N_gN_h)\).
2. Use the padded dual-prime inverse and B07 external-turn reuse only where the exact prime, row, lift, and physical-root roles match; preserve the distinction between the conic modulus and A01 prime colors.
3. In parallel, quantify the low-height exceptions in the actual A05 selector cell to decide whether B08's high-high \(C_{10}\) can be promoted to a dense high-high subgraph with the full A05 palette.
4. Do not spend further effort trying to force a nonzero fixed jet on arbitrary long cycles.

No scalar-eighth upper bound or proof closure is claimed.


## 2026-12-02 follow-on derivation — external-prime switch dichotomy

For two same-\((p,t)\) records \(e_{00}=(U_0,V_0)\), \(e_{11}=(U_1,V_1)\), write
\[
T(U_i)-T(V_i)=t,\qquad
\Delta=T(U_1)-T(U_0)=T(V_1)-T(V_0).
\]
The exact crossed levels are
\[
T(U_0)-T(V_1)=t-\Delta,\qquad
T(U_1)-T(V_0)=t+\Delta.
\]
The two switching chords \(U_0\leftrightarrow U_1\) and \(V_0\leftrightarrow V_1\) both have exact difference \(\Delta\). A02's paid feature-equality deletion gives \(p\nmid\Delta\) on the surviving original \(p\)-cell.

This exposes a useful B07/B01 split (not yet a theorem):
- If an external first-range prime \(r\ne p\) divides \(\Delta\), the two switching chords are genuine \(r\)-marked edges. If also \(r\mid t\), both crossed records \(t\pm\Delta\) are \(r\)-marked as well. This is a candidate route to a second colored rectangle / external-turn reuse.
- If no useful external prime divides \(\Delta\), the switching offset must remain an exact integer/p-adic coordinate; do not discard it modulo \(p\). Feed this branch to B01's phase-or-lift dichotomy and B03's two-lift true-root windows.

The padded dual-prime inverse supplies \(p,q\mid t\), but it does **not** imply \(q\mid\Delta\). The condition \(q\mid\Delta\) must be proved or the \(q\)-open branch paid separately.

For the global B09-to-A01 fan transfer, the concrete incidence object is the weighted common-neighbor codegree
\[
\mathfrak d(V,V')=\sum_U a(U,V)a(U,V')
\]
on the exact score anti-diagonal \(T(V)+T(V')=C\). A sufficient bridge would show that a power-scale part of the B09 anti-diagonal mass has large \(\mathfrak d(V,V')\), so one can insert a genuine shared outer anchor and apply A01's one-anchor prime-color inequality. The low-\(\mathfrak d\) branch must be charged by the exact transition code / A09 energy or by the external-prime / lift dichotomy above. No such lower bound has been proved yet.


## 2026-12-02 latest continuation — B08 power-high cycle transfer and B04 alternating regression

B08 checkpoint 09 is now in main: \`auxiliary/B08/checkpoint-09-power-high-cycle-transfer.md\`. It applies the already-proved two-switch low-height count
\[
N_{\rm low}(H)\ll_{P,\epsilon}M^\epsilon n\left(H^2+H^3M/p\right)
\]
inside A05's maximal-band cell. With \(M/p=n^{o(1)}\), \(\gamma=\delta_*/4\), and \(H=n^{\gamma/3-\theta}\), \(0<\theta<\gamma/3\), both low-height branches together cost \(n^{1+\gamma-2\theta+o(1)}\). Delete every score row containing any bad record. The remaining \(n^{1+\gamma-o(1)}\) rows each contain only records high in **both** switch ratios. Choosing one record per row preserves A05's full palette and conflict bounds, so Janzer yields
\[
\boxed{\gg n^{1+\gamma-o(1)}}
\]
edge-disjoint fully rainbow physical even cycles in one exact \((p,t,T,\eta)\) cell, with both switch heights at least \(n^{\gamma/3-\theta}\) on every edge.

This is a genuine asymptotic high-high cycle theorem conditional on the maximal-band alternative. It does not reach the critical \(\sqrt p/4\asymp n\) threshold; the next gain must improve the per-line \(M^\epsilon n\) fibre inside the common primitive-\(T\), common-lift, two-unit-row cell. The unrestricted scalar eighth remains OPEN.

Main also now has \`experiments/integrator_b04_alternating_even_commutator_checks.js\`: two length-six physical cycles in one exact \((p,t,T,\eta)\) cell, alternating \(\pm t\), exact adjacent-turn identity, turn gcd \(2\), nonzero quadratic commutator, but 13-root overlap, four shared edges, and one repeated A05 \(h\)-color per cycle. This is a finite low-height regression, not a root-private or asymptotic family. The CI workflow now runs it explicitly.


## 2026-12-02 newest branch catch-up — low-low matching, four-coordinate paths, private contacts

Additional owner-branch heads were checked after the previous integration: B08 checkpoint 10, B03 checkpoint 03, and the latest support-integration private-contact inverse.

### B08 checkpoint 10: per-line improvement is impossible

The A08.17 affine taxicab family survives one exact \((p,t,T,\eta)\) cell and two nonzero injective first-prime row colors while both switch heights remain bounded:
\[
H_p(\alpha)\le211,\qquad H_p(\beta)\le13.
\]
For infinitely many \(p\equiv2\pmod3\), conflict thinning gives \(\gg\sqrt p\) pairwise root-disjoint records, with \(M\asymp p\asymp n^2\) and \(R_p(t)\gg n\). This is a genuine growing physical matching, not a superlinear graph.

Therefore do **not** try to improve the \(O(M^\epsilon n)\) per-fixed-direction low-height fibre using only common \(T\), common lift, or two nonzero row colors. The surviving distinction is the number and interaction of distinct low-height directions in a superlinear exact cell. A05's \(n^{1+\gamma-o(1)}\) alternative is strictly beyond the matching control.

### B03 checkpoint 03: four-coordinate path-code avoidance

For a root-private three-edge path, the two exact internal turns give
\[
(D_1,Q_1,D_2,Q_2).
\]
B03 proves that a pre-supplied menu of \(S\le n^{\gamma-\epsilon}\) nonzero bounded-degree hypersurfaces can be avoided while retaining \(n^{1+3\gamma-o(1)}\) actual paths. The same code determines the middle-edge physical roots modulo \(p\) with at most twelve residue branches, so the middle-edge tangent/second-jet data are bounded-degree algebraic functions of the code.

Conditional corollary: if a selected middle-edge jet invariant is nonconstant on the retained code component, avoiding its first \(S\) level hypersurfaces forces at least \(S+1\) distinct values. This is a short-path local-jet dispersion tool. It does not determine the two outer companion endpoints, the full three-edge path germ, or a long-cycle return germ.

The next geometric target is a theta / three-common-endpoint path system (or a common-boundary path family) where outer maps cancel, so B03's middle-edge jet variation feeds B04's path-jet determinant. This short-path route is compatible with the finite-jet voltage obstruction for arbitrary long cycles.

### Support-integration private-contact inverse

The newest support note gives an all-density/all-amplitude inverse reduction preserving the full excessive true eight-root energy at two frozen records, while adding four independently private physical contact primes on the two opposite gaps of each record. These auxiliary primes are distinct, divide their owner gap and owner score difference, are units on the other disjoint opposite-sign chords, and do not divide the common exact level \(t\). The records retain common smooth native marks.

This is an inverse witness, not an upper bound. It does not identify the private contact primes with A01's first-prime row colors or B09's conic modulus. The next estimate must sum the four independent owner primes together with their different rows and true \(t\)-levels; fixed-prime intersection bounds alone are insufficient.

### Correct current global B09/A01 target

Use the exact mainline bridge notes/integrator-cofactor-row-color-jacobi-bridge.md. The remaining four-root aggregate is
\[
\sum_{g,\rho,S}
\frac{\sqrt{A_{g,\rho,S}B_{g,\rho,S}}}{N_gN_{-\rho}}
\ll n^{-1+o(1)},
\]
and the full eight-root target is
\[
\frac1{n^4}\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}
\ll n^{-1+o(1)}.
\]
The original row normalizations remain mandatory. This is the exact current target; do not replace it by a local \(n^2\) anti-diagonal bound or silently sum over code values.

Mainline regression status: the \(\delta=0\) domain is filtered before the B09 nonzero-level helper, the B10 pairwise-alternative assertion is weakened to the proved no-complete-edge statement, and the latest mainline support workflow passed. B04's alternating even-cycle regression is included; it remains a finite negative control with substantial root/edge overlap and repeated \(h\)-color.

### Updated priority order

1. **Low-height direction packing:** classify whether more than \(n^{1+\gamma-o(1)}\) low-height records can coexist across many distinct directions in one common \((p,t,T,\eta)\) cell. Use B01 phase-or-lift, B03 affine-lane rigidity / four-coordinate code, and the \(K=0\) fixed-\(t\) bound. The fixed-direction matching shows why a per-line saving is the wrong target.
2. **Short-path to theta bridge:** apply B03's four-coordinate avoidance on the A05 power-high subgraph; then construct a common-boundary path system so local middle-edge jet variation yields B04's three-path determinant. Do not infer nonflatness of arbitrary long cycles.
3. **Global B09/A01 endpoint sum:** prove the displayed \(n^{-1+o(1)}\) bound with exact row weights, all lifts, and all A02 code values; use A04/A09 only with their hypotheses checked.
4. **Private-contact route:** test whether the four independent auxiliary primes can be aggregated through B07 external-turn reuse without identifying them with native primes.

The unrestricted scalar eighth remains OPEN.


## 2026-12-02 late catch-up — normalized covariance, exact C4 lift, weighted external paths, third native face

Selective integration was completed from the current owner heads (B04 4d74bdb, B07 29965f2, B03 0ed580a, A05 1bd2c3d, support-integration 28227ed). The unrestricted scalar eighth remains **OPEN**.

### 1. A05 has already paid the entire shared-root part at the correct row-normalized scale

The owner note notes/a05-row-normalized-shared-root-covariance.md proves, for the original first-prime rows and exact reciprocal row sizes,
\[
S_{\rm sh}:=\sum_x\sum_t\left(\sum_g\frac{D_{g,t}(x)}{N_g}\right)^2\ll n^3.
\]
After the outer \(n^{-4}\), every pair of different rows with the same exact level whose two four-root records share any physical root costs \(O(n^{-1})\). This uses the exact \(1/N_g\) normalization, not an unweighted endpoint estimate. Thus the remaining A01/B09 covariance can be restricted to **eight distinct physical endpoints** and \(g\ne h\). This is a real reduction of the global target, not a new estimate for the disjoint part.

### 2. B04 exact cubic C4: the modular identity branch is killed over Q on one fully specified cell

B04 checkpoint 09 is now integrated at auxiliary/B04/CHECKPOINT-09-EXACT-CUBIC-LIFT-NO-IDENTITY.md. For the concrete \(P(X)=X^3+X\) cell
\[
(p,t,g_0,h_0,T,\eta)=(43,-34228,1,1,-34228,-1),
\]
the four exact rational edge shapes give an exact \((3,3)\) correspondence per edge. Its three leading branches include the extra \(\mu=1\) branch that disappears if one divides only the modular conic by the gap. The full degree-nine pair-product polynomials have gcd exactly \(z-1\); the sole all-\(\mu=1\) branch is then broken by the exact \(W^{-2}\) coefficient
\[
6483878496/124729\ne0.
\]
So this particular exact C4 composite has no identity component and at most \(162\) geometric closed root cycles counted with multiplicity. The checkpoint also gives a general *conditional criterion* (degree-nine gcd plus the alternating \(W^{-2}\) coefficient), but this is not yet a uniform theorem over A05's selector cell or over longer Janzer cycles.

### 3. B07: almost every packed native cycle is external to every fixed eight-root object

B07 checkpoint 11, auxiliary/B07/checkpoints/edge-disjoint-cycle-weighted-externality.md, strengthens the earlier vertex-disjoint path extraction. In one exact native cell \((p_0,t,T,\eta)\) and a prescribed turn modulus \(m\), there are \(n^{1+\gamma_1-o(1)}\) edge-disjoint physical cycles. A fixed physical root lies in at most \(n^{1+o(1)}\) native records, hence in at most that many packed cycles. Therefore, for **every** eight-root object \(B\) on the same exact level, all but \(O(n^{1+o(1)})\) cycles give external three-edge paths avoiding all eight roots. For arbitrary nonnegative weights \(w_B\),
\[
\sum_B w_B\,\#\{Q:V(Q)\cap V(B)=\varnothing\}
\gg n^{1+\gamma_1-o(1)}\sum_Bw_B.
\]
Each path carries two distinct exact turn increments \(D_1,D_2\), both \(m\)-divisible and units at \(p_0\); a good independent small prime can also be a unit on both. B07 checkpoint 10 records the exact identity \(t=D_1+D_2+R\): it is a genuine three-edge prediction, **not** two \(m\)-chords with subtotal \(t\). The hot-divisor case \(p_s\mid t\) and the exact-level overlap with the smaller-prime curved packet remain open.

### 4. Support integration: a third actual native prime closes the third face, but not its energy

The note notes/support-triangular-strip-and-physical-gap-primitivity.md proves, under the same simultaneous affine-height/hereditary power-counterexample hypotheses and the dyadic true-level selection, that:
- the third rectangle face inherits all already-paid \(Tn^{-c_0}\) cuts;
- a new independent prime \(r\asymp n^{1+\mu}\) marks the third horizontal physical gap while the two original native primes and the transverse switched prime remain valid;
- all three faces have long, pairwise primitive physical gaps;
- after pruning homogeneous norm pairs, two nonzero norm-pair physical gap ratios each vary through a power-sized list.

This eliminates the known two-square-column explanation on the three-column strip. It does **not** prove algebraic independence of the two ratio lists or a signed/positive energy bound for their joint incidence. The finite regression is now in main as experiments/support_triangular_strip.js.

### 5. Exact current residual and next attack

A02's exact-shift / assigned-prime energy is \(n^{-2+o(1)}\) per prime, but its physical \(\beta=0\) signed evaluation remains open. A05's affine-center fibres are now \(n^{1+o(1)}\) for each fixed source, \((u,\Theta)\); only aggregation over all center buckets and sources remains. B09's local no-loss Bessel estimate is valid with the original \(1/(N_gN_h)\), but the global endpoint-energy sum has not been bounded.

The correct remaining covariance is
\[
\frac1{n^4}\sum_{g\ne h}\sum_{t\ne0}
\frac{C_g(t)C_h(t)}{N_gN_h}
\]
restricted to pairs of records with eight distinct physical roots. It must be controlled at \(n^{-1+o(1)}\), retaining exact shifts, A02 code-value multiplicities, and the original row weights.

Priority:
1. Apply B07's weighted external three-edge predictions to the endpoint-disjoint B09/A01 atoms **on the same exact \((p_0,t,T,\eta)\) layer**. The required output is a two-increment weighted incidence bound; do not identify an independent small prime with a divisor of \(t\), and keep the \(m=11\) hot-divisor fixture.
2. Use the support three-prime strip only after proving that its selected true level, physical roots, and prime labels coincide with the native cell under study. Then attack the joint two-ratio incidence, not merely separate projection sizes.
3. Pull B04's exact C4 exceptional resultant and \(W^{-2}\) conditions back to actual A05 turn/selector variables. B03's four-coordinate path-code avoidance and A05's common-endpoint theta construction are candidate ways to create a common-boundary system; the two owner constructions are not yet proved to be the same carrier.
4. On B06, continue only the unit-target \(v_p(C_m)=0\) part of the noncentral prime-square AP problem. The \(v_p(C_m)\ge2\) branch is already sharp \(\Theta(\sqrt n)\), and \(v_p(C_m)=1\) is empty.
5. Keep the A05/A02 \(\beta=0\) aggregation as the P0 global target. No scalar-eighth closure is claimed.


## 2026-12-02 external cubic L8 theorem — a graph-codegree template, not a scalar import

A new public result was found and audited: Xudong Lai and Hongxu Wu, arXiv:2611.32210 (submitted 2026-11-24), prove for arbitrary complex coefficients
\[
\int_{\mathbb T^2}\left|\sum_{k=1}^{N}b_ke(kx+k^3y)\right|^8dx\,dy
\ll_\epsilon N^{1/2-1/47500+\epsilon}\left(\sum|b_k|^2\right)^4.
\]
At \(N\asymp M\asymp n^2\) and \(n\) active coefficients this is \(n^{5-1/23750+o(1)}\) for the **two-dimensional** moment.

The proof's useful structure is more important than that numerical saving. It builds a graph on triple moment labels
\[
(s,v)=\left(\sum k_i,\sum k_i^3\right),
\]
with physical cubic chords as edges. A fixed \((s,v)\) triple fibre is \(N^{o(1)}\), and a divisor argument bounds common neighbors of two graph vertices in the same horizontal \(s\)-column. This is the mechanism that turns the 2D moment into a graph edge count.

For the depressed scalar cubic \(P(k)=k^3+\kappa k\), the scalar score is the projection
\[
u=v+\kappa s.
\]
The scalar eighth collapses the 2D triple-label plane along the fibers \(v+\kappa s=u\). Equivalently, its expansion is a sum of Fourier coefficients \(\widehat{|S|^8}(h,-\kappa h)\) along a rational line; the 2D integral controls only the \((0,0)\) coefficient. The B05 line-slice factor \(MA_1/V\asymp n^3/V\) leaves a gap: the total 2D bound above is not the required high-amplitude \(\mathcal H_8(V)\ll M^\epsilon n^2V\). **No scalar eighth closure follows from Lai–Wu.**

The new mainline target is a *fiber-codegree* estimate: count chord incidences/common neighbors between two triple-label vertices in the same projected scalar-score fiber \(v+\kappa s=u\), where the two chords have equal \(P\)-difference but may have different root gaps. The existing Lai–Wu divisor argument works for equal horizontal coordinate (same gap), not this projected fiber. B01/B03's exact lift pair \((k,m,U,V)\), B03's rooted multiplicity at most four per graph vertex, and B08's low-low/high-high boundary families are candidate controls. A successful estimate must beat the linear matching controls and apply to a superlinear high-high cell.

The result and this exact transfer warning were posted to issues #10, #15 and #18. Source: arXiv:2611.32210, Xudong Lai and Hongxu Wu, *An improved estimate for discrete \(L^8\) restriction on the cubic curve*.


## 2026-12-02 exact scalar/2D moment decomposition — diagonal paid, projected fibers remain

For a fixed integer cubic \(P(x)=ax^3+bx^2+cx+d\), \(a\ne0\), put
\[
z=3ax+b,\quad \kappa=9ac-3b^2,\quad \mu=2b^3-9abc+27a^2d.
\]
Then \(27a^2P(x)=z^3+\kappa z+\mu\). The transformed support \(Z\) is still an arbitrary sparse subset of an interval of length \(N=O_P(M)\), so the Lai–Wu theorem applies with zero coefficients off \(Z\).

Let
\[
R(s,u)=\#\{(z_1,z_2,z_3,z_4)\in Z^4:
z_1+\cdots+z_4=s,\ z_1^3+\cdots+z_4^3=u\}.
\]
The scalar and two-dimensional eighth moments satisfy the exact identity
\[
\begin{aligned}
E_8^{\rm scalar}
&=\sum_w\left(\sum_sR(s,w-\kappa s)\right)^2\\
&=\underbrace{\sum_{s,u}R(s,u)^2}_{E_8^{(2D)}}+
\underbrace{\sum_w\sum_{s\ne s'}
R(s,w-\kappa s)R(s',w-\kappa s')}_{E_8^{\rm proj,off}}.
\end{aligned}
\]
The first term is precisely the 2D cubic-curve moment. With \(N\asymp M\asymp n^2\) and \(|Z|=n\), Lai–Wu gives
\[
E_8^{(2D)}\ll_P n^{5-1/23750+o(1)}.
\]
The entire scalar difficulty is therefore the projected off-diagonal \(E_8^{\rm proj,off}\): pairs of four-tuples with different transformed root sums but the same scalar cubic score \(u+\kappa s\).

Important bookkeeping: A05's \(O(n^{-1})\) shared-root result is for the **row-normalized A01/A05 covariance after the prime/lift decomposition**. It is not, without an explicit reduction, an unweighted bound for every raw term in \(E_8^{\rm proj,off}\). The reduction must preserve the \(1/(N_gN_h)\) weights and all row/lift multiplicities. The main residual remains the endpoint-disjoint normalized covariance recorded above.

This gives a precise graph target. The 2D Lai–Wu graph has vertices \((s,u)\), chord edges, and a divisor-based common-neighbor estimate in a fixed \(s\)-column. Scalar projection collapses these vertices along \(u+\kappa s=w\). The missing estimate is a weighted codegree bound between distinct \(s\)-positions in one projected fiber, with the actual physical chord labels retained. B01/B03 exact lifts, B08's matching controls, and B07 external paths are candidate inputs; no such bound is proved yet.


## 2026-12-03 integrator update — C01/C02/C03 first closure batch

The unrestricted scalar eighth remains **OPEN**, but three closure-pool results are now integrated.

1. **C01 joint B09→A01 operator lemma.** After B09's bounded-fibre coloring, every phase block is a partial monomial unitary. Arbitrary restriction by deterministic physical labels — including the alternate A01 first-prime color and outer-anchor labels — remains a contraction. Therefore the genuine A01 prime-color aggregation can be inserted before the B09 norm is collapsed to positive endpoint energy. No phase-slice, code-value, lift-sign, or projection-commutator power loss remains. The live quantity is now the row-weighted physical coefficient mass/fan load with the original \(1/(N_gN_h)\).
2. **C02 zero-\(J\) projected-fiber branch paid.** For normalized \(P_\kappa(z)=z^3+\kappa z\), blocks with the same scalar score \(D\), different ordinary defect \(h\), and \(J=4(R-R')-(k^2-k'^2)=0\) lie on a cubic-degree defect graph and contribute \(O(M^\varepsilon n^5)\). Any surviving direct projected-fiber counterexample may assume \(J\ne0\).
3. **C03 normalization ledger.** The raw full scalar target is \(n^{5+o(1)}\), whereas the displayed row-covariance object before its explicit \(n^{-4}\) normalization has target \(n^{3+o(1)}\). These scales must not be conflated. Fixed-\(C\) anti-diagonal compression is local: summing all exact score sums can recover an \(n^4\) pair-pair mass.

**Immediate live target:** reconstruct the exact C01 physical coefficient vector from the original endpoint-disjoint covariance and bound its row-weighted \(\ell^2\) mass at the row-covariance target scale, under one normalization convention. In parallel, C02 continues only on the nonresonant \(J\ne0\) projected-fiber remainder.

**Audit hold:** C04 checkpoint 01 is not integrated. Its abstract weighted codegree/C4 lemma is sound, but its arithmetic specialization currently cites an unsupported anchor-free B03 fibre \(M^{o(1)}\). Existing B03 proves fibre \(\le4\) only after fixing the physical anchor (and \(O(n)\) globally without it). C04 has been asked to repair the state by retaining an anchor or paying the actual global factor.


## 2026-12-03 integrator update — fan-load is the exact positive blocker

C01 now identifies the global circularity exactly. On the endpoint-disjoint generic atom set,
\[
\mathfrak F=
\sum_{g\ne h}\sum_{t\ne0}\frac{C_g(t)C_h(t)}{N_gN_h}
\]
is simultaneously the raw positive row-covariance residual and, with unnormalised roots, the B09 endpoint energy. With \(\ell^2\)-normalised roots the endpoint energy is exactly \(n^{-4}\mathfrak F\). Therefore atomwise Bessel contraction is globally tautological: it cannot itself supply the missing saving.

The remaining positive obstruction is **outer-anchor / fan-load duplication before the one-anchor square is formed**. Equivalently, for fixed exact carry the unresolved mass is the coherent square of many tiny endpoint-disjoint rows. A closing theorem must control a fan load of the form
\[
L(p,V,\xi)=\#\{\widehat{\mathbf U}:\ (\widehat{\mathbf U},V)\text{ realizes residual label }\xi\},
\]
or give an equivalent weighted codegree/cancellation theorem. The desired threshold is effectively \(n^{1+o(1)}\) coherent row/fan reuse; known linear matching controls remain allowed.

C04 also supplies a valid independent rigidity theorem: two distinct normalized B03 full lift labels \((k,m,U,V)\), with nonparallel primitive directions, determine the exact chord invariants \((j,j',q,q')\); hence they have at most four common physical records. The full-label/record incidence graph is \(K_{2,5}\)-free on the label side, giving
\[
E\ll |\mathcal R|+|\mathcal L|\sqrt{|\mathcal R|}.
\]
Thus a supercritical fan cannot repeatedly recycle one small pair of full labels; it must spread across many labels/directions. This theorem is integrated independently of C04 checkpoint 01, whose anchor-free single-label fibre specialization remains on audit hold.

**Live integrator target:** construct a canonical or charged B03 direction/full-label assignment for each endpoint-disjoint fan transition. Then combine (i) A01's exact-level partial-permutation/subpower-degree structure with (ii) C04's \(K_{2,5}\) two-label rigidity. If a bounded direction menu persists, this should bound fan load; if the direction menu is power-large, route it to B01's phase-or-lift spread instead of taking absolute values.


## 2026-12-03 superseding integrator checkpoint — corrected small-row / broad-code frontier

**The unrestricted scalar eighth remains OPEN.** This section supersedes the earlier C04 pair-code \(\Delta=4\) specialization and the C01 \(24^2\) fixed-\(\delta\) Gram claim; both applications have now been retracted on main.

### Reliable C01 normalization frontier

The endpoint-disjoint B09/A01 operator-order issue is resolved at atom level, but exact level/carry labels are not free after endpoint compression. For the exact quotient
\[
K=t/p
\]
the atom space is genuinely orthogonal in \(K\), while the useful endpoint factorization introduces the diagonal replication map
\[
B(V)\longmapsto (B(V))_{K\in\mathcal K(V)}.
\]
Its row-weighted norm is exactly the C01 reverse fan load. On a dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
C01 gives
\[
\|\mathcal D_{G,H}\|^2
=
\sup_VD_{G,H}(V)
\ll
M^{o(1)}\frac n{GH}.
\]
Hence
\[
\boxed{GH\ge n^{1+o(1)}}
\]
is paid. The live pointwise box is
\[
\boxed{GH<n^{1+o(1)}}.
\]

Inside this box, after restricting the first-prime pool to
\[
p\equiv11\pmod{12},
\]
the finite split-slope lane disappears on the cleaned generic cell. The unpaid C01 branch is high canonical direction / phase-rich. Fixed compressed endpoint plus one true A01 dual-hyperbola scaling \(\lambda\) has only \(M^{o(1)}\) physical completions, by the corrected shared-frequency pair-potential equations
\[
\Phi(U_0)=\lambda\Phi(V_1),\qquad
\Phi(U_1)=\lambda\Phi(V_0).
\]
No lossless sum over all \(\lambda\) is claimed.

### Stronger C02 dispersion

For a same-score pair of four-root blocks, define
\[
\Psi(q)=4R(q)-k(q)^2
=
\frac{h^4+4\kappa h^2-4Dh}{3},
\qquad
J=\Psi(q)-\Psi(q').
\]
For every fixed nonzero exact \(J\),
\[
\boxed{A(J)\ll n^{4+o(1)}}.
\]
The proof uses
\[
(h-h')\mid 3J
\]
plus the fixed-\((D,h)\) divisor bound. Thus any menu of at most \(n^{1-o(1)}\) nonzero \(J\)-values is already scalar fifth-scale. A fixed-power excess \(n^{5+\eta}\) must use
\[
\boxed{n^{1+\eta-o(1)}}
\]
distinct nonzero \(J\)'s.

Independently, for the exact pair-score shift
\[
\tau=T(U_1)-T(U_0)=T(V_1)-T(V_0),
\]
binary cubic two-sum rigidity gives
\[
\boxed{\mathcal E_\tau\ll n^{4+o(1)}}.
\]
Hence the same counterexample must also use \(n^{1+\eta-o(1)}\) distinct exact \(\tau\)-values.

On one fixed nonzero exact level \(D\), the joint turn code
\[
(J,\Delta\Sigma,\Delta\Tau)
\]
has \(M^{o(1)}\) rooted clean-turn fibre for a prescribed physical root and graph role. This is a valid local conflict/path label; it is a coboundary, not a new cycle holonomy.

### Canonical lift code: valid and invalid uses

The deterministic canonical pair-code
\[
\mathfrak L_p=(a,U_0,V_0,U_1,V_1)
\]
is valid, has physical fibre at most four, and yields the exact symplectic carry identity
\[
\boxed{
K=t/p=U_0V_1-U_1V_0.
}
\]
It is useful as an atom tag and for determinant-energy bookkeeping.

However it also recovers \((j,j',q,q')\), hence fixes
\[
D=jq-j'q',\qquad h=j-j'.
\]
Therefore it cannot be used as the common coarse state of the different-\(h\) projected-fibre codegree graph: doing so erases the off-diagonal rather than upper-bounding it. The previous global \(\Delta=4\) codegree specialization is RETRACTED.

Likewise the former C01 \(24^2\) fixed-\(\delta\) shared-Gram argument is RETRACTED. The two chords in the genuine A01 conditional state share the same \((r,s)\) frequency pair; only the corrected shared-frequency pair-potential fibre theorem survives.

### Current common residual

Any surviving fixed-power counterexample must simultaneously:
1. lie in \(GH<n^{1+o(1)}\);
2. create a large endpoint-to-\(K\) replication norm;
3. be high-direction / phase-rich after the \(11\bmod12\) prime restriction;
4. use superlinearly many nonzero \(J\)-values;
5. use superlinearly many exact pair-score shifts \(\tau\);
6. preserve the original \(1/(N_gN_h)\) weights while transferring these broad exact codes into a signed/cofactor-chirp or root-private path/cycle estimate.

Generic planar projection energy, bounded physical state fibres, and static positive kernels are known insufficient. The next theorem must use the Cartesian cubic origin together with signed row phase / cofactor information, or a weight-preserving root-private path/theta extraction.


## 2026-12-03 integrator update — generic shared-center S4 paid; live residual is critical locus + all-distinct rectangles

The scalar eighth remains **OPEN**, but the edge-uniform/global-coherence frontier has narrowed again.

### 1. Generic shared-center sector reaches the exact \(K_t^4\) scale

For the true covariance-edge energy
\[
K_t=\sum_{(r,s)\in E_t}(m_rm_s)^2
=\sum_r m_r^2j_r,
\qquad
m_q=1/N_{g(q)},
\]
a two-port walk \(W=(s-r-u)\) has weight
\[
\omega(W)=m_r^2m_sm_u.
\]

Let \(a\) be a fully decorated physical two-port state and
\[
x_{r,a}=\sum_{W\in\mathcal W_r(a)}\omega(W).
\]
The fixed-center state fibre is \(M^{o(1)}\), so
\[
d_r:=\sum_a|x_{r,a}|^2
\le M^{o(1)}m_r^4j_r^2.
\]
Hence
\[
\sum_rd_r^2\le M^{o(1)}K_t^4.
\]

C01's two-independent-walk Jacobian theorem gives, away from its critical locus,
\[
\#\{r:x_{r,a}x_{r,b}\ne0\}\le M^{o(1)}
\qquad(a\ne b).
\]
The weighted off-diagonal Gram/Schatten lemma therefore gives
\[
\sum_{a\ne b}
\left|
\sum_r\overline{x_{r,a}}x_{r,b}
\right|^2
\le M^{o(1)}K_t^4.
\]
Thus **generic shared-center cross-boundary coherence is target-safe**. No code/direct-sum projector is used.

Read:
- \`notes/integrator-weighted-center-codegree-s4.md\`;
- \`notes/integrator-generic-shared-center-kt4.md\`;
- \`checkpoints/c01-two-outer-state-aggregate-center-generic-fibre.md\`.

### 2. This does not close all cross-boundary coherence

C08's sharp model shows that zero cross-boundary common-center codegree can coexist with the full boundary-copy loss: four physical states may have unrelated centers while their projected relative labels align.

Therefore center codegree only pays the shared-center sectors. The all-distinct-center spectral rectangle must be converted to a genuine physical rectangle/path/cycle.

### 3. Trivial joint frequency is already paid

C04 splits
\[
\mathcal E_{H,\nu}
=
\mathcal E_{\rm triv}
+
\mathcal E_{\rm nt}.
\]
The joint trivial frequency \((0,\mathbf1)\) is exactly the positive common-boundary carrier, and on the near-uniform branch
\[
\mathcal E_{\rm triv}
\ll
M^{o(1)}D_t^8n^{-16+o(1)},
\]
which is already the required collision scale.

Thus the live spectral target is only the **nontrivial joint-frequency** part. Do not use the trivial-frequency correlation example as an obstruction after this split.

Read:
- \`notes/c04-trivial-frequency-split-and-same-frequency-no-go.md\`.

### 4. All-distinct-center route now has a return-Sidon endpoint

C08 supplies a root-private common-boundary theta with a fixed first nonzero return order \(2\le m\le17\). C01 thins it to a polynomial subtheta whose arm coefficients \(a_i\in\mathbf F_p\) have unique directed nonzero differences.

For arbitrary coefficients \(c_a\) on this Sidon support,
\[
\frac1p\sum_\xi
\left|
\sum_ac_ae_p(\xi a)
\right|^4
\le
2\left(\sum_a|c_a|^2\right)^2.
\]
So once the return coefficient is **legitimately identified with an already-existing physical additive spectral coordinate**, its nontrivial-frequency fourth moment is automatically target-safe. A new projector in the return coefficient is forbidden.

Read:
- \`checkpoints/c01-fixed-order-return-sidon-subtheta.md\`;
- \`notes/integrator-return-sidon-fourier-moment.md\`;
- \`checkpoints/c08-germ-theta-fixed-order-return-fan.md\`.

### 5. External exceptional-set energy does not supply the missing saving

Droll/Aquila hereditary/additive-energy arguments require a pointwise sign/size gap in a convolution on every bad target; for Goldbach exceptions that gap comes from missing prime-pair representations plus prime-specific major-arc/GRH machinery.

Our projected-fibre bad set is defined by excessive collision, not vanishing representation. Constructing the analogous pointwise Fourier gap would already be the missing theorem, so direct transfer is circular. At \(X\asymp n^2\), Droll's headline \(X^{-29/225}\) factor is only \(n^{-58/225+o(1)}\), and it is an energy lower bound rather than the upper/control estimate needed here.

Read:
- \`notes/c07-droll-aquila-energy-no-transfer.md\`.

### Exact live residual

The edge-uniform/global branch is now reduced to:

1. **Jacobian critical locus:** pay the bounded-degree locus where C01's two-state center map loses rank.
2. **All-distinct-center nontrivial-frequency rectangles:** lift spectral label parallelograms to genuine physical rectangle/theta/supergraph structure and identify an existing spectral return/holonomy coordinate; do not invent a new projector.

In parallel, the edge-concentrated branch remains the genuine small-row phase/lift route. C03 has collapsed the homogeneous-resonance alternative to only \(nM^{o(1)}\) records, forcing a very heavy opposite reciprocal-row mass if that resonance dominates.


## 2026-12-03 integrator update — cross-boundary p^{-1} is real; frontier is critical-line saturation + concentrated cross-delta

The unrestricted scalar eighth remains **OPEN**.

### Edge-uniform cross-boundary coherence is now paid

C04's fixed-half-label covariance-edge matching cover and C08's mass-comparison audit prove on the actual retained hard cross-code carrier
\[
S_{\rm half}\ll M^{o(1)}K_tP,
\qquad
\mathcal E_{\rm C08}\ll M^{o(1)}K_tP^3.
\]
On the edge-uniform branch
\[
K_t/P\le p^{-1+o(1)}=n^{-2+o(1)},
\]
hence
\[
\mathcal E_{\rm C08}\ll M^{o(1)}p^{-1}P^4.
\]
This is a genuine first-prime structural gain. It does not come from adding another Fourier projector, and it survives boundary forgetting.

Read:
- \`notes/c04-half-label-walk-matching-cover.md\`;
- \`checkpoints/c08-cross-boundary-coherence-paid.md\`.

### The p^{-1} reaches the physical-pair critical line, not yet a contradiction

On a dyadic live block, inserting the new p^{-1} into the exact C02 ledger yields the necessary condition
\[
\boxed{
\rho\,S_{G,H}\,GH\ll n^{4+o(1)}.
}
\]
Here \(S_{G,H}GH\) is the physical ordered record-pair count up to dyadic constants. The right side is exactly the ambient physical pair scale.

Thus the former analytic first-prime gap is removed, but a surviving edge-uniform counterexample may still sit at the **critical pair-saturation line**. A closure now needs strict power saving/stability below \(n^4\), or an inverse theorem routing near-saturation into already-controlled rooted/theta/supergraph structure.

Read \`notes/integrator-matching-cover-critical-line-ledger.md\`.

### Short-theta exact-germ exception is at least codimension two

The old degree-16 Jacobian hypersurface for
\[
(c_2,c_5,c_8,c_{11})
\]
is not a true codimension-one exact-factorization obstruction. Adding \(c_{14}\) gives a second live Jacobian minor with no common hypersurface component. Therefore the five-coordinate map
\[
(B_1,L_1,B_2,L_2)\mapsto(c_2,c_5,c_8,c_{11},c_{14})
\]
has full rank four off a codimension-at-least-two algebraic set.

Read \`checkpoints/c02-c14-removes-codimension-one-two-edge-critical-locus.md\`.

C04's pair-resultant/codegree theorem remains a useful incidence fallback, but the whole old \(\Delta_2=0\) hypersurface must not be treated as the true exceptional carrier.

### Return-Sidon operator placement: m=2 is solved

For the all-unity B04 path germ, the first differing order below nine can only be \(2,5,8\).

- \(m=2\): the active coefficient is exactly the existing genuine multilevel B04 voltage, up to the fixed unit \(9a^2\). Hence the return-Sidon fourth moment is legally insertable in the existing additive spectral frequency with no new projector.
- \(m=5\): the active coefficient is the second additive B04 voltage.
- \(m=8\): it is the Heisenberg central return after the first two additive coordinates agree.

Read:
- \`checkpoints/c01-low-order-return-voltage-identification.md\`;
- \`notes/integrator-return-sidon-fourier-moment.md\`;
- \`checkpoints/c01-return-Bh-weighted-even-moments.md\`.

Only \(m=2\) is currently spectrally typed by the existing additive frequency. For \(m>2\), do not count a new Fourier projector as saving.

### Concentrated small-row branch: fixed-delta work is exhausted

C03 proves the crossed row difference
\[
\delta=g-h
\]
is a lossless refinement of the generic exact code. C01 proves the full-frequency fixed-\(\delta\) scaled Gram has absolute degree even after summing all Mellin scalings.

But a bare Fourier transform in \(\delta\) is exactly
\[
K^{(\eta)}
=
D_\eta^{\rm in}K(D_\eta^{\rm out})^*,
\]
so every Schatten norm is unchanged. The cross-\(\delta\) problem cannot be solved by another naked large sieve.

Read:
- \`checkpoints/c03-generic-code-row-difference-refinement.md\`;
- \`checkpoints/c01-full-frequency-fixed-delta-scaled-gram.md\`;
- \`checkpoints/c01-row-difference-fourier-gauge-obstruction.md\`;
- \`checkpoints/c01-row-conditioned-gap-cofactor-sparse-operator.md\`.

### Exact live frontier

1. **Edge-uniform:** rule out or structurally classify near-saturation of the physical \(n^4\) pair-count line.
2. **Edge-concentrated / small-row:** convert supercritical cross-\(\delta\) coherence into a genuine multi-edge physical carrier, then use a non-coboundary B09/B04/cofactor phase before absolute values.
3. **Higher-return theta:** \(m=2\) is spectrally legal; \(m=5,8,\ge9\) need an existing spectral/intertwining coordinate or must remain deterministic cycle colours.
4. **Aggregate-center rank drop:** do not identify one chosen \(3\times3\) Jacobian minor with the full rank-drop set; C08 regression shows that zero set is a strict overapproximation.


## 2026-12-03 integrator update — native character typing repaired; fixed-center split-product Bessel

The unrestricted scalar eighth remains **OPEN**.

### Exact-level placement is paid

C05's row-carry/B09 commutation theorem is now integrated. The genuine equal exact record level can be imposed by Fourier in the integer chord carry **before** the paired B09 transform; the carry factors are diagonal source/target gauges. Therefore exact-(t) refinement creates no endpoint-to-level copy norm.

Read:
- `checkpoints/c05-row-carry-b09-commutation.md`.

### Two tempting A03/B09 gauge identifications are false

On a clean exact-level fixture with
[
P(X)=X^3+X,qquad p=47equiv11pmod{12},qquad t=940=20p,
]
the physical A03 centered-residue argument
[
W_square=-Delta A,Delta B
]
is **not** a source-unit times target-unit gauge of:

1. the product of the two opposite first B09 phases; or
2. any of the four natural product/conjugate choices built from the two opposite quotient holonomies.

Therefore do not type the scalar A03 character by replacing it with a B09 first-phase or opposite quotient product.

Read:
- `notes/integrator-a03-vs-opposite-first-phase-typing-no-go.md`;
- `checkpoints/c01-a03-opposite-quotient-holonomy-gauge-no-go.md`.

### Cross-row synthesis localizes losslessly to one real spectral cell

C01 proves that any centered native row-pair synthesis excess localizes, by ratio-of-sums rather than a (p)-cost pigeonhole, to one genuine nonprincipal character and one native score shift:
[
oxed{(chi_*,	au_*),qquad chi_*
e1.}
]
At that cell a polynomial family of original row-pair amplitudes is comparable and angularly coherent.

Thus the remaining cross-row problem may freeze ((chi_*,	au_*)) from the start. Character selection, score-shift selection, and exact-level placement are no longer independent losses.

Read:
- `checkpoints/c01-fixed-character-shift-angular-row-book.md`.

### The actual A03 native split-product is a legal rooted Bessel coordinate

After the critical inverse fixes one physical center (q_*), write the outer record's rooted difference code as
[
(Delta C,Delta A,Delta B).
]
On the nonzero sector, fixing
[
(c,w)=(Delta C,Delta ADelta B),qquad w
e0,
]
and one prescribed physical root in one prescribed target role leaves only (O_P(1)) records. Hence
[
#{s:(Delta C,Delta ADelta B)=(c,w)}
ll nM^{o(1)}
]
for a fixed center, while after one physical boundary root is retained the fibre is only (M^{o(1)}).

Equivalently the rooted analysis map has norm
[
|mathcal A_*|_{2	o2}le n^{1/2+o(1)},
]
and on the fixed-center/fixed-boundary critical book,
[
oxed{|mathcal A_{*,eta}|_{2	o2}le M^{o(1)}.}
]

Crucially this coordinate is typed to the **actual** scalar character:
[
W_square=-w,qquad
chi(W_square)=chi(-1)chi(w).
]

Therefore the critical fixed-boundary clean-core port is automatically near-rainbow, up to subpower multiplicity, in the true native label ((Delta C,Delta ADelta B)). No B09 gauge substitution is needed.

Read:
- `notes/integrator-rooted-native-split-product-fibre.md`.

### Same-label double-saving is forbidden

C02's critical joint-label audit shows the rooted physical ((zeta,
u)) state space has size (p(p-1)), while the critical book has (Kasymp p), exactly the square-root/Sidon threshold. An optimal near-Sidon (K)-set can saturate the Cauchy lower.

Hence the matching-cover (p^{-1}) and a second (p^{-1}) claimed from the **same** two-coordinate relative-label space are not independent gains. A strict closure needs genuinely new physical structure.

Read:
- `checkpoints/c02-critical-joint-label-sidon-threshold.md`.

### Updated live frontier

1. **Cross-row centered variance:** work at one fixed ((chi_*,	au_*)). Bound the genuinely nonseparable (W_square)-retaining middle kernel after the legitimate row/cofactor vertex Bessel maps; do not identify it with an opposite B09 phase kernel.
2. **Critical fixed-boundary book:** the true native split-product coordinate is now a no-power-loss Hilbert label. Use it inside the physical character/common-boundary trace, or classify the sharp linear global fibres which remain before boundary localization.
3. **Do not multiply delocalization gains from the same ((zeta,
u)) group.** The C02 Sidon model is sharp at the critical scale.


## 2026-12-03 superseding integrator update — recover the true dual-prime integer-carry frontier

**The unrestricted scalar eighth remains OPEN.** This section supersedes the older fixed-(H) TT* / single-prime local-fibre frontier as the P0 global target. Those results remain valid local inputs.

### Recovered four-state input

The advanced integration line has now been selectively recovered onto main.

For the genuine four-state A01/A02 difference state, MPSS Theorem 4.3 gives on typical critical primes
[
sum_{	au
e0,c
e0}|mathcal N_{	au,c}|^2
ll n^{-20/13+o(1)},
]
and the all-good-prime interpolation gives (n^{-14/13+o(1)}). The sufficient target is (n^{-2+o(1)}). On dyadic score populations (Hge J) and original rows (G,G'), the refined upper is
[
n^{-2+o(1)},rac{J^{6/13}}{(GG')^2}.
]
Thus broad alternate-score planes with thin original rows are the true hard stratum.

Read:
- `notes/support-four-state-products-of-differences.md`;
- `notes/support-four-state-all-prime-true-state-interpolation.md`.

### Two genuinely independent native primes and the exact integer curl

A fixed-power scalar excess supplies two independent root-scale native primes
[
p,qasymp n
]
on the two literal integer rectangle increments:
[
pmid t,qquad qmid h,qquad p
mid h,qquad q
mid t.
]

After score/root-injective masking and one-real-pair-per-CRT-cell sparsification, every occupied ((p,q))-cell contains one actual unordered binary pair. Rows and columns are physical-root matchings.

Choose additive CRT lifts and write
[
L_{ij}=rac{s_{ij}-a_i-b_j}{pq}.
]
Then the original scalar rectangle equality is exactly
[
oxed{
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}=0.
}
]

Moreover a hypothetical
[
E_8(P,A)ge n^{5+delta-o(1)}
]
forces, for a (1-o(1)) density of typical root-scale prime pairs, at least
[
oxed{n^{3+delta-o(1)}}
]
true zero-integer-curl rectangles per ((p,q)).

Read:
- `notes/support-two-native-root-scale-primes-on-transverse-score-shifts.md`;
- `notes/support-bank-equalized-global-root-injective-two-prime-supply.md`;
- `notes/support-native-crt-single-pair-matrix.md`;
- `notes/support-native-transverse-excess-at-typical-prime-pairs.md`.

### Exact projection-order fault line

For two fixed (p)-rows (i,i'), every common (q)-column gives a genuine vertical (q)-record
[
R_j=(U_{ij},U_{i'j}),qquad h_j=s_{ij}-s_{i'j},qquad qmid h_j.
]
The integer-curl row-pair contribution is exactly
[
sum_hleft|sum_{j:h_j=h}b_jight|^2.
]

At fixed (h), group comparisons by the genuine (q)-native difference code
[
(	au,z)=(Delta C,-Delta A,Delta B).
]
If (H_h(	au,z)) denotes the corresponding pair sum, then
[
left|sum_{j:h_j=h}b_jight|^2
=
sum_{	au,z}H_h(	au,z).
]

Hence the scalar source is **linear / (ell^1)** in the native difference code, while the legitimate fixed-(d=0) four-state theorem controls the **(ell^2)** quantity
[
sum_{h,	au,z}|H_h(	au,z)|^2.
]

Unique CRT cells, row/column matchings, and the second native prime do not make this (ell^1	oell^2) step free.

The original (p)-native character is also only a source/target diagonal gauge after this (q)-transpose; it cannot be counted as a second independent character saving.

Read:
- `checkpoints/c01-dual-prime-crt-integer-curl-s4.md`;
- `checkpoints/c01-dual-prime-vertical-record-projection-order.md`;
- `checkpoints/c01-dual-prime-native-product-transpose-gauge.md`.

### What is already paid on the broad-code side

A same-(h) common-translate list can genuinely be polynomially large; **fixed (h) does not give a subpower column fibre**.

However, if a fixed-power portion of such a cell lies on geometrically integral exact curves of bounded degree and the curve occupancy is above the square-root threshold, the recovered cross-prime incidence theorem pays the entire sector:
[
ll n^{o(1)}igl(n^{-
u}E_8+n^5igr).
]

So a surviving broad-code counterexample must be **curve-poor / below the rich bounded-degree carrier threshold**, unless a new argument itself forces such a carrier.

Read:
- `notes/support-cross-prime-rich-carrier-incidence.md`;
- `notes/support-native-ratio-sextic-exact-carry-straightening.md`.

### Private-prime ratios are not by themselves a contradiction

For fixed opposite true anchors with scores (a,d), the advanced prime forest gives
[
r_e=rac{b_e-a}{b_e-d}
]
whose power classes are independent on selected forests/thetas. But the same genuine fixed-(K) true-root theta also has exact even-cycle relation
[
sum_earepsilon_e b_e=0.
]
Since
[
b_e=d+rac{a-d}{1-r_e},
]
this is exactly
[
sum_earepsilon_erac1{1-r_e}=0.
]

Thus multiplicative private-prime independence and additive zero carry coexist in a real physical family. Do not claim a contradiction unless a **physically supplied multiplicative return invariant** is proved to depend on these same ratios.

Read:
- `notes/support-native-fixed-diagonal-anchor-prime-forest.md`;
- `notes/support-fixed-anchors-exact-powerclasses-and-prime-cycle.md`;
- `notes/support-native-prime-theta-with-private-physical-roots.md`;
- `notes/support-fixed-K-true-root-theta-with-independent-prime-ratios.md`;
- `notes/integrator-private-ratio-additive-cycle-no-go.md`.

### Exact P0 frontier

The current global problem is now:

> control the zero-integer-curl CRT rectangle mass in the curve-poor broad-code regime, equivalently supply a legal gain converting the scalar linear native-code sum into the available four-state square energy.

Acceptable closure mechanisms are:

1. a genuine signed/nonprincipal **linear** upper which exists before the positive scalar code sum;
2. a theorem showing broad native code forces a rich bounded-degree exact carrier, after which the cross-prime incidence theorem applies;
3. a new arithmetic upper for the curve-poor true cubic same-level / zero-curl family at (n^{3+o(1)}) per typical ((p,q)).

Do not return to:
- fixed-(h) fibre counting;
- arbitrary matching/Sidon bounds on the CRT matrix;
- a second (p/q) character refund;
- private ratio power-class independence alone;
- generic bounded-degree fibre theorems with no global aggregation.



## 2026-12-03 integrator refinement — two tempting stability routes are now sharply scoped

The scalar eighth remains **OPEN**.

Two new exact checks prevent overclaiming from the current physical-pair critical line.

### 1. Carry-translation stability is exact, but the current saturation is too weak for B06

For one genuine A01 row, write
[
P(x)-P(y)=ar g+p,m(c),
]
and for (t=pT) let
[
a_m=#{c:m(c)=m},qquad D_g=max_m a_m.
]
Then
[
oxed{
D_gN_g-C_g(t)
=
sum_m a_m(D_g-a_m)
+
rac12sum_m(a_m-a_{m-T})^2.
}
]

Thus true rowwise near-equality
[
C_g(t)ge(1-arepsilon)D_gN_g
]
would force both nearly maximal exact-score fibres and long (T)-translation chains; one component has at least
[
(arepsilon D_g^2)^{-1}
]
carry levels.  Since (D_g=M^{o(1)}), a polynomial chain follows from a power-small **relative** deficit (arepsilonle n^{-c}).

The current critical-line statement is only exponent-level saturation at the ambient (n^4) physical-pair scale.  It does not imply this (1-n^{-c}) rowwise density.  Moreover B06's AP variable fixes a physical root-gap divisor and studies ((P(x)-P(y))/q), while the A01 carry is ((P(x)-P(y)-ar g)/p).  A root-gap localization is additionally missing.

Read `notes/integrator-carry-translation-stability-b06-interface.md`.  Do not route the whole critical line to B06 without both the density and root-gap bridges.

### 2. One generic physical port curve is uniformly relative-Sidon, not anti-Sidon

Fix one live physical source chord and one crossed target boundary.  The exact B04/B09 label curve
[
vmapsto(zeta(v),
u(v))
]
is birational on the generic chart.  Its voltage coordinate has one order-three pole at infinity and one finite simple pole.

On the active prime class (pequiv11pmod{12}), a nontrivial group translate
[
(H,Q)cdot(z,u)=(z+H,Qu)
]
cannot stabilize the curve: the induced (mathbf F_p)-rational automorphism must fix both poles, its affine slope satisfies (A^3=1), hence (A=1), and then (H=0,Q=1).

Consequently every nonidentity relative-label fibre has (O_P(1)) points by Bézout.  For **every** finite live subset (A) of one such port curve,
[
oxed{
E_{mathbf F_p	imesmathbf F_p^	imes}(A)asymp_P |A|^2.
}
]

So cubic algebraicity of one port curve forces Sidon-scale energy, not a power-larger anti-Sidon energy.  Any physical anti-Sidon closure must use synchronized **multi-port / exact-level / cross-boundary coupling**, not one fixed port.

Read `notes/integrator-fixed-port-relative-sidon.md`.

### Updated strict frontier

The surviving global obstruction is now even more specific:

- **signed order:** obtain strictness in the cross-row shared-character × voltage middle operator beyond the physical-pair critical line;
- **positive/CRT order:** obtain a legal gain on the synchronized two-port / broad-native-code zero-integer-curl family.

Neither pure row-translation stability nor one-port label algebraicity can supply the missing power.


## 2026-12-03 integrator update — synchronized two-port strictness gate

The unrestricted scalar eighth remains **OPEN**.

A canonical zero-curl CRT source can now be reduced, at constant/subpower loss, to polynomial-size globally root-private synchronized books on two fixed p-rows and one exact nonzero q-level. The exact reduction is in notes/integrator-zero-curl-heavy-strip-inverse.md.

For a K-leaf root-private book, C02 checkpoint 23 can be used deterministically on every ordered triple: the first outer record uses port 1 and the second uses port 2. For fixed ordered outers, the two graph boundary roots are literal roots of those two outer records, hence the varying center sees at most 16 ordered boundary pairs. Therefore
\[
\boxed{\Theta_{\mathcal B}\gg K^4}
\]
clean common-boundary four-edge B04/B09 words are forced. After dyadic q-row refinement \(N_g\asymp G\), the original reciprocal-row word mass is
\[
\Theta_{\mathcal B}^{\rm wt}\gg K^4G^{-8}n^{-o(1)}.
\]
Read notes/integrator-crt-strip-to-clean-two-port-theta.md. No further path/gluing or common-boundary extraction theorem is needed.

C01 also closes the projection-order issue on sub-square-root strips. For ordered leaf-pair atoms with genuine labels \((\tau,H,c)\), the legal joint family \((\gamma,\xi_H,\chi)\) has exact nonprincipal variance. In weighted form, with
\[
P=\sum_e a_e,\qquad Q=\sum_e a_e^2,\qquad N_{\rm eff}=P^2/Q,
\]
one has
\[
\mathcal V_{\rm np}\ge Q\left(1-\frac{N_{\rm eff}}{q-1}\right).
\]
Thus when \(N_{\rm eff}<q\), the spectral lower survives without a field-size loss, but intrinsically at the pair-\(\ell^2\) scale \(Q\), not the positive linear mass \(P\).

The companion TT* audit shows the current bounded relative-H/native codegree upper is exactly critical-line sharp:
\[
\text{lower}\asymp m^2,\qquad \text{upper}\ll M^{o(1)}m^2.
\]
Another smaller local fibre cannot create a fixed-power saving.

Current exact P0 is therefore **strictness/stability on the complete synchronized two-port reservoir**. A successful route must use at least one of:
1. whole-strip algebraic coupling forcing an above-threshold bounded-degree exact carrier, payable by cross-prime incidence;
2. true scalar-weight concentration making \(Q\) power-large relative to \(P\);
3. a strict spectral norm estimate for the nonseparable synchronized multi-port kernel, beyond Schur/codegree;
4. the super-square-root branch \(m\gg q^{1/2}\), treated as a positive exact-carrier/stability concentration.

Do not return to another fixed-h fibre, common-boundary extraction, or bounded TT* codegree theorem.


## 2026-12-03 integrator update — fixed-label multicarry fan reduced to absolute-shift arithmetic

The unrestricted scalar eighth remains **OPEN**.

### Broad-carry fan now has a bounded physical carrier

C01's no-saving inverse produces one fixed
[
(	au_*,H_*,
u_*)
]
across fixed-power many distinct literal exact carries, with a nearly linear common-boundary outer reservoir for every selected carry.

C02 now converts this into a finite-complexity physical object:
- either two distinct exact carries use the same ordered physical boundary-root pair;
- or the union of the carry matchings contains a bounded even boundary-root cycle.

Read:
- `checkpoints/c01-fixed-word-label-multicarry-fan.md`;
- `checkpoints/c02-fixed-label-multicarry-short-boundary-cycle.md`.

### Proper edge colouring upgrades the cycle to rainbow

After the parallel-boundary branch is removed, the carry support is a simple properly edge-coloured graph: every exact carry colour is a matching.

Kim--Lee--Liu--Tran's published rainbow-cycle theorem therefore applies. For any fixed
[
k>2/eta,
]
the graph contains a rainbow (C_{2k}), and iterative deletion yields
[
K^{1+eta/2-o(1)}
]
edge-disjoint bounded rainbow cycles.

Thus on every such cycle the exact carries
[
D_1,ldots,D_{2k}
]
are pairwise distinct and
[
D_1-D_2+cdots-D_{2k-1}-D_{2k}=pq,m.
]

If (m=0), this is a genuine bounded additive relation among pairwise distinct exact carries; repeated-colour degeneracy is no longer available.

Read `notes/integrator-rainbow-multicarry-cycle-packing.md`.

### Relative multi-anchor interpolation is exhausted

C04 proves that fixing any finite relative one-port label template does **not** recover the partner source. Writing
[
b=F_c(d_1)in mathbf F_q	imesmathbf F_q^	imes,
]
all relative anchor equations only prescribe
[
F_c(d_i)=g_i b.
]
The free parameter space remains ((c,b)), of generic dimension four, independent of the number of relative anchors.

Therefore the missing datum is the partner-dependent **absolute one-port shift / base label**
[
a_f 	ext{or equivalently }b.
]

Read:
- `notes/c04-fixed-outer-anchor-constant-word-substar.md`;
- `notes/c04-multi-anchor-relative-label-template.md`;
- `notes/c04-relative-template-source-recovery-no-go.md`.

### Exact live frontier

Do **not** use carry-only cycle phase as a contradiction: carry is an exact cocycle and telescopes. Do **not** add more relative anchors expecting source recovery.

P0 is now the arithmetic coupling between the absolute one-port shift and the literal exact carry / center score / lift jump.

Three terminal branches:

1. **Parallel boundary:** fixed
   [
   (	au_*,H_*,
u_*,a,b)
   ]
   with at least two distinct exact carries.
2. **Rainbow nonzero holonomy:** bounded rainbow cycle with
   [
   Omega=pq,m,qquad m
e0.
   ]
   Need a characteristic-zero resultant/carrier equation retaining the moving outer companions.
3. **Rainbow zero holonomy:** a power-sized packing of bounded rainbow cycles with pairwise-distinct carries satisfying exact additive relations. Quantify whether this forces the existing exact-score BSG/rich-carrier threshold.

The highest-value theorem is:
[
oxed{
	ext{exact carry / center score / lift}
Longrightarrow
	ext{bounded control of the absolute one-port shift}
}
]
or else an explicit sharp countermodel showing those quantities can vary independently under the full fixed-(h), fixed-p-row, root-private constraints.


## 2026-12-03 integrator update — synchronized-strip translated-incidence frontier

**The unrestricted scalar eighth remains OPEN.**

The terminal obstruction has now been narrowed past the earlier generic HBL / local-holonomy stage.

### 1. Broad critical absolute shifts are forced, not optional

On every exponent-relevant CP73 partner \(f\), the critical shift set
\[
\mathcal A_f\subset G_q=\mathbf F_q\times\mathbf F_q^\times
\]
has
\[
|\mathcal A_f|=K^{1-o(1)},
\]
and every \(a\in\mathcal A_f\) supports near-linear physical correspondences on **both** ports. After fixing one anchor outer pair, one still retains \(K^{1-o(1)}\) partners and \(K^{1-o(1)}\) shifts per partner.

Read:
- \`checkpoints/c01-absolute-shift-selection-typing-audit.md\`;
- \`checkpoints/c01-critical-star-broad-absolute-shift-menu.md\`.

The shift is an incidence variable, not a canonical function \(f\mapsto a_f\).

### 2. Broad shifts force simultaneous low-doubling physical label carriers

Asymmetric BSG applied to the genuine one-port label correlations gives, on both companion ports, \(K^{1-o(1)}\)-sized subsets of the physical
\[
(\zeta,\nu)
\]
label group with subpower quotient doubling.

Read:
- \`checkpoints/c01-critical-star-port-label-low-doubling.md\`.

This is a real structural inverse, but **not** yet a characteristic-zero carrier.

### 3. Ambient translated overlap is not rigid

For a fixed center pair \(e\), the physical one-port map
\[
F_e:d\mapsto(\zeta,\nu)
\]
is generically finite dominant from the two-dimensional target-chord space to \(G_q\). Therefore for fixed \(e_0,f,a\),
\[
F_{e_0}(d)=aF_f(d')
\]
defines generically a two-dimensional translated correspondence.

Hence near-linear translated overlap becomes restrictive only after both targets are sampled from the same synchronized exact-\(h\) CRT strip.

Read:
- \`notes/c04-translated-overlap-ambient-dimension-no-go.md\`.

### 4. Fixed-target relative state leaves one exact-score parameter on physical points

After both physical targets are fixed, the relative two-port map has generic rank five on the six-dimensional center-pair space; one additional absolute center score makes it generically finite:
\[
(C(x),\Psi(x,y))\quad\text{has rank }6.
\]

More strongly, the exact binary cubic two-sum fibre is uniformly \(M^{o(1)}\) for **every** exact pair score, including the formerly nominal zero-transformed-score exception. Therefore on the repeated-\(T_*\) terminal star,
\[
S=S(r)
\]
alone indexes physical center pairs with subpower multiplicity.

A bad star of size \(K^{1-\eta-o(1)}\) must therefore use the same number of distinct exact base scores \(S\).

Read:
- \`checkpoints/c01-fixed-target-relative-pair-rank.md\`;
- \`checkpoints/c08-uniform-exact-pair-score-fibre.md\`.

The physical terminal unknown is now an exact-score set versus the broad absolute-shift incidence.

### 5. Exact bounded-degree curves are no longer a counting residual

If the terminal family is captured by one bounded-degree characteristic-zero curve with power-rich occupancy, it is already paid:
- by \`checkpoints/c02-terminal-curve-cross-prime-threshold.md\`, using the existing cross-prime rich-carrier theorem;
- independently, nonrational exact curves have coefficient-uniform Bombieri--Pila integral-point bounds; genus \(\ge2\) gives at most \(M^{1/4+o(1)}=n^{1/2+o(1)}\) integer root points.

Read:
- \`checkpoints/c01-bombieri-pila-exact-carrier-payment.md\`.

Thus **carrier extraction**, not point-counting on a supplied carrier, is the P0.

### 6. Multicarry/rainbow branch is quantitative but not yet BSG

The broad carry support admits a mass-compatible split:
- polynomially many exact carries over one fixed ordered physical boundary; or
- a bounded rainbow carry cycle.

Using all even-cycle homomorphisms rather than only edge-disjoint packing gives
\[
R^{2k}K^{-o(1)}
\]
rainbow \(C_{2k}\)'s whenever \(R^k\gg K\). On the zero exact-holonomy branch,
\[
E_k^{\rm rb}(\mathcal D)
\ge
R^{2k}K^{-1-o(1)},
\]
and one exact \(k\)-sum has fixed-power multiplicity. This is stronger than the previous packing but still not automatically ordinary BSG / low doubling.

Read:
- \`notes/integrator-parallel-bundle-rainbow-dichotomy.md\`;
- \`checkpoints/c02-rainbow-carry-supersaturation-energy.md\`;
- \`notes/c04-rainbow-zero-holonomy-energy-threshold-no-go.md\`.

### Exact live P0

Prove a synchronized-strip incidence inverse:

> if one fixed exact-\(h\), fixed-p-row, root-private CRT strip has near-linear translated one-port overlap for \(K^{1-o(1)}\) absolute shifts / terminal partners, then either
> 1. the exact score/lift graph acquires a bounded-degree characteristic-zero relation on a power-rich subset, or
> 2. the physical label image expands by a fixed power, contradicting the already-proved low-doubling inverse.

Do not:
- treat the existential CP70 shift as a deterministic center function;
- add more relative anchors;
- promote fixed p/q congruences to exact equations by naive determinant lifting;
- infer BSG from edge-disjoint rainbow cycles alone;
- spend effort counting points after an exact power-rich bounded-degree curve has already been supplied.
