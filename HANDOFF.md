# CURRENT HANDOFF — 2026-12-15 post-cubic reset

The former cubic scalar parent is closed as a research dependency by prior accepted upstream work and has been rebuilt locally. **Read `CURRENT_FRONTIER.md` first.** The historical handoffs below remain a reusable research ledger; they do not define the live bottleneck. Immediate strike: `L-goldbach-character-orthogonal`; substantive successor: `L-goldbach-frontier-type2-b1-b1`.

---

## Start here: unrestricted moment and public cut (2026-12-14 UTC)

**PROVED via earlier upstream results.** Read the [short proof](notes/original-cubic-upstream-exact.md),
[exact Lean declarations](experiments/cubic_upstream/Exact.lean) and
[replay checkpoint](checkpoints/original-cubic-upstream-exact.md).
[CI](https://github.com/Su-long-ai/math/actions/runs/49406341541/job/152069439226) rebuilt all 92 pinned upstream Lean modules and
checked the local proofs. The five audited declarations use only
`propext`, `Classical.choice` and `Quot.sound`.

No analytic gap remains for this target. The previously accepted
[triple](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10495)
and [eighth-moment](https://github.com/CGandGameEngineLearner/goldbach-proofs/pull/10529)
theorems are credited to @canmeng-fu. Integer orthogonality gives the
sixth moment as the ordered triple collision count. Then the pointwise
bound $|S|\le |A|$ gives $T_8\le |A|^2T_6$.
The exact public cut counts a filtered subset of the ordered octets;
its separate upstream record was inactive, with no verdict when
checked. No external submission was made.

**Do not restart from the old decoder or geometric obstruction.**
Those are independent research routes. A reproducibility check is to
rerun **Pinned scalar cubic cutoff** at the same revision and require
five standard axiom lists, including both the unrestricted integral
and the public filtered predicate. Older entries below record their
respective historical proof boundaries. Older research-board issues
track individual routes, not the verification status of this theorem.

## Scalar cut / single generic fibre (2026-12-14)

[Proof](notes/original-cubic-lang-global-argument.md)
· [geometric piece](notes/original-lang-generic-sequence.md)
· [checks and boundary](checkpoints/original-lang-generic-sequence.md).

**Prior upstream coverage.** On 2026-12-13, before the argument recorded
here, @canmeng-fu supplied
[PolynomialTripleCollisions](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/15638e9f764de930ec15a9dc857ec208f84beb09)
and [PolynomialEighthMomentSupport](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/f76345278f2028c348f3374ab0b32317ebcc6a33/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport.lean#L56-L64).
The latter already includes the arbitrary sparse cubic estimate:
the exponent is five in degree three. This is a different public
theorem identifier, not evidence of the administrative status of the
specific cut. Our general-type route is an alternative proof, not a
claim of priority.

Lean now constructs a positive-dimensional geometrically integral
piece of **one** generic fibre from failure of the rational open.
The common translates and level, independent base coordinates, both
affine gradient checks, arbitrary scalar extensions and density on
every finite power are proved, not assumed. Excluding that piece
by the [paper argument](notes/original-lang-family-generic.md) suffices
for the literal unrestricted eighth moment; no uniform counting
hypothesis remains at this interface. The projective and birational
geometry and the application of the fibre-power theorem remain on
paper. See [source audit](notes/original-lang-interface-audit.md)
for the recent weak Lang input. No upstream submission or end-to-end
Lean acceptance is implied.

## Scalar cut / rebuilt weak Lang and direct octet proof (2026-12-14)

[Proof map](notes/original-lang-lean-specialization.md)
· [independent uniformity proof](notes/original-lang-family-generic.md)
· [actual jobs, inputs and review](checkpoints/original-lang-specialization.md).

The published setup and strong Lang source were rebuilt and supply the
weak rational non-density theorem with no setup or Lang premise. In a
second Lean project **RationalGraphOpen** implies the literal integral
bound for arbitrary integral cubics, sparse integer sets, real heights
and every positive exponent. Its proof only uses $2Gn^5+3B^2n$, with
$G=O(M^{2/d})$ good triples per level and $B=O(n^2)$ bad triples total.
The missing Lean link is the paper algebraic geometry from weak Lang to
that open, not an unchecked scalar-energy estimate. No external submission
or claim of end-to-end formalization. Older OPEN entries refer to other
approaches.

## Scalar cut / global argument via Lang (2026-12-14)

[Proof: sparse sixth and eighth moments for arbitrary integral cubics](notes/original-cubic-lang-global-argument.md)
· [arithmetic and family interfaces](notes/original-lang-interface-audit.md)
· [review and regression](checkpoints/original-cubic-lang-global-argument.md).

**PROVED implication from weak Bombieri–Lang over the rationals.**
The precise WBL input is supplied by the cited December 11 OpenAI
preprint (Theorem A, or C(i) plus its geometric theorem). With those
external results the original estimate follows for every sparse set
and every amplitude. If treating the recent preprints provisionally,
read the conclusion as conditional on those inputs. No claim of an
end-to-end Lean proof, external acceptance or a proof of the usual
Goldbach conjecture.

The inhomogeneous Davidson–Wooley lift gives one exceptional hypersurface
for all ternary levels. The $O_{f,\epsilon}(n^2)$ exceptional triples
each have $O_{f,\epsilon}(M^\epsilon n)$ matches by the binary divisor
bound. Thus $T_6\ll M^\epsilon n^3$ and $T_8\le n^2 T_6$.
Four separate mathematical reads of the fixed draft found no blocking
gap. Older OPEN entries below describe the prior approaches; the Lang
route does not assume any unproved secant or angular estimate.

## Scalar cut / common exact offset and genuinely aligned rows (OPEN)

[Two-level menus](notes/original-common-offset-live-row-fans.md)
(2026-12-14) work at *any* fixed power excess and polynomial
height, on one dominant real band selected before the prime.
For amplitudes \(V=n^{1-\tau+o(1)}\), take \(q\) typical of size
\(n^{1-2\tau-\sigma}\), \(0<4\sigma<\delta\). On a single
exactly offset \(q^5\)-grid, fix any constant number of rows
on each side of the real shift, with generic derivatives.
There are at least \(n^{\delta+2\tau-3\sigma-o(1)}\) different
true cubic readings, **each** with as many common lower
readings, using the same actual top lift on all the rows.
Their sums have positive projections of size \(\gg V/q\)
onto the actual full directions. A fourth-power comparison
using the original moment controls the top multiplicity and
the row squared mass without a low-growth hypothesis.
[Localized and two-angle test](checkpoints/original-common-offset-live-row-fans.md):
an upper excluding this simultaneous coherence is still missing.

## Scalar cut / true prime-power aperture and two-digit matching (OPEN)

[Short aliases](notes/original-true-cubic-carry-apertures.md)
and [simultaneous boxes](notes/original-joint-prime-angular-boxes.md)
(2026-12-14) carry the original signed octets, with the old
mark if wanted, onto narrow translated prime-power averages
at every fixed excess. Any fixed list of independent prime
coordinates with degree-times-exponent greater than \(2-\delta\)
and degree at least two gives simultaneous angular boxes on
one real angle, with a power-small error in the ledger.
[On the actual dominant dyadic band](checkpoints/original-true-cubic-carry-apertures.md)
at critical height there is a two-digit matching of size
\(n^{\delta/2-o(1)}\) in a single fine real cell, with
live rows beating their square-root size on both sides of the
actual displacement. This is **not** a common exact fine offset
for that matching, or a bound on the central winner.

## Scalar cut / true second jet at every fixed prime-product scale (OPEN)

[Common powers on unequal primes](notes/original-unequal-jet-kernels.md)
(2026-12-14) remove the score low-fold assumption for the
mixed theorem with preassigned tests, for **any fixed**
list of prime exponents summing to \(4/5\). With critical
height, minimal joint growth and second-scale raw growth, the
typical row at product exponent \(\beta\) has deep inventory
exponent \((6-7\beta)_+\). At \(6/7\) one raw residue thus
determines all three integer readings up to subpower ambiguity.
[All moving planes](notes/original-deep-row-balance.md)
also have the balanced bound at prescribed accuracy on fine
fixed meshes. [The actual defect sets](checkpoints/original-deep-row-balance.md)
for smaller fresh moduli generate the exact congruence lattice
and their convex hulls contain every six-letter difference.
There is no contradiction yet for these sparse rows; the
unrestricted scalar eighth moment remains open.

## Scalar cut / mixed true rows and common deep charts (OPEN)

[Mixed true rows](notes/original-mixed-row-transversality.md)
(2026-12-14): at critical height with minimal joint growth
and second-scale raw growth, for a typical prime \(Q\asymp n^{4/5}\)
and \(d=1,2,3\) independent tests on \(d\) typical rows, only
subpower many tuples of individual triple differences give
projected zero. This gives weighted mixed diagonal bounds up
to six slots per row and \(6d\) slots total. The same holds for
any fixed CRT scales with product exponent \(4/5\) given the
additional low-fold score hypothesis. In that case
[three fixed true rows](checkpoints/original-mixed-row-transversality.md)
coordinate the first and second kernels up to a common subpower
bank, and [deep lines](notes/original-deep-row-lines.md)
have at most \(N^{1/3+o(1)}\) points where \(N=n^2/Q^2\).
The conclusion with three rows requires three equations; the
unrestricted scalar eighth moment remains open.

## Scalar cut / inherited fourth-scale pairs and simultaneous true tests (OPEN)

[The sparse row test](checkpoints/original-sparse-line-pruning.md)
(2026-12-14) answers the previous moving-coefficient question
on inherited rows of selected product moduli. For critical-height
roots with minimal joint growth and second-scale raw growth,
at \(Q=n^{4/5+o(1)}\) a typical row has \(m=n^{1/5+o(1)}\)
roots. A preassigned finite list of scalar tests including the
actual cubic and the raw sum simultaneously has only subpower
many joint triples per fibre; each row eighth moment on that
list is at most \(m^{4+o(1)}\), even before thinning.
[Every two-coordinate quotient](notes/original-sparse-line-pruning.md)
sees at least \(m^{4-\epsilon}\) positive six-sums,
even if chosen after the row. A fresh \(p\asymp m\) gives joint
exponent six modulo \(p^2\) on high fixed folds at prescribed loss.
Mixed-row score collisions and the unconditional scalar cut remain open.

## Scalar cut / simultaneous occupancy for all three moments (OPEN)

[The common-power test](checkpoints/original-three-prime-powers.md)
(2026-12-14) works at **arbitrary polynomial height**. For positive
words of a sufficiently large fixed order and almost every
\(p^h=n^{\lambda+o(1)}\) at a fixed prime scale and fixed power,
the joint raw, square and score support has lower exponent
\(\sum_{j=1}^3 \min(j,\lambda)\) up to arbitrary fixed loss.
Intervals are sharp. With full second-scale raw growth and
\(M\le n^{2+o(1)}\), all three attain joint exponent six
already modulo \(p^2\), \(p\asymp n\).
[Three-coordinate profile](notes/original-three-prime-powers.md)
· [dilation graphs](notes/original-dilation-graphs.md)
· [two scalar actions](notes/original-dilation-two-scalars.md).
This is support on the same words, not control of their
multiplicities or the original scalar eighth moment.

## Scalar cut / true joint residue pairs at every fixed prime power (OPEN)

[The paired power test](checkpoints/original-planar-prime-powers.md)
(2026-12-14) now answers the simultaneous lifting question
from the single-prime checkpoint. At critical height, for
**arbitrary** input and almost all \(p\asymp n\), a sufficiently
large fixed order gives \(n^{4-\epsilon}\) genuine pairs of
square and score residues modulo \(p^2\) at exact raw zero.
The proof also keeps a real window \(T\) up to \(n\).
[Planar profile](notes/original-planar-prime-powers.md)
· [moving line lift and uniform fixed-loss argument](notes/original-planar-prime-powers-lift.md).
The square congruence is not an integer zero; the scalar
eighth moment remains open.

## Scalar cut / simultaneous real and prime jets (OPEN)

[The two-place test](checkpoints/original-real-jet-rows.md)
(2026-12-14) keeps the sharp \(4/5\) and \(6/7\) thresholds
after cutting the actual roots by both intervals and residues.
At \(q=R=n^{2/5+o(1)}\), the typical rescaled row has
\(m=n^{1/5+o(1)}\) roots and nearly \(m^6\) integer six-sums,
yet after thinning every short raw relation preserves the
other two moments. At \(q\asymp n^{4/7},R\asymp n^{2/7}\)
a joint address of one residue and one real bin determines
all three true readings. Both are necessary conditions in
the minimal joint branch of the critical low-fold model;
no exclusion of that branch or scalar closure is claimed.

## Scalar cut / exact relations on the forced sparse rows (OPEN)

[True jets](notes/original-jet-critical-rows.md) (2026-12-14):
in the critical near-sixth low-fold model, either some fixed
joint moment support exceeds the sixth scale by a power (forcing
power-many cubic readings over both integer zeros), or
[typical rows](checkpoints/original-jet-critical-rows.md)
at \(q\asymp n^{4/5}\) have nearly full sixfold raw support
and, after subpower thinning, raw additive relations preserve
squares and cubes exactly. At \(q\asymp n^{6/7}\) even a
modular raw equality forces the three integer equalities.
The common \(q^2\) stock and \(q^3\) aliases are counted on the
same true words. No contradiction or scalar upper is claimed.

## Scalar cut / the vector prime projection law (OPEN)

[Full rational profile](notes/original-vector-projection-profile.md)
(2026-12-14): a polynomial-height integer set with subpower doubling
projects at a typical common prime to the minimum over rational
subspaces \(V\) of \(p^{\dim V}|A/V|\), up to subpower factors.
[At true integer raw zero](checkpoints/original-vector-projection-profile.md)
the joint square and cubic residues thus nearly fill the plane
for arbitrary critical-height roots and typical \(p\) up to \(n^2\),
at sufficiently large fixed order for each loss. A congruence at
the square coordinate is not an integer equality. Neither
prime powers in higher dimension nor the scalar octet upper are
settled here.

## Scalar cut / vector prime flags and doubly pinned tables (OPEN)

[Vector prime growth](notes/original-prime-vector-flag.md)
(2026-12-14): in any fixed dimension, fixed-order signed growth
pays the product of the prime inventories outside successive
linear subspaces, up to any arbitrarily small fixed power.
In the critical near-sixth low-fold model, at every
\(R=n^{\beta+o(1)}\), \(0<\beta<1\),
[one true chord table per cofactor](checkpoints/original-prime-vector-flag.md)
gives \(Rn^{-\epsilon}\) different nonzero integer square defects
with **both** raw and score defects zero on each of
\((M/R)n^{-o(1)}\) cofactors. The words have fixed but possibly
large length. This does not put a new bound on the original
scalar octets.

## Scalar cut / nonzero verticals across the prime tables (OPEN)

[Sum before discarding](notes/original-summed-prime-translations.md)
(2026-12-14): taking a largest true raw fibre in **each**
heavy prime table, removing zero and charging nonzero overlaps
only by divisors improves the height penalty again. At
\(M\le n^{2+\mu+o(1)}\), \(0\le\mu<1/2\), square and cubic
vertical supports at raw zero each reach \(n^{2-\mu-\epsilon}\)
for large enough fixed order; raw-plus-cubic joint support reaches
\(n^{4-\mu-\epsilon}\). The [hereditary joint return](checkpoints/original-summed-prime-translations.md)
now allows \(\mu<\min(\delta,1/2)\).
No scalar eighth-moment closure: at critical height the scalar
inventory can still pay for these tables.

## Scalar cut / prime translations improve the height range (OPEN)

[Prime translations on a saturated table](notes/original-prime-translation-chords.md)
(2026-12-14): integer pairs divisible by distinct primes in
\([R,2R]\), with polynomial height and subpower line cap, have
fixed-fold signed growth to their squared cardinality within any
fixed power. Apply to genuine chord tables: at height \(n^{2+\mu}\),
\(\mu<1/2\), both square and cubic readings over exact raw zero have
fixed-fold support at least \(n^{2-2\mu-\epsilon}\). For hereditary
excess the [absolute joint return](checkpoints/original-prime-translation-chords.md)
now works for \(\mu<\delta/2\), not just \(\mu<\delta/4\).
The order may depend on the loss. No unconditional fixed-power
scalar saving; the square-root table boundary remains a test.

## Scalar cut / absolute joint returns below the critical scales (OPEN)

[Hereditary excess and the square vertical](notes/original-excess-joint-returns.md)
(2026-12-14): on a ratio maximizer with \(T\ge n^{5+\delta}\),
\(M\le n^{2+\mu}\), \(\mu<\delta/4\), the **absolute** return on
\((x,x^2,f(x))\) is \(\le n^{-6}\exp(-cE\log t)\),
\(E=\log n/\log\log n\), at all sufficiently large fixed orders
through \(t\le\log n\). A true square vertical over raw zero
supplies the extra lower-law exponent. At critical height there
is a companion \(n^{-4}\) improvement on \((x,f(x))\) at slow
growing order. See [actual octets](checkpoints/original-excess-joint-returns.md)
for fixed masks, still normalized by \(T\). Next: fixed power
at fixed order, or another way around sparse low-growth alphabets.

## Scalar cut / both target blocks exchanged (OPEN)

[Full-source double swap](notes/original-full-source-double-swap-curves.md)
(2026-12-14): the two-reading graph bound now covers **any two**
of the four original orientations, including opposite ones.
After removing anti-only moving fibres, two different orbits
force sextic tests for the same tangent at both labels. A
degree-13 rank certificate tolerates, rather than denies, the
universal anti line. The genuine old-prime weighted price is
still \(\lesssim(T_8/p)d^{2/3}\sqrt J K^{-1/6}\) at a typical
\(p\asymp n\), \(K=T_8/n^5\ge1\), for characteristic-zero
degree-\(d\) tests with \(J\) shared target tags. No supply or
arbitrary same-prime modular lift follows. Next: use physical
growth to attack excess without assuming such a short cover.

## Scalar cut / the genuine old marked inventory (OPEN)

[Actual curves on the native ledger](checkpoints/original-old-mark-actual-curve-graph.md)
(2026-12-14). Put \(K=T_8/n^5\ge1\), \(M\le n^{O(1)}\).
On a typical **original** \(p\asymp n\), after the true score,
binary mark, complete source, and a cell-wide partition revealing
one of \(J\) target tags, degree-\(d\) tests on the true polar
vector or the two actual adjacent parameters cost
\(\lesssim (T_8/p)d^{2/3}\sqrt J K^{-1/6}\).
This retains arbitrary bounded weights and the same real shift.
The physical crossing proof has a sharper degree dependence.
At a **separate** \(q\le K^{1/4}\) the pair escapes arbitrary
subquadratic tables on average. Test cells on arbitrary residues
of the original \(p\) are not reduced to one actual curve.
Next: address the opposite double exchange, or price the residual
lifts at that original mark.

## Scalar cut / adjacent projective pair after the full source (OPEN)

[Adjacent curves after all positive sources](notes/original-full-source-adjacent-curves.md)
(2026-12-14): even an arbitrary bounded-degree correspondence on
the two third parameters, chosen **per complete positive source**,
costs \(M^{o(1)}n^{5/2}\sqrt{T_8}\). The constant nonzero
reciprocal-difference case requires the next jet, not just the
leading term. The separate moving-prime estimate compares to
the entire original stock. Neither a short cover nor protection
against concentration on a thinner prime-marked subinventory
is automatic. Next test: simultaneous exchange of both target
pairs, where the infinity configuration has an anti-invariant line.

## Scalar cut / true plane curves after all four positive sources (OPEN)

[Full-source curve jets](notes/original-source-plane-curve-jets.md)
(2026-12-14): the bound \(W\lesssim n^{5/2}\sqrt{T_8}\)
now holds for an arbitrary bounded-degree curve in one orientation's
two true polar coordinates, named separately after **all four
positive sources**. A shared real target surface forces two
infinitesimal tests on the other source: only \(O(n)\) partners
survive per good source. Sixty projective rank certificates check
the required open set. A moving-prime corollary compares to the
full stock, not a thinner marked subinventory. This would pay
the fifth scale by absorption given subpower coverage; it does
not produce such coverage. Next: compare two full-source
orientations with unequal projective readings.

## Scalar cut / an arbitrary projective relation after a mixed head (OPEN)

[Collapsed dyad](notes/original-dyad-curve-resultant.md)
(2026-12-14): at fixed nonzero true dyad score, an arbitrary
bounded-degree curve on its two true polar readings contains
\(\lesssim n\) records. This gives
[an arbitrary relation between two adjacent real secant readings](checkpoints/original-true-adjacent-curve-menu.md)
chosen separately after two complete chords for \(\lesssim n^5\).
At a moving prime, with bidegree \((d,e)\), the extra bank term
is \(\lesssim T_8/m^{1/((d+1)(e+1))}\) for \(m\) primes. No
inverse forcing the relation is proved. Next: test curve choices
after the four actual positive sources in the original matching,
where the collapsed-dyad coordinates are different.

## Scalar cut / genuine chord rows and adjacent coincidences (OPEN)

[Exact gap-polynomial fibres](notes/support-astra63-true-chord-polynomial-affine-fibres.md)
(2026-12-14): a fixed full nonlinear row of the four true gaps
costs \(M^{o(1)}n^4\), even with an arbitrary score defect chosen
from those gaps. A row chosen after two specified endpoint roots
still costs the fifth scale. Separately,
[the same third parameter on two adjacent true secants](checkpoints/original-adjacent-coincidence-fourth-scale.md)
costs \(M^{o(1)}n^4\) on internally distinct exchanged pairs,
without naming the common parameter first. This uses a divisor
for the denominator and two coupled binary norm tests. Next test:
unequal projective readings or agreement only at the native
marked prime; a true coincidence is not forced by either.

## Scalar cut / an entire index for two genuine coordinates (OPEN)

[Height of the true sextic](notes/original-sextic-leading-height.md)
(2026-12-14). At \(M\le n^{2+o(1)}\), after a full positive
source is known, **\(n^{1+o(1)}\) actual integer \((A,B)\) vectors**
in one orientation still cost \(n^{5+o(1)}\) altogether.
A degree-12 leading resultant supplies the height saving in the
[sextic fibre argument](notes/original-true-vector-sextic.md).
Separately at typical native \(p\asymp n\), keeping the true total
and binary mark, [one affine vector has 18 residue targets](checkpoints/original-marked-one-orientation-vector.md)
off an explicitly paid exception. Conditional target-vector
collision costs \(n^{4+o(1)}\), without assuming unique lifts.
A projective direction need not specify a vector. Next:
test the unequal proportional-vector collisions in the same class;
no pricing of all radial variation or original theorem yet.

## Scalar cut / mixed true chord labels and an early common direction (OPEN)

[One- and two-root secant selectors](checkpoints/original-early-common-secant-directions.md)
(2026-12-14). At typical \(p\asymp n\), a common third reading
chosen by one source root covers at most
\(n^{5+o(1)}(1+T/n^5)^{1/4}\) real integer octets, or exponent
\(1/2\) for two source roots. The [rectangle and cone bounds](notes/original-mixed-chord-rectangle-cone.md)
pay the fifth scale for mixed pair tests and the fourth for the
two simultaneous **true** chord coordinates. No cap on raw lifts
is needed. Next test: keep the native binary mark while reading
the two coordinates, accounting for exceptional sources. Neither
a short source menu nor the unrestricted theorem follows.

## Scalar cut / a full eight-slot moving polynomial fibre (OPEN)

[Global affine tests on all eight positions](checkpoints/original-full-eight-polynomial-fibres.md)
(2026-12-14). On **any** polynomial-height input, even if all
coefficients change with the prime, a non-gauge separable polynomial
condition of fixed degree \(d\ge3\) carries bank-average
\(\le n^{5+o(1)}+T P^{-1/(d-1)+o(1)}\) true octets for primes
\(\ell\asymp P\ge n\). At degree three this is the fifth scale at
\(P=n^2\), or at \(P=n\) if \(T\le n^{11/2+o(1)}\). This uses
[uniform plane decoupling and surviving determinants](notes/original-uniform-plane-direction-sieve.md),
not a uniformity assumption on the raw residues. Next test: the
mixed source-target terms of a true secant, and the extra cost
of requiring a marked binary score difference at this same prime.
The original unrestricted theorem is not proved.

## Scalar cut / one fixed marking, many independently retuned slots (OPEN)

[Root Gram cover](notes/original-octet-gram-cover.md) and
[retuned grid tests](checkpoints/original-retuned-octet-grid.md)
(2026-12-14). On an indicator ratio maximizer, subpower-high
responses of the original octets force a subpower translate cover
by **single-root** peaks. Up to seven slots can use different
phases. Thus at almost every prime of size \(n\) only subpower
many bounded-degree polynomial tuples can be high after removing
constants and a common score twist, if one slot is then fixed.
At critical height the balanced four-slot signal can instead have
arbitrary real linear compensation at every tooth. At low fixed-fold
growth this works on the same prime square with an additional
first-digit quadratic retuning. Test what happens with no fixed
slot, retaining the unavoidable score freedom. No unrestricted
fifth-power bound.

## Scalar cut / balanced octets compared to independent words (OPEN)

[Return operator](notes/original-balanced-octet-return-operator.md) and
[winner tests](checkpoints/original-balanced-winner-tests.md)
(2026-12-14). On an indicator ratio maximizer, the normalized response
\(W_c\) of the **actual** matched octets with any fixed bounded marking
has an even \(O(\log\log n)\)-order moment \(\ll T/n^8\) at the
true scalar displacement. On every coset of a finite grid replace
the right side by its independent four-word modular collision, including
the center. The same operator handles extra root readings and positive
square tests. A prime-square model matches actual cube phases at all
grid points but loses the true integer equality and has an isolated
winner at sixth scale. Next test: keep that equality while retuning
lower phases. No unrestricted fifth-power claim.

## Scalar cut / disjoint true rows at a power of log-log order (OPEN)

[Slow mixed grids](checkpoints/original-slow-order-mixed-quadratic-menus.md)
(2026-12-14). Write \(L=\log n,\ U=\log L,\ E=L/U,\ V=\log U\).
At \(M\le n^2e^{BE}\), normalized amplitude \(e^{-L/U^{C}}\)
with arbitrary linear retuning and a typical mixed quadratic grid
of product parameter up to \(n^2\) has leading-angle measure
\(\le n^{-2}e^{-cEV}\). The grid can mix an integer denominator
and a growing number of real rotations. At length \(O(U^C)\),
without a root spacing assumption, one true row has \(e^{c'EV}\)
disjoint subsets with identical raw sum, square residue on a good
grid and score residue modulo **any** \(D\le n^2e^{c'EV}\), their
integer scores separated by more than \(n^2e^{c'EV}\). This uses
the [contracting chord start](notes/support-astra63-quantitative-chord-start-variable-projected-amplitude.md)
and a separate fixed-order start. The order still diverges; test
growth of a true low-fold host up to this order. No unrestricted
eighth-moment claim.

## Scalar cut / fixed-power projected saving below constant amplitude (OPEN)

[Retuned quadratic menus](checkpoints/original-below-constant-retuned-quadratic-menu.md)
(2026-12-14). For \(M\le n^{2+o(1)}\), \(0<\alpha\le1\) fixed,
the leading angles allowing amplitude
\(\ge n\exp(-(\log n)^{1-\alpha})\) have measure at most
\(n^{-2-c\alpha}\) **even with an arbitrary angle-dependent linear
phase**. A quadratic phase from the \(q\)-grid can simultaneously
be retuned for almost all \(q\) at each scale through \(n^2\),
including almost all native primes; a typical real progression of
that many phases works too. The exceptional grids are uniform over
bounded weights. At order \(\lfloor(\log n)^\rho\rfloor\), true words
with the same raw sum and square residue at a good modulus give a
power saving for the conditional close-score probability even after
also imposing an arbitrary scalar residue of modulus \(n^{2+c'\rho}\)
for small \(c'>0\). Not fixed order and not a fixed power-small
normalized amplitude. Next test growth between fixed and these
orders in a near-sixth model. The scalar eighth moment stays open.

## Scalar cut / disjoint words with a genuine modular tag (OPEN)

[One mixed row](checkpoints/original-mixed-real-modular-disjoint-pte.md)
(2026-12-14). For \(M\le n^2\exp(B\log n/\log\log n)\) and
\(n^{1-o(1)}\)-separated roots, choose **any** integer
\(D\le n^{1-\eta}\). At a sufficiently large fixed order there
are \(\ge\exp(P\log n/\log\log n)\) pairwise disjoint actual
\(t\)-subsets, for any fixed \(P\), with the same raw sum, square
sums in one length-\(D\) bin, the same score residue modulo \(D\),
and integer scores pairwise separated by \(>n^{3-\eta}\).
A relative estimate, arbitrary additive tags at a width cost and
a logarithmic-power-order power saving are proved. The exact
first-two-sum version with distinct cube sums works for arbitrary
roots without spacing. This does not reach \(D\asymp n^2\).
Test full-return flattening of nonzero within-residue chords with
the residue varying between positions. The original scalar goal
remains open.

## Scalar cut / bounded-order true vertical return (OPEN)

[Condition on the same actual walk returning](checkpoints/original-return-bridge-bounded-pte.md)
(2026-12-14). Put \(L=\log n,\ E=L/\log L\). For every fixed
\(A,B>0\), every set of \(n\) roots in \([-M,M]\) with
\(M\le n^2 e^{BE}\) has **one actual row** of a fixed order
\(t=t(A,B)\), with equal first two power sums and at least \(e^{AE}\)
distinct third sums. The ratio of the true triple collision count
to the lower collision count can be made \(\le e^{-AE}\) at that
order. At \(t=\lfloor L^\alpha\rfloor\), any fixed \(0<\alpha\le1\),
the ratio is \(\le n^{-c\alpha}\) for \(M\le n^{2+o(1)}\). There
are weighted and separated-width versions. The true return bridge
keeps the final lower law in a small-doubling argument without
raising a coverage loss to the number of blocks. This does not yet
pay general \(m^4\)-height residue rows or give a fixed-order power.
Next test initial collision flattening versus the lower law on those
rows. No unrestricted eighth-moment conclusion.

## Scalar cut / four true chords on the zero raw fibre (OPEN)

[Joint and projected expansion](checkpoints/original-zero-raw-four-chords.md)
(2026-12-14). For **arbitrary** \(n\) roots of height
\(\le n^{2+o(1)}\) and \(V=(x,f(x))\), four positive chords, two
on each side with the same total raw gap, give \(n^{2-o(1)}\)
distinct cubic differences; \(|5V-5V|\ge n^{4-o(1)}\).
The same argument works on short congruence grids. In particular
the leading angles allowing \(n^{1-o(1)}\) amplitude after **any**
linear retuning have measure at most \(n^{-2+o(1)}\); with arbitrary
additional residue phases modulo \(d\le n^{1-\eta}\) this is
\(d n^{-2+o(1)}\). The proof forces small factors of genuine raw
gaps first, then uses characteristic sets on complementary-divisor
tables. Not an eighth-moment estimate: the near-sixth model can
still saturate the joint exponent four. Next test extra scalar
growth on the true tables even with nontrivial vertical aliases.

## Scalar cut / parabolic first-book decoder (OPEN)

[Preassigned nonlinear decoder](checkpoints/original-parabolic-mixed-decoder.md)
(2026-12-14). At a typical old \(q\asymp n\) and the original
winning real displacement, use any affine score coordinates,
\(r\asymp\sqrt q,\ r^2\ge q\) odd prime and any fixed-even-degree
polynomial \(P\). With digits \(i+rj\) the horizontal colours
are \(j-P(i)-hi\). For \(T\ge n^{5+\delta}\), any list of
\(J\ge L'n^5 r/T\) chirps supplies one ordered pair yielding
\(T/(Lq^2)\) proper signed stock. Only \(J^2\) candidate labels;
for \(\delta>1/2\) prescribe a single chirp. The first two true
outputs use the two carries and one polynomial equation; the rest
use an ordinary integer binary sum. For every excess a smaller
\(q\asymp n^\beta,\ \beta<\min(1,4\delta,2(1+\delta)/3)\)
allows a fixed chirp with four global raw prime labels and
original-alphabet singleton lifts. Both selected maps keep
\(T/n^{2+o(1)}\), not full mass. Next: upper-bound actual binary
intersections on a chosen chart; the scalar estimate is OPEN.

## Scalar cut / full-scale proper stock with eight distinct raw primes (OPEN)

[Eight independent cuts and four CRT lifts](checkpoints/original-eight-distinct-crt-cuts.md).
Every fixed excess now supplies T/L DISTINCT true eight-root records
(two squares with one prime per edge, eight different primes).
Each vertex is a singleton in the entire original raw alphabet modulo
its two incident primes. All four targets follow from the positives
and the eight names. Take P,Q power-below sqrt(T)/n² with PQ
power-above n. The same signed displacement survives; an extra
lag prime ell costs ell if ell Q² is power-below T/n^4.
The full scale is after summing over the names, not for one tuple.
Missing: restrict admissible name tuples before seeing the targets,
or upper-bound the linked exact integer equalities across names.
Main proof OPEN.

## Scalar cut / two true head cuts; near-six gives n^(4−o) in one source chart (OPEN)

[Independently marked heads](checkpoints/original-independent-head-cuts.md)
use a common raw p on all four chords, one raw head prime q per
book (possibly different), and optionally r on the true lag.
For p~n^a, q~n^b, r~n^c require a+b>1, 2max(a,b)<1+delta,
a+b+c<1+delta. Two heads lift uniquely by CRT from the four
positive roots; the remaining two have a true integer binary sum.
One global index among its subpower many representations suffices.
The signed stock is T/(Lp³rQ²) at the same real displacement.
Optimizing at r=1 gives n^((5+3delta)/2−o), n^(4−o) near six.
These are thin decoded subsets; no full-mass control is claimed.
Next test the frequency of the moving sum landing in the actual
binary image after the head lifts. Main proof OPEN.

## Scalar cut / no free affine seed; a large disjoint fibre (OPEN)

[Fixed centre and true anchor determinant](checkpoints/original-fixed-center-affine-slope.md)
removes the global seed in the preceding affine theorem. Take centre
zero and scale one throughout; true opposite score sums are preserved
in the native field, their differences scaled by (1−tau)/(1+tau).
The same short difference menus work at every fixed excess. At q~n,
no extra raw mesh, the full test even forces n^(delta−o) pairwise
vertex-disjoint true books for ONE nontrivial slope and ONE nonzero
integer lag; near six this is n^(1−o). The short menu and matching
size have a tradeoff; neither says that every slope works. Next price
the disjoint books, for which the shared-anchor argument is unavailable.
The global scalar target remains OPEN.

## Scalar cut / a unique affine two-source decoder on a simultaneous raw mesh, every fixed excess (OPEN)

[One-parameter affine map](checkpoints/original-native-raw-mesh-one-affine-parameter.md).
For any T>=n^(5+delta) keep the native q~n singleton chart, a second
raw prime p<=n^(delta-eta) on all four horizontal chords, v divisible
by pq, the actual same d and eight distinct roots. A common nontrivial
invertible affine map of the two source scores in one book (inverse
in the other) then recovers all four targets, on at least T/(L(pq)^3)
signed stock with a bounded lag weight; at d=0 no weight needed.
Any sufficiently large difference-set menu works for the parameter.
A short centre menu is also possible if the single global scale may
be chosen. These are thin decoded sets, not full-mass control. Next
test their true two-book integer correlations across simultaneous raw
meshes rather than substituting modular equalities. Main proof OPEN.

## Scalar cut / crossing two raw axes and paying the hexagon (OPEN)

[True raw CRT rectangles](checkpoints/original-raw-crt-rectangle-hexagon.md)
force two rectangles at an identical nonzero integer lag, with all
eight roots distinct, retaining T/(L(pq)^3) on a bounded lag mask
at the same d (no mask needed at d=0). For p~P>=Q~q use P²Q below
n^(1+delta) with PQ<=n, or P² and PQ² below it with PQ power-above n,
all strict margins. In the latter range, feasible for delta>1/3,
the four opposite source corners determine all targets by actual CRT.
One can also delete zero raw carry and short preassigned hk/carry
ratio lists per lag. This is a supply of a thin subset, not control
of unmarked octets. The true two-book integer count is still OPEN.

## Scalar cut / one common native score translation for all four true targets (OPEN)

Read [the signed colour supply](checkpoints/original-native-one-common-color.md).
Assume T>=n^(5+delta), H(d)>=T/n^o, polynomial height as usual.
At almost all p~n fix a single score-injective subalphabet before d or
any menu. A common nonzero score shift s (signs -,+,+,-) then **decodes all
four actual targets** with proper signed stock >=T/(Lp^3), same d and p|v.
For every E of size >=L n^4 p^2/T one such s is in E-E; in particular
any direction admits one within n^(1-delta+o) positive steps (subpower
near six). All colours together carry >=T/(Lp^2), not T/p or full T.
Next: upper the genuine integer energy of these translated chords for
one sufficient menu, or exploit their forced simultaneous colour supply.
The scalar n^5 target is OPEN.

## Scalar cut / fixed-power exclusion of partial carried sheets (OPEN)

[Centered floor sieve](checkpoints/original-native-centered-floor-sieve.md)
upgrades the partial-table obstruction to a **fixed power**:
\(O(h^{2-\eta_r})\) hits even with arbitrary row/column offsets,
total-cubic interactions and \(r\) real floor terms, for any
fixed \(r\). Without floors every \(\eta_0<1/14\) works. Thus
also reduced products \([ij]_m\) at every modulus and adaptive
profiles chosen at each anchor. Use a centered second moment of
split-prime image tests, with the **same** smooth jitter in both
tests; inverse Weyl eliminates one floor exactly on a subgraph.
This is a fixed power for specified **sheets**, not for \(T_8\).
Next test: transfer from genuine excess to structured coverage
or price high energy lacking these profiles.
Branch 9d98ea05, exact Actions 49176305230.

## Scalar cut / tensor-image inverse sieve for partial score sheets (OPEN)

[Partial interaction sieve](checkpoints/original-native-partial-interaction-sieve.md):
on any chart of side \(h\) with old-prime affine score residues,
a fixed mixed polynomial interaction of total degree at most three
plus arbitrary row and column offsets can hold on at most
\(h^2\exp(-c\sqrt{\log h/\log\log h})\) actual cells.
Arbitrary holes, real offsets, and nonpure cubics are allowed.
A single-corner argument gives the same fractional bound for
prescribing mixed lags by such a profile, even chosen per anchor.
Use small-prime CRT images → collisions of the offset graph →
a variable-degree characteristic polynomial → a uniform determinant
and a native-prime rational-map veto. This excludes the bilinear
Sidon counterfeit, **not** all repeated mixed differences.
No inverse implication from \(h^{4+\eta}\) energy is proved.
Branch b3b63fe3, Actions 49175554201; exact finite checks include
the genuine \(p=509\) fifth-scale chart.

## Scalar cut / one proper balanced score atlas at the native prime (OPEN)

[Balanced atlas](checkpoints/original-native-balanced-score-atlas.md):
for every fixed excess \(T\ge n^{5+\delta}\), any winning real
shift, and almost every \(p\asymp n\), obtain signed \(T/(Lp^3)\)
in two disjoint rectangles of **one** proper \(h\times h\) chart
\(f(x_{ij})\equiv c+\alpha i+\beta j\bmod p\),
\(h=p^{1/2-o(1)}\), at most one actual root per cell.
The two scales predict both missing field corners from each
opposite pair. Actual mixed integer lifts must agree and be nonzero;
raw alternating differences can both be required nonzero mod \(p\).
The two additional prime costs are not erased by this decoder.
Next test: bound average nonzero mixed-lift collisions by
\(n^{2+o(1)}\), using true cubic arithmetic. Abstract Sidon tables
can have \(n^3\). Branch c29cf480 Actions 49174602758, including
a genuine full-interval fifth-scale check with \(p=509\).

## Scalar cut / reuse actual moduli in all four chords (OPEN)

[Physical partition theorem](checkpoints/original-reusable-raw-cubic-fibres.md),
[exact checks](https://github.com/Su-long-ai/math/actions/runs/49172655714/job/151266837159).
Assume \(H(d)\ge T/n^{o(1)},\ T=T_8\ge n^{5+\delta}\);
\(\lambda=\sqrt T/n^2\). For **any** prescribed good prime
\(p\le\lambda n^{-\eta}\), imposing \(p\) on all four true raw
chords retains \(T/(p^3 n^{o(1)})\) signed mass in a size-dyad
subcohort, not just \(T/p^4\), all eight roots distinct.
Two different prescribed primes \(p,q\asymp\sqrt n\), one on
each pair of chords, give \(T/(p^2q^2 n^{o(1)})\) with
\(pq\mid v\ne0\) on the very lag carrying \(d\).
More generally common shifts cost an lcm; a separate old
\(\ell\asymp n\) can be retained within the stated budget. The
[companion addendum](notes/support-astra63-proper-c6-true-translate-lift.md#both-books-four-distinct-auxiliary-primes)
instead preserves four different auxiliary primes in an average
with a large old mark. There is no assumption of bottom saturation
in either signed result. Next test: upper an actual reusable
two-factor ledger for some suitable modulus pair, not all of them.

## Scalar cut / one true chord, old mark and real displacement (OPEN)

[Signed chord combs](checkpoints/original-real-d-chord-combs.md),
[Actions control](https://github.com/Su-long-ai/math/actions/runs/49171147498/job/151262012133).
On a true winning pair with just one bottom endpoint, the original
octets at the original prime \(p\asymp n\) retain signed mass
\(T/(p n^{o(1)})\) on a transverse nonzero true score chord, all
ten roots distinct. The mark is on the original score reading
multiplying the real \(d\), not the transverse witness. Transport
in total variation to a smoothed secondary \(n^{1+\eta}\)-grid
uses the difference placement. Separately in a near-sixth low-fold
model, every actual bright set of full exponent contains angular
cubes with directions near a single native prime grid, without
replacing real angles by rationals. Next: quantify the aperture
versus denominator tradeoff. Neither conclusion upper-bounds the
unrestricted centre.

## Scalar cut / two actual integer chord axes (OPEN)

New [two-axis supply](checkpoints/original-two-genuine-chord-directions.md)
and [bottom-band note](notes/support-astra63-bottom-amplitude-true-chord-supply.md):
on a shell, under \(T=T_8\ge n^{5+\delta}\) and
\(T_6\ge n\sqrt T/n^{o(1)}\), at least
\(T(\sqrt T/n^3)^{2/3} n^{-o(1)}\) original octets have both
adjacent pair-score differences represented by true one-score
chords. The eight roots and four witnesses can be made all
distinct. Use both same-sign link dyads AND the mixed-sign genuine
pair anchor; a uniform triple-height assumption would miss the
last case. A common typical prime up to
\(n^{(1+5\delta)/6-\epsilon}\) can mark both witness differences
at the product cost; this is not the full native scale in general.
[Actions control](https://github.com/Su-long-ai/math/actions/runs/49169889508/job/151257989296)
includes proper 12-root lifts. Next: upper the actual joint stock,
not two independent margins. No conclusion for \(T_8\) at higher
amplitudes follows from the additional sixth-moment premise.

## Sharp sparse-interaction readouts with constrained legal paths (OPEN)

[Language transfer](checkpoints/original-local-decoder.md), research
tip e559076e, [exact controls](https://github.com/Su-long-ai/math/actions/runs/49166608512/job/151247487222).
[Library and true repaired boxes](notes/support-astra63-sparse-interaction-boolean-vertical-fibres.md)
give a positive fibre with N^(3−epsilon) true cubic readings at a
fixed order, allowing overlapping real readout gates satisfying a
linear weighted dependency budget. The input need not be the whole
box: bounded-state path constraints and, more generally, constraint
graphs with arbitrarily cheap bounded-component cuts are allowed.
The readout graph need not have separators. This strengthens the
shuffle theorem on this class; dense general readouts remain at
the weaker power bound. Test whether any near-six actual core
must admit a suitable full-exponent readout.

## All-centre rational grids preserve marked signals / true high pairs (OPEN)

[Signed combs](checkpoints/original-physical-combs.md), research tip
bc7033cc, [exact controls](https://github.com/Su-long-ai/math/actions/runs/49166370570/job/151246762705).
On a critical shell M≈n², almost all old marks p≈n then almost all
q≈M recover the whole central ledger even with arbitrary octet signs
at absolute error n^(5+κ+o(1))/p, using Fourier width M² n^κ.
Every displacement H(d)≥n^(5+δ) supplies n^(δ−κ−o(1)) actual bright
pairs per such grid, within o(1/M²) of rational teeth, **for each**
real grid centre. Separately q≈n^(3−δ+η) gives many exact teeth on
arbitrary polynomial-height inputs. [Broad arcs](notes/support-astra63-absolute-frequency-blocks-and-broad-rational-cells.md)
cover Dirichlet widths at all amplitudes below the critical bank
up to the explicit diagonal. No arbitrary signed numerator is asserted
large. Next price the selected numerators together at physical
resolution: exact distinct differences need not be separated there.

## Bounded-order vertical witnesses even with dense digit interactions (OPEN)

[Maximal shuffle](checkpoints/original-shuffle-vertical.md), research
tip f5d5bd29, [exact controls](https://github.com/Su-long-ai/math/actions/runs/49165857046/job/151245108115).
For arbitrary overlapping tables of at most D digits each, subpower
alphabet sizes and full-exponent true words, D_K contains at least
N^c distinct values for some fixed c>0 at K=2^(dD−1). Includes real
polynomials of fixed total degree on arbitrary-rank integer boxes.
A genuine finite macro-block grid suffices: top terms of P^d cannot
all cancel on sufficiently large matchings, by row-sign Ramsey and a
maximal ordered shuffle. Small matchings allow degree reduction.
A prime avoiding any short list of nonzero defects then turns this
into a power count. Does not yet give the sharp exponent d or supply
charts for arbitrary sparse inputs. Test local interactions for a
stronger conclusion.

## Unbounded digit rank / true product entropy (OPEN)

[Entropy partition](checkpoints/original-product-entropy.md), research
tip 7272d823, [exact controls](https://github.com/Su-long-ai/math/actions/runs/49165526617/job/151244033206).
For near-optimal-volume additive charts there is now **no rank or
side-length restriction** on the integer progression. Even arbitrary
bounded-alphabet real tables and subpower perturbations are allowed.
At every fixed degree d and loss epsilon obtain a positive fibre with
N^(d−epsilon) different true last readings and all lower moments fixed,
at a fixed order. §§2–4: condition on subpower events by sparse edits;
a random colouring and entropy-increment smoothing make each colour
independently supply nearly log N entropy; require the entire finite
grid to be genuine, then polarize and use the divisor bound. In
particular the full-exponent projected cubic band has measure at most
N^(−3+o(1)) on this class. Next test interdependent digit tables and
whether arbitrary counterexample cores supply any such structure.
No claim that arbitrary sparse sets fit a near-optimal-volume chart.

## Projected spectra, short-neighbour stencils and nested floors (OPEN)

[Class theorem](checkpoints/original-bracket-vertical-stencils.md)
and [general equivalence](checkpoints/original-projected-high-vertical-equivalence.md),
research tip 295e8fa0, [true controls](https://github.com/Su-long-ai/math/actions/runs/49162513395/job/151234472305).
Read the second note for arbitrary sparse inputs: a full-exponent
projected high set of measure N^(-b-o(1)), allowing arbitrary maximizing
quadratic phases, extracts one full-exponent subset with every fixed
vertical defect set ≤N^(b+o(1)), and conversely a small positive-fibre
condition gives the projected obstruction on that subset. No growing
order is substituted in the conclusion. The first note proves fixed
positive vertical 3−epsilon, projected full-exponent −3 and a fixed-order
relative collision bound even for nested real bracket polynomials /
polynomial-height tame rounded maps on full-exponent subsets of boxes.
Supply via many arbitrary short line directions, exact polynomial AP
partitions and actual nearest occupied successors. Next test which such
stencils or other fixed-fold vertical expansion mechanisms are forced
on a completely unparameterized set. No arbitrary scalar closure.

## Actual full-digit secants / positive vertical fibre at fixed order (OPEN)

[Full digit-pair theorem](checkpoints/original-full-digit-vertical-pairs.md),
research tip b5dc0f36, [exact controls](https://github.com/Su-long-ai/math/actions/runs/49161337475/job/151230705191).
No leading-image condition remains on the fixed-degree polynomial
digit class over a fixed-dimensional prime-field index space. On any
full-exponent set of distinct genuine roots of polynomial height, even
with an outer polynomial in the digits, one positive fixed-order fold
has at least N^(3-epsilon) different true cubic readings at **one** pair
of exact lower moments. Order may depend on epsilon. Use §4 for actual
pair supply via the separated-phase square and shifted-window count;
§3 for descending translated lists of every coefficient, hence the
whole secant; §2 for the full-lattice vertical transfer. This gives
the scalar fifth-scale contribution on full-exponent amplitudes and a
fixed saving from six on this class only. Next test real fractional
polynomial stencils without finite-field orthogonality; arbitrary sparse
input and the intermediate scalar band remain open.

## Scalar cut / rich cubic dilates on simultaneous polynomial digits (OPEN)

[New proof](checkpoints/original-rich-cubic-dilates-and-many-polynomial-digits.md),
[finite regression](https://github.com/Su-long-ai/math/actions/runs/49158599261/job/151221913493).
If all fixed signed folds of an integer stock have size at most
\(N^{b+o(1)}\), at most \(N^{b/3+o(1)}\) distinct inputs of a fixed
cubic can provide strides supporting separate \(N^{-o(1)}\)-dense
translated lists of multiples in a power-long interval. This uses a
short-relation basis and actual denominator sublattices, not a common
good physical modulus. Applied to any fixed number of simultaneous
degree-\(\le d\) residue digits on \(\mathbb F_p^m\), \(N=p^m\),
the true leading integer image exponent \(\sigma\) forces \(b\ge3\sigma\)
on every \(N^{1-o(1)}\)-index restriction. In particular standard
digit places with full parameter-rank homogeneous map give the fifth
scale over the entire \(N^{1-o(1)}\)-amplitude band and a fixed power
saving on the full sixth-scale bound. Next test: can a real root
section with arbitrary lifts, rather than fixed-degree digits, still
supply power-long lists in more than \(N^{2/3+\eta}\) cubic directions?
Neither this supply nor the unrestricted scalar eighth moment is proved.

## Scalar cut / true inverse cubic window transport (OPEN)

Read [the window proof](checkpoints/original-inverse-cubic-window-entropy-transport.md).
On a polynomial-height comparable shell, if the integer bins
\(H=\lfloor f(X)/Q\rfloor,\ Q\asymp M^2\) have \(|2H|\le n^{1+o(1)}\),
then a fixed positive fold of actual scores has at least \(n^{3-\epsilon}\)
elements, or \(n^{1+2C-\epsilon}\) with near-uniform spacing and \(M=n^{C+o(1)}\).
This excludes that coarse branch in a nearly-sixth-power counterexample
and gives a conditional fixed gap below six. The lift is on true
monochromatic Boolean cubes; orders \(3,9,27,\ldots\) have nonzero cubic jets
by a ternary valuation and transport all coarse entropy to short score sums.
No general projection hypothesis is supplied: attack the saturated high-bin
graph and intermediate bins, not a new proof of the receiver.
Branch 5aabc23c, [exact controls](https://github.com/Su-long-ai/math/actions/runs/49153431118).
No full scalar upper or submission.

## Scalar cut / eighth norm of the actual winner and return of true angles (OPEN)

Start at [the physical winner estimate, (1)–(9)](checkpoints/original-physical-winner-eighth-and-angular-dispersion.md). On a permitted hereditary extremizer at \(T=n^{6-\gamma+o(1)}\), every fixed weighted original four-slot response satisfies \(\int|H_W/T|^8\ll n^{-2+\gamma(6-p)/2+o(1)}\), \(5\le p<5+\delta\), versus the trivial unsigned \(n^{-2+\gamma+o(1)}\). All actual shifts, no congruence switch; a full gridded eighth average is exact at \(D>16\operatorname{diam} f(A)\). At every middle amplitude \(V\le n^{1-\eta}\) the hereditary one-slot estimate (6) gives a power even for adaptive displacement densities \(J\le n^{o(1)}V^8/T\). Separately every original fixed-excess input gives a normalized same-level angular return \(\le\exp[-c\log n/\log\log n]\) on dominant levels, without heredity. This uses [full sublog nonproper heat expansion](checkpoints/original-angular-convex-heat-expansion.md) and the existing separated-rank integer cover. See also the [asymmetric stretched-log version](checkpoints/original-angular-return-stretched-log-veto.md).

The [true chord cascade](checkpoints/original-true-level-chord-return-cascade.md) supplies return \(T/n^{6+o(1)}\) and, at the minimum amplitude, a joint true chord band for some dominant real level, not necessarily the initial level. These bounds still fit. Next: force more actual large-\(H\) displacements than (1) permits, accounting for the entire \(\lambda^{-8}\) price, or amplify that return without replacing the same physical labels. The original centre is not excluded. Branch c4c24c8c [Actions 49148220729](https://github.com/Su-long-ai/math/actions/runs/49148220729/job/151188805290) passed after adding exterior zero-weight rows to the finite squared budget and correcting the full two-sided eighth bandwidth. Four small exact weighted examples and four positive fifth-scale dilates are checks, not an asymptotic proof.

## Scalar cut / every supplied surface above one twelfth (OPEN)

[Main theorem and proof map](checkpoints/original-twelfth-surface-avoidance.md).
At \(M\le n^{2+o(1)}\), fixed \(\delta>1/12\), \(T\ge n^{5+\delta}\),
a nonredundant degree-\(\le n^c\) polynomial chosen independently
per actual four-score captures at most \(O(Tn^{-c})\) true weighted
mass for some \(c>0\). All mixed and connected cubic cases from the
high-ninth and quartic transfers are now paid. In particular the
[three-reading consequence](checkpoints/original-surface-threshold-to-auxiliary-three-readings.md)
reaches this threshold, on original old marked rows and a sufficiently
small second prime with no second mark.

[Elementary multiplicative-potential proof](checkpoints/original-rational-potential-walk.md)
also gives a same-old-mark product-list obstruction without a supplied
surface, over arbitrary polynomial heights. [Calibration](https://github.com/Su-long-ai/math/actions/runs/49144201872/job/151175899845)
checks all ruler graphs, indirect determinants, gcd cancellations,
both signed \(n=14\) ledgers and the actual auxiliary Jacobian.
The isolated witness-calibration error in the first run was a
positive reciprocal-support count, corrected before integration.
This is not a scalar \(n^5\) proof: neither a capturing surface nor
an early short list is supplied. Next seek a global count or a genuine
forcing mechanism, not a presumption of one of these forbidden cuts.

## Scalar cut / full-circle simultaneous vetoes (OPEN)

[All denominator discrepancies and exact deformation alias](checkpoints/original-comb-discrepancies-and-deformation-alias.md).
For the actual old shifted density and \(C=n^8/H(d)\), normalized
aperture \(\lambda\) through any \(U\) fixed grids costs in total
at most \(\lambda(U+L(C-1))\). The grid may be selected after the
angle, but not the rebase within that grid. At critical height,
almost every carried angle has all polynomial-scale successive
continued-fraction denominators \(q'\le n^{o(1)}\max(q,C)\).
The signed formula (4) identifies the surviving term when using
many narrow apertures rather than mistaking a small off-alias
for a zero central signal.

[Deformation bank](notes/support-astra63-quadratic-deformation-bank.md)
keeps old marked source rows, actual signed weights and independent
auxiliary quadratic retunes. [Narrow cap veto](checkpoints/original-level-uniform-phase-concentration-veto.md)
permits per-frequency centers and common angular rephasing.
Both are upper tests, not a concentration supplier. [Calibration](https://github.com/Su-long-ai/math/actions/runs/49143421409/job/151173382435)
includes \(n=14,T=1000514,H(1/2)=112226\), with nonzero aliases
in both banks. Next: a genuine supply or alias-breaking step on
the original mass, not a resampled phase.

## Scalar cut / the quartic class removed (OPEN)

[Quartic collapse](checkpoints/original-ninth-quartic-collapse.md)
leaves **class three only** at the critical-height supplied-surface
threshold \(\delta>1/12\). The low-height case in the connected
quartic proof needs no coefficient exceptions: the content of the
full head specialization divides a fixed nonzero resultant, since
a common linear root would give a vertical component. Two actual
short progressions and a projection away from a third slot then
give the same \(LM^{1/12}\) cap as the large-height estimate.
For a rational cubic base with three simple poles only a finite
list of subfields of the fixed Fermat curve is needed.
[Exact checks](https://github.com/Su-long-ai/math/actions/runs/49142279288/job/151169744460)
cover content, progression pitch, multiplication norms, prime
dilation and two signed true \(n=14\) ledgers. Next: separate
the mixed and fully connected cubic heads. Neither the remaining
surface nor any other early decoder is supplied by this argument.

## Scalar cut / the simultaneous branch grid (OPEN)

[High ninth surface strata](checkpoints/original-high-ninth-surface-strata.md)
extends the **supplied-cut** transfer to fixed excess
\(\delta>1/12\), \(M\le n^{2+o(1)}\). If a true nonredundant
per-score subpower-degree cut captures substantial mass, already
class three or four with a connected degree-nine head must do so.
Classes five through eight are excluded. In particular the
[class-six grid](checkpoints/original-d6-simultaneous-branch-grid.md)
interpolates only complementary coefficients of degree at most two
on the good cells; it never assumes the singular binary fibres
irreducible. [One doubled ninth](checkpoints/original-d6-one-double-ninth.md)
includes a family payment for rational finite branch points even
on positive-genus double covers. The degree-seven/eight cases use
boundary divisors and true bilinear completions.

Next: check the remaining connected and mixed ninth configurations,
and separately seek a genuine subpower-degree surface from excess
or a different scalar estimate. The grid cannot be applied to four
independently selected curves without a common actual surface.
[Regression](https://github.com/Su-long-ai/math/actions/runs/49141735185/job/151168017085)
includes 3,544 two-block grids, 10,632 mixed grids and the signed
\(n=14,T=1,000,514\) ledgers. None is evidence for supply.

## Scalar cut / fourth-scale collisions for moving power labels (OPEN)

[Two rational branches](checkpoints/original-rational-shift-power-labels.md). At **all** polynomial heights, fixed prime exponent \(l\), a target pair \(y\) may choose its own rational function \(P_y(H)\) of the actual score, including an arbitrary scalar, before seeing the remaining pair. With the stated bounded degree/height and binary guards, the joint score/power-class collision count is at most \(L D_0 n^4\), where \(D_0\) is the largest repetition of the visible branch profile. This includes any nonempty profile of a translated \(P(H-a_y)\) times an arbitrary spectator table, with \(D_0\le L\). Even a bank of \(n\) systems selectable by the other shore, and a subpower list predicted from all four source roots, gives the fifth-power bound **if it covers a fixed share**. Two rational branches (or an odd quadratic for squares) with four anchors split across shores give a separate \(L J n^4\) absolute count. The argument does not force the forecasts or replace rational classes with single finite-field signs. The general upper remains open.

## Scalar cut / true quadrics at all excesses; general ninth threshold (OPEN)

[Anchor colours and a four-edge decoder](checkpoints/original-quadric-anchor-colours.md). At \(M\le n^{2+o(1)}\), \(T\ge n^{5+\delta}\), every independently chosen nonzero quadric on the four actual signed slots per true score has negligible weighted hits for **every fixed \(\delta>0\)**. General nonredundant algebraic surfaces of sufficiently small power degree are negligible for **\(\delta>1/9\)**, improving \(1/6\). The marked three-slot consequences follow at the new threshold. In arbitrary polynomial height the [separable and mixed-binary note](notes/support-astra63-separable-cubic-mixed-pencil.md) handles nonredundant separable quartics and three-slot unary-plus-binary cuts for every fixed excess. Test true degree-nine heads next, or bypass the need for a supplied equation. These are not scalar bounds: no capture by such a surface, or compressed list of true secant parameters, has been inferred merely from excess.

## Scalar cut / signed four-pencil transfer below the quarter threshold (OPEN)

[Four-pencils proof](checkpoints/original-signed-four-pencils.md) for any fixed cubic and any fixed signs: at \(M\le n^{C_0}\), \(T\ge n^{5+\delta},\ \delta>C_0/12\), one low-degree three-slot surface per actual four-score is negligible. In particular for \(M=n^{2+o(1)}\) the earlier old-mark smoothness and auxiliary-prime triple reading conclusion now start at **\(\delta>1/6\)**. Separately an arbitrary genuine affine row on **all four raw slots** per true score is negligible at *every* fixed excess in polynomial height. Direction classes share a joint sixth-moment bound; no subtraction of the total score to erase a raw coordinate. Test the genuine degree-six quadric sections next, and keep supply separate: no surface, small list or nonzero frequency has been forced from the original excess by this transfer.

## Scalar cut / two true crossing levels lower the three-coordinate threshold to 21/4 (OPEN)

[Paired-root surface bound](checkpoints/original-two-crossings-real-paired-root.md). For **every \(\delta>1/4\)**, \(T\ge n^{5+\delta}\), an arbitrary three-slot surface of sufficiently small power degree chosen separately per true signed level costs \(O(n^{-c}T)\). A rich ternary plane factor at \(K\) meets two marked drawings: its true projected words and the levels \(H=K+\epsilon_x f(x)\) on which it is selected. A generic real signature of two conjugate roots controls even repeated projected curves. Thus the previous three-slot marked partition, second-prime smoothness and three genuine swap readings apply also here (smaller exponents). For \(\delta\le1/4\) the two drawings alone admit \(R=n^{1+\delta},\ s=n,\ Nr=n^3,\ n^{2\delta}\le r\le n^{1/2}\); test multiple anchor slots of one surface in this regime. The global scalar upper, old-prime supply and signed central step remain open.

## Scalar cut / three-slot dispersion and triple true readings above 11/2 (OPEN)

[New three-dimensional marked theorem](checkpoints/original-three-slot-marked-boundary-and-jacobian.md). Under \(T\ge n^{5+\delta}\), **\(\delta>1/2\)**, for native \(p\asymp n^\beta,\ 0<\beta<1+\delta\), old cell \(i=(H,t\bmod p)\), any real surface on any three owner coordinates chosen per full cell, of degree up to \(n^{\rho/512}\) with \(\rho=\min(2\delta-1,1+\delta-\beta)\), is negligible at unweighted marked multiplicity. Walsh gives smooth \(q^{-3+\eta}\) on these coordinates at a new typical \(q\asymp n^\gamma,\ 0<\gamma\le\rho/512\). At that same new prime, any three of the four independent binary-swap readings have at most 24 regular **field** targets off a negligible exceptional set. Arbitrary-source lists of length \(q^{3-\eta-\epsilon}\) save a power. The new prime has no additional binary match. Neither a proof at smaller excess nor a list supplier or a central upper.

## Scalar cut / shared marks across complete true-total rectangles (OPEN)

[Shared-mark rich rectangles](checkpoints/original-shared-mark-rich-folios.md), on the positive true ledger: under \(T\ge n^{5+\delta},\ U=H(d)\ge T/L\), almost all old primes \(p\asymp n^\beta\), \((1-\delta)/2<\beta<1+\delta\), support arbitrary fixed \(h\times k\) complete rectangles of different true four-sums and old binary marks. Rows agree mod \(p\) and in an arbitrary extra \(D\le n^{1+\delta-\beta-\eta}\) coloring but differ mod a fresh typical \(q\); each entry retains power-many distinct good lifts **modulo** \(p\) and large actual phased square. Across any two slots in one column, all other lifted information free, arbitrary-source opposite lines or fixed two-reading curves save \(\min(1+\delta-\beta,\delta-1+2\beta)/2\) before list/degree loss. At \(\beta=2/3\) this is \(1/6+\delta/2\). The two rows share a reduced surface, not an integer level. Still no reason the other entries force a nonzero cheap equation.

## Scalar cut / arbitrary individual four-source affine tests at the old prime (OPEN)

[Full affine receiver](notes/support-astra63-arbitrary-source-opposite-affine.md): at the original \(p\asymp n\), for each *actual source*, including each lift separately, choose **any** affine line in the two opposite genuine readings. No rationality, degree or common-coefficient restriction on this assignment. It captures at most \(Ln^2\sqrt W+Ln^4\) true regular records, and \(J\) choices cost \(LJ n^2\sqrt W+Ln^4\). This now includes arbitrary differences, arbitrary ratios, lines through either or both diagonal endpoints and vertical lines. At \(W=n^{4+\delta+o(1)}\) even \(J\le n^{\delta/2-\epsilon}\) is power-small. The proof uses three-column rank on the target curve, two offcorner coefficient comparisons and a bounded torsion gate in the nonpure through-origin case. [CI 49129074887](https://github.com/Su-long-ai/math/actions/runs/49129074887) checks raw Laurent jets and the actual \(n=14,T=1000514\) lift choices.

This removes the common-equation restriction for lines, **not** for arbitrary higher-degree tests. There is no proof an early line or any power-small list must carry the true marked excess.

## Scalar cut / all pairs of genuine orientations on the same marked cohort (OPEN)

The [adjacent-swap receiver](notes/support-astra63-native-adjacent-fixed-curve.md) completes the [opposite pairs](notes/support-astra63-old-prime-two-reading-fixed-curve.md). For **any two distinct** of the four within-block orientations, any nonzero cellwise curve of degree at most \(D\) captures at most \(O_f(LD n^2\sqrt W+Ln^4)\) true regular records, including all lifts. This covers both diagonal endpoints. Also the [source-ratio test](notes/support-astra63-native-source-ratio-difference-receiver.md) permits a bounded-degree dependence on the ratio of the two raw source sums for an opposite reading difference of algebraic degree at most two. [CI 49127706029](https://github.com/Su-long-ai/math/actions/runs/49127706029) includes Laurent sign-flips, non-Möbius and non-involution checks and the mixed-corner cubic.

The equation in the first theorem can vary with the cell, **not** arbitrarily with the individual owner. No actual curve or subpower list is forced by the excess.

## Scalar cut / simultaneous old-prime positive sidebands (OPEN)

[Uncut two-tooth theorem, §§4–7](checkpoints/original-smooth-two-tooth-nonzero-sidebands.md#4-the-natural-coarse-modulus-on-the-full-uncut-books-at-any-real-displacement). For every fixed excess and \(U=H(d)\ge T/L\), use \(m=\int|F|^2|F_d|^2,\ C_*=U/m^2\). A uniform near-unit Fourier gap forces a **positive fraction of the unmasked center weight** to have \(\gg m^2\) of distinct neighbors at **every** \(C\le(1+b)C_*\). This works even with \(B=F^2F_d^2\), so the integer labels are the original positive quartet totals. For typical old \(p\asymp n\), then any such \(d\), then typical \(C=pD_0\) just above \(C_*\), clip whole residue classes and keep two exact marked octets at that same \(p,d\). The nonzero quotient \(k=(H-H')/C\) is invertible at typical \(q\asymp n^\beta,\ 0<\beta\le\delta/16\); signed mass \(\gg m^2U/p^2\), but any nonzero first-page polarization even selected from the **entire** second page and true \(k\) is \(\ll L m^2 T p^{-2}q^{-1/12}\). No long-quotient or extra \(q\) summation cost. [CI 49126749772](https://github.com/Su-long-ai/math/actions/runs/49126749772) includes the \(n=14,T=1000514\) true stock.

The positive sideband is *before* the nonlinear test. It is not a nonzero signed lower after modulation and does not remove the possible isolated central winner.

## Scalar cut / all fixed relations between opposite secant readings (OPEN)

[§§9–10](notes/support-astra63-old-prime-two-reading-fixed-curve.md#9-completion-for-fixed-curves-through-both-diagonal-endpoints) now handle tests touching **both** diagonal endpoints. On the actual marked cells \(i=(z,t)\) at the old \(p\asymp n\), let \(W=\sum m_i^2\). For **any nonzero polynomial per cell** of total degree at most \(D\), the two regular opposite-orientation readings hit its zero set on at most
\(O_f(LD n^2\sqrt W+Ln^4)\)
true records. No prescribed slope or unique lifting is required. For \(W=n^{4+\delta+o(1)}\) this permits \(D\le n^{\delta/2-\epsilon}\). Proof: balance all poles, use free simultaneous corner ratios and the three true infinity divisors in the pure case, then assign each incident edge to a single component before weighted Cauchy. [CI 49125037515](https://github.com/Su-long-ai/math/actions/runs/49125037515) tests raw Laurent jets.

This still requires one relation per cell, not an unrestricted equation per source. No supply of the relation from the moment excess. Source-only supply, adjacent crossings or a global true-angular upper remain open. The displaced-level Fourier gap follows below.

## Scalar cut / displaced true level banks and uniform Fourier gap (OPEN)

For **any** fixed \(\delta>0\), suppose \(T\ge n^{5+\delta}\). On a true level of height \(V\), \(C=V^8/T\), the [joint level bank](checkpoints/original-truncated-level-native-angle-bank.md) supplies \(P/L\) different occupied low digits on a positive \(1/L\) fraction of the real fine-grid orbits. The true \(d\) in \(H(d)\ge T/L\) may be selected after the primes. Each tooth retains both true high scores, and the two dyadic heights are comparable up to \(L\). [Short-band exclusions](checkpoints/original-real-native-high-bank-short-band-veto.md) apply at their stated scales. No common shift follows from a partial permutation.

The [uniform physical Fourier gap](checkpoints/original-level-physical-fourier-gap.md) is an independent upper at the **same** real level: for any complex wave \(G\) supported where \(|F|\ge V/L\), and any probability \(\mu\) with squared density norm \(\le LC\), its physical squared spectrum in \(\{|\widehat\mu|\ge1-u\}\) is at most \(n^{-\delta/3+\xi+o(1)}\|G\|_2^2\) for fixed \(u=u(\xi)>0\). Works on actual deep grids too. Thus \(\|\mu*G\|_2^2\le(1-c)\|G\|_2^2\); this is a **constant** gap on the full average, not a power gap. Try to strengthen actual bank return to near-perfect invariance or force a stronger Fourier receiver. [Finite regression](https://github.com/Su-long-ai/math/actions/runs/49124763122/job/151113915982) passed.

## Scalar cut / unknown opposite secants on the true old prime (OPEN)

At \(p\asymp n\), write \(W=\sum_{z,t}m_{z,t}^2\) on the original physical marked cells. The [unknown common reading](notes/support-astra63-unknown-common-double-swap-receiver.md) and [fixed-curve extension](notes/support-astra63-old-prime-two-reading-fixed-curve.md) count **without prescribing either individual reading**: for opposite orientations, any affine line fixed per cell, or any bounded-degree polynomial relation missing at least one diagonal endpoint, receives \(\ll L(n^2\sqrt W+n^4)\) original pairs. Repeated integer lifts are included. §5 also allows coefficients rational in one early binary label, with explicit pole/nonvanishing hypotheses. In particular a difference of the two readings used as a true angular grid shift is sparse (§6). Only a receiver: neither arbitrary source dependence nor a concentration statement from a raw excess is proved.

Try a two-endpoint irreducible test or force early concentration from the actual integer equation. The \((t,s)=(1,-1)\) modular product fixture in the regression is deliberately exceptional, not a physical counterexample. GitHub Actions [49124107709](https://github.com/Su-long-ai/math/actions/runs/49124107709) at c8d35fb7 checks physical multiplicity bookkeeping, exceptional plates, opposite planes and the formal curvature jets.

## Scalar cut / fully adaptive long bands and exact centred chord exponent (OPEN)

[True chord inventory and adaptive strides](checkpoints/original-long-adaptive-band.md): for every integer $q$, all nonzero cubic chords with gap in $q[-U,U]$ together cost $\le M^{o(1)}U^{2/3}$ ordered pairs, sharp already for cubes. On the actual grid $D=P C_0,\ C_0\asymp n^8/T,\ P>8\max |f(A)|$ sufficiently fine for exact integration, every subpower collection of nonrepeating bands of length $P n^\kappa$ with $\kappa<\min(1,2\delta)$ carries power-small eighth weight relative to $T\ge n^{5+\delta}$. Strides, origins, displacements and bounded per-slot weights can be chosen after the grid. The same fine grid has power-many true occupied lower labels at a given substantial real lag for typical coarse factors. No localization of actual excess in a few such bands has been proved. Next test: a second independent physical axis, not an uncharged short-grid argument.

## Scalar cut / joint native two-block hit bound at every fixed excess (OPEN)

[Joint swap proof](notes/support-astra63-native-double-swap-modular-receiver.md): on the original $i=(z,t)$ cells at the same typical $p\asymp n$, an arbitrary invertible linear map per block per cell, a common invertible diagonal scaling chosen after the true source and a source-only right side give at most $L n^2\sqrt{W_p}+Ln^4$ hits, without restricting physical lift multiplicities. Thus an early list of $J$ tests saves $LJ n^{-\delta/2}$ relative to $T_8/p$ at $T_8\ge n^{5+\delta}$. This counts exact field readings, including a prescribed common nonendpoint secant parameter, not power cancellation for every fixed harmonic. Next test: eliminate the common parameter without prescribing it and check for product curves before asserting a saving.

## Scalar cut / adaptive real fourth and joint residue masks (OPEN)

[Real-frequency obstruction](checkpoints/original-adaptive-real-fourth.md): on true critical low-fold roots, with fixed bounded weights, allow each cubic character $\alpha\bmod R$ its own real raw frequency and arbitrary joint mask on $x\bmod D$, $(R,D)=1$. The maximal fourth sum is $\le L(n^4+R^3D^2n^2)$ for $RD\le n$ and subpower squarefull part of $R$. Even for arbitrary powers, $RD\le n^{1-\eta}$ leaves only subpower many near-maximal characters, also after any bounded-degree polynomial retuning modulo $R$ missing the cubic monomial. Applied to the stencil or an exact CRT decomposition, the unmasked complement has a raw Fourier cost of at least $R^{1/4-o(1)}$ for typical characters in the sharp range. This does not follow in the opposite direction from small defects on **score** residues. Next: test whether comparing actual decompositions can force cheaper simultaneous raw readings.

## Scalar cut / polynomially sampled precision and real-block charts (OPEN)

[Physical polynomial projection](checkpoints/original-polynomially-sampled-physical-projection.md) now holds for any prechosen fixed-degree $G=G_n$ with coefficient $i$ of size $\le Q^{h-i}n^{o(1)}$ and almost every actual prime or integer $p$ in the scale-$Q$ dyad. The AP injection uses the **leading** coefficient, choosing a good step rather than a good centre. This gives fixed neighbouring taps, higher-degree remainder blocks and up to half a word of top digits in the same true critical model. No claim is made for an arbitrary modulus selected after seeing $p$, or for general super-fifth stock. Next test: combine these charts with the dilute raw-difference inventory in every congruence slice, rather than only total raw energy.

## Scalar cut / neighbouring moduli and genuine common-field stencils (OPEN)

At critical height and near-sixth low score growth, a *single* large set of genuine roots now admits simultaneous digital descriptions on arbitrarily many prescribed adjacent taps, for all full Hermite stencils of fixed order. The denominators are $P+B a_i$ with $P$ prime and common subpower $B$, not a prime tuple assumption. Interpolation on physical integers gives the product projection; balanced digits, small translated kernels and fixed quotient colors give exact vector decompositions on one prime field. All true score digits are in each tap-incidence column span, with simultaneous raw and two-score collision bounds. Counting relations alone is insufficient: a synthetic nonlinear graph secretly stores the cubic at the highest raw coefficient. See [proof and rank test](checkpoints/original-adjacent-moduli-and-common-field-stencils.md). This neither disproves the genuine model nor supplies a menu at general super-fifth excess.

## Scalar cut / a forced probe, below the receiving threshold (OPEN)

[Nonzero full-swap supply](checkpoints/original-native-forced-probes-and-directional-spread.md)
on the same native prime and real displacement for every fixed excess.
The degree-five \(S_5\) image gives one common nonzero frequency
and a bounded **source** multiplier with magnitude at least a constant
times the original signed mass divided by \(\sqrt p\).
This part is also present on the complete curve: subtracting the
complete-curve mean annihilates this particular certificate.
A directional fourth moment improves the denominator to \(L m^{3/4}\)
at well-spread small cells with \(m\le p^{2/3}\) owners and subpower
relative signed loss. The required small-cell capture is not general,
and neither scale closes the original bound.
[Checks](https://github.com/Su-long-ai/math/actions/runs/49116134387/job/151086710441)
include two true proper ledgers and 100 separate short cells.

## Scalar cut / native fixed-frequency swap on the full ledger (OPEN)

[A full two-root swap](checkpoints/original-full-swap-native-one-third.md)
now admits signed power cancellation on the original \(p\asymp n\)
matched owners when \(T\ge n^{5+\delta},\ \delta>1/3\).
The nonzero frequency can vary by exact cell, not by owner.
The proof extends the sharp plane incidence argument to translates
of one irreducible nonlinear curve and pays the actual residue-pair
collision square \(\le Ln^4\), with no global raw-lift cap.
[Calibration](https://github.com/Su-long-ai/math/actions/runs/49114055456/job/151080188643)
checks two true ledgers and a separate field-only failure of arbitrary
scaling below half entropy. No nonzero frequency is forced and the
unrestricted scalar theorem is open.

## Scalar cut / triple source intersections on the original cohort (OPEN)

[Three source surfaces](checkpoints/original-triple-source-menus.md): no extra match at \(q\). On typical native \(p\asymp n\) and then typical independent \(q\asymp n^\gamma\), \(0<\gamma\le\delta/16\), a list of \(J\le q^\beta\) tests per actual source covers at most \(L(T/p)q^{-(2-3\beta)/7}\) of the original matched words, any fixed \(\beta<2/3\). These can be actual third parameters, orientations and arbitrary linear corrections. Cubing at a real target exposes a signed-minor nullvector test: characteristic-zero failure at rank three forces a shared complementary raw-sum ratio, priced by a definite norm; nonzero determinant values are averaged over auxiliary primes. [Checks](https://github.com/Su-long-ai/math/actions/runs/49040429734/job/150845281333) include fifth-scale true triples and finite geometric checks separately. This rules out broad menus under an excess; it does not supply one or rule out a surviving central signal.

## Scalar cut / arbitrary owner-normalized secant on the old marked words (OPEN)

Read [the integer transfer](checkpoints/original-smooth-polarization.md) and the [uniform complete Gram, (7)](notes/support-astra63-mixed-polarization-native-cubic.md). On the same underlying \(T\ge n^{5+\delta}\) octets with one native match at \(p\asymp n\), retain the original physical shift. At a typical independent \(q\asymp n^\gamma,\ 0<\gamma\le\delta/16\), **each actual source** chooses a nonzero multiplier, full linear correction and target orientation of \(x\cdot y^{\odot2}\). Every such modulated signed numerator costs \(L(T/p)q^{-1/12}\). Thus one may prescribe an actual third-point equation and rescale it separately on each lift. The proof combines smooth pair supply from 3de983dc with Fourier stationary phase on a smooth true score level, keeping its exceptional zero-multiplier term explicit. Two swap orientations with independent source normalizations also have a joint RMS bound. This gives a nonzero-frequency receiver, not a lower bound at a nonzero frequency; \(H(d)\ge T/L\) alone does not force one. [Actual fixtures and finite Gram check](https://github.com/Su-long-ai/math/actions/runs/49040147882/job/150844342119).

## 2026-12-12 — All fixed excesses: the entire old marked square and two complete secants

[Repeated-curve crossings, weighted inverse sieve and genuine secants](checkpoints/original-marked-crossing-walsh.md). On the **unweighted** original \(p\asymp n\) binary match, any two physical roots of a signed owner, even different from the marked pair, have nearly two dimensions modulo typical independent \(q\asymp n^\gamma,\ 0<\gamma\le\delta/16\), after a power-small mass deletion. This works for every fixed excess \(T\ge n^{5+\delta}\). At the same real \(d\), nonzero \(q\)-frequencies of the swap gap now cancel even after choosing the multiplier from the four actual source roots. Regrouping the very same eight roots in two mixed cuts gives joint additive Fourier bias \(O(L q^{-1/16}T/p)\) on the **four complete coefficients** of two genuine third intersections differing by one target transposition. [Proof of the original one-prefix cut](checkpoints/original-marked-prime-prefix-curves.md); [true-word and tensor calibration](https://github.com/Su-long-ai/math/actions/runs/49038801189/job/150839973473). This is an absolute discrepancy, not a claim of relative uniformity in each tiny cell. It does not force a nonzero test to be large, transfer the frequency from \(q\) to \(p\), or bound the unperturbed winner. Main theorem **open**.

## 2026-12-12 — True owner-adaptive Fourier probes and the two actual pairings

[Projective Fourier estimates](checkpoints/original-owner-projective-fourier.md) on the integer equation: at typical \(p\asymp n\), the actual swap gap and two partial polarizations admit **any** nonzero multiplier after all four true source roots, error \(Lp n^2\sqrt{T/p+n^4}\). On the old binary-score match at the same \(p\), an independent \(q\asymp n^\gamma,\ 0<\gamma<2\delta\), gives signed cancellation for any cellwise bounded Fourier-norm test on actual single-root, binary, or projective readings. [Same-prime extension, §4](https://github.com/Su-long-ai/math/blob/abdddeabe6d4a83a9d3ef7df3cdec7f74e1e7158/notes/support-astra63-true-orientation-difference-product.md) gives the arbitrary four-source swap test even on that native match for \(\delta>1/2\), subject to the explicit regularity restrictions. [Literal checks](https://github.com/Su-long-ai/math/actions/runs/49037606409/job/150836099781).

[Swap-gap decoder](notes/original-true-swap-gap-adaptive-curve-and-double-read.md): two supplied common pairing reads give at most 16 **modular** completions; both reads cost \(p^2\) in the signed transfer. [Same-sign source endpoint](notes/original-positive-single-shore-native-menu-obstruction.md) has \(\gg p\) different first reads at **one fixed four-source** despite both old score and nonzero gap matches. [Regression](https://github.com/Su-long-ai/math/actions/runs/49037606226/job/150836099569). The endpoint is not a positive proportion and has no fixed excess. Neither a source-only supplier for the original high-weight stock nor an upper on the untouched central phase follows. Main bound **open**.

## 2026-12-12 — All nonvertical algebraic curves in the two true shift moments, fourth-scale

New [exact receiver and infinity transfer](checkpoints/original-exact-chord-curves.md). For any integral cubic and actual ordered equality, put \(D_i=Q_i-P_i,\ A_j=\sum D_i^j\). Any prescribed nonvertical bounded-degree curve in \((A_1,A_3)\), even with coefficients of unrestricted height, captures at most \(M^{o(1)}n^4\) words **including repeats**. Two complete chords plus a definite tail, integer divisibility and Bézout under translation; the affine receiver admits a menu chosen after the two actual prefix chords on a specified same-sign tail. The same crossed real \(H(d)/p\) signed lower survives imposing \(p\mid A_3\ne0\), also with both guarded true cycles and unique lifts at all vertices, for typical \(p\asymp n^{1+\sigma}, \sigma<\delta\) under excess. [Branch regression](https://github.com/Su-long-ai/math/actions/runs/49034851394/job/150827142824) checks all sign exceptions, a dense million-word stock and a proper eight-lift mark. This is a different native reading from the binary-score mark. No simultaneous independent marks or small list of nonzero integer quotients has been supplied. **Main node remains open.**

## Two guarded CRT cycles on the same native signed stock — December 12

[All eight physical lifts](checkpoints/original-true-cube-all-vertex-unique-lifts.md), [exact Actions calibration](https://github.com/Su-long-ai/math/actions/runs/49032430711/job/150819342504). From an unrestricted \(T\ge n^{5+\delta}\) at polynomial height, place a short prime \(q\asymp n^{1/2+\eta}\), \(0<\eta<\delta/2\), on every edge of each genuine alternating four-cycle. The two incident marks and the two neighbours determine **each vertex uniquely in the original alphabet**, even on a generic sparse input; raw, injective score, or mixed labels work. The same two cycles match at an *integer* lag \(v\) and a native binary reading \(t\bmod p\). A clipped density fixed before the real shift preserves a positive signed numerator \(\gg H(d)/p\) on \(v\) whenever \(H(d)\ge T/n^{o(1)}\). This is the **crossed** lag, not automatically zero modulo \(p\). Essential ingredients: remove one matching of diagonal edges before the Schatten square, control the two remaining loops at genuine single-chord frequencies, then clip \(r_v/(p c_{v,t})\) at the actual marked cells. For almost every native prime the proper-word pruning costs a power-small share. The eight short labels are not known from the source and \(p\); do not count a partial bijection for one fixed tuple as an early dictionary. Unrestricted fifth upper OPEN.

## 2026-12-12 · Full fifth for regular large-prime rows; primitive short singular extension (OPEN)

For \(K\times K\) raw arrays the [large-prime proof](checkpoints/original-regular-large-prime-pitch-quadratic-detector.md) gives \(M^{o(1)}K^{10}\) for every integral cubic and bounded complex weights, **without** a raw-energy hypothesis, when every nonsingleton pitch has a factor \(p_i\ge K^{25/9-o(1)}\) prime, subpower cofactor and regular own offset. Different primes and reuse are allowed. The proof turns slope hits into a bounded list of true rational curves, then compares their coefficients across several windows of the same actual row. Independently, [primitive normalization](checkpoints/original-primitive-singular-short-pitch.md) keeps the raw-companion inequality when short pitches \(d_iK^3\ll |x|\) have singular offsets on high shells. [Macroblock CI](https://github.com/Su-long-ai/math/actions/runs/49030752750/job/150813887795) and [singular CI](https://github.com/Su-long-ai/math/actions/runs/49030752738/job/150813887734) use the integrated files. Neither hypothesis is forced for general sparse input.

## 2026-12-12 · Pay long tilted fibres with actual raw companions (OPEN)

[Raw-companion inequality](checkpoints/original-raw-companion-fifth.md): for the same regular-offset \(K\times K\) family of unrelated pitches, the **whole** weighted scalar moment is at most \(M^{o(1)}(K^{10}+K^6E_+(X))\). Thus at \(K\asymp\sqrt n\), near-minimal ordinary additive energy \(E_+(X)\le M^{o(1)}n^2\) gives the target \(n^5\) with no height cutoff. Each long nonvertical tilted fibre supplies actual other roots in a short original-pitch window. Minimizing over the four complementary slots and grouping by pitch reuse before descent cancels the reuse cost. [CI](https://github.com/Su-long-ai/math/actions/runs/49029396309/job/150809512561): 7,032 all-slot certificates, composite steps, reused pitches and a true dense control. A general sparse input need not have this cover or energy bound.

## 2026-12-12 · Return the long slopes to common-pitch rows (OPEN)

[Short-slope amplitude](checkpoints/original-short-slope-common-pitch-amplitude.md) improves the regular-offset \(\sqrt n\times\sqrt n\) unrelated-pitch **whole** moment to \(M^{o(1)}n^{16/3}\), and \(M^{o(1)}n^{26/5}\) on \(|x|\gg n^{3/2}\). Long tilted fibres force a complementary root into at most \(M^{o(1)} (H/U)^2\) progressions of length \(H\) sharing the actual pitch of that one test. At each angle and for each chunk use the last large signed mask and the next truncated contraction; Hölder avoids paying for the union of masks. [Branch CI](https://github.com/Su-long-ai/math/actions/runs/49027303907/job/150802759240) tests composites, actual covers and signed nonmonotonicity. Neither arbitrary singular dilations nor arbitrary sparse roots are covered.

## 2026-12-12 · Three actual row moments on a tilted lattice (OPEN)

[Regular-offset strips](checkpoints/original-regular-offset-tilted-moment-strip.md) sharpen the unrelated-pitch square-root family when each row's own \(\gcd(D_i,f'(r_i)(3ar_i+b))\) is subpower. For \(R,K\asymp\sqrt n\) the **full** complex-weight eighth moment is now \(\ll M^\epsilon n^{59/11}\), or \(\ll M^\epsilon n^{21/4}\) above height \(K^3\). No cross-row coprimality is assumed. Proper 2+2 row words decode from their first three signed moments. The least-represented complementary slot forces a real and modular short-slope certificate on all other slots. Large singular dilations are not covered by this improvement. [Branch CI](https://github.com/Su-long-ai/math/actions/runs/49025374898/job/150796553379) tests actual contractions and both lattice ranks.

## 2026-12-12 · Unrelated pitches, singular complementary palettes (OPEN)

[Terminal-palette descent](checkpoints/original-unrelated-pitch-terminal-descent.md) improves the **whole scalar eighth moment**, with arbitrary bounded complex weights, on \(R\) raw progressions of length \(K\) and completely unrelated pitches. For \(RK\ll n\) the price is \(M^\epsilon(n^6/K+n^7/K^3)\); at \(R,K\asymp\sqrt n\) this is \(n^{11/2}\) instead of \(n^{23/4}\), still above the [common-pitch \(n^5\)](checkpoints/original-common-pitch-raw-rows-square-root-eighth.md). Singular classes are removed only from the complementary test, separately for each nonnegative row term after a common angle-wise descent. There is no general supplier of dense rows. [Branch CI](https://github.com/Su-long-ai/math/actions/runs/49022453653/job/150787088118) checks 1,920 actual quadratic congruence partitions and the mixed signed tests.

## 2026-12-12 · One ordinary translation, on the original prime and angle law (OPEN)

[The physical Weyl test](checkpoints/original-ordinary-physical-translation-on-marked-rows.md) gives source-wise absolute cancellation for a **single** translation of a target slot or a binary block on the original matched inventory. For \(T_8\ge n^{5+\delta}\) and \(H(d)\ge T_8/n^{o(1)}\), weights may depend on both full shores and the actual angle, but not the translation index; \(J\ge n^{3/2-\delta+\epsilon}\) terms of any common arithmetic step suffice for a power saving on average. At critical low-fold size, any \(J\ge n^\epsilon\) suffices and even one fixed nonzero shift works for balanced bounded-fold weights in the stated scope. Also \(|2S+f(X+h)|\ge n^{3-o(1)}\) for every nonzero \(|h|=O(M)\) in that model. The large original signal does **not** automatically persist at a translated read. This is not cancellation at the original center.

## 2026-12-12 · Exact mixed combs and genuine joint high digits (OPEN)

[Mixed real/prime-power windows](checkpoints/original-exact-mixed-combs-and-true-high-digit-supply.md) in the critical near-sixth low-fold model now have the sharp exponent \((t-h\beta)_+\) at real width \(M^2 n^t,\ 1\le t\le2\), modulo typical \(p^h,\ p\asymp n^\beta\). One common \(q=n^{o(1)}\) turns all such grids with \(h\beta\ge1\) into exact weighted Fejér identities at every center: no original integer octet or weight needs to be discarded. On a true joint high angle the extra grid is unnecessary for the supply: at \(p\asymp n\) there are \(n^{\lambda-o(1)}\) different terminal digits of shifts modulo \(p^2\), within real aperture \(n^{-6+\lambda+o(1)}\), preserving both high peaks at the same actual displacement, \(0<\lambda\le1\). This is not an identification of the central signal with a shifted one.

## 2026-12-12 · All mixed grids in the critical low-fold model (OPEN)

[Uniform score kernels and actual raw square-lifting](checkpoints/original-critical-all-grids-and-raw-square-lifting.md) use the common-pitch bound in reverse. If \(M=n^{2+o(1)}\) and every fixed score fold has at most \(n^{2+o(1)}\) values, every translated real interval of width \(O(M^2KD)\) in one residue modulo **any** \(D\le n^{O(1)}\) contains at most \(n^{o(1)}\max(n,K)\) fixed-fold signed scores. The same upper bound holds for \(\sum_{0<|j|\le K}m_{Dj}^2\), with \(m_h\) the raw chord multiplicity. In particular **every** \(q\ge n^{1/2+\eta}\) permits genuine raw injection modulo \(q^2\) after deleting at most \(n^{3/2+o(1)}/q\) roots, with deletion depending on \(q\); each \(m_h\le n^{1/2+o(1)}\) for \(h\ne0\). This concerns a necessary near-sixth model, not all fifth-scale excesses.

## 2026-12-12 · Whole scalar fifth scale on common-pitch square-root rows (OPEN in general)

[The supported mixed-rectangle test](checkpoints/original-common-pitch-raw-rows-square-root-eighth.md) proves \(T_8\ll M^\epsilon n^4 R(R+K)\) for a cover by \(R\) arithmetic rows of length \(K\) with a common positive integer step and arbitrary offsets. Thus \(R,K\asymp\sqrt n\) reach **\(n^5\)** without any near-unit, low-growth, or carry assumption. With arbitrary unrelated steps the older exponent \(23/4\) still applies at that capacity. The new argument keeps both physical range and the full Taylor conductor of a second difference against \(|F|^4\). It also gives \(n^4 RK\) up to height losses above the cell-diagonal threshold, a direct one-slot bound on arbitrary original excess, and a score-cell variant using actual raw gap counts. It does **not** supply the required cover for arbitrary sparse roots.

## 2026-12-12 · Three-face test on entire uncolored rows (OPEN)

[An even–odd elimination](checkpoints/original-uncolored-third-face-early-carry-polynomial.md) rules out **all three-cubes** of nonzero steps on every remaining second-digit class for \(12/13<\beta<1\) in the near-sixth low-fold model. No auxiliary coloring is needed. Keep the actual integer third score face divided by \(p^3\) as a possibly nonzero menu entry. At fixed six two-face readings and this one top reading, an even polynomial square minus an odd polynomial has at most 12 possible rows. There is no argument that an arbitrary sparse input must supply a cube in a good row.

## 2026-12-12 · Verified polynomial chart supplies and exclusions (OPEN)

* [Curved true charts](checkpoints/original-curved-chart-power-defect-supplier.md) supply many distinct nonzero multiples at *any* indicated physical modulus, with the first two raw moments actually equal. [Mixed power lifting](checkpoints/original-rotated-modular-digit-mixed-power-supplier.md) excludes every rotated fixed-degree modular digit array \(x_j=\lambda p j+[P(j)]_p\) of degree \(d\ge2\) from a low-doubling score host of exponent \(b<3\) at near-full cardinality. Scalar \(p^{1-o(1)}\)-amplitude sets for these arrays thus have measure \(\le p^{-3+o(1)}\); this is not the full eighth moment.
* On the [genuine second-digit classes](checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md), [higher-degree Boolean exclusion](checkpoints/original-rigid-higher-polynomial-cube-exclusion.md) rules out every fixed-degree \(h\) polynomial image of an entire nonzero-step \(5h\)-cube and most \(3h+2\) term progressions; [true progression charges](checkpoints/original-rigid-repeated-direction-ladder-charges.md) handle shorter repeated directions by a quadratic norm and a six-moment exceptional case. No arbitrary sparse root set has been shown to supply these patterns.

## 2026-12-12 · Four-cube obstruction without the split-prime exception (OPEN)

[Center the true Boolean lift](checkpoints/original-centered-boolean-lifts-no-four-cube.md): parity gives the leading constraints modulo \(p^2\); for \(\beta>8/9\) the opposite-edge resultant vanishes integrally. In the sole remaining split case a second-order test in the constant direction forces a small nonzero rational sum of one sign to vanish modulo \(p^2\). Thus every good monochromatic row in this range has **no four-cube of nonzero steps**, not just primes nonsplit for 2. [Regression](experiments/original_centered_four_cube.py) deliberately includes split fixtures that pass *all* leading tests. This remains a critical near-sixth obstruction, not a supplier on arbitrary sparse inputs.

## 2026-12-12 · Two exact lifts and forbidden cubes at a typical prime (OPEN)

* **[Second-digit rigidity](checkpoints/original-rigid-second-digit-lifts-and-cube-exclusion.md).** In the critical near-sixth low-fold model, for almost every \(p\asymp n^\beta,\ \beta>4/5\), discard a power-small set of roots and use a subpower coloring. In each remaining single-color class \(x=r+pt\), bounded lists tied on \(\sum t\bmod p\) and even just close on \(\sum t^2\bmod p\) agree **in the integers** on both \(\sum t\) and \(\sum f(x)\). The second digit \(t\bmod p\) therefore contains no five-dimensional additive cube with nonzero steps; for \(\beta>12/13\) and 2 nonsquare it contains no four-cube either, via a small integer resultant. Every subset has a power-expanding difference set. An independent six-moment test gives (4) on actual arithmetic progressions.
* **Limit.** This is not a supply of cubes in sparse rows. The hypothesis is forced by a hypothetical near-sixth sequence at critical height, not by an arbitrary fixed excess over the fifth scale. [Exact regression](experiments/original_digit_lifts.py) includes nonvanishing true third-digit defects before coloring, all Boolean coefficient tests and a fifth-scale dilation control.

## 2026-12-12 · One native true return and genuine vertical fibres (OPEN)

* **[Native secant](checkpoints/original-native-single-return-corner-codegree.md).** At inert native primes, two Laurent coefficients at the rational corner and the Frobenius restrictions at the other corners bound common-curve partners for one true return. At a single old prime the actual marked cover by \(J\) choices per source is \(\ll LJ(n^4+B n^2\sqrt{W_p})\). Even one prescribed return is therefore usable throughout the fixed-slack marked window, including \(p\asymp n\), without unique lifting. This prices a supplied menu, **not** a proof of supply.
* **[Exact vertical occupancy](checkpoints/original-vertical-convex-occupancy-projected-cubic-spectrum.md).** The short-kernel bound needs only the exact vertical slice in a convex chart carrying all three moments. This projects the fixed near-unit bound to the leading coefficient even after optimizing the two lower phases independently at every leading frequency.
* **[Logarithmic true fibres](notes/original-logarithmic-fold-vertical-cubic-expansion.md).** A genuine positive row with the first two sums fixed admits \(n^{3-\epsilon}\) cubic outputs at logarithmic order. The conditional collision extension accepts nonidentical laws, varying integral leading coefficients and finitely many quadratic rows. This is not the missing fixed-order statement.
* Branch [regression](https://github.com/Su-long-ai/math/actions/runs/49006971121/job/150736757796) checked the true \(p=47\) return \(-6/7\), curve tags over inert fields, a non-surjective vertical section, weighted genuine rows, and the fifth-scale interval floor. These are finite checks. The unrestricted \(T_8\ll M^\epsilon n^5\) is not proved.

# A nearly optimal projection at **almost every prime**, for each fixed power

**PROVED; unrestricted n⁵ remains OPEN.** [Physical extrapolation](checkpoints/original-typical-prime-powers-by-physical-extrapolation.md) upgrades the single composite modulus below to almost every integer and almost every prime in a prescribed dyad. For |Y|=N^(b+o), doubling N^o and polynomial height, |Y mod p^h|≥N^(min(b,hβ)−o) for almost all p≈N^β and every fixed positive integer h. A polynomial of true representatives that agrees on a constant stencil q+ws forces a repeated rational root at −q/w; the density transfer for primes uses an unconditional Green–Tao majorant and relative Szemerédi, not fixed-centre prime tuples. For a near-six low-fold core this gives a common subpower kernel in each fixed signed score fold at p² for almost all original p≈n, and at p³ for almost all p≈n^(2/3), not a pointwise lifting uniqueness claim. [Finite CI](https://github.com/Su-long-ai/math/actions/runs/49005023713/job/150730461214) checked 3×1,296 representative words including large steps, negative steps, gcd 3 and 7; an isolated prime collapse; short-stencil failure; and true fifth-scale inputs. The arbitrary-amplitude and early-label supply questions are not closed.

# One affordable power modulus; full sublog rank; **fixed** near-unit spectral width

**Unrestricted n⁵ target still OPEN.** [Entropy interpolation](checkpoints/original-entropy-interpolation-cheap-power-moduli.md): for any polynomial-height integer Y with doubling N^o and each fixed β>0, h≥1 integral, some physical d=N^(β+o)≤N^β gives |Y mod d^h| ≥ min(|Y|,N^(hβ))N^(−o). A common d works for any fixed finite list at the same β. Unlike a digit-code hypothesis, this permits completely dependent high digits. The proof folds almost-polarized bits and interpolates remainder polynomials over independent **whole** inputs; no unique lifting is assumed. [Applications](checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md): together with the one-modulus Hermite bound, n≤B^(1/3)M^o for **every** convex score chart of rank o(log M) and B distinct readings. Thus for each ε>0 there is a **constant** u>0 such that the actual frequencies |F|≥(1−u)n contribute ≪ M^ε n⁵. A low-fold near-six obstruction now forces every bounded-order equal-first-two-moments cube-difference inventory on a large true residue class to be subpower. Proving such inventories must grow on arbitrary polynomial-height sets would be a next step, not an inference here. [Finite CI](https://github.com/Su-long-ai/math/actions/runs/49001847883/job/150720213023) checked 350 minors, 32,768 correlated-digit samples, nontrivial carries and actual pure and nonpure cubic eighth moments.

# One true secant parameter, or one parallel direction after four roots

**Unrestricted n⁵ problem OPEN.** [Single secant graph](checkpoints/original-single-secant-source-weighted-surfaces.md): at each exact level, two nonproportional actual sources have O(n) common targets on their source-weighted raw quadrics, even with arbitrary affine lower terms. A menu of J genuine projective return parameters before the target thus captures ≤ M^o J n^(5/2)√T₈ octets, plus O(√(JΔ)T₈) on a varying modulus bank, Δ the worst divisibility probability of a nonzero bounded-height determinant. [Parallel sections](checkpoints/original-parallel-sections-and-a-fifth-scale-receiver.md): for a fixed pair reading (including two scores), choose a direction after the four true source roots and choose the intercept **after a fifth real root**. Capture ≤ M^o(Jn⁵ + √(JnT₆T₈)) + O(J^(3/4)Δ^(1/4)T₈). This upgrades the previous 17/3 implication to **5** for subpower share on any polynomial-size balanced bank, without unique residue lifting or a common passing subset. [Regression](https://github.com/Su-long-ai/math/actions/runs/48998416453/job/150709051344): four infinity patterns, 28 finite and 19 infinite genuine returns, actual varying congruence masks, and pure cube T₈([32]) = 48,512,168. The required unmarked T₈/n^o average share is not supplied by a T₈/p marked ledger at each p. The best unrestricted bound here remains the single-log-log saving below.

# Exact rows after four real roots; multiscale arc tests on the original octets

**Main n⁵ target OPEN.** [Four-source adaptive receiver](checkpoints/original-four-source-adaptive-linear-row.md): given the ordered source roots, any additional affine congruence on the four target **scores** with nonconstant coefficients mod a power of p costs ≤ M^o n⁶(√ρ + (ρ T₈/n⁶)^(1/4)), where ρ is the largest single-score class fraction mod p. All-distinct coefficients are included. If a subpower menu captures T₈/n^o on average at p ≍ n (polynomial M), then T₈ ≤ n^(17/3+o(1)); the supply is missing. [Multiscale determinant](checkpoints/original-multiscale-rational-arc-sieve-on-true-octets.md): on one of a finite list of new small prime dyads, all but boundedly many primes exclude fixed positive concentration of any nontrivial linear score row on any p^(−β) arc of the **original** stock when T₈ ≥ n⁵. The true low-fold core gets power anti-concentration even after up to three anchors. These tests do not convert nonlinear secant readings to affine rows or exclude a lone central signed winner. [Branch checks](https://github.com/Su-long-ai/math/actions/runs/48995934405/job/150701002893): 751 nonzero integer minors, three true octet fixtures with changing directions including nonpure cubics. The best **unrestricted** upper here remains the next entry.

# Improved unrestricted scalar estimate: one log-log denominator, not two

**Main n⁵ problem OPEN.** For every fixed integral cubic and arbitrary A, with L = log(3M), [the short-Bohr-rank argument](checkpoints/original-short-bohr-rank-and-single-log-eighth-saving.md) gives **T₈ ≪_f n⁶ L² exp(−c_f log(3n)/log L)**. Thus at M ≍ n² it saves exp(c log n/log log n) over the sixth power, stronger than the older exp(c log n/(log log n)²), but **not a fixed power**. A self-contained variant of [Raghavan’s §§3–4](https://arxiv.org/pdf/2512.11217v2) packs a polynomial stretch of no-wrap sums in the same small Bohr set and separates its rank O(log(3K)) from the exp(O(log(3K) log log(3K))) covering cost. Consequently |X| ≤ |B|^(1/3) exp(O_f(log(3K) log L)) whenever the actual scores f(X) lie in a translate of an integer K-doubling B. This feeds the existing true T₃₂/T₈ inverse argument, with all moments normalized. [Entropy fibres, rank 1–4 packing, image and actual integer regressions](https://github.com/Su-long-ai/math/actions/runs/48990282734/job/150682991576). Next global test: rule out a single n^(1−o(1))-root X with every fixed sumset |k f(X)| ≤ n^(2+o(1)) at M ≍ n². This would give the intermediate fixed-power saving, not yet n⁵.

# One-modulus occupancy at entropy cost; global eighth bound below

**Main n⁵ problem OPEN.** [Hermite sampling and a hash in one extra coordinate](checkpoints/original-cubic-occupancy-hermite-physical-kernel.md) prove the following test on the actual unexpanded chart. If D_d counts its distinct readings divisible by d³ (including zero), the number of genuine roots is at most d D_d exp(O((r+1) log(2+log(3M/d)/(r+1)))). Thus for every r=o(log M) a single modulus with d D_d ≤ M^{o(1)} B^{1/3} suffices; no small-kernel hypothesis, coprimality or literal missing multiple is required. [Gaussian, hash and exact determinant tests](https://github.com/Su-long-ai/math/actions/runs/48987496390/job/150674242587). **Do not infer the modulus is supplied in this full rank range.** The preceding unconditional scalar bound is unchanged.

# A global saving on the original scalar eighth moment, no extra hypothesis on A

**Exponent five remains OPEN.** The [cubic-image broadcast and moment-ratio proof](checkpoints/original-cubic-image-fourth-and-global-eighth-saving.md) gives T₈ ≪_f n⁶ (log(3M))² exp(−c_f log(3n)/(log(3 log(3M)) log(3 log(3n)))). Thus for n ≥ M^η, η fixed positive, it saves **every fixed logarithmic power** over n⁶, but not a fixed power of n. The bound holds for every integral cubic and arbitrary input; no near-full angle supply is assumed. First adapt [Lewko's square-frequency broadcast](https://arxiv.org/pdf/2612.14190v1) to general cubic images (including critical values) to get T₄ ≪_f n² log²(3M). Then work with the exact ratio of the normalized 32nd and eighth moments: polynomial BSG on a true integer layer, pinning seven real roots, [Raghavan's convex covering](https://arxiv.org/pdf/2512.11217v2), and the sharp near-logarithmic address-lattice estimate force that ratio down. [Actual arithmetic and Fourier checks](https://github.com/Su-long-ai/math/actions/runs/48984795040/job/150665674819) include the four Frobenius types, 40 double roots, arbitrary complex weights, exact 32nd moments and true seven-slot pins. The remaining gap is still polynomial: T₈ ≍ n^{5+δ}, 0<δ<1 fixed, is not excluded.

# Extend sharp cubic occupancy to near-logarithmic rank by a direct dual lattice

**Main scalar eighth moment OPEN.** [Direct address-dual proof](checkpoints/original-physical-dual-sieve-near-log-rank.md): a translate of an arbitrary convex lattice progression of rank r and B **distinct** integer readings can contain scores of at most B^{1/3} exp(O_f((r+1) log log(3M))) actual roots of any fixed integral cubic. A decreasing-radius sieve first excludes nonzero multiples of one d³, respecting any short kernel. Projecting off short lattice vectors and lifting the resulting characters on a single raw residue class gives integer labels within 1/32 of quadratics that recover the cubic exactly. No estimate for the raw-relation coefficients at growing rank is needed. This now pays the original n⁵ target, up to M^ε, whenever the input has a high band |F| ≥ c n of measure μ with μn⁸ ≥ c′T and log(3/(cc′)) = o(log M/(log log M)²); it also pays the earlier genuine spectral progression receiver up to r log(2+r)=o(log M). Neither condition has been supplied at every intermediate amplitude. [Cyclic Taylor, two-hit, Gaussian and inherited checks](https://github.com/Su-long-ai/math/actions/runs/48983713801/job/150662246995).

# Sharp cube-root occupancy at all fixed ranks; the solid high band is settled

**Unrestricted eighth moment still OPEN.** Read [short raw relations and the missing composite modulus](checkpoints/original-sharp-cubic-occupancy-every-fixed-rank.md). An arbitrary fixed-rank progression of W distinct scores contains at most M^{o(1)} W^{1/3} actual integer roots of any fixed integral cubic, with no height or stride hypothesis on the progression itself. The proof uses polynomially short second-order cancellations on a fixed number of roots for every modulus d, then builds a composite d for which its cube divides no nonzero reading in a small convex progression. It closes the entire [solid high-band supply](checkpoints/original-solid-high-band-constant-rank-and-true-anchors.md) and every efficiently supplied bounded-rank real spectral progression at any amplitude, **including** the previously isolated jump. [Actual cubic, projection-dual, sieve and Bohr checks](https://github.com/Su-long-ai/math/actions/runs/48982688243/job/150659007209).

Next distinguish three questions: quantify the proof's rank as losses grow; derive or replace a true compact supply at an intermediate dominant amplitude; handle dispersed original stock without treating a typical marked prime as the specially built composite. A fixed proportion of the maximum and a fixed fraction of the eighth mass are sufficient, not guaranteed. On the native route the source-only forecast and isolated signed center remain open.

# New frontier: true cubic occupancy, independent short Taylor readings and the isolated jump

**Main node OPEN.** Read the [two actual orientations, 36 residue targets](checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md) first on the marked-prime route. Supplied readings decode; a source-only subpower menu under fixed excess is still missing. Neither a single large signed center nor the cancellation of all its coded neighbors supplies that menu.

For an independent real-frequency route, [greedy integer columns](checkpoints/original-greedy-cubic-labels-and-true-spectrum-jumps.md) bound each physical window by O(1) *even on dependent Taylor tables* whenever the integer labels near quadratics recover the cubic coordinate. This gives the fifth scale conditional on an actual near-efficient spectral progression cover with a suitable continued-fraction denominator. Otherwise a large adjacent-denominator jump is necessary on that cover. For a general rank-two score box there is only one early primitive short direction in the separated regime. Test whether the remaining direction, including the large-jump case, can actually support n^{1-o(1)} inputs below cubic volume. [Physical rows](checkpoints/original-sharp-physical-row-cubic-occupancy.md) already pay the balanced real-width case. Do not identify physical width with the count along a dilated second stride. [Greedy Actions](https://github.com/Su-long-ai/math/actions/runs/48980454497/job/150651838033), [physical rows Actions](https://github.com/Su-long-ai/math/actions/runs/48979040054/job/150647181674).

# New frontier: the actual signed winner survives a polynomial raw code but is isolated on real coded lifts

[Original early raw-anchor code, deterministic owner-reading bound and precise scope](https://github.com/Su-long-ai/math/blob/2801fd5539d7318f781686e4e4725ec8e0ae6546/checkpoints/original-early-raw-anchor-code-on-native-crossed-signals.md). Every source may choose its own word, and the existing signed signal survives that choice on the true ledger. Real shifts by coded raw score differences kill the one-slot signal while leaving the old two-slot phase unchanged. The central shift can still be the unique winner. To close, find a low-cost prediction of a forbidden word or a true code-lift relation for two *supplied* central shifts, or give an independent absolute weighted count; positivity/the mere existence of the code is not this relation. Physical checks: [pure/nonpure Actions PASS](https://github.com/Su-long-ai/math/actions/runs/48890671489/job/150356055712).

# New discriminator: bound a *crossed* or single original raw chord on the very same generic native ledger

[Positive whole-shore Gram transfer and exact extremal expansion](https://github.com/Su-long-ai/math/blob/7b925eb69af3a4897f1d367fe9afa92f384f816f/checkpoints/original-extremal-shore-expansion-and-physical-deficit.md): every already supplied H(d)≥T/n^{o(1)} gives the same signal at its natural divided scale on the single and crossed original root lags while keeping the original binary p-mark, properness and transverse third exit. For a vector of four shifts use the true common-anchor integral, not an independence assumption. The original marked lag need not be the tested one. A useful upper now would address the actual vector projected law at these same d,p, not merely show it is bounded away from 1. The separate ratio-extremal raw-to-H deficit gives the W=m⁸/T near-unit capacity, but that alone does not price positive winners.

# Current gap: an additive upper is now proved on the shallow bank

[Real-correlation spectral deficit on the original prime bank](https://github.com/Su-long-ai/math/blob/d1a307858c237ed495c1e2df67d14f4fd7cb8771/checkpoints/original-real-correlation-spectral-gap-on-same-native-prime-bank.md): at ordinary good p below T/n⁴ there is no near-unit nonprincipal H shift, for any sparse A. Do not keep searching for a merely multiplicative surrogate. What would actually close this route is a near-unit *supply at these same denominators*, or an upper on the deeper unit p³/pq shifts that consumes the true amplitude already supplied. H≥T/n^{o(1)} is not H≈T. The original one-match transversal pair ledger evades any small adaptive per-level additive menu; do not apply this as a law on double-marked p|c,k pairs.

# Latest: actual prime-word mixing, not a hypothetical transfer from fresh primes

[The same prime, same fixed integer level and same proper binary-cell crossings now admit every growing cubic-residue word](https://github.com/Su-long-ai/math/blob/61de32a164538cbe5f3609d78174bdd60047f9e6/checkpoints/original-native-kummer-word-mixing-on-deep-pure-levels.md). A constant unthinned nonprincipal character gap over reciprocal prime weight follows without relocating the prime, but the probes are multiplicative functions of the original binary score. Next determine whether the original *additive* deficit or a genuine upper on heavy two-binary representations follows, without replacing these actual weights by a rare postselection. The individual private-prime clique exists even on a padded true fifth-scale endpoint.

# Actual new frontier: many true vertices, one distinct crossing prime on every edge

[Private-prime clique theorem and exact scope](https://github.com/Su-long-ai/math/blob/620cdf2ed3d3e3a689eac4389278ce7ae6de2d83/checkpoints/original-logarithmic-private-prime-secant-cliques.md). Continue from the same exact level with actual representations β and c−β, not merely the divisibility of β_i−β_j: arbitrary integer labels already realize the numerical prime clique. Determine whether a positive portion of the incident prime choices can be named economically from the first physical anchors or whether same-bank third-point crossings couple across a star. The global unrestricted eighth moment remains open.

# Main unsolved discriminator: the same prime, these actual octets, after a real cell crossing

[Unconditional generic native single match at super-fifth excess](https://github.com/Su-long-ai/math/blob/3aa12b2368448e8ac4d7f930f3e6a9335b201269/checkpoints/original-generic-native-single-match-transverse-secants.md) works for both pure and nonpure cubics, including sublinear primes with true repeated residue lifts. Do not substitute the double-native p|c supply; here p∤c. On E_t×E_s the next question is whether the actual third point leaves this matched binary-score cell, and if so how much independent crossing data the same opposite owners support. Also use [the same two physical heads across many deep distinct levels](https://github.com/Su-long-ai/math/blob/c90b87680c2d9012c04248566b79c45aca299479/notes/support-fifth-scale-colorful-and-cross-level-private-paths.md) only with compatible weights. A pure fifth-scale endpoint has [full S6 at all cuts, relatively density one in the hard box](https://github.com/Su-long-ai/math/blob/526a24f4ad4cd149f11c4aff34d0bd0a0195c9ab/notes/support-original-pure-all-recut-full-s6-endpoint.md); generic splitting complexity by itself does not imply excess or a saving.

# New original cut: unrestricted ramification in a cyclic three-pair field

[All cyclic three-pair pure secants are now paid on the genuine octets](https://github.com/Su-long-ai/math/blob/f9d9a4b8667cf3ad9369f9488e8c3aa83219b662/checkpoints/original-all-cyclic-three-pair-secants.md). Do not restart the early-field or large-radical-only analysis. The proof first constrains all actual late ramification after one additional opposing letter, then uses a finite three-conjugate contact set, not just a curve. Next prefer a genuinely excess-driven upper on arbitrary original bins or high-degree stock. Any further block descent has to account for noncyclic transposition inertia and moving-field arithmetic; do not apply the cyclic proof to them. Nonpure cubics remain separate.

# Main discriminator: the actual transitive sextic

Read [the global all-reducible-secant receiver](https://github.com/Su-long-ai/math/blob/2bc5850284e904067a336aa1051a04e9f2ed5c70/checkpoints/original-all-reducible-pure-secant-direction-schemes.md), then [the ramified sixth-degree endpoint](https://github.com/Su-long-ai/math/blob/9f87ab218e2f43beee8669c892a7bf90e9e12e0a/checkpoints/original-cubic-ramification-for-native-residual-directions.md). For a hypothesized pure-cube fixed-power excess, all finitely many balanced recuts can be required to leave a single degree-six orbit at the true secant third point; at the target scale actual inputs do exactly that, so a pointwise descent claim is false. Reuse [the native smooth-bin m^(3/2) pole price](https://github.com/Su-long-ai/math/blob/a57faadf5fc32175a3f8e663fe1f2ed0ce223c29/notes/support-native-binary-bin-vieta-pole-graph.md) only on the matching original W cells. Next: combine those same native cells with necessary Frobenius/ramification conditions or count dispersed pairs without positing any subdegree. The nonpure case does not inherit the isotrivial Albanese rank bound. Preserve this distinction.

# Current original two-endpoint boundary

[All common pure-cube rational plane conics cost the target at arbitrary height](https://github.com/Su-long-ai/math/blob/864575c7ea6ae8fc305948a1a29496ed0e857674/checkpoints/original-all-pure-cube-common-conics-at-arbitrary-height.md). Do not repeat the existing fixed-level rational Fano count or confuse it with a global proof. The new part is allowing arbitrary common conics after both genuine endpoints and a real nonintegral third intersection, plus certain movable extension fields. A true fifth-scale population avoids these receivers simultaneously. Continue by testing the conjugate six-line residual stock or by pricing same-native original weighted pairs when their directions do not descend to the bounded early fields. No assumption of universal rational descent.

# Latest: separate global excess from tested fifth-scale secants

Read [the actual fifth-scale nonline/denominator/owner-menu construction](https://github.com/Su-long-ai/math/blob/8bd1e78fd42f4a5a2860760081437d2892b1da4d/checkpoints/original-fifth-scale-octets-escape-all-owner-secants.md) and the [two true coordinate receiver at every Vieta ratio](https://github.com/Su-long-ai/math/blob/dff31649c1368fd39c6984ec71e69d76ef083989/notes/support-native-four-root-secant-third-two-integer-reads.md). Both are about original scalar integer octets, in opposite directions. A fixed-power excess must pay its unrestricted complement; simply requiring the original secant to meet an existing alphabet, or taking a few parameters after seeing the full owner, is not justified. Even true diffuse fifth-scale mass avoids all such owner menus at once. New discriminator: count the residual in terms of **joint** (not individual) arithmetic complexity of the actual opposite owners, or force a quantitative excess-only link with the same true mid-amplitude bank. Do not identify real compactness or p-adic rational accessibility with integral return.

# Read first: original-integer return is the discriminator

The [four-head dispersed single-coordinate theorem](https://github.com/Su-long-ai/math/blob/bc220ba8414631225d5825650e80b24e8af091cc/checkpoints/original-reflection-one-physical-slot-fresh-denominator.md) rules out small raw return even without asking for an entire new companion quartet: one nontrivially reflected raw coordinate on the same original vertex suffices. The [whole-c finite-field mixing theorem](https://github.com/Su-long-ai/math/blob/76ee45e7c6ce5f6b22ed060e56f7bf2681e43377/checkpoints/original-reflected-conic-mixing-on-the-whole-fixed-cubic-gap.md) and its [independent four-conic reduction and CI](https://github.com/Su-long-ai/math/blob/4316041686156d02828da4943808cab3c381eeb2/notes/support-four-conics-reflected-cubic-threefold.md) are strictly **rational**, so do not promote them to extra original integer witnesses or a theorem about arbitrary sparse A. Also see the [untouched true same-lag fourth-moment source](https://github.com/Su-long-ai/math/blob/13dc3de1b2cc93f0c20bde7f75fcd86b5fe83039/notes/support-original-same-lag-mixed-fourth-gram.md). Productive next checks count integer secants or real three-point incidences directly, or force a smaller excess source to carry its own controllable amplitude; simply improving the number of finite-field moves will not price the original global remainder.

# New full-size endpoint and next discriminator

Use [the original all-cuts fifth-scale endpoint, especially §3](https://github.com/Su-long-ai/math/blob/beb2515963569e5346339e8eaa38dc09ea995a62/checkpoints/original-fifth-scale-all-recuts-disparate-quadratic-fields.md). Do not spend cycles trying to force mutual quadratic-field overlap, a small cross-ratio product, or even appreciable shared factors on positive fifth-scale mass by changing cut: the same genuine integer records defeat all these at once. Focus on a **quantitative excess versus endpoint** distinction or count the full remaining dispersed stock directly. Two other verified inputs: [early real/old-prime agreement with measurable new binary coefficient](https://github.com/Su-long-ai/math/blob/b8062d3e3f5dcd6898e9f7edc28c423a39ef1e73/checkpoints/original-native-and-real-conservative-chord-deformation.md), and [shared rational hosts cost only n⁴ when old roots are individually recovered](https://github.com/Su-long-ai/math/blob/7a3d0e5b4953080a979f579632d0ac049e7e8d6a/checkpoints/original-absolute-price-for-any-common-rational-fixed-chord-host.md). For the genuine p-residue matching, distinguish [an actual lossless two-dimensional read versus a one-coordinate projection which forfeits a full p](https://github.com/Su-long-ai/math/blob/90a1734e8cbdb98872401afd0fa78ba0c236cfe9/notes/support-original-native-hensel-digit-freedom-and-center-upper.md). None closes the unrestricted upper.

# Current genuine remaining stock

Read the [common rational host impossibility](https://github.com/Su-long-ai/math/blob/755aa6f5657bd9b53ff6a1cbe115ee59a272025d/checkpoints/original-absolute-price-for-any-common-rational-fixed-chord-host.md), [weighted untransformed cross-field count](https://github.com/Su-long-ai/math/blob/90759b32991e81680d6b552661e6c4f838268550/notes/support-global-quadratic-gap-field-overlap.md), and [actual binary readout of the p-adically and really stable conservative edges](https://github.com/Su-long-ai/math/blob/f6d98a3bdf37f5a06f60059a8b80a15f905ce101/checkpoints/original-native-and-real-conservative-chord-deformation.md). The hard stock can have disparate fields at all selected cuts, no nontrivial fixed-gap companion on a shared small rational host, and a small recomputed denominator at each new edge even if the original multiplicity was large. Next discriminate the true binary numerator sum on the *same* weighted native rows, not generic residues; on the original integer side, seek an endpoint price for the complementary dispersed field pairs or a relation with controlled bidirectional degrees at a forced recut. A CI witness is not a theorem.

# Latest original raw-gap budget

[Use the independently specialized Lai–Wu v2 estimate](https://github.com/Su-long-ai/math/blob/c7797c6bf9a43aa39f5c95e97d3150c83da9bbf1/checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md), including the m=1/2 hypotheses rather than treating the planar theorem as a one-dimensional restriction. The true global partner-adaptive h/denominator menu reaches n^(δ+1/10−ε) at critical height; diffuse h remains, as does the extra old-p 1/P gap if already conditioning both rows. For canonical rational gluing, one new raw label at one c decodes an entire vertex: no O(n)-sized alphabet can contain a large fraction of the Q≫n true companions regardless of its lcm. Probe original balanced-cut off-diagonal data, or a genuinely different integral motion (the nonpure indefinite-norm/Pell line is under separate audit). Do not restart fixed-alphabet generic translated reads as if they conserved equality.

# Current discriminator: shared arithmetic realization, not a lack of exact individual edges

[New canonical companion and forced denominator dispersion](https://github.com/Su-long-ai/math/blob/f4432434ccaf658380569bd78e4ccfdd7c5bf1d3/checkpoints/original-conservative-rational-companion-stars-and-pure-integer-projective-readings.md): moving just the true columns gives real exact equalities and genuine same-fresh-prime conservative readings; in the pure case clearing a fixed record's denominators gives true polynomial-height integer edges with stable old phase and actual multiplicities. But a single polynomial-size scalar cannot clear more than Ln columns of a deep star, even after selecting its gap and old row. Do not reattempt the global lcm. Next inspect the off-diagonal denominator-pair account and its raw gcd structure, or a different shared integral realization rather than individual rescalings. The previous one-alphabet approach remains complementary: it shares integer heights and old weights but typically breaks the equality.

# Current joint reservoir and the remaining equality problem

[The bank-wide receiver](https://github.com/Su-long-ai/math/blob/581e2baee02856691e40eddd1f197b951472dcdd/checkpoints/original-common-physical-reservoir-stable-old-scores-and-conservation-price.md) uses **one** sparse unweighted B, not separate shifted copies per old p. Its own eighth moment is diagonal scale by scalar full-interval Hua and random sampling; this stabilizes the original real Fourier coefficients and multiplicities even off near-full on typical original prime/weighted-head configurations. A real preserved mixed octet would determine its old prime up to divisors and pay the mixed moment, so almost all replaced edges instead *break* the old integer equality. [Focused cross-p finite witness](https://github.com/Su-long-ai/math/actions/runs/48861608094/job/150253707350). Next: seek an unconditional transversal counting bound for the *intact original* stock, possibly via a fixed simple mixed shadow repeated across several old primes, or prove real conservation for a genuinely different physical operation; do not try to deduce it from same-p freshness, near-Haar, or an unchanged old weight.

# Current discriminator: genuine conservation rather than phase selection

[All-amplitude phase receivers](https://github.com/Su-long-ai/math/blob/45da1997b64e7466c6db02db7747fad01d32c033/checkpoints/original-all-amplitude-multiangle-native-sector-and-signed-transpose.md) now work on actual selected records for every fixed excess, even at prescribed old angles and with fifteen independently named bins. Do not restart the earlier δ>2/3 filtered-receiver obstacle. The genuinely signed, unfiltered transposed Gram instead reaches δ>3/5 on the column lag. Independent [true negative cell/positive subset contrast](https://github.com/Su-long-ai/math/actions/runs/48860515183/job/150249860788) and [translation-only conic and sparse-mark regression](https://github.com/Su-long-ai/math/actions/runs/48859458236/job/150246089645) pass. The next step is actual accounting across old primes and conserved cubic equalities. The first new test is a **single sparse physical reservoir**, independent of the old prime, with representatives chosen within old true residue classes; compare original weighted scores with their genuinely recomputed values, not merely near-uniform new quartet labels. Check the strong-excess weight-stability subsection in 1e456080; a near-full small enlargement alone is not an arbitrary-input proof.

# Critical actual-quartet receiver

[Latest proof](https://github.com/Su-long-ai/math/blob/a647ab204e048c414b8e28401f6b85bc53a1bcb7/checkpoints/original-five-reading-genuine-translated-quartet-receiver.md): at critical height, four measured values now really are quartet sums of the original fixed cubic, on one unweighted alphabet with only (o(n)) added roots in the near-full branch. The old positive gauge still has the original high real angle. What remains is **not** to realize arbitrary numerical readouts as quartet scores: that is now possible on this small enlargement. The new quartets are not guaranteed to retain the original equality or the freshly recomputed normalized multiplicities. Seek a native conservation/pricing rule that tolerates those translates or prove true return of useful translates to the original population. Do not replace that step by green regression or generic uniformity.

# Current fresh-prime tree decoder

[Use the five-coordinate decoder](https://github.com/Su-long-ai/math/blob/9784e6204be61de69803c318dae9a28ef67cc92c/checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md#5-the-old-residue-tree-decodes-the-whole-physical-row-at-the-same-fresh-prime), not an unproved same-q product-divisor bound. Three consecutive old row menus have ≤n entries each; after fixing the head, a single superlinear fresh prime can reconstruct the original integers on almost all positive mass. Four fixed integer interpolants are almost joint Haar over typical fresh primes while preserving all old p congruences. They are not necessarily the actual endpoints (h=0 or 1). The discriminating move now is to force a comparably broad family of interpolants to be physically payable, or control the complementary dispersed actual columns without treating an extrapolate as a new cubic root.

# The native transfer and its next discriminator

[Current signed native transfer](https://github.com/Su-long-ai/math/blob/d66b2641119f913018925316419bcfc905a04405/checkpoints/original-early-colorful-native-signed-sixteen-root-rectangles.md): the earlier sqrt(n)-bin full-excess supply does not by itself survive old prime tags. Redoing all row/column codegrees actually retains one old prime and its original high angle with fifteen independently selectable smaller bins in the stated regimes. Moreover a single fresh superlinear prime sees a power-small fraction on every late algebraic surface of three physical binary score coordinates, even after those reads. Next seek a genuinely necessary surface with positive conditional weight, or a new prime-averaged price for its fully dispersed complement; coverage itself is not a contradiction. Do not switch to three independent fresh primes or silently move the gauge to a different angle.

# New early repair dictionaries on arbitrary original excess

[Precise theorem and proof](https://github.com/Su-long-ai/math/blob/14467fd32c2b5d99fa602b77b18b8eff04496a37/checkpoints/original-early-colorful-true-root-repair-dictionaries.md): all dominant angles and all good true raw heads can be read through the same family of √n disjoint, diagonal-scale, physical dictionaries, with seven independently selectable free-slot bin names. Read the final limitation before translating to a native-prime test: the repair abundance respects a preselected heavy mask, not an extra late condition on the seven completions. A useful next discriminator is to exploit the distinct early binary score menus of size O(n) (one fixed per pair of bins), or to prove the existing signed 16-root weighting survives the stronger bank-specific conditional pruning. The unrestricted scalar (n^5) bound is open.

# Current exact upper, true conditional rank, and the unresolved bridge

For arbitrary input the new [two-anchor geometric and all-moduli receiver](checkpoints/original-two-anchor-adaptive-separable-cubic-readings.md) prices almost all late modular hyperplanes on the true six-word stock and forces a full-rank 110-root configuration if an excess exists. The [two-prime positive native source](https://github.com/Su-long-ai/math/blob/75d11de716aee7b5a249ed5caf6768d716e6563d/notes/support-fixed-gap-dispersion-and-native-private-phase.md#6-all-amplitude-independent-ordinary-prime-axes-with-both-literal-phases-positive) is on 16 distinct roots; it constrains row and column *differences*, not a positive fraction of single original words on one late hyperplane. Do not claim that these statements contradict each other. Next test whether the actual same-prime spectral bias creates a dense *single-word* low-dimensional residue set after two early entries, or find a phase-weighted upper with the baseline explicitly removed. The [sharp all-height result for generic raw pitches](checkpoints/original-generic-raw-addresses-uniform-cubic-eighth-at-diagonal-scale.md) is a complete original-moment result for that ensemble, not a law for an adaptively extracted host.

# Current arbitrary-input frontier: actual private rectangles

An original excess $T\ge n^{5+\delta}$ and a retained proper, high-score mask of true mass $U\ge T/M^{o(1)}$ now supply at least $T^3/(M^{o(1)}n^8)$ true four-edge rectangles at one paired gap per rectangle. They have **16 distinct raw roots** and four distinct original quartet scores; all four edges retain the same requested mask. This is a new automatic source, not an assumed window. A specified irreducible cubic evaluation permits at most three proper vertex labels; a generic splitting type does not specify that evaluation. [Full proof, conditional window count, and 16-root CI](https://github.com/Su-long-ai/math/blob/612e8abd189f0e58ba3786110489ae610739bdd9/notes/support-high-score-private-gap-rectangles.md). The next discriminator is whether a true fixed-gap rectangle frequently forces a short named evaluation or a short row-specific score window on both rows; only this actual capture, or an independent count on the dispersed rectangles, can turn the source into the target upper.

# Partial desmoothing on sparse curved or linear rows

[An actual global-in-amplitude (T_8) saving for many unrelated raw rows](checkpoints/original-arbitrary-pitch-raw-rows-scalar-fourth-test.md) now sits alongside the scalar smoothing below. Arbitrary pitches at length about √n and linear total capacity give $n^{23/4+o(1)}$ without a frequency threshold. For arbitrary raw quadratic sequences (not necessarily common curves), lengths $H>n^{1/6+\eta}$ already give a smaller fixed-power gain at linear capacity. The greedy deletion corollary retains essentially all true ordered words outside every such sufficiently dense chart for the indicated high excesses. Do not infer a curve cover from scalar smoothing or a generic splitting-field signal. One independently checked limitation: [many unchanged physical three-root neighbors alone do not imply a dense progression of heavy scores](https://github.com/Su-long-ai/math/blob/86f959b9864750302818812885880f2bdcc1db24/notes/support-dispersed-quartet-levels-with-full-literal-head-links.md). Next discriminate proper octets that occupy the same middle layer and have fully disjoint replacement shores; the common-head construction does not address these.

# Exact versus smoothed scalar target

[Unconditional whole-stock smoothing](checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md#full-original-stock-smoothing-and-a-fifth-scale-fourier-upper-on-every-rational-strip): at **any** nonzero integer step an average over $n^2$ scalar defects is already $O(M^{o(1)}n^5)$, and an arbitrarily centered strip $\|q\alpha-\gamma\|\le n^{-2}$ contains only that much weighted eighth-moment mass. A proof must still transfer this to the exact zero defect; existence of merely some unspecified Bohr set, a random-baseline residue, or an expensively large denominator list is not such a transfer. One concrete target is to show any putative excess contributes a power-more-than-$n^{-\delta}$ fraction of its true measure to one such rational strip (or equivalent short menu), or avoid strip concentration entirely by bounding the true dispersed middle layers.

# Current high-score frontier

The original eighth-moment sum over any genuinely dense progression of true quartet score levels is now bounded at the fifth scale for every fixed cubic and every period; even mildly sparse unions and some denser periodic slices are covered. [Actual proof, including prime-power singular charts](checkpoints/original-heavy-score-layers-in-arbitrary-progressions.md). A complementary [weighted very-high layer inverse](https://github.com/Su-long-ai/math/blob/d37233006ce33e3e11280c07f2b5be99d5d4551e/notes/support-heavy-four-score-actual-root-link-graph.md) uses a fixed proportion of original weight and the actual sixth moment; no pre-existing compact carrier is assumed there. Work on the remaining medium-multiplicity, additively dispersed true score layers. Finite-field factorization alone does not price generic words.

# Current proof frontier: rationally exceptional versus genuinely generic

[Colored two-prime alignment](https://github.com/Su-long-ai/math/blob/df474edf2ebdb66e5c25fdf35599f88129746317/notes/support-original-residue-color-alignment-square-sieve.md) lowers the relative integer $S_3$ threshold to $\delta>1/3$. The [direct five-head complementary quotient receiver](checkpoints/original-five-anchor-rational-root-two-sided-denominator.md) counts non-simple as well as simple rational-root cases without assuming a nonzero raw resultant. A [true positive tight-height clique construction](https://github.com/Su-long-ai/math/blob/fb25bfb5284999732ed3ff2332bf21949e5ee8ed/notes/support-positive-s3-clique-polynomial-height-witness.md) rules out deriving raw geometric spread from independent edge fields alone. Work on true level density, not existence of such cliques. The unrestricted eighth moment is still open.

# Current original-stock arithmetic frontier

[Full three-way law and square sieve](checkpoints/original-quartic-difference-discriminant-fourier-and-square-sieve.md): at $\delta>1/3$ all three genuine cubic Frobenius types occur with their full nominal proportions; at $\delta>3/5$ essentially all original differences have Galois group $S_3$ over the rationals. Do not redo the signed/discriminant calculation or count generic $S_3$ structure as a contradiction. Seek a genuine integral upper for that generic stock or a saving on the normalized self $p^2 Z_p$ at smaller $\delta$. The independent [score-conditional projective marker and two literal crossing raw chords](checkpoints/original-score-conditional-projective-signs-at-superlinear-primes.md) still cover every fixed positive excess for their own phases.

# Signed receiver: keep track of what is being signed

The [full-score conditional ratio upper](checkpoints/original-score-conditional-projective-signs-at-superlinear-primes.md) operates at superlinear original primes even for arbitrarily small fixed excess; two separate whole-shore masks and label bijections are free, but a genuinely joint mask for the two shores is not. Try to realize an actual supplied native signal by this receiver with controlled collision energy. Do not assign the upper for the two raw readings to an unrelated marker. The [mixed-factorization clue](checkpoints/original-paired-evaluations-and-negative-quartic-difference-discriminant.md) also gives opposite discriminant signs on the same words for two independent primes when $\delta>3/5$.

# Current aggregate test: can the modular self be paid for all excesses?

[Original two-evaluation and irreducible-quadratic projection](checkpoints/original-paired-evaluations-and-negative-quartic-difference-discriminant.md) forces a nonsquare discriminant on half the original stock and a disjoint split class for $\delta>1/3$. The direct remaining arithmetic question below that threshold is the prime-normalized all-residue-matched term $p^2 Z_p$, not the count at one already evaluated quadratic. Distinguish multiple integer roots in the split branch from the genuinely unramified negative branch.

# Five-anchor arithmetic frontier: account for the labels, not a sixth given root

The [rank-two native Gram](https://github.com/Su-long-ai/math/blob/d2a0050400be4a0f8acd55e087399f5d4b321105/notes/support-native-general-position-side-gram.md#5-rank-two-variant-actual-five-anchor-overheight-raw-decoding) supplies an overheight five-root decoder even for small fixed excess at critical raw height. Its output is divisor-small **per known tuple of prime names**, not per five-root prefix averaged over these names. A separate [full-word determinant test](checkpoints/original-full-word-raw-projection-lattice-and-tagged-supply.md) supplies actual raw mo­ment cells up to superlinear determinant at all amplitudes. Do not freely multiply their moduli: they share the same original word and the joint self-terms have to be paid. Seek a quantitative saving on names or on surviving prefixes at the original positive weights; a local CRT count alone is not one.

# Current native supply: preserve the same actual roots over a whole prime bank

[The common-bank singleton extremizer](checkpoints/original-common-bank-exact-singleton-native-extremizer.md) works at all amplitudes, removes exact-zero and improper words even for a one-root tag, and permits different face moduli on the same proper octet even beyond the old full product budget. Distinguish the two-zero-face and three-zero-face costs; test the genuine nonzero three-face stock, not merely the six-head CRT decoder. The present discriminator is whether these physically abundant root–prime incidences force a **new upper** on the same far-separated, unprescribed stock. Do not infer simultaneous witnesses for all tags or confuse marked lower bounds with the global scalar estimate. The [far-shell tests](checkpoints/original-cubic-high-raw-shell-carry-and-compact-occupancy.md) and fixed-score-layer [fully coupled geometric upper](https://github.com/Su-long-ai/math/blob/a29b11ea7987a236fcfccdd69aac8f588db1ed69/notes/support-level-adaptive-augmented-rank-bilinear-cubic-octets.md) are strong but still require their stated input.

# Current: fixed raw and coupled families, still no unrestricted count

[High-shell actual carries](checkpoints/original-cubic-high-raw-shell-carry-and-compact-occupancy.md) give a new unconditional separation bound on the original stock plus a sharper compact-core occupancy test, complementary to [two-anchor cubic predictions](checkpoints/original-two-anchor-arbitrary-cubic-separable-readings.md). A [genuinely fully cross-coupled fixed interaction](https://github.com/Su-long-ai/math/blob/4004e69d47c13a7c726d837f41aa5acffdcb0f27/notes/support-original-full-rank-bilinear-cubic-octets.md) also has an absolute target-scale count. Seek an unconditional supplier for a small menu or an upper for the remaining far-separated, full-rank population; no measurement is implied by the original equality alone.

# Deterministic fixed-input branch

[Two true adaptive anchors](checkpoints/original-two-anchor-arbitrary-cubic-separable-readings.md) control one more nonredundant separable equation, even of cubic degree and mixed slopes. A putative fixed-input excess lives almost entirely on full-rank small-digit words avoiding all such subpower prediction menus; beware that digit independence is not independence of the actual strides. The optional modular ledger allows a reading selected from each prefix's own menu, with the additive error involving the true original moment.

# Sharp average branch; deterministic residual stays open

[Random coded genuine cubic moment](checkpoints/original-random-coded-genuine-cubic-moment.md) now has a sharp two-term average $n^4+n^8/H^3$ with independent shared strides, not an inverse theorem for the fixed original alphabet. The remaining useful question is a same-octet deterministic way to bound the exceptional stride vectors or conditional collision energies; do not randomize an actual fixed alphabet and silently transfer the result back. The signed original tests below remain independent.

# Immediate frontier: original disjoint crossed signs and the actual middle range

Read [the past-self crossed-prime count](checkpoints/original-squarefree-marked-lags-beyond-self.md) and [the all-amplitude $V^4/n^2$ local tail](checkpoints/original-amplitude-local-marked-variance-and-primitive-lift.md) first. Asymmetric superlinear primes give both full original marked lower bounds at one real displacement at every fixed near-full excess. The hard step is an upper on those same genuine weighted populations that beats—not merely equals—the rank-two inverse threshold, or an all-amplitude replacement for the lost $T/p$ physical mass. The raw endpoint after a successful ordinary inverse has itself been [sharply improved for one or many genuine primary primes](https://github.com/Su-long-ai/math/blob/b2e37596990fbc259d0840ae632402de1fc3b3f0/notes/support-conditioned-primary-occurrence-ap-transfer.md), but that improvement is not the supply of too-small modular widths. The unrestricted proof remains open.

# Start here: squarefree physical winners and the surviving inverse threshold

Read [the dense crossed-prime result, including verified root tests](checkpoints/original-squarefree-cross-prime-physical-grid.md) together with [the true-occurrence inverse and hereditary progression obstruction](checkpoints/original-robust-modular-progression-four-root-receiver.md). There are now genuinely dense once-prime tests on the $p$-divided stock at fixed primary $p$ in the solid branch. Their rank-two phase precision balances, rather than defeats, the actual $p$-conditioned inverse. Seek a cubic-specific gain on those same conditioned occurrences, or a direct upper for the dispersed branch; do not cite the older sparse-prime-cube limitation as an obstruction to these **new** tests. The unrestricted eighth moment is open.

# Immediate continuation: modular precision versus actual cubic roots

Use the [error-tolerant four-root inverse sieve](checkpoints/original-robust-modular-progression-four-root-receiver.md) on the same original alphabet. Its quadratic version goes to deficit $m^{-\delta}/\log m$ on once-prime grids of size $m^3$. Do not substitute prime cubes for a bank of that many independent tests. A solid rank-two host alone only balances the boundary; the next test is a true cubic-specific gain, or an upper on the wider branch. For an actual near-full physical cube, [one positive overlap](checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md) tests all typical bounded auxiliary congruences on the mixed differences. The unrestricted upper remains open.

# Current main continuation — corrected short-C4 graph-edge enumeration

## Current proof frontier: true many-core upper and detuned proper native excess

**Near-full is stronger: one physical rational shift wins at all scales.** If the *same true band* has $V=n^{1-o(1)}$ and carries $T/n^{o(1)}$ eighth weight, a single detuned native numerator yields $\ge T/(P n^{o(1)})$ for the genuine two-angle overlap, the full native ledger above its exact self, **and** the proper-only ledger. This holds for every fixed excess, not only a large exponent: both Fourier measures acquire mass on the same real compact chord dictionary before choosing $p$, so a high moment can be taken on their joint product. [Proof and fixed-band conditions](checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md). At one and the same actual lift $d=\ell/(pq)$ of that numerator, the unrotated $|F(d)|$ is $n^{1-o(1)}$, the two-angle overlap is $T/n^{o(1)}$ (without dividing by $p$), and the proper stock not divisible by $p$ is itself positive of size $T/n^{o(1)}$. Compact true root blocks also retain a near-full subset of the original angular set. This does not place $d$ itself on arbitrary retuned minor arcs or resolve general middle-amplitude inputs.

For any fixed number of prescribed distinct typical primes, these displacements may be chosen as direct axes of an **exact commuting angular cube**: all corners stay inside the same original near-full band for a common set of anchors of measure $\mu/n^{o(1)}$. All signed corner differences then have a positive proper unfiltered ledger of scale $T/n^{o(1)}$. The same proof gives a conservative fixed-power amplitude strip in the one-axis theorem. [Proof and chronological selection](checkpoints/original-nearfull-one-winner-full-proper-and-two-high-angles.md), [independent physical-lift and no-extra-$p$-charge regression](https://github.com/Su-long-ai/math/actions/runs/48788383613/job/149994603017). At general amplitude [many direct winning neighbours and a conditional exact two-prime rectangle](https://github.com/Su-long-ai/math/blob/090aec4d415fbfad85722a9e1d2c88760c6cd871/notes/support-native-angular-high-degree-and-direct-crt-grids.md) need their stated degree and resolution conditions; no transfer of arbitrary-amplitude tree walks to unrestricted direct-edge cubes.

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

**Main theorem OPEN. Read this block first.**

### Short C4

Use complete fixed-(t_0) transitions as vertices.  One opposite transition pair ((E,F)) already determines the full twelve-root hollow C4 with (M^{o(1)}) ambiguity.  Do not expose a full first pair and then charge a second rooted-book factor; that factor is no longer free.

The generic principal graph on the bank-first root-injective carrier still has
[
e(G_{m prin})
ll
M^{o(1)}(N^{3/2}n^{1/2}+N),
qquad Nle M^{o(1)}U,
]
so at (Uasymp n^2) the regular principal sector gains (n^{-1/2+o(1)}).

The exact Jacobian critical carrier is still real, but any further gain must be formulated as an **edge-level restriction on ((E,F))** before the graph edge is selected.  A useful target is: fixed (E), only (M^{o(1)}n) critical partners (F), unless (E) lies on a stricter exact prefix carrier.  Any elimination must respect that the two auxiliary target chords in the C4 completion are arithmetic divisor-thin fibres, not a finite algebraic cover.

### Long/signed

The weighted overlapping-cycle/cycle-pair Hilbert normalizations remain valid and are unrelated to the short-C4 correction.  The live signed issue remains coherence / A4 broad-label transfer, not copy or cycle-weight bookkeeping.


**Main theorem OPEN. Read this block first.**

### Long signed P0

Do not return to fixed-word pigeonholing or edge-disjoint cycle packing merely to control copy load.  On the complete overlapping true cycle family use the natural weighted spaces
[
ell^2(E,b),qquad
b_e=(n^2N_{g(e)})^{-1},
]
and
[
ell^2(mathscr C,B),qquad
B_C=prod_{ein C}b_e.
]
The position incidence has subunit norm because its rooted load is
[
b_e^{-1}sum_{C
i e}B_C,
]
and a fixed edge lies in at most (O_k(n^{2k-2})) simple (2k)-cycles.  Same-cycle matrix elements reproduce (B_C) exactly, so the complete weighted cycle moment and the physical all-delta) Schur block are now in the same moment order.

The remaining theorem is **not another copy/weight estimate**.  It is to identify the centered literal-B09/scalar contribution with a bounded sum of these weighted chain quadratic/trace forms, retaining the genuine shared character/projector and without counting a second formal (1/p) or (1/n).

### Short C4

Generic crossed-principal components are already paid.  Continue only on the real dominating source-(mu) / target-horizontal critical carrier.  A1's native-repair reciprocity now ties the literal B09 vertical factor directly to the exact block-offset/repaired score coordinate; exploit that bridge or an exact curved selector, not another source-(mu) image theorem.


**Main theorem OPEN. Read this block first.**

### P0-A — short superwide C4 critical carrier only

At the top dyad, generic two-principal C4 components are already fifth-scale.  Use the fixed-((t_0,h)) codimension-two theorem and the source-(mu)/three-scalar recovery.  Work only on components where the two principal equations fail to cut the ((M_1,M_2)) plane, equivalently the explicit characteristic-zero B09 Jacobian/rank-drop carrier (plus already-separated denominator/lambda charts).  A second native prime on the companion switch would be powerful, but the old transverse-prime Cauchy cannot be restricted to the hollow C4 graph without a new marked-completion theorem.

### P0-B — supplier aggregation

Keep the current finite-prime / exceptional-curve / exact-resultant split.  Local decoding is already sufficient.  The unresolved small-excess stationary branch is weighted positive extraction/aggregation, not modulus depth.

### P0-C — long signed cross-word synthesis

For every fixed cubic increment word the copy map is (M^{o(1)}) and the complete closed-chain Schur contraction is (M^{o(1)}n^{-1}).  This part is safe.

Do **not** use the newer global edge-disjoint packing as a word-free closure.  It preserves almost all edge (L^1) mass but may retain only
[
M^{o(1)},rac{n^{2k}}{m^{2k-1}}
]
of the required multiplicative weighted cycle moment, which is a fixed-power loss on the long branch.  The correct global exits are:
1. show a subpower number of cubic words carries a subpower fraction of the weighted cycle moment;
2. construct a weighted fractional cycle packing with subpower per-edge (ell^2) load and subpower loss of cycle moment;
3. prove the overlapping-cycle trace directly.

### A4 broad branch

Do not spend another round proving generic ((S,Z,Q)) fibres are finite.  That is known and, by the C08 exponent audit, insufficient by itself.  Any useful successor must improve the higher-order two-port/Schatten ledger or exploit a genuinely global arithmetic correlation of the broad fixed-outer family.


**Main theorem OPEN. Read this block first.**

### P0-A — D-free labeled superwide C4

Use the superwide hard-hard sector only.  On the high nonzero-curved lane, the exact triple
\[
(t,\ell,\ell^+)
\]
has \(M^{o(1)}\) full-C4 fibre and recovers the original hard switch \(D\).  The target is therefore a support/inverse theorem for this three-label code with the real B09/Cayley/switch data retained.  Do not spend another round on unlabeled \(\mathcal R(D,t)\) energy or generic Ceva incidence.

### P0-B — supplier aggregation after local closure

For a fixed nonexact physical base pair, high center reuse can occur at only \(O_P(1)\) bank primes.  At one such prime, one absolute B04 voltage plus the relative additive derivative generically fixes the center up to \(M^{o(1)}\); only one explicit modular cubic-difference curve remains.  The bank-uniform escape is the exact target-resultant carrier.  Work on those explicit residuals or on the stationary weighted extraction loss; do not search for another five-root prime/decoder.

### P0-C — closed-word copy/trace gate

On the bank-first root-injective root-scale carrier the all-\(\delta\) full-frequency Gram already has \(O(n)\) forward/reverse physical degree and \(n^{-1}\) weighted Schur norm, even with arbitrary Hilbert contraction/unitary decorations.  Character placement, opposite B09 phase, carry and row aggregation are therefore typed.

A2's alternating closed-ladder identity gives
\[
\mathcal H_{\rm alt}(\mathcal C,\mathcal C')
=\mathfrak h(\mathcal C)\mathfrak h(\mathcal C'),
\]
so principal excess has an exact nonprincipal one-character closed-word Fourier interpretation.  The only remaining non-isometric step is copying one physical state into many closed-word prefixes, or avoiding that map by a direct multi-edge trace/Schatten contraction.  Existing joint-holonomy closing theorems already bound the fixed-edge book after both genuine selectors are imposed; the unresolved issue is the normalization/physical synthesis before positive collapse.  Do not count \((1/p)(1/n)\) as two independent gains without proving the intermediate incidence map contractive.

### Long branch

Use the six-direction induced-domino carrier: one pair of parallel three-transition chains lies in all six hard-hard rectangle directions and carries four genuine holes.  Any future hard-hard theorem stable under these restrictions can treat the short and long positive residuals together.


**Main theorem OPEN.  Read this block first; it supersedes older continuation blocks below.**

### P0-A — superwide hard-hard rectangle sector

The ordinary private-\(C_4\) count is already paid unless
\[
H:=|\{t:R_t\ge U\}|>\sqrt{nU}\,M^{-o(1)}.
\]
Work only on this superwide branch.  The short carrier is exactly a labeled hard-hard sector of
\[
\mathcal R(D,t)=\sum_q r(q)r(q+D)r(q+t)r(q+D+t),
\qquad
\sum_t\mathcal R(D,t)=R_D^2.
\]
It also has: four-scalar subpower recovery, a bank-first native root-injective prime on all twelve roots, two root-disjoint parallel B09 cells, twelve exact connector chords, broad true local moment labels and the centered hard-level covariance.  Do not prove another unlabeled rectangle estimate: Singer-type support saturates that.  Seek one fixed-power gain that retains a physical cubic label on this superwide hard-hard kernel.

### P0-B — supplier aggregation

Local geometry/decoding is no longer the supplier bottleneck.  The high-center derivative route converts almost every generic base-pair edge to a literal q-gap / q-\(\lambda\) five-root terminal, and all remaining boundary cancellation charts are globally fifth-scale.  The stationary \(q^2\) route is also locally fifth-scale after scalar-assisted exactification; its projection back to derived eight-root pairs is subpower.

The live task is to control **reuse**:
\[
\text{one paid derived/base eight-root pair}
\longleftarrow
\text{how many original centers / fixed-outer books / weighted source atoms?}
\]
Keep original reciprocal-row weights.  A local bounded target fibre by itself does not solve this; fixed targets plus relative port labels still leave a generic one-dimensional center family unless one absolute center score is controlled.

### P0-C — centered literal B09 proof order

On the bank-first root-injective long/short carriers the modular principal graph has legal \(O(n)\) two-reference codegree outside its dimension-two modular rank-one branch.  Principal-pair sparsity is **not** by itself a nonprincipal signed lower.  Insert any saving before the positive collapse, through the exact centered literal one-character Hilbert ledger.  Do not multiply dual-prime character savings; the first-prime multiplicative state becomes a vertex gauge after transpose.

# Current main continuation — root-injective ladder source is now same-carrier

**Main theorem OPEN.** Do not spend another round localizing globally injective masks onto preselected hard scalars.  The bank-first dyad theorem now freezes the native root-injective mark first and then selects the hard ((p,t)) cell; on the long branch it retains (U=M^{-o(1)}R_t), full-original ambient holes and all physical roots in the same (A_p).  Therefore the corrected modular B09 principal graph has legal (O(n)) two-reference codegree on the actual excess-carrying parallel ladder.

The live continuations are now downstream: (i) insert that modular principal/diffuse information into the **centered literal one-character** Hilbert ledger without inferring a signed lower from pair sparsity alone; (ii) classify/pay the dimension-two modular rank-one B09 correspondence, preferably using the inherited eight-gap divisor system or an independent native mark; (iii) on the C4 side retain A1's physical six-root Fourier placement—abstract exact-level synthesis has norm (n^{1-o(1)}) and cancels the Ceva (p^{-1}).

# Current main continuation — root-injective density-retention gate

**Main theorem OPEN.** The induced-hole/witness-privacy compatibility issue is solved conditionally: if a hard ((p,t)) cell retains an (n^{-delta/32+o(1)}) fraction of its eligible edges inside a globally (p)-root-injective subset, rerun the existing private-necklace extraction with that masked graph as the working subgraph and the full original (Gamma_t) as ambient. All full-support holes remain genuine, all selected roots stay (p)-injective, and the modular B09 principal-graph (O(n)) codegree becomes legal on the same parallel ladder. The live task is to derive this retained-edge localization from the bank-equalized global root-injective source, or replace it by a weighted version of the long-necklace extraction. Do not again exactify a one-prime B09 congruence.

# Current main continuation — corrected B09 principal graph gate

**Main theorem OPEN. Read this block first.** Do not use the earlier unconditional (O(n)) common-neighbour/KST claim on the raw A2 parallel ladder. The B09 holonomy selector is modular. For one good prime the two-reference common-neighbour variety gives
[
deg_{m phys}^{(2)}ll_P |A_p|ho_p^4
]
outside a dimension-two modular component. Thus the useful (O(n)) codegree and (N^{3/2}n^{1/2}) principal-graph bound require the **same physical ladder carrier** to be globally root-injective (or otherwise have subpower residue multiplicity) at that B09 prime. The repository has a separate globally root-injective two-prime positive supply, but its compatibility with the A2 long-necklace/parallel-chain extraction has not yet been proved.

The next highest-value bridge is therefore one of: (i) rerun A2 extraction inside that marked root-injective corpus while retaining first-prime provenance; (ii) prove the relevant ladder prime already has (ho_p=M^{o(1)}); or (iii) cross-prime exactify/pay the dimension-two **modular rank-one B09 correspondence**. Only after this gate is crossed may the conditional fixed-power principal deficit be inserted into the centered character ledger.

# Current main continuation — canonical 2026-12-04

**Main theorem OPEN. Read this block first.**

### P0 unified centered one-power problem

Do not try to bound the bare positive hard-level correlation
[
sum_{t,t'inmathcal T_U}R_{t'-t}
]
at the startup target scale; hard-level membership itself forces its rank-one principal part to be larger. Use instead the exact Hilbert decomposition
[
R_{t'-t}
=
rac{R_tR_{t'}}{R_0}
+
K^circ(t,t'),
qquad
K^circ(t,t')
=
R_0,operatorname{Cov}_mu(e(-alpha t),e(-alpha t')),
]
with (dmu=|S|^4dalpha/R_0). The principal piece must be separately paid/routed before any subtraction. A1's switch-weighted score--Ceva Fourier measure is exactly the same (mu).

At the top A2 dyad, every unclosed three-transition word is already in the high-support regime (Kgg n): it carries (i) an original six-edge high-(R) scalar (K_4), (ii) the two full-support holes, (iii) broad adjacent ordinary-defect supports, and (iv) (K^{2-o(1)}) genuine parallel S4 ladder cells/common-level bundles. Pointwise holes do not exclude principal B09 holonomy. The next theorem must therefore be a **centered aggregate two-position/multi-edge contraction** or an inverse theorem forcing a paid characteristic-zero carrier.

### P1 supplier

A3 fixed-outer derivative colours are now generically finite in the source chord; polynomial same-colour concentration is forced onto an explicit bounded-degree modular source-Jacobian critical locus. On the equal-target-gap subbranch this exceptional locus is an explicit target polynomial (mathcal E_kappa(a_1,a_2,r)); either (qmidmathcal E_kappa) gives a genuine attached divisor or (mathcal E_kappa=0) is already a characteristic-zero carrier. Generic p-score-unit global coverage remains open.

# Current main continuation — 2026-12-04 08:xx UTC+8

**Unrestricted scalar eighth remains OPEN. Read this block before older handoff text.**

### New A2→signed carrier — parallel full-label chains

Fix a cubic increment word and let (K) be the number of realized exact full-label subwords. Canonically select one true endpoint-private witness chain per word. A fixed root occurs in only (nM^{o(1)}) selected chains, while a fixed initial cubic score supports only (M^{o(1)}) chains. Therefore if (Kgg nM^{o(1)}), almost all ordered chain pairs are root-disjoint and have nonzero constant score displacement (Delta). A pair produces (m+1) endpoint-disjoint four-root records at the **same exact nonzero level (Delta)**, with relative raw-state increments (L'_j-L_j). For three transitions this is a four-record common-level bundle.

Use this only as a carrier. Do **not** infer a nonprincipal Fourier/Mellin lower merely from the (K^2) positive pair count, and do not orthogonalize varying (Delta) for free. The next test is whether the distribution of these bundles over (Delta) and their relative raw-state words supplies effective rank/coherence for the existing true-root common-frequency fourth or literal B09 transform.

# Current main continuation — 2026-12-04 08:xx UTC+8

**Unrestricted scalar eighth remains OPEN. Read this block before older handoff text.**

### New A1/A2 bridge — three-transition full-label block

For the true witness tags (Xi_j) and exact full transition labels (L_j=Xi_{j+1}-Xi_j), fix only the cubic coordinates (D_j=[L_j]_3). If (p_j=sum_{a<j}D_a), then every realizable bounded full-label block satisfies
[
#{	ext{exact label subwords with this cubic word}}
ll M^{o(1)}
min_{a<b, p_a
e p_b}R_{p_b-p_a}.
]
Therefore a broad three-transition label block gives either (i) a proper exact short return (D_0+D_1=0), (D_1+D_2=0), or (D_0+D_1+D_2=0); or (ii) a four-vertex original scalar high-(R) clique on the four partial sums. Use this to route A2's broad full-label residual into the same **scalar-clique arithmetic** that appears in A1.

**Guardrail:** this is not yet a genuine private (C_4). Long-necklace inducedness makes the local fourth cross corner a true hole. The next useful theorem must show that the many alternate representations supplied by the high-(R) clique either create a legal alternate private rectangle/switch, or concentrate on a paid root-collision / bounded-degree carrier.

### Existing P0-A — private C4: switch-weighted score-Ceva transfer



The finite-field critical geometry is now solved. After globally paying tangent-slope collisions and derivative-singular roots, the genuine Ceva label graph on ordered distinct triples is the \(PGL_2(\mathbf F_p)\) involution-class expander: degree \(p^2\), all nontrivial singular values \(\le p\). The three actual switched levels read the forgotten exact score base:
\[
t_i=h+\alpha_i.
\]
Do **not** search for another generic Ceva incidence theorem, complete the Kummer row to all of \(\mathbf F_p\), or identify the Cayley self-label with literal B09 by gauges; all three routes are now settled/no-go. The live theorem must keep the common integer base \(h\) and the three switch weights while using the centered \(PGL_2\) spectrum.

The other switched critical lane is the derivative-regular \(4\times3\) Cayley incidence-grid rank drop
\[
\det\begin{pmatrix}\mathscr L(\zeta)\\ \mathscr L(\zeta^{-1})\end{pmatrix}=0
\]
(or \([\mathscr L(w^2);\mathscr L(w)]\) for the pure cube). It is a separate explicit arithmetic carrier, not an opaque 9-variable determinant.

### P0-B — long necklaces: two-center/full-transition-word aggregation

A fixed complete degree-\((1,2,3)\) transition word has only \(M^{o(1)}\) true private codes; its first two labels recover the original hard scalar and physical prefix. One-center startup is proved normalization-sharp and misses by exactly one factor \(n\). Therefore work on two consecutive centers/turns, a TT* of the full transition labels, or a multi-turn restricted convolution retaining both shore rosters and holes. Do not multiply one-turn fibres independently around the necklace.

### P0-C — signed root-scale carrier

The historical \(p\asymp M\) cross-\(\delta\) coherence problem is closed:
\[
\deg_{\rm all\text{-}\delta}\ll n,\qquad
\|K_{\rm all\text{-}\delta}\|\ll n^{-1}.
\]
This also pays the broad-\(\tau\) row synthesis on that historical carrier. Do **not** count this as a root-scale \(p\asymp n\) theorem. The live signed P0 remains the root-scale/nonseparable two-port contraction or effective-rank gain on the genuine weighted closed physical carrier.

### P1 — generic five-root supplier

The p-active historical strip is paid; stationary cancellation now gives a regular same-slot \(pq^2\) root class, and square-plus-score is a complete terminal once the modulus product exceeds \(M\). The unresolved generic score-unit route needs a genuinely attached extra measurement/selector on the same atoms. Answer-selected primes, many scalar factors without resultant contact, and complete-field phase depth are not prefix suppliers.

**Start here:** [checkpoints/main-integrator-synthesis-2026-12-04.md](checkpoints/main-integrator-synthesis-2026-12-04.md), then [checkpoints/adversarial-verifier-current-frontier-index.md](checkpoints/adversarial-verifier-current-frontier-index.md). The unrestricted scalar eighth remains **OPEN**.


### P0 refinement — signed branch

The row-normalized weighted physical cycle source is already available; do **not** spend another round proving that \(1/N_g\) survives Janzer extraction. The remaining signed theorem must improve the actual multi-edge contraction beyond
\[
\mathbb E_\chi\|M_\chi\|_{HS}^2
\ll M^{o(1)}\min(A_t^2J_t^3,\ nJ_t^4).
\]
The graph-gap Fourier projector is legal but may be normalization-sharp, so it is not an independent \(p^{-1}\) by itself. Seek a two-port / pair-center relation on the same closed physical word, with the original character retained.

### P0 refinement — private C4

Keep the hidden \(K_4\) vertex-edge incidence (12 positive incidences, 12 genuine holes), the six broad rooted proper books, and the three switched atlases. The six raw ordinary/quadratic curls plus physical score positions now recover the whole twelve-root state generically; do not search for another generic vertex-gradient equation. Work either on (i) a true arithmetic/short-menu theorem for the six curl coordinates, or (ii) the bounded-degree coupled-curl critical determinant. A curl menu obtained only after reading neighboring atlas records is still not a five-root prefix supplier.

### P1 refinement — deep-square supplier

Arbitrary rich square primes from the deep-cell root intersection are not enough. For a fixed target scalar the useful squares must be attached to that same \(t\). On the regular branch, after \(q^2s^2\mid t\), failure of equal lift indices forces a distinct-\(s\)-row collision
\[
P(a)\equiv P(b)\pmod{s^2}.
\]
Count/pay that depth-two collision with the original scalar weights, or force scalar-attached square primes directly.

### P0 — signed weighted carrier

Do not spend time on another moving-denominator identity, C02 role-mask audit, opposite-B09-character placement, or exact-level placement: those are now typed. On a genuine closed physical word/cycle carrier, the full two-transition literal B09 transform has normalized \(5M^{o(1)}/p\) energy gain while retaining \(1/(n^4N_gN_h)\) exactly once. The missing theorem is:

\[
\boxed{\text{extract a polynomial fraction of the original reciprocal-row weighted bad mass into genuine closed words/cycles}}
\]

before any outer-anchor square / fan-load collapse. If this fails, retain the resulting fixed-outer broad family in exact \(S(r)\) and joint \((Z,Q)\) labels and attack it arithmetically.

### P0 — private \(C_4\)

Use the switch-closed minimal bad core. The surviving object simultaneously has:

- \(R_{t_0}\asymp U,\ R_{t_1},R_{t_2}\ge U\);
- fixed-\((t_0,t_1,t_2)\) hollow fibre \(M^{o(1)}n^2\);
- six high pairwise scalar differences on any high-multiplicity triple;
- six rooted proper books \(>M^{-o(1)}U/\sqrt n\).

The next theorem must couple the **six-scalar high-\(R\) clique** to the **six broad rooted books**. Another one-book cap or one extra switch is not the bottleneck.

### P0 — long private necklaces

The book-light sector is already paid at the exact target scale. Work only on the two-shore high-book sector. Each long turn has
\[
c_i,c_i-H_i,c_i-G_i\in V,\qquad c_i-H_i-G_i\notin V,\qquad
c_{i+1}=c_i-H_i+G_{i+1},
\]
with \(c_i\) lying in two genuine rooted proper books. A reusable target is a physical hollow-transition operator \(\mathcal H_U\) with
\[
\|\mathcal H_U\|_{HS}^2\ll M^{o(1)}nU^2,\qquad
\|\mathcal H_U\|\ll M^{o(1)}(U/n)^2.
\]
These two bounds would close every fixed \(2\ell\) by Schatten interpolation. They are targets, not proved facts.

### P1 — generic five-root supplier

The \(p\)-active historical strip is paid. On the generic score-unit strip, seek a prefix-visible low-height exact selector carrying several genuine prime factors, or a second measurement with the exact-score diagonal removed. Do not iterate the same transverse Cauchy and do not treat answer-selected primes as prefix-known.

### Hard no-go list

Do not multiply separate numerator/denominator operator bounds; do not identify the A02 reciprocal-\(\Delta\Sigma\) quotient with literal B09 holonomies by vertex gauges; do not count the same A02 quotient once additively and once Mellin-wise as an independent saving; do not upgrade positive \(HS^2\) to a strong fourth lower without effective-rank control; do not count the small-\(q\) mixed-word congruences as a second \(q^{-2}\) gain.

---

**Next proof entry, 2026-12-03:** read [the current same-root index](checkpoints/bare-resultant-and-true-companion-same-edge-index.md) before using the older bullets. Continue on the heavy genuine private-rectangle/long-cycle count or on a true original-weight supplier, not by assuming a raw moment menu from one clean divisor. The first five true roots admit a polynomial-size obstruction even at \(M\asymp n^2\); the two independent CP20 outer records must not be identified. Positive original CRT recovery and true three-matching reorientation are scoped terminals, not the main theorem.

**Resume here:** [peer-informed induced scalar necklace and signed raw-alias checkpoint](checkpoints/bare-resultant-and-true-companion-same-edge-index.md). For the positive branch retain the two real translated rosters: attack the hard \(R_t\)-dyad code budget with all genuine represented and missing corners, keeping the possibly dominant \(C_4\) case separate. For the signed branch retain original old weights and seek a sufficiently large coherent mode; legal extra small-prime probes may localize on raw aliases. No unrestricted proof.

Start with the [bare-resultant and genuine companion integration](checkpoints/bare-resultant-and-true-companion-same-edge-index.md), then the [verified native first-prime and exact-closure index](checkpoints/native-first-prime-corrected-sign-and-exact-closure-index.md), then the [two-center exact eight-divisor checkpoint](checkpoints/c01-two-center-eight-divisor-heavy-derivative.md). The unrestricted scalar eighth moment is **open**. These links supplement the detailed historical routes below.

# HANDOFF — 2026-12-02 main integrator (current)

Read first:
1. Main synthesis: checkpoints/integrator-main-agent-synthesis-2026-12-02.md
2. Traversal-signed two-transition cycle code: notes/integrator-two-transition-cycle-code.md
3. Cofactor / row-color Jacobi bridge: notes/integrator-cofactor-row-color-jacobi-bridge.md
4. Shared-anchor jet rigidity: notes/integrator-shared-anchor-commutator-jet-rigidity.md
5. Common-selector noncommuting witness: notes/integrator-common-selector-noncommuting-cycle-witness.md
6. B03 fixed-anchor lift-pair checks: experiments/integrator_b03_fixed_anchor_lift_pair_checks.py
7. B04 pure-cube identity control: experiments/integrator_b04_coprime_subgroup_identity_checks.js
8. B09 paired cofactor phase bridge, especially its A04 tensor Bessel form and A02 dictionary, on research/aux-b09-anchored-conic-incidence
9. Main B10 fixed-shape audit correction: notes/integrator-b10-fixed-shape-lift-audit-correction.md

The unrestricted target remains OPEN:
\[
E_8(P,A)\ll_{P,\varepsilon}M^\varepsilon |A|^5.
\]

## Current structural state

- A05 supplies a superlinear packing of edge-disjoint, fully rainbow **even** cycles in its native bipartite graph. Traversal signs alternate, \(t_i=(-1)^{i-1}\sigma t\).
- Each packed cycle is rainbow in the cross-transition row \(\rho\), exact midpoint \(\Sigma\), and tangent-refined \((\Omega/g,\ell)\).
- B03's fixed-anchor exact lift-pair label \((k,m,U,V)\) has local fibre at most four; the global task is variation across anchors/cycles.
- B04's common-selector triangle pair has exact \((p,t,T,\eta)\) and nonzero commutator, but is odd and root-overlapping; its pure-cube identity pair has high height but fails common exact selectors.
- B08.20 is a high-height, fixed-lift, two-channel-rainbow matching; local spread does not force cycles.
- B09's tensor Bessel estimate now covers A04's full opposite-residue, zero-sum-lift eight-root pair. A02's fixed-outer code has at most eight inner-pair choices. The remaining global sum must preserve the outer \(n^{-4}\) and original \(1/(N_gN_h)\) row weights.
- B10's compatibility script has a false pairwise-exclusion assertion; the weaker no-complete-alternate-edge conclusion survives this finite fixture.

## Next work

1. Sum B09's endpoint energies over original row pairs, exact lifts, and A02 code values at the A01 target scale, keeping \(n^{-4}/(N_gN_h)\) intact.
2. Express the shared-anchor return-jet invariant as a bounded-degree function of A05's exact two-increment/turn-cofactor code and force variation on the actual even-cycle family.
3. Use B03's fixed-anchor lift-pair bound to force global variation of \((U,V)\) across cycles through an anchor, keeping exact \(t\) fixed.
4. Close A05/A02's affine-center \(\beta=0\) aggregation without dropping the exact \(W_\square\) lift.
5. Keep B08.20 and the B10 subgroup family as matching-only controls; maintain the B10 correction and B09 zero-level test split.

Do not restart carry-only cycle phases, arbitrary rank-one chirp bounds, generic unweighted conic incidence, or abstract \(L^2\) alone. Main alone updates global HANDOFF/STATUS; owner branches keep their own logs. No local or auxiliary result by itself closes the scalar eighth.

---

# HANDOFF — Goldbach cubic-collision residual

**Latest proof update:** [Heavy levels are broad in ordinary defects and resultants](checkpoints/heavy-level-defect-resultant-dispersion.md): the fixed-ratio heavy-mass inverse, the joint scalar/ordinary moment bound and the fixed-resultant divisor theorem force the retained high branch to spread over n^(3-o(1)) (t,h) cells and n^(4-o(1)) full (t,h,q) cells, with n^(1+delta/2-o(1)) effective resultant support on heavy levels. This rules out the previously listed subpower short-carry forcing as the right successor on the genuine high branch. The next target is a broad resultant/defect incidence or signed large-sieve estimate retaining the first-prime mark. **Main scalar eighth and generic fixed levels remain OPEN.**

**Latest proof update:** [Commensurate fixed levels, composite-prefix eighth and physical selectors](checkpoints/commensurate-fixed-levels-composite-eighth-and-physical-selectors.md): the exact cubic level now has a sharp linear count for all four distinct commensurate critical clusters, even with common pitch and independent residues, and a strict off-line saving on the degree-six graph. The full eighth also closes on a sparse composite-prefix carrier for separable derivatives at exponent 1/3 and all cubics at 1/4. A genuinely random critical selector instead satisfies the stronger weighted diagonal eighth simultaneously on all its subsets. Some nonperturbative unbalanced rank-three boxes are excluded; no result here forces one of these structures for an arbitrary support. **Unrestricted scalar fifth scale and generic nonzero fixed levels are OPEN.**

**Previous proof update:** [Balanced rank-three cubic progressions and the high-fold physical core](checkpoints/balanced-rank-three-and-fixed-ratio-physical-core.md): for any integer translation and strides, a three-coordinate box with each side at most n^(2/3+epsilon_0) has a fixed-power deficit in actual cubic roots at M comparable to n². The multiscale proof covers every intrinsic weight and treats nonprimitive and unbounded steps. Separately, any fixed-ratio spectral excess forces a single near-linear true-root subset with all prescribed bounded signed folds small. Neither statement forces a balanced box for arbitrary input. Unrestricted T₈ and generic c_t remain open.

**Latest proof update:** [Full-circle footprints, nested heavy mass and the ninth-weight exit](checkpoints/full-circle-pair-footprints-and-weight-nine-exit.md): the complete scalar eighth is bounded by M^eta n^4 |uA+vA| for any chosen nonzero ordinary slope. A hypothetical fixed-fraction Fourier counterexample on any A now needs almost all the power-scale mass of the n^4 true four-root records on few heavy levels with a specific large prime. Every primitive canonical surface through weight nine on the balanced rank-three carrier is now paid. Main theorem and generic nonzero c_t are still open.

**Latest proof update:** [New norm and mixed weight-nine exits](checkpoints/critical-quartic-shapes-and-mixed-weight-nine-exits.md): an actual positive norm makes the first quartic forecast divisor-thin for every fixed nonzero depressed linear coefficient. In pure cubes large marked cells need both a large common cube divisor and high rank on an explicit smooth genus-two shape. Rational implicit cubics, smooth double contact and two genuinely mixed quadratic-in-root carrier profiles are also paid. Arbitrary-input coverage and the scalar main theorem remain open.

**Latest proof update:** [Broad true partners, five-pin selectors and polynomial root graphs](checkpoints/broad-true-partners-and-polynomial-root-graphs.md): for arbitrary A at critical height and fifth-scale energy, small menus of cell tuples based on all four opposite roots capture only a power-small proportion of true collisions. The heavy ternary translate graph must remain geometrically broad. A three-pin divisor and off-score double count pays every supplied bounded-degree polynomial forecast of the square defect by the ordinary defect, even when chosen after five actual slots; concrete Pell families prevent a generic bounded-degree forecast from being assumed. The balanced rank-three carrier now pays all native quadrics and arbitrary-height polynomial root graphs h x=C(k) under its intrinsic hypotheses. Complete scalar n⁵ and generic nonzero c_ell remain open.

**Latest proof update:** [All-residue real cubic apertures and overlapping patterns](checkpoints/cubic-aperture-and-overlapping-patterns.md): at M≈n² every n-point subset of every specified translation of an explicit comb with n^(364/267) sites now has the requested n⁵ bound. Independent true set-unions of arbitrary fixed patterns have a sharp diagonal asymptotic even without prior separation, including full-width patterns below a stated size cutoff. A new norm test pays some genuinely mixed rank-three surfaces. No all-input cover or main proof is inferred.

**Latest proof update:** [Dispersed digit combs and hard-core macroscopic clusters](checkpoints/dispersed-digit-combs-and-hard-core-clusters.md): the original n⁵ eighth holds deterministically for any n selected sites in an explicit broad comb of volume n^(8/7), including two interleaving full-span coprime strides for pure cubes. Separately, for prespecified small patterns placed at uniformly sampled separated macro centers, the original unweighted eighth has a diagonal asymptotic 24n⁴+O(X^eps n³) in mean. There are new deterministic cuts on true heavy ternary scores and on exceptional rank-three carrier curves/surfaces. Neither averaging nor a digit model is assumed for unrestricted A; the main theorem is open.

**Latest proof update:** [Diagonal-scale scalar eighth on typical actual windows](checkpoints/diagonal-eighth-most-actual-centers.md): for every fixed cubic and individually fixed allowed pitch, the original scalar 4+4 moment is O(X^eps n⁴) at almost every physical center of an index window of width O(n), simultaneously for every n-point subset of that window. For wider preselected patterns the mean on bounded derivative conductors is O(X^eps(n⁴+G n²H²)), with no truncation for unit pitch. New estimates count actual partners of prespecified large moving scores and exceptional rank-three macro presentations. Neither arbitrary-center scalar n⁵ nor arbitrary-input nonzero-score n is claimed.

**Latest proof update:** [Sharp original sixth for most centers of every prescribed pitch](checkpoints/sharp-sixth-most-fixed-pitch-centers.md): for every fixed cubic and any preselected n-point index set of width up to n^(3/2), almost every macro center at each allowed pitch attains the sharp n³ sixth, and hence n⁵ eighth. An actual change of the last opposite pair avoids norm singularities. This is not uniform in an adversarial center. Other verified results cover the heavy true ternary-score graph, signed finite-field-to-real mixing, a global gcd-free rank-three example, and shifted fixed-score resultant classes. The unrestricted theorem remains open.

**Latest proof update:** [Whole-circle scalar eighth on macro clusters and genuine joint carrier mixing](checkpoints/physical-macro-cluster-and-two-face-mixing.md): a 6th/12th interpolation proves the full eighth for arbitrary occupied unit-pitch macro clusters of width n^(11/9) at the critical height, and for coprime pure-cube pitches with dH≪N. Bounded four-block overlap handles certain polynomially many clusters. Joint CRT curvature excludes new balanced rank-three carriers; an actual middle-amplitude example rules out blanket near-unit boosting, not a fixed-power excess. The unrestricted theorem remains open.

**Latest proof update:** [Global long-range inverse on true scalar ultra-high levels](checkpoints/true-ultrahigh-level-global-inverse.md): without assuming supplied combs, the entire |F|≥n−O(1) tail pays the eighth endpoint at arbitrary height; at M≈n² the wider |F|≥n−n^τ band even saves a fixed power. New parallel-row and signed-chord estimates apply to actual roots and exact repeated records. Intermediate amplitudes, the unrestricted eighth and generic fixed defects remain open.

**Latest proof update:** [Full incidence pencil and scalar combs](checkpoints/full-pencils-and-all-denominator-combs.md): every full physical pencil stays connected on finite shape-base covers; two soft values give the refined moderate-density bound and one physical plus two soft pays at all densities. For any fixed cubic and arbitrary roots, a complete translated denominator-q comb of measure ≤n⁻² satisfies the true eighth endpoint, and every label progression of length ≥n² has target average. The unrestricted global eighth and generic fixed label remain open.

**Latest proof update:** [The entire explicit CM nonic family is paid without a density cutoff](checkpoints/complete-explicit-cm-and-binary-limits.md). Its parameter norm divides 23328(x+y)⁹. The two physical-limit criterion applies more generally when its hypotheses hold. **Unrestricted scalar eighth and generic fixed defects remain OPEN.**

**Latest proof update:** [Explicit nonic degree 16 and signed-frequency return profiles](checkpoints/cm-degree-sixteen-and-frequency-returns.md). The CM example is paid at sixth scale down to n≥M^(25/144); a flat true signed dual can still fail minor absorption on a selected slice, and entropy-only locking loses the full prime-label price. **Main scalar eighth and generic fixed defect: OPEN.**

**Latest proof update:** [Shifted-chord pruning, a genuine high-level obstruction, and four nonic smoothings](checkpoints/shifted-chords-and-four-smoothings.md). The unrestricted scalar eighth and generic fixed defects remain open. This checkpoint distinguishes proven original-eighth cuts and nonic existence from still-missing native gluing.

**Latest proof update:** [Effective denominator heights, hereditary matching and triple-boundary nonics](checkpoints/effective-heights-and-triple-boundary.md). Genuinely sheared nonic branches do not reach a pure triple boundary; a counterexample can keep its disjoint shared divisors only in very large actual cells after hereditary selection. Neither controls the generic unmarked energy. Main proof is still open.

**Latest proof update:** [Integral physical anchor pencils](notes/genuine-nonic-integral-anchor-pencils.md) now pay the genuine shared genus-one nonic sector at sixth scale for \(n\ge M^{1/3}\), without a symmetric-monodromy or thin-real-window hypothesis. [Effective common chord conductors](notes/large-common-conductor-scalar-cut.md) and [all-denominator scalar arcs](notes/root-conductor-large-sieve-scalar-cubic.md) give separate direct cuts. The unrestricted eighth moment and generic fixed defect remain open. [Durable successor, external checks and limits](checkpoints/integral-pencils-and-root-conductors.md).

**Latest proof update:** [All geometric one-place rational charts of bounded degree](notes/one-place-rational-charts-rigidity-and-score-cubeclasses.md) are paid through a finite actual score-cubeclass menu, even without rational equation descent, and [moving genuine genus-one nonic evaluation has no Galois intermediate cover](notes/genuine-nonic-shape-monodromy-no-galois-subcover.md). [Score-prime good reduction and jet support](notes/fermat-score-ramified-good-reduction-and-jets.md) and [depth witnesses](notes/normalized-shape-boundary-depth-witness.md) strengthen the local side; unrestricted mixed signed/global estimates and the remaining variable-score genus-one charts are not closed. See [STATUS](STATUS.md#latest-checkpoint-all-one-place-rational-charts-and-geometric-evaluation-restrictions).

**Latest proof update:** [positive-genus cubic shape quotients](notes/pure-elliptic-shape-quotient-cubeclass-cut.md) are absolutely paid, as are components moved by the cubic score action; invariant rational quotients remain a separate geometric challenge. [Stable finite/complex tail discs](notes/fermat-leading-drop-adelic-tail-depth.md), [Frobenius bad-place exclusion](notes/fermat-stable-frobenius-native-support.md) and [quartic adjoint observation](notes/sheared-degree-nine-pole-semigroup-and-adjoint-inversion.md) provide real new arithmetic tools without assuming the missing global height comparison. See [STATUS](STATUS.md#latest-checkpoint-positive-genus-shape-quotients-and-quantified-elliptic-tail-discs).

**Latest proof update:** [double score ramification](notes/sheared-degree-nine-double-score-ramification-closure.md) closes \(v_p(L)=2\) at arbitrary height in the genuine degree-nine shared chart, so all score-ramified native depths are now paid as stated. [Stable boundary rigidity and descent](notes/elliptic-normalization-good-reduction-descent.md) give finite reduced-section menus and a chart-independent bad-prime witness; [the free-prime height threshold](notes/sheared-degree-nine-invariant-flow-jet-threshold.md) is conditional. [No rational small-centroid nonic](notes/rational-native-nonic-small-centroid-excluded.md) and [native square ternary fibres](notes/native-square-rows-uniform-ternary-fibres.md) are exact independent cuts. [STATUS](STATUS.md#latest-checkpoint-all-score-depth-cuts-stable-boundary-menus-and-rational-small-centroid-nonics) distinguishes these from the unfinished unrestricted scalar proof.

**Latest proof update:** arbitrary-height genuinely sheared native matching has exact [score-unit](notes/sheared-degree-nine-native-fixed-prime-determinant.md), [depth-one](notes/sheared-degree-nine-simple-score-ramification-determinant.md), and [depth-at-least-three](notes/sheared-degree-nine-cubic-modulus-large-sieve.md) sectors paid as stated; free same-residue good primes still need more than the [source-jet criterion](notes/sheared-degree-nine-source-jet-detector.md). [No noncube one-place rational sextic](notes/rational-native-sextic-images-excluded.md), and [true two-star books](notes/polynomial-native-theta-and-fourth-books.md) have concrete new restrictions, not a generic fourth upper. [STATUS](STATUS.md#latest-checkpoint-arbitrary-height-fixed-primes-sextic-obstruction-and-weighted-true-books).

**Latest proof update:** [genuine shear under common low-normalized height](notes/sheared-degree-nine-low-normalized-height-adelic-cut.md) is covered by an explicit integer Hilbert observable, separately from the full pure even case. [Real fixed-terminal three-shift rigidity](notes/fixed-terminal-three-shift-inverse-and-affine-rigidity.md) excludes all genuine surviving pure affine fibres, and [third-digit lattice completion](notes/same-native-third-digit-lattice-completion.md) gives a true local bound for given residue lanes. [STATUS](STATUS.md#latest-checkpoint-genuine-shear-under-height-control-and-exact-fixed-terminal-rigidity) separates the exact new theorems from the still-open generic signed and scalar estimates.

**Latest proof update:** The entire pure even-\(t\) degree-nine shared regular square-contact chart is now closed at the sixth scale, including genuine nonflat charts and varying rank. [Adelic two-endpoint spacing](notes/adelic-two-endpoint-polynomial-spacing.md) pays a free good prime even across different real/local profiles; [all-amplitude native lifting](notes/even-degree-nine-all-amplitude-fixed-native-prime.md) and [pure axes](notes/even-degree-nine-fixed-native-prime-pure-axes.md) pay attached bad primes. [STATUS](STATUS.md#latest-checkpoint-entire-pure-even-degree-nine-shared-square-contact-chart-closed). Next: genuinely sheared degree-nine charts and exact signed/global fourth estimates, not the already-closed even case. The unrestricted eighth bound remains open.

**Latest proof update:** [all regular score-ramified native primes](notes/even-degree-nine-regular-native-ramified-all-scales.md) are now paid even on nonflat mixed degree-nine charts with large denominators. [True translated score conductors](notes/noncritical-cubic-large-score-conductor-fourth.md), [coherently coupled residues](notes/coherent-translated-score-residue-fourth-cut.md), and [small independent short-area covers](notes/independent-short-area-charts-and-active-square-lightness.md) give rigorous conditional fourth or depth-two cuts; no claim that actual common score or ordinary grids automatically supply the new hypotheses. [STATUS](STATUS.md#latest-checkpoint-all-score-ramified-native-primes-and-coherent-fourth-cuts) tracks the still-open generic scalar bound.

**Latest proof update:** the [complete mixed affine reciprocal cut](notes/even-degree-nine-affine-reciprocal-complete-cut.md) removes **all** its ramified large primes, including denominators, and finishes the entire flat pure even-t degree-nine regular square-contact case together with the older cuts. The [same-native shared-score fourth surplus](notes/same-native-prime-shared-anchor-fourth-surplus.md) and [new true ambient envelope](notes/ambient-native-fourth-via-quadratic-lattice-envelope.md) are independent progress on genuine higher mass. See [STATUS](STATUS.md#latest-checkpoint-complete-affine-flat-cut-and-a-same-native-fourth-surplus); the generic nonflat and scalar eighth bounds remain open.

**Latest proof update:** all [integral primes supporting a mixed affine chart's true score cubeclass](notes/even-degree-nine-linear-reciprocal-integral-ramification-exclusion.md) outside \(2,3\) are excluded; nonintegral integer scales have [repeated leading cubics](notes/even-degree-nine-linear-reciprocal-ramified-leading-discriminant.md), not yet globally paid. [Actual shared-state gluing](notes/two-short-opposite-chords-from-shared-own-state-gluing.md) produces true eight-distinct short gaps; [genuine mixed projective classes](notes/true-folded-projective-multiclass-cuts.md) cut additional folded off-class strata. See [STATUS](STATUS.md#latest-checkpoint-integral-ramification-excluded-and-genuine-off-class-cuts).

**Latest proof update:** [saturated real prime windows](notes/locally-saturated-own-pair-gram-windows.md) preserve genuine state overlap plus controlled mate tags; [exact corrected center-score cubeclasses](notes/true-folded-center-score-powerclass-codes.md) and [true closure/slope codes](notes/true-two-square-closure-and-slope-cuts.md) prune additional adaptive fourth branches. [Mixed affine rank pivots](notes/even-degree-nine-mixed-affine-ratio-reduction.md) remain after explicit degenerate loci were paid. See [STATUS](STATUS.md#latest-checkpoint-saturated-square-witnesses-true-folded-codes-and-affine-degeneracies). The unrestricted scalar residual is open.

**Latest proof update:** the [actual pair-state Gram](notes/actual-own-pair-state-gram-across-square-primes.md) now keeps two real own pairs across nearby square-prime witness banks; [fixed folded scores at high square pitches](notes/true-rectangle-high-square-divisor-score-fibres.md) and [true locally popular lengths](notes/native-fourth-popular-length-mask.md) reduce the adaptive fourth residual; [both axes and the mixed unsheared affine reciprocal](notes/even-degree-nine-linear-reciprocal-mixed-unsheared.md) are absolutely paid. See [STATUS](STATUS.md#latest-checkpoint-true-own-pair-overlap-fourth-cuts-and-affine-reciprocal-branches). The main scalar bound remains open.

**Latest proof update:** [true weighted scalar overlap](notes/weighted-hexagon-overlap-of-nearby-square-banks.md) forces one actual nearby-square bridge in a genuine hexagon, not a second full matching. [Divisor scalar projections](notes/scalar-divisor-orthogonality-for-native-length-banks.md) raise the necessary ordinary energy and the [adaptive signed prime lemma](notes/large-q-signed-adaptive-prime-dominance.md) localizes the independent fourth residual. [Constant flat reciprocals](notes/even-degree-nine-constant-reciprocal-flat-cut.md) have an absolute cubeclass cut. See [STATUS](STATUS.md#latest-checkpoint-genuine-weighted-bridge-and-scalar-prime-specialization).

**Latest proof update:** [coupled cyclic spacing](notes/even-degree-nine-cyclic-coupled-spacing-closure.md) proves the full regular square-contact pure even-t **cyclic** degree-nine sector at the sixth scale, all heights and shape primes; the [contact line theorem](notes/even-degree-nine-diagonal-contact-line-cut.md) supplies the other genuine coordinate direction. The general signed mean/weighted length branch still needs new work. See [STATUS](STATUS.md#latest-checkpoint-complete-cyclic-degree-nine-square-contact-closure).

**Latest proof update:** [low](notes/even-degree-nine-cyclic-low-shape-spacing.md) and [high](notes/even-degree-nine-cyclic-high-shape-spacing.md) cyclic shape heights have distinct absolute shared-curve cuts, with a remaining interior height range; [the uniform fixed-score shape cap](notes/even-degree-nine-cyclic-twist-uniform-shape-menu.md) is independent of per-curve integer point counts. [Actual diagonal-center norms](notes/true-rectangle-diagonal-center-norm-and-gcd.md) give new depth-one prunes. See [STATUS](STATUS.md#latest-checkpoint-cyclic-shape-spacing-and-native-diagonal-center-norms).

**Latest proof update:** [all general-cubic reducible columns](notes/general-cubic-reducible-native-columns.md) are removed, including exact singular-root models, and [large true diagonal square pitches](notes/true-rectangle-large-effective-square-pitch.md) give a new relative fourth-record cut. The [genuine degree-nine division kernel](notes/even-degree-nine-controlled-division-kernel.md) and [whole diagonal z-parallel contact branch](notes/even-degree-nine-diagonal-contact-line-cut.md) yield absolute shared-curve sixth cuts. See [STATUS](STATUS.md#latest-checkpoint-general-reducible-columns-and-true-effective-pitch-pruning).

**Latest proof update:** [native nonzero diagonal windows](notes/true-rectangle-nonzero-diagonal-defect-window.md) are cut at the real depth-one fourth benchmark. [Two-column widths and reducible-column deletion](notes/pinned-two-column-sextic-width-cut.md) refine the actual depth-two graph. The [noncube quotient](notes/even-degree-nine-noncube-quotient-and-cyclic-shapes.md) separates genuine moving contact from nonflat arithmetic and the [low-height packing cut](notes/even-degree-nine-low-height-cross-profile-cut.md) treats all regular square contacts in its normalized height window. See [STATUS](STATUS.md#latest-checkpoint-nonflat-contacts-and-native-rectangle-reductions).

**Latest proof update:** [affine calibrated branch velocities](notes/elliptic-affine-branch-velocity-and-nonpencil.md) extend the absolute elliptic cut to actual immersed multiple points meeting the stated affine-span test. [True degree-nine quotient profiles](notes/even-degree-nine-integral-parameter-square-contact.md) exclude distinct same-profile \(q^2\) links at good primes, without a fixed coefficient or twist. See [STATUS](STATUS.md#latest-checkpoint-calibrated-affine-branches-and-integer-degree-nine-profiles).

**Latest proof update:** [the ramified elliptic record cut](notes/ramified-one-place-elliptic-global-cut.md) deletes every bounded-degree one-place genus-one image whose true normalization map is nonimmersive anywhere. It only needs the actual first triple, not a common target curve or \(q^2\). This includes the entire degree-nine \((3,7,9)\) small-centroid pattern. A separate natural leading contact label gives a supplied algebraic selector in the immersed case. See [STATUS](STATUS.md#latest-checkpoint-absolute-ramified-elliptic-record-cut-and-the-natural-contact-label).

**Latest proof update:** [degree-nine actual pole patterns](notes/one-place-elliptic-degree-nine-poles-and-cyclic-cut.md) forbid all rational cyclic-centroid charts in the smaller pole pattern; the [genuine nonsplit length \(C_4\)](notes/nonsplit-pinned-c4-and-fixed-column-fields.md) rules out a formal split/balance implication even after same-ratio deletion, with a separate exact column-field menu cut. See [STATUS](STATUS.md#latest-checkpoint-degree-nine-pole-patterns-and-nonsplit-true-length-cycles).

**Latest proof update:** the [fixed high-genus shape curve](notes/singular-sextic-shape-faltings-cut.md) gives the entire rational \(b\ne0\) singular degree-six shared pure elliptic branch at absolute sixth scale by Faltings and the exact score cubeclass. Combined with the earlier [\(b=0\) global arithmetic count](notes/singular-elliptic-jet-global-square-contact-count.md), all shared degree-six singular pure elliptic curves are now harmless in the genuine regular square-contact extraction. See [STATUS](STATUS.md#latest-checkpoint-faltings-closes-the-nonzero-b-degree-six-elliptic-branch). The arbitrary scalar bound remains open.

**Latest proof update:** a [global actual jet count](notes/singular-elliptic-jet-global-square-contact-count.md) removes the whole shared pure \(b=0\) singular degree-six square-contact branch, including opposite local denominator choices. A [canonical integral normalization](notes/singular-elliptic-sextic-canonical-normalization.md) gives true moving-\(j\) sixth cuts with controlled 2-division input, also in \(b\ne0\) charts. See [STATUS](STATUS.md#latest-checkpoint-complete-shared-quadratic-jet-square-contact-cut-and-canonical-elliptic-normalization). The unrestricted scalar bound is not proved.

**Latest proof update:** [true elliptic curvature and denominator branches](notes/singular-elliptic-jet-curvature-and-denominator-branches.md) close the full shared singular \(b=0\) square-contact stratum for \(\beta>1/28\), and the genuine same-profile part at every positive \(\beta\), without an auxiliary fixed \(j=0\) field. [Actual clone codegrees](notes/pinned-length-codegree-dichotomy-and-split-c4.md) give cheaper hashes in the low bin and genuine four-cycles in the high bin, as well as a target-scale removal of their same length-squareclass witness family. See [STATUS](STATUS.md#latest-checkpoint-real-elliptic-jet-curvature-denominator-profiles-and-true-codegrees).

**Latest proof update:** [actual clone dictionaries](notes/clone-path-dictionary-voltage-compression.md) recover many independently hashed true turns at the local degree cost. [General-cubic length graphs](notes/general-cubic-pinned-length-graph-norm-cut.md) work at the original scale by removing the whole zero-norm sector. A [regular prime-square elliptic jet pitch](notes/singular-elliptic-jet-square-contact-pitch.md) closes a high-score controlled-support stratum at the absolute sixth scale; [true depth-one scalar codes](notes/true-rectangle-scalar-code-pivots.md) replace a two-parameter menu by one actual integer label. See [STATUS](STATUS.md#latest-checkpoint-compressed-true-cycles-general-cubic-length-graphs-and-elliptic-square-contact-pitch). The unrestricted scalar bound is not proved.

**Latest proof update:** all [true rectangular resonances](notes/true-rectangle-discriminant-pivots.md) are removed at the marked fourth scale, even when the two actual diagonal roots have large total gcd. [Integral elliptic charts with true varying \(j\)](notes/varying-j-integral-secant-models.md) now give absolute five-anchor cuts when a controlled isogeny field is verified, including an explicit eight-root off-diagonal. [Coupled \(pq^2\) lengths](notes/two-missing-turns-from-both-column-moments.md) improve the anchored multi-hole cycle upper. See [STATUS](STATUS.md#latest-checkpoint-true-rectangle-resonances-varying-j-integral-transport-and-signed-divisors).

**Latest proof update:** the [real both-column turn code](notes/two-missing-turns-from-both-column-moments.md) fills two missing A turns via four anchored B centers. [Actual depth-one off-diagonal marked tuple cuts](notes/paired-score-same-sign-length-ratio-fourth-cut.md) remove the large ordinary length-gcd sector in the signed joint-minor comparison. [Genuine five-anchor weighted quartics](notes/five-anchor-weighted-quartic-elliptic-cuts.md) are absolutely cut at the original scale if singular or carrying the stated uniform elliptic twist input. See [STATUS](STATUS.md#latest-checkpoint-both-column-turn-recovery-and-true-off-diagonal-quartic-cuts).

**Latest proof update:** [pinned stationary rectangles](notes/pinned-stationary-length-and-ordinary-energy.md) force the stronger \(n^{2+2\delta-2a-o(1)}\) necessary ordinary-energy threshold. [Actual length cycles](notes/pinned-length-graph-true-voltage-cycles.md) can separately balance all three moments on both real columns and permit a one-sided exact record recovery. [Virtual Newton selectors](notes/pure-secant-virtual-cubic-newton-slopes.md) handle pure polynomial forecasts including \(K^3=\lambda m_\theta(r)\), while [a true singular degree-six elliptic jet](notes/singular-one-place-elliptic-degree-six.md) gives a separate exact arithmetic pitch. See [STATUS](STATUS.md#latest-checkpoint-pinned-ordinary-energy-true-voltage-cycles-and-virtual-newton-slopes).

**Latest proof update:** all [pure shared normalized one-place genus-one shapes](notes/one-place-elliptic-triple-incidence.md) are now negligible at the exact eighth threshold, including singular images, by a true elliptic fixed-point obstruction and the exact triple-score cubeclass cut. [Fixed-j twist packing](notes/fixed-j-rational-points-and-pure-secant-forecasts.md) separately handles many sixth-scale charts, and [actual different-level rectangles and their carry](notes/stationary-integral-grid-lines-and-carry.md) retain the real second score without automatically promoting both columns to square depth. See [STATUS](STATUS.md#latest-checkpoint-one-place-elliptic-images-fixed-j-twists-and-exact-stationary-rectangles).

**Latest proof update:** [true pairwise cofactor conics](notes/actual-cofactor-projection-conics.md) and [native derivative-gcd pre-deletion](notes/cross-contact-critical-gcd-and-conic-valuations.md) safely operate at the forced absolute sixth scale. [Pure-cube leading-square forecasts](notes/pure-secant-conics-cubic-score-class-closure.md) remove the entire gcd hypothesis at all orientations via actual cubic score classes; [all exact equal-cofactor triples](notes/equal-secants-cofactors-absolute-sixth-cut.md) are unconditionally cut. The [joint minor mask](notes/jointly-minor-true-four-aliases.md) is now imposed on all translated aliases in the actual signed fourth transfer. See [STATUS](STATUS.md#latest-checkpoint-all-cofactor-conic-projections-native-gcd-removal-and-jointly-minor-aliases) for the still-open generic signed mean and conic-extraction problem.

**Latest proof update:** [all rational \(Q(H)\) and \(R(H)\) graphs](notes/five-anchor-rational-square-forecasts.md) have a relative cut even after five real anchors at the original affine record. The sole exact square-graph obstruction is a constant true pair sum; its arithmetic Hensel and weighted intrinsic gcd cuts are now explicit. The [anchor-critical real projection](notes/actual-anchor-critical-quadratic-projection.md) retains both its native \(q\) gain and native \(p\) pitch. See [STATUS](STATUS.md#latest-checkpoint-all-rational-defect-graphs-after-five-real-anchors).

**Latest proof update:** [any supplied fixed-score ordinary–square curve](notes/ordinary-square-curve-cuts-at-fixed-cubic-level.md) now gives the desired \(M^\eta n\) **conditional fibre** at every density; the generic dispersed fibre remains open. [Deep two-root flowers](notes/depth-two-hexagon-fixed-own-chord-flowers.md), [true grid intersections](notes/deep-prime-square-intersection-carry-free-grids.md), and [actual weighted arc cuts](notes/large-q-true-weighted-rational-arc-cut.md) specify the distinct remaining common-depth-two and depth-one obstructions. See [STATUS](STATUS.md#latest-checkpoint-fixed-score-curve-theorem-and-true-deep-contact-geometry).

**Latest proof update:** [arbitrary whole-anchor height menus](notes/fully-locked-arbitrary-horizontal-menus.md) work at the genuine full lock; [native value](notes/locked-q-native-cross-value-transport.md) and [native affine transport](notes/locked-q-native-affine-endpoint-transport.md) work at the separate ordered \(q\)-row lock. [Shifted class products](notes/translated-actual-channel-product-class-fibres.md), [actual pole resultant roots](notes/actual-resultant-squares-at-private-poles.md) and [truncated class span rank](notes/truncated-squareclass-span-and-superlog-rank.md) give new distinguishable arithmetic structure without closing the global mean. See [STATUS](STATUS.md#latest-checkpoint-true-native-value-transport-and-arbitrary-locked-height-menus).

**Latest proof update:** [fully private true odd contacts](notes/high-mixed-rectangle-completely-private-odd-contacts.md) now work for separate full-block masks; [one real root conditioning](notes/root-conditioned-bidirected-odd-moduli.md) gives simultaneous bidirectional allocation. [Reverse endpoint class rank](notes/reverse-actual-endpoint-class-rank.md) proves an independent multiquadratic determinant cut, and the [true six-root depth strata](notes/large-q-hexagon-prime-power-depth.md) remove common depth three and relate common depth two to ordinary energy. See [STATUS](STATUS.md#latest-checkpoint-reverse-endpoint-class-rank-and-actual-prime-power-strata).

**Latest proof update:** [actual two-channel factorization](notes/actual-endpoint-two-prime-channels.md), [uniform fixed-height class fibres](notes/endpoint-conjugate-norm-and-odd-classes.md), and [true cross-block odd contacts](notes/true-cross-block-odd-endpoint-contacts.md) give new compatible extraction at the original mixed scale and a different [typed cut on the locked row](notes/locked-q-endpoint-channel-radicals.md). [Large-\(q\) six-root norm](notes/large-q-hexagon-actual-cap-banks.md) reaches the right scale once a pair of short real length windows is supplied. See [STATUS](STATUS.md#latest-checkpoint-actual-odd-endpoint-channels-and-true-six-root-norms).

**Latest proof update:** [two-endpoint virtual codes](notes/two-endpoint-virtual-edge-and-score-codes.md), [fixed products](notes/virtual-invariant-product-and-mobius-codes.md) and [actual endpoint tags](notes/actual-vertex-and-virtual-defect-score-code.md) give genuine joint arithmetic and fresh ordinary radicals; [direct large-\(q\) locking](notes/locked-q-row-octagons-or-large-q-hexagons.md) gives a new exact weighted alternative. See the [latest STATUS](STATUS.md#latest-checkpoint-true-two-endpoint-codes-and-a-forced-large-prime-alternative).

**Latest proof update:** [sharp localized sixth moments](notes/short-ap-sixth-and-adaptive-long-score-bands.md) imply new true long-chord-band cuts and the [fat progression bound](notes/fat-short-progression-sixth-decoupling.md). [Actual invariant anchors](notes/anchored-invariant-mark-river.md) propagate a growing family, and the [true two-sided switches](notes/opposite-axis-two-switch-joint-cut.md) reach the original mixed scale on their marked sector. See [STATUS](STATUS.md#latest-checkpoint-sharp-narrow-chord-counts-and-jointly-transported-actual-anchors).

**Latest proof update:** [absolute class pencils](notes/polarized-absolute-class-pencils.md) simultaneously keep fixed-rank thinness and genuine local splitting, and [anti-axis hexagons and alternating contacts](notes/anti-axis-six-root-hexagons-and-theta-compression.md) separate the actual shared-root counts from the generic opposite-axis gap. See [STATUS](STATUS.md#latest-checkpoint-absolute-class-pencils-and-alternating-true-contacts) and the [durable next step](checkpoints/cubic_5737_and_cycles.md#follow-on-absolute-class-pencils-and-alternating-true-contacts).

**Latest proof update:** [the combined squareclass](notes/combined-mark-quadratic-class-bound.md) uniformly controls one class at a fixed exact level for all depressed cubics; [actual own-\(p\) paths](notes/axis-diverse-shared-root-theta.md) have genuine CRT recovery at both terminals. See [STATUS](STATUS.md#latest-checkpoint-combined-quadratic-classes-and-actual-double-terminal-paths) and the [durable next step](checkpoints/cubic_5737_and_cycles.md#follow-on-combined-quadratic-classes-and-actual-double-terminal-paths).

**Latest proof update:** [actual root–colour theta](notes/exact-root-colour-cycles.md) gives a shared-endpoint exact reconstruction at one high fibre; [asymmetric depth one](notes/low-sixth-asymmetric-depth-one.md) strengthens the local direction information in its proved parameter windows. See [STATUS](STATUS.md#latest-checkpoint-actual-rootcolour-theta-and-an-asymmetric-depth-window).

**Latest proof update:** [the exact cubic direction discriminant](notes/marked-primitive-direction-discriminant.md) and [two shared virtual chords](notes/shared-virtual-chord-moduli.md) give new true geometric and arithmetic constraints at one exact level. See [STATUS](STATUS.md#latest-checkpoint-exact-direction-discriminant-and-shared-virtual-centres).

**Latest proof update:** [private true direction moduli](notes/true-length-area-power-classes.md), [actual-root virtual chords](notes/virtual-chord-centre-power-sieve.md), and [absolute marked primitivity](notes/record-absolute-mark-primitivity.md) now give separate restrictions valid in the exact rich hierarchy. Start from [STATUS](STATUS.md#latest-checkpoint-private-direction-and-actual-root-virtual-moduli).

**Latest proof update:** [integer composed secants](notes/composed-secant-conic-and-singular-cubic.md) handle conics and singular cubics, [true area strips](notes/primitive-length-area-strips.md) keep exact level and lattice density, and [record overlapping primitivity](notes/record-overlapping-primitivity.md) controls large scalar gcds even with a shared endpoint. See [STATUS](STATUS.md#latest-checkpoint-integer-secants-area-strips-overlapping-primitivity).

**Latest proof update:** [the exact-level versus congruence analysis](notes/marked-classes-exact-versus-congruence.md) gives a proved curve-cover restriction on the actual marked hierarchy and two explicitly different model barriers. The generic exact integer carry is still missing. See [STATUS](STATUS.md#latest-checkpoint-genuine-curves-and-the-missing-integer-carry).

**Latest proof update:** [linear-score composed forecasts](notes/linear-score-composed-defect-predictors.md) now close the full cubic-polynomial bad-denominator case at the true fully locked scale and give a two-root high-depth cutoff in greater degree. See [STATUS](STATUS.md#latest-checkpoint-genuine-bad-denominator-composed-forecasts).

**Latest proof update:** the [fully locked implicit cut](notes/fully-locked-implicit-defect-predictors.md) also handles the rational-root completion sector without forecasts, the two-axis coprime composed case, and supplied numeric mark ratios. The [depressed class-field reduction](notes/depressed-whole-defect-class-torsion.md) identifies the exact weighted torsion input beyond pure cubes. See [current STATUS](STATUS.md#latest-checkpoint-fully-locked-implicit-forecasts-and-depressed-whole-classes).

**Previous proof update:** [global rational and implicit forecasts](notes/global-horizontal-rational-predictors.md) are now cut at absolute fifth-power scale even across four different crossed primes; start from [current STATUS](STATUS.md#latest-checkpoint-cross-colour-rational-and-implicit-defect-predictions) and the [latest successor](checkpoints/cubic_5737_and_cycles.md#follow-on-cross-colour-rational-and-implicit-defect-predictions).

**Previous proof update:** the [fully locked ordinary-defect cut](notes/fully-locked-horizontal-polynomial-predictors.md) removes equal \(H\) and supplied bounded-degree horizontal predictions at the true labelled threshold. It also forces genuine squareclass diversity **inside** each rich colour. See [current STATUS](STATUS.md#latest-checkpoint-fully-locked-polynomial-ordinary-defect-cut) and the [latest successor](checkpoints/cubic_5737_and_cycles.md#follow-on-fully-locked-horizontal-polynomial-predictors).

**Previous proof update:** the [exact genuine mod-seven obstruction](notes/genuine-mod7-cubic-chart-barrier.md) puts both true four-exclusive blocks outside all degree-\(\le3\) polynomial charts through a rational parameter. Consult [current STATUS](STATUS.md#latest-checkpoint-genuine-mod-seven-cubic-chart-obstruction) and the [latest successor](checkpoints/cubic_5737_and_cycles.md#follow-on-an-exact-escape-from-all-cubic-polynomial-charts).

**Previous proof update:** [all pure-cube polynomial twisted-cubic charts](notes/all-pure-cube-polynomial-twisted-cubics.md) are now counted without supplying a span or height. This closes only that stratum; start from [current STATUS](STATUS.md#latest-checkpoint-all-pure-cube-polynomial-twisted-cubic-charts) and the [latest successor](checkpoints/cubic_5737_and_cycles.md#follow-on-close-the-pure-cube-polynomial-twisted-cubic-stratum).

> **Research update:** Read the new top section of [STATUS.md](STATUS.md#latest-checkpoint-whole-defect-squareclasses-and-polynomial-twisted-cubics) before acting on the historical priority list below. The nonzero equal-resultant diagonal is closed in all densities; the suggested local fixed-(level, ordinary defect) divisor bound is false. The same original triple-product cube-class stratum is now closed at critical or higher density for all fixed cubics. The generic separated off-diagonal and unequal original classes remain open. The formerly missing quantitative #5737 is the public Discussion, not a pull request; consult the current exponent audit and continuation before using the historical plan.

## 2026-11-30 — adaptive secant ratios, stationary derivative rank, and distinct aliases

[Two exact secant selectors](notes/adaptive-exact-secants-and-absolute-sixth-cut.md) give an absolute sixth-scale upper even for lists conditioned on three actual roots, without locking or summing a prime. [Stationary score bins](notes/stationary-score-triangle-derivative-rank.md) force power-many true derivative directions if the deep branch survives, while a [real finite repeated-hub fixture](notes/stationary-star-nontruthful-third-secants.md) refutes automatic deeper third secants. [Fourth bank alias reduction](notes/large-q-four-distinct-score-alias-reduction.md) removes all repeated index partitions. [Actual private conductors](notes/native-mate-private-triple-conductors.md) partly identify new prime support, but not its local character values. **OPEN:** distinct alias/cross-derivative mean or a forced arithmetic selector. [Detailed successor](checkpoints/cubic_5737_and_cycles.md#follow-on-adaptive-secants-stationary-derivative-rank-and-distinct-aliases).

## 2026-11-30 — classical-minor phase transfer, triple reciprocity, and deep secants

[Actual depth-one phase mass](notes/large-q-hexagon-off-native-grid-transfer.md) survives outside broad reduced rational arcs and on most independent translated prime grids; a single grid has a genuine obstruction to any uniform bound. The [required fourth bank mean](notes/large-q-row-bank-fourth-benchmark.md) is quantified but not achieved. The [explicit pure-cube reciprocity](notes/signed-triple-brauer-reciprocity-and-fresh-conductor.md) has mostly blind native axes and provably large outside conductors. The [deep secant lemma](notes/secant-third-point-deep-lattice.md) cuts a distinct truthful extra third-intersection condition at fixed \(q\). **OPEN:** many-prime cross-cell upper, or additional true arithmetic relations that cover the generic equality. [Detailed successor](checkpoints/cubic_5737_and_cycles.md#follow-on-classical-minor-phase-transport-brauer-conductors-and-deep-secants).

## 2026-11-30 — two-place incidence and height-free denominator bounds

A full actual triple outside [the explicit type of exceptional locus](notes/two-place-triple-incidence-exceptional-locus.md) specifies only boundedly many geometric two-place rational curves on its true score. The [height-free multi-pole lemma](notes/height-free-multipole-rational-curve-count.md) makes each curve divisor-thin, yielding a real same-curve sixth-scale count, and a pure cubic same-normalized-shape eighth-scale count even with unequal triple scores. [The boundary of the method](notes/two-place-cubic-twist-obstruction.md) includes generic nodal three-place cubics. **OPEN:** a forced shared-shape or independent phase estimate in the remainder. [Detailed successor](checkpoints/cubic_5737_and_cycles.md#follow-on-two-place-incidence-and-height-free-multi-pole-bounds).

## 2026-11-30 — global rational boundary deletion and complete native class code

[All bounded-degree one-place rational triples](notes/one-place-triple-surface-record-cut.md), and [rational triples with fixed infinity images](notes/fixed-boundary-rational-triple-curve-cut.md), can be deleted at the absolute fifth scale by exposing the triple first; no curve list is needed. The [pure-cube refinement](notes/bounded-degree-one-place-fermat-triple-cuts.md) additionally finds a finite score cubeclass menu. [Multi-pole forecasts](notes/five-anchor-multipole-rational-curves.md) are thin with a supplied rational parametrization. A [single actual shifted class](notes/one-squareclass-codes-entire-native-block.md) also codes an entire genuine block at the original marked scale. **OPEN:** generic fixed-level weight outside these geometric cuts, and an actual inverse forcing a short class/curve relation or another unconditional mean. [Detailed successor](checkpoints/cubic_5737_and_cycles.md#follow-on-global-rational-boundary-deletion-and-one-class-full-blocks).

## 2026-11-30 — polarized charts, native shifted classes, and row-wide determinant

The [polarized chart](notes/five-anchor-rational-polarized-forecasts.md) now handles every supplied bounded-degree rational graph at the original record, even its singular triple-cone case. [Shifted true resultants](notes/native-resultant-shift-curvature-and-balancing.md) force a power-sized class spread plus jointly private odd moduli and true native parity. [A row-wide \(q\)-adic determinant](notes/anchored-row-wide-pad-det.md) automatically supplies an auxiliary curve within a real third square row, but only at an explicitly stronger exponent or shorter digit box. **OPEN:** generic class or curve selection from previously known data, or an absolute across-row/all-prime count. [Detailed successor](checkpoints/cubic_5737_and_cycles.md#follow-on-polarized-charts-native-class-spread-and-row-wide-determinant).

## 2026-11-30 — implicit conics and actual ordered-lock rational codes

After five real anchors every supplied conic in \((H,Q)\) or \((H,Q-\lambda H^2)\) is now divisor-thin even through all three virtual points. See [the conic proof](notes/five-anchor-implicit-conic-forecasts.md), including the genuinely genus-one frontier for general weighted quartics. Separately a single rational entry in a rank-one matrix of four genuine gaps encodes the whole block and admits the native \(q\) shift sieve even at \(q\)-only lock. In deep flowers the true third \(q^2\)-row automatically gives a \(p,q^2\) line cover, whereas fixing the true third sum is a different coefficient-height determinant cut. **OPEN:** force an affordable selector (not merely an arbitrary supplied list) or close the unrestricted weight directly. [Detailed successor](checkpoints/cubic_5737_and_cycles.md#follow-on-implicit-conics-native-codes-and-third-row-line-covers).

## Repository

https://github.com/Su-long-ai/math

Start by reading, in this order:

1. `STATUS.md`
2. `checkpoints/goldbach_checkpoint_2026-11-30.md`
3. `notes/four-point-cubic-resultant.md`
4. `notes/resultant-diagonal-energy.md`
5. `notes/fixed-h-to-shifted-sixth-moment.md`
6. `notes/lai-wu-2026-chord-route.md`
7. `notes/six-chord-restricted-energy.md`
8. `GoldbachResearch/Resultant.lean`

## Primary target

Task:
`L-goldbach-cut-5b31165ddb202c44682a5942`

Recovered formal state: the main Lean proof has one remaining `sorry`.

Target scale:
[
T(A)ll_{P,arepsilon} M^arepsilon |A|^5.
]

Remaining density regime:
[
0<arepsilonle rac12,qquad
M^{arepsilon/2}<|A|<M^{1-arepsilon/2}.
]

Additional recovered residual assumptions:

[
|2A-2A|>M^{arepsilon/2}|A|
]

and

[
|h|>M^{arepsilon/4}.
]

Thus the last case is simultaneously:
- middle-density;
- large additive doubling;
- large ordinary defect;
- nondegenerate;
- reduced to long/full-length cubic chords in the recovered `#5737` branch.

## Already closed / do not redo

Do **not** spend time reproving:

- large-(arepsilon) regime;
- sparse (A) regime;
- ultra-dense (A) regime;
- small-(|2A-2A|) branch;
- small ordinary-defect branch;
- fixed ordinary-defect (h) slice;
- single/double (P)-subsum degeneracies;
- naive "12 distinct endpoints imply six-chord system empty" — this is false and an explicit counterexample is in `STATUS.md`.

The fixed-(h) slice already achieves the desired scale. The unresolved issue is global aggregation without restoring an ambient (M)-loss.

## Exact algebraic invariant now available

For one ordered block ((a,b;c,d)), define
[
h=(a+b)-(c+d),
]
[
q=(a^2+b^2)-(c^2+d^2),
]
[
ell=(a^3+b^3)-(c^3+d^3),
]
[
R=(a-c)(a-d)(b-c)(b-d).
]

Exact identity:
[
oxed{
h^4+3q^2-4hell=12R.
}
]

This is proved algebraically and the core identity is formalized in Lean.

Interpretation:
- (R) is translation-invariant shape data;
- if (h
e0), then (q) pins down the common translation of a fixed shape;
- fixed ((h,q,ell)) has divisor-type multiplicity (M^{o(1)}).

## Recovered fixed-h barrier

Fixing (h) preserves both a linear-sum difference and cubic-sum difference for two triples, which gives a divisor-type bound.

Summing over (h) deletes the linear constraint and leaves a shifted cubic sixth correlation
[
sum_v r_3(v)r_3(v-L),
qquad L
e0.
]

Do not replace the residual by a generic sixth-moment problem unless you also retain the original nondegeneracy/long-chord information; that loses exactly the structure needed.

## New partial result: equal-resultant diagonal

For fixed ((ell,R)), ((h,q)) lies on
[
h^4+3q^2-4ell h-12R=0.
]

On the nonzero branch this plane quartic is absolutely irreducible. Bombieri--Pila gives
[
m(ell,R)ll_eta M^{1/2+eta}.
]

Therefore the equal-resultant diagonal contribution satisfies
[
T_{mathrm{diag},R}
ll_eta M^{1/2+eta}|A|^4.
]

Hence for
[
|A|ge M^{1/2}
]
this diagonal is already at the target scale
[
M^eta |A|^5.
]

This is a genuine partial closure.

## Recovered six-chord core

The internal reduction `#5737` was summarized as six full-length cubic chords
[
v_i=a_i^3-b_i^3
]
with 12 distinct endpoints and relations
[
v_1-v_2=v_4,
]
[
v_1+v_3=v_5,
]
[
v_1-v_2+v_3=v_6.
]

Correct parameterization:
[
(v_1,ldots,v_6)
=
(x+z, z, y, x, x+y+z, x+y).
]

This yields a restricted additive-energy object for the long cubic-chord value set (C):
[
N_6(C)
le
sum_{xin C}|Ccap(C-x)|^2.
]

The translation parameter (x) itself must be a long cubic chord. Do not discard that restriction by replacing the object immediately with the full ordinary additive energy unless justified.

## Best current route

Highest expected-value route:

1. Decompose the fixed cubic-defect fiber by the resultant (R).
2. Equal-resultant diagonal is partly controlled already.
3. Attack (R
e R') off-diagonal using the exact identity
   [
   3(q^2-q'^2)-4ell(h-h')+(h^4-h'^4)=12(R-R').
   ]
4. Preserve the large-defect and long-chord hypotheses through any Cauchy/energy step.
5. If high energy produces a structured long-chord set, use the new Lai--Wu 2026 chord machinery:
   - Proposition 5.5: fixed nonzero vertical displacement has divisor-type multiplicity;
   - Proposition 5.9: short horizontal windows of polynomial chords must expand.
6. Aim for an inverse theorem:
   high nondegenerate cubic collision count
   (Rightarrow)
   a long-chord set with anomalously small difference set
   (Rightarrow)
   contradiction with chord expansion and/or the already-assumed large additive doubling of (A).

## Highest-priority missing data

The main missing bridge is quantitative:

- exact (sigma(arepsilon)) from `CubicShortIntervalRigidity`;
- exact pre-`#5737` energy/square-sieve inequality;
- exact definitions of the old square-sieve variables (u,v).

If these cannot be recovered, rebuild the bridge from the fixed-(ell) fiber using the resultant invariant rather than trying to reconstruct the old proof verbatim.

## What would count as real progress

Any of the following is useful:

1. A proof that the resultant off-diagonal is
   [
   ll M^arepsilon|A|^5.
   ]
2. A stronger fixed-(ell) nondegenerate fiber bound
   [
   c_ellll M^arepsilon|A|.
   ]
3. A quantitative inverse theorem turning large fixed-(ell) energy into small doubling of a long-chord set.
4. A rigorous bridge from the six-chord restricted energy to Lai--Wu Proposition 5.9.
5. A counterexample showing one of the current candidate lemmas is false.
6. Lean-ready lemmas that directly match the final residual and reduce the remaining analytic input.

## Working rules

- Distinguish proved statements from heuristics and experiments.
- Do not claim the final theorem is solved without a complete exponent chain.
- Prefer global expected gain over local prettiness.
- Reuse existing notes/Lean code instead of rebuilding.
- Commit every durable result to this repository.
- Update `STATUS.md` after a substantive result.


## 2026-12-02 — adjacent cross-transition row collision paid

Current integrator source: notes/integrator-two-transition-cycle-code.md, §7–8, with exact regression experiments/integrator_adjacent_cross_transition_row_checks.py.

For a fixed nonzero carry \(t\) divisible by \(p\), and nonzero cross-transition row
\[
\rho\equiv P(z)-P(x)\equiv P(w)-P(y)\pmod p,
\]
the number of records containing any one prescribed physical root and this \(\rho\) is \(M^{o(1)}\) when \(p\asymp M\). Proof: one partner endpoint has at most three residue roots and \(O(1)\) physical lifts; the other chord has a fixed nonzero exact cubic difference and hence at most \(2\tau(|D|)=M^{o(1)}\) completions.

Greedy thinning removes same-\(\rho\) pairs that share any physical root at only a subpower cost. Therefore every retained A05 simple cycle is properly edge-coloured by \(\rho\) (adjacent edges have different \(\rho\)); this is not global rainbow and does not control root-disjoint same-row pairs. The weighted fixed-lag same-row operator remains open, now restricted to root-disjoint pairs.

Regression passed on exhaustive \(X^3\) cells \((p,M,t)=(31,34,3906)\) and \((37,40,30303)\), retaining 34/72 and 43/90 records respectively.

Latest branch negative control: B10 checkpoint 05 exhibits four high-height root-disjoint \(C_7\)'s in a pure-cube subgroup identity component at \(p=1009\), but all seven exact \(t_i\) and primitive \(T_i\) are distinct; exhaustive \(2^{21}\) one-extra-lift assignments do not create a common exact \(t\). Thus common exact \((p,t,T)\) remains essential before using B04 holonomy.


### Stronger cycle consequence

The same-\(\rho\) conflict thinning gives local forbidden-edge parameter \(s=1\) at every graph vertex. Apply the conflict version of Janzer's even-cycle theorem with equality of \(\rho\) included as a forbidden relation, alongside A05's existing palette. Each extracted cycle is then globally rainbow in \(\rho\); edge deletion preserves the condition, so the packing can be repeated. The remaining same-row operator is supported only on pairs from different cycles, which are root-disjoint.


## Latest auxiliary branch snapshot — 2026-12-02

B03's genus-two moving exceptional locus and \(21n\) fixed-\(\Sigma\bmod p\) slice are proved, but the projective height \(H_{\mathcal E}(\mu,\nu)\) is not yet B01's primitive-gap height. B06 proves only one supplied normalized-chord AP bound, not a bank bound. B07's near-\(N\) two-prime saving is conditional on a p-matching and uniform q-bank. B08's line direction criterion is square-product plus cube-class; finite scans are not global. B09's audited incidence theorems do not attach to the exact colored one-record lift. Do not overstate any of these as main closure.

B04 now has both finite and infinite tangent charts for the rooted Jacobi color. B10's high-height subgroup cycles are a modular identity negative control only: they fail common exact \((p,t,T)\). B02's current infinite positive-root depth-one family and \(\Omega\) regression are verified on its branch.

The main integrator has added a cross-transition row \(\rho\) whose equality is a Janzer forbidden-edge relation with local parameter one after thinning. Use it together with B04's \((\Omega/g,\ell)\) tangent color to extract cycles rainbow in both; the remaining weighted same-row operator is cross-cycle and root-disjoint. Keep common exact \((p,t,T)\), midpoint \(\Sigma\), and original row weights. Main proof remains OPEN.


## 2026-12-02 late handoff — exact traversal sign and shared-anchor jet frontier

Read the latest main, A03, A05, B03, B04, B06, and support-integration branch heads before continuing.

1. **Use the correct cycle orientation.** A05's stored graph is bipartite; an undirected cycle alternates native forward/backward edges. In traversal coordinates \(t_i=(-1)^{i-1}\sigma t\), and the exact adjacent turn is
\[
D_i=(\Sigma_{i+1}-\Sigma_i)/2=P(d_i)-P(c_{i+1}).
\]
Do not use \(D_i=t+(\Sigma_{i+1}-\Sigma_i)/2\) on a generic bipartite cycle. The cross-row congruence \(D_i\equiv\rho_{i+1}-\rho_i\pmod p\) remains correct. On backwards edges invert the B04 correspondence and sign every exact lift identity. The mod-\(p\) conic regression is not an exact common-\(t,T\) witness.

2. **Exploit the cycle packing globally.** There are \(\gg n^{1+\gamma-o(1)}\) edge-disjoint fixed-length cycles on at most \(n\) physical vertices. Hence one anchor belongs to \(\gg n^{\gamma-o(1)}\) cycles. They are edge-disjoint but may share further vertices. Their B04 return germs have one common anchor and the same native exact \((p,t,T)\) provenance.

3. **Use the exact jet obstruction.** For nontrivial multipliers, pairwise second-order commutation forces a common \(\chi=a/(\lambda(\lambda-1))\). In the tangent-to-identity case, the fourth-order coefficient is \(ac(c-a)+bc-ad\), or \(ac(\psi(F)-\psi(G))\) with \(\psi=b/a-a\) when both quadratic coefficients are nonzero. For three paths with common multiplier, the fourth-order commutator is the signed area determinant of \((\nu_i,\mu\kappa_i-\nu_i^2)\). Exact rational regression is committed.

4. **Use the support results without gluing witnesses.** The native prescribed-turn-modulus graph has \(p\asymp n^2\), arbitrary \(m\le n^{\gamma-\epsilon}\), and a two-increment path code. The common curved-score packet has a different smaller-prime \(p\asymp n^{1+\delta/2}\) and a different energy-sealed clique. The q-chart blocks physical-vector parallelograms, not arbitrary scalar equalities.

The exact next task is to express the full-cycle jet invariants as bounded-degree functions/varieties of a suitable exact turn-code on the common \((p,t,T)\) support, or to prove a direct subpower bound for cycles with a fixed jet invariant. Keep the original \(1/N_g\) normalization and all physical lifts. Do not report a finite-field B04 witness as an integer counterexample or proof.


## 2026-12-02 late handoff — global B09/A01 transfer is now the lead

Read main B08 checkpoint 08, B09 checkpoint 08, support-integration padded dual-prime inverse and finite-jet voltage obstruction, plus current A01/B01/B03/B07/A05 logs.

### Exact new facts to preserve

1. **B08 high-high cycle:** the genuine bipartite \(C_{10}\) in \`auxiliary/B08/checkpoint-08-bipartite-high-high-c10.md\` has common \((p,t,g_0,h_0,T,\eta)=(20231,40462,1,2,20231,0)\), thirty distinct physical roots, both switch heights high, five B04 colors rainbow, integer \(\Omega\) rainbow, and gcd of actual turns \(2\). It is finite and lacks the full A05 \(h,A,B,C,R,\Omega,N\) palette. Checkpoint 07's merged-side DAG conclusion is withdrawn.

2. **B09 exact anti-diagonal:** \(t_++t_-=0\) is an exact integer identity and forces \(T(V_0)+T(V_1)=C\). The cubic pair-score fibre is \(M^{o(1)}\), including its exceptional norm level. For fixed \(C\), there are \(n^{2+o(1)}\) physical pair-pairs; fixed \((C,\beta)\) has \(M^{o(1)}\) fibre. The two Bessel endpoint energies are \(n^{2+o(1)}\), still multiplied by the original \(1/(N_gN_h)\).

3. **A01 color operator:** on a fixed common-neighbor fan, the anti-diagonal produces arbitrary complex \(b_V\) with \(\|b\|_2^2\le n^{2+o(1)}\). The one-anchor genuine-prime partition gives
\[
\sum_p\left|\sum_{V:p_i(V)=p}b_V\right|^2\le n^{3+o(1)}.
\]
This is the correct local saving. The global covariance-to-fan transfer is still open; B09's conic prime is not automatically any \(p_i(V)\).

4. **Padded dual-prime inverse:** support-integration now supplies excessive true eight-root energy at two independent prime banks for every relevant amplitude/density, with \(pq\mid t\) and both components generic. This is a stronger inverse input, not an upper bound and not proof that \(p,q\asymp M\).

5. **Finite-jet no-go for arbitrary long cycles:** the \(J_d(\mathbb F_p)\) voltage lift plus Janzer extraction can produce many edge-disjoint cycles flat to any fixed \(d\), at a cycle-length cost \(k>(1+2d)/\gamma\). Do not use “many cycles share an anchor” to infer a nonzero fixed commutator jet. Short prescribed cycles or full-series arguments remain possible.

### Next proof task: explicit global linearization

Start from the actual A01 expansion
\[
\sum_{p,t}\left|\frac1{n^2}\sum_g\frac{C_g(t)}{N_g}\right|^2
=
\frac1{n^4}\sum_{p,t,g,h}\frac{C_g(t)\overline{C_h(t)}}{N_gN_h}.
\]
For each surviving A04 opposite-lift atom, apply the exact A02 dictionary to obtain \(T(V_0)+T(V_1)=T(U_0)+T(U_1)\). Group by the exact outer score sum \(C\), retain the B09 conic phase and both exact lifts inside the coefficient, and define the complementary-score vector \(b_V\). Then determine whether the original row-normalized covariance is a controlled sum of the A01 one-anchor prime-color class-squares.

The proof must explicitly account for:
- multiplicity when the outer pair score \(T(U_1)\) is fixed by \(C-T(U_0)\);
- which of the three A01 colors \(p_i(V)\) is actually available on the indexed inner vertex;
- the fact that the B09 conic prime is a separate label unless an exact identification is proved;
- the original \(1/(N_gN_h)\) factors, never replaced by crossed-row populations;
- the number of outer \((U_0,U_1,C)\) slices and their overlap, so no uncharged \(n^2\) or \(n^4\) summation loss is hidden.

A successful global bound should land at \(n^{5+o(1)}\) before the outer \(n^{-4}\), matching the A01 target. If the slice count prevents this, isolate the exact missing multiplicity and attack it with B01's phase-or-lift dichotomy or B03's two-lift tracker. Do not claim the local \(n^3\) fan bound already closes the global problem.

### Parallel next task

On the A05 common exact-selector cell, quantify the union of the two low-height switch branches. If their deletion leaves \(n^{1+\gamma-o(1)}\) edges with the full A05 palette, run the existing Janzer extraction there. Otherwise classify the low-height components and use the exact primitive determinant / lifted shift to pay them. Keep B08's C10 and A08.20 matching as distinct finite controls.

No fixed finite-jet nonflatness claim on arbitrary long-cycle families; no scalar-eighth closure is claimed.


## 2026-12-02 follow-on — exact switching-prime split and fan-overlap target

For same-level records \(e_{00}=(U_0,V_0)\), \(e_{11}=(U_1,V_1)\),
\[
T(U_i)-T(V_i)=t,\qquad
\Delta=T(U_1)-T(U_0)=T(V_1)-T(V_0).
\]
Then the crossed levels are exactly \(t-\Delta,t+\Delta\), and both switching chords \(U_0\leftrightarrow U_1\), \(V_0\leftrightarrow V_1\) have exact difference \(\Delta\).

Use the following split without assuming its favorable side:
1. A02 already pays \(p\mid\Delta\), so the original prime \(p\) cannot mark the switching chords.
2. If some external first-range prime \(r\ne p\) divides \(\Delta\), both switching chords are \(r\)-marked. If \(r\mid t\) too, the crossed records \(t\pm\Delta\) are also \(r\)-marked. This is the B07 external-turn / second-rectangle branch.
3. If no useful \(r\) divides \(\Delta\), retain \(\Delta\) as an exact lift variable and use B01's phase-or-lift split plus B03's fixed-anchor \((U,V)\) windows. The padded inverse's \(q\mid t\) does not imply \(q\mid\Delta\).

For the remaining global fan transfer, define
\[
\mathfrak d(V,V')=\sum_U a(U,V)a(U,V')
\]
for the actual A01 weighted graph. Prove that enough of B09's exact anti-diagonal mass \(T(V)+T(V')=C\) lies on pairs with large \(\mathfrak d(V,V')\), or pay the low-codegree part using the exact A02/A09 transition code. Large \(\mathfrak d\) permits insertion of a genuine shared anchor \(U\), after which the arbitrary complex vector from B09 checkpoint 08 can be fed to A01's prime-color large sieve. This is a precise bridge target, not a proved result.


## 2026-12-02 latest handoff — power-high even-cycle packing

B08 checkpoint 09 is a proved conditional transfer, not merely a numerical witness. From A05's maximal-band cell and the existing two-switch low-height theorem, deleting every row containing an \(\alpha\)-low or \(\beta\)-low record at threshold \(H=n^{\gamma/3-\theta}\) leaves \(n^{1+\gamma-o(1)}\) rows. Every record in a retained row is high in both switches. One record per row inherits the full A05 palette; Janzer then gives \(n^{1+\gamma-o(1)}\) edge-disjoint physical even cycles in the same \((p,t,T,\eta)\) cell. Keep the exact threshold \(n^{\gamma/3-\theta}\); do not relabel it \(\sqrt p/4\).

Next improve the per-line low-height fibre **inside** the common primitive determinant / common lifted-shift / two-unit-row subcell. The global bound \(O(M^\epsilon n)\) per affine gap line is sharp on A08's affine matching, so any gain must use the extra common-cell selectors and pay exceptional components explicitly. This is now a better route than trying to prove high-high cycle existence from scratch.

The new main regression \`experiments/integrator_b04_alternating_even_commutator_checks.js\` verifies the finite alternating six-cycle pair and exact return-map commutator. It has substantial cross-cycle overlap and a repeated A05 \(h\)-color; it is not an accepted full-palette cycle packing. The workflow step has been added; inspect its run before treating the regression as CI-verified.

The finite-jet voltage obstruction remains in force: power-high cycle packing does not by itself imply a nonzero prescribed finite commutator jet on arbitrary longer cycles.


## 2026-12-02 newest handoff — stop improving a single low-height line

B08 checkpoint 10 is a growing counterexample to any claim that common \((p,t,T,\eta)\) plus two injective nonzero row colors forces power-high switches: the A08.17 affine family has both heights bounded by 211 and 13, is root-disjoint after conflict thinning, and has \(R_p(t)\asymp n\). It is only a matching. The low-height problem is now a **many-direction packing** problem: can \(n^{1+\gamma}\) records occupy many low-height directions in one exact cell, or must their interaction create an obstruction?

B03 checkpoint 03 supplies the main new tool and B04 interface:
- the four-coordinate internal turn code \((D_1,Q_1,D_2,Q_2)\);
- avoidance of any pre-supplied \(n^{\gamma-\epsilon}\) menu of bounded-degree hypersurfaces while retaining \(n^{1+3\gamma-o(1)}\) root-private paths;
- at most twelve residue realizations of the middle edge per code;
- bounded-degree algebraic dependence of middle-edge tangent/second-jet data on that code.

If a chosen jet invariant is nonconstant on the retained code component, level-set avoidance forces \(n^{\gamma-\epsilon}\) distinct middle-edge jet values. The missing bridge is a theta/common-boundary path system so that outer path maps cancel and the middle-edge jet becomes a path-cycle invariant. The code does not determine the outer companion roots, so do not claim full path-germ or cycle-germ decoding.

The latest support-integration inverse preserves four independent private physical contact primes across two true frozen records, alongside common smooth native marks, for all relevant amplitude/density. These primes are auxiliary owner labels, not automatically A01/B09 native colors. The needed estimate must sum them jointly over rows and exact \(t\).

For B09/A01 use the exact global targets in notes/integrator-cofactor-row-color-jacobi-bridge.md:
\[
\sum_{g,\rho,S}\frac{\sqrt{A_{g,\rho,S}B_{g,\rho,S}}}{N_gN_{-\rho}}
\ll n^{-1+o(1)},
\]
and
\[
\frac1{n^4}\sum_{g\ne h,t\ne0}\frac{C_g(t)C_h(t)}{N_gN_h}
\ll n^{-1+o(1)}.
\]
Keep the row weights, exact lifts, and all A02 code-value multiplicities. The B09 local \(n^{2+o(1)}\) endpoint estimate is not this global theorem.

Current lead: use B08's power-high subgraph, B03's path-code hypersurface avoidance, and B07's external-turn/private-contact interfaces to build a short theta system. In parallel, attack many-direction low-height packing and the exact B09 endpoint sum. The fixed finite-jet voltage no-go still rules out any shortcut based only on a large family of long cycles.


## 2026-12-02 late handoff — after the shared-root sector is removed

**Main residual is now explicitly endpoint-disjoint.** A05's row-normalized covariance note proves
\[
\sum_x\sum_t\left(\sum_g D_{g,t}(x)/N_g\right)^2\ll n^3.
\]
Thus the shared-root portion of the original \(n^{-4}\)-normalized covariance is already \(O(n^{-1})\). Do not spend another pass on positive shared-root counting. The unresolved sum is the different-row, same-level part with eight distinct physical roots.

Latest integrated branch results:
- **B04 checkpoint 09:** for one exact \(P=X^3+X\), \(p=43,t=-34228,T=-34228,\eta=-1\) fully specified C4, exact rational lifting gives no identity component and a 162 geometric-cycle bound. The exact degree-nine multiplier gcd is \(z-1\), and the remaining all-\(\mu=1\) branch has nonzero \(W^{-2}\) coefficient \(6483878496/124729\). Generalization is conditional on the same gcd/coefficient test; the selector-cell exceptional locus has not been counted.
- **B07 checkpoint 11:** \(n^{1+\gamma_1-o(1)}\) edge-disjoint native cycles yield almost the same number of external three-edge predictions for every fixed eight-root object on the same exact level. This is weighted for arbitrary nonnegative \(w_B\). The path identity is \(t=D_1+D_2+R\); the hot-divisor and cross-carrier overlap issues remain.
- **Support triangular strip:** a third independent native prime marks the third physical face, and two nonhomogeneous physical gap ratios each have power-sized ranges. This is a conditional inverse on its own true strip; no energy or algebraic independence is claimed.
- **B03 checkpoint 03:** four-coordinate internal turn code \((D_1,Q_1,D_2,Q_2)\), with avoidance of a menu of \(n^{\gamma-\epsilon}\) bounded-degree hypersurfaces while retaining \(n^{1+3\gamma-o(1)}\) root-private paths. The middle-edge germ is determined up to at most twelve residue branches. It does not determine outer companion endpoints or a full long-cycle return germ.
- **A05 theta note:** a different both-open inverse constructs polynomially many true own-\(p\) paths between common endpoints; first crossed \(q\)-labels and last crossed \(s\)-labels are separately distinct, and the common endpoints are CRT-recovered from true hidden mates. This is a candidate source of common-boundary paths, but its carrier/selectors must be matched before combining it with the B03/B04 path-jet route.

### Immediate proof tasks

1. Starting from the endpoint-disjoint eight-root object \(B\), attach B07's external three-edge path on the *same* exact native layer. Derive the weighted count of distinct \((D_1,D_2)\) pairs after preserving the original \(1/(N_gN_h)\) coefficients. Separate \(p_s\mid t\) from \(p_s\nmid t\); the former cannot be dismissed by generic small-prime averaging.
2. On the A05 theta, choose a common-boundary subfamily where the two outer path maps cancel. Then express one B04 return/commutator jet as a bounded-degree function of B03's four-coordinate code. First prove this function is nonconstant on the retained code component; only then use hypersurface avoidance.
3. Pull the B04 C4 exact identity criterion to the integer shape variables and count its exceptional resultant locus in the actual common selector cell. A finite no-identity witness alone is not an aggregate saving.
4. For the support triangular strip, try a joint incidence bound for the two nonzero norm-pair ratios under the fixed exact row levels. The current separate variation does not imply a Cartesian product or algebraic independence.
5. Continue B06's unit-target prime-square lane and A05/A02's \(\beta=0\) signed aggregation. Keep the hot-divisor, affine matching, and pure-cube identity controls.

No scalar-eighth closure is claimed.


## 2026-12-02 newest handoff — B09 prime transport recovered by a second pairing

Read `auxiliary/B09/checkpoint-11-two-pairing-prime-transport.md` on `research/aux-b09-anchored-conic-incidence` before touching the old prime-transport issue.

The earlier objection is valid for the **crossed** A04→B09 transitions: when \(\delta=g-h\ne0\), their levels are \(\delta+pK\) and \(-\delta-pK\), so the old prime \(p\) divides neither. Do not try to choose a sign-invariant divisor of those crossed levels and call it the original prime.

The same eight-root atom has a second, covariance-oriented A01 matching:
\[
\widehat U_0=(x,y'),\quad \widehat V_0=(y,x'),\quad
\widehat U_1=(u',v),\quad \widehat V_1=(v',u).
\]
Now the exact levels are \(+pK,-pK\), and the pair-score sums satisfy the exact anti-diagonal. This restores the original A01 prime as a true color on both edges while keeping the B09 crossed conic/phase data as arbitrary coefficients of the same eight roots. The rank-one physical coefficient and original \(1/(N_gN_h)\) remain unchanged.

The p-dependent one-anchor Cauchy estimate is valid because a fixed inner pair belongs to only \(O_P(1)\) first-prime divisor classes; the complementary pair-score fibre is \(M^{o(1)}\); and each one-anchor prime class has size \(n^{1+o(1)}\). Exact regression passed in main CI run 46921831909.

### Immediate next proof task

1. Rewrite B09's full nonzero-level paired-Bessel operator in the alternate A01 matching, keeping the crossed B09 phases as coefficients.
2. Prove that summing all \((\delta,S)\) phase slices and the character/Bessel normalization gives the same p-dependent Hilbert-valued one-anchor bound, with every physical eight-root atom counted only its existing bounded number of times.
3. Audit the outer \(n^{-4}\), \(1/(N_gN_h)\), exact lift, and \(\ell^2\)-normalization together. The target is still the endpoint-disjoint eight-root contribution at \(n^{-1+o(1)}\), not merely a local \(n^3\) operator estimate.
4. Keep the zero-score, repeated-root, and shared-root pieces on their already-paid branches; do not merge their normalizations into the generic eight-root atom.

This supersedes the old **prime-transport** part of the common-neighbor fan target for the B09/A04 atom. It does not yet supersede the need to complete the global phase-slice/endpoint sum, and it does not close the scalar eighth.


## 2026-12-02 new external-tool handoff — scalar projection fiber codegree

Read Lai–Wu, arXiv:2611.32210, through its main proof. It gives a genuine power-saving 2D L8 estimate for \((k,k^3)\), but do not import it as a scalar line estimate. The scalar cubic \(k^3+\kappa k\) is the projection \(u=v+\kappa s\) of the 2D triple-moment label \((s,v)\). The scalar eighth is the sum of the 2D Fourier coefficients on \((h,-\kappa h)\), while the 2D integral sees only \((0,0)\).

The reusable proof architecture is:
1. Triple labels \((s,v)=(\sum k_i,\sum k_i^3)\) have \(N^{o(1)}\) representations.
2. Physical chord vectors are graph edges between these labels.
3. A divisor lemma gives \(N^{o(1)}\) common neighbors for two vertices in the same horizontal \(s\)-column.
4. The edge count then controls the 2D eighth.

For the scalar problem, the corresponding vertices collapse along \(v+\kappa s=u\). The missing estimate is the common-neighbor / edge multiplicity bound between vertices in one such **scalar-score fiber**, with distinct root-sum coordinates. This is exactly the two-switch / varying-gap problem; it is not supplied by the published theorem.

Next:
- Use B03's exact lift-pair label \((k,m,U,V)\) and its rooted local multiplicity \(\le4\) to refine the projected fiber graph.
- Use B01's phase-or-lift spread to distinguish direction-rich and lift-rich fibers.
- Test the resulting codegree estimate against B08's fixed-low-height matching (211,13) and high-height fixed-lift family; it must only rule out superlinear cycles, not linear matchings.
- In parallel, keep B05's precise high-amplitude line-slice gate. The Lai–Wu total L8 bound is not enough after the \(MA_1/V\) transverse loss.

This is a new structural template and a concrete research subclaim, not an imported proof of the scalar eighth.


## 2026-12-02 scalar moment decomposition — use the 2D theorem on the diagonal only

After the exact affine normalization \(27a^2P(x)=z^3+\kappa z+\mu\), define \(R(s,u)\) as the number of ordered four-tuples of transformed roots with sum \(s\) and cube-sum \(u\). Then
\[
E_8^{\rm scalar}
=\sum_w\left(\sum_sR(s,w-\kappa s)\right)^2
=\sum_{s,u}R(s,u)^2+E_8^{\rm proj,off}.
\]
The first term is the 2D cubic L8 moment, and Lai–Wu bounds it by \(n^{5-1/23750+o(1)}\) at \(M\asymp n^2\). The second term is the same-score fiber energy with different root sums. It is the real scalar obstruction.

Do not equate this raw unweighted off-diagonal term with A05's normalized covariance. A05 pays the shared-root sector **after** the A01/A05 row decomposition. Any transfer from \(E_8^{\rm proj,off}\) to the row-normalized target must explicitly account for:
- the finite choices of pairings/orientations of the four roots;
- all exact \((p,t,T,\eta)\) cells and A02 code-value multiplicities;
- the original \(1/(N_gN_h)\) factors;
- the distinction between a shared physical root and a shared graph/score-fiber vertex.

Next proof subclaim: a weighted projected-fiber codegree bound for distinct \(s,s'\) on \(u+\kappa s=w\), with B01/B03 lift-pair colors and the A05 exact row weights. The 2D Lai–Wu divisor argument is for a fixed horizontal \(s\)-column and does not supply this transposed/projected-fiber estimate. A08.17/A08.20 show that fixed direction or fixed lift pair can each support linear mass, so only a superlinear-cycle or aggregate bound can close the gap.


## 2026-12-03 handoff — after first C-pool integration

Read first:
- `notes/c01-support-refined-b09-a01-joint-operator.md`;
- `notes/c02-projected-fiber-zero-j-resonance.md`;
- `checkpoints/c03-normalization-ledger-checkpoint-01.md`;
- `auxiliary/B09/checkpoint-12-phase-slice-summation-and-normalization-audit.md`.

### What changed

The B09/A01 phase-order problem is no longer the main obstruction. C01 proves that after the existing bounded-fibre coloring, restricting a B09 partial monomial unitary by the alternate A01 prime-color/anchor labels preserves contraction. The A01 one-anchor estimate is Hilbert-valued, so all B09 phase/code/lift coordinates may remain inside the coefficient vector. Do **not** first take positive Bessel endpoint energy and then try to recover A01 cancellation.

C03 fixes the normalization ledger. For the displayed row covariance
\[
\mathcal Q_{\rm cov}=\sum_{g\ne h}\sum_{t\ne0}\frac{C_g(t)C_h(t)}{N_gN_h},
\]
the target before the explicit \(n^{-4}\) is \(n^{3+o(1)}\), not \(n^{5+o(1)}\). The \(n^5\) scale belongs to the raw scalar eighth. If normalized root coefficients are used, the \(n^{-4}\) has already been absorbed.

C02 pays the entire endpoint-disjoint same-score branch
\[
J=4(R-R')-(k^2-k'^2)=0
\]
at \(M^\varepsilon n^5\). The direct projected-fiber remainder may therefore assume \(J\ne0\).

### Exact main successor

For C01/main, define the physical coefficient vector before positive Bessel collapse and compute
\[
\mathfrak F_{\rm row}=\sum_r\frac{|c_r|^2}{N_{g(r)}N_{h(r)}}
\]
with the **original** rows and one consistent root normalization. Express the endpoint-disjoint covariance as the output pairing/square norm of the alternate one-anchor aggregation acting on this vector. If \(\mathfrak F_{\rm row}\) is too large, dyadically isolate the first fan-load multiplicity responsible for the excess and attack that multiplicity; do not return to phase-slice counting.

For C02, work only on \(J\ne0\) and seek an independent arithmetic label that turns the exact quotient
\[
\frac{3J}{h-h'}=(h+h')(h^2+h'^2)+4\kappa(h+h')-4D
\]
into a genuine divisor/incidence restriction rather than a tautology.

### C04 warning

Do not use C04 checkpoint 01's current statement that a fixed anchor-free B03 full label \((k,m,U,V)\) has global fibre \(M^{o(1)}\). Current B03 proves fixed \((w,k,m,U,V,t)\) fibre \(\le4\), rooted local multiplicity \(\le4\) per prescribed graph slot, and only an \(O(n)\) global bound when the anchor moves. C04 must retain an anchor in its refined state (or pay the true global factor) before integration.


## 2026-12-03 handoff — small-row box + broad-J residual

New integrated inputs:
- \`checkpoints/c01-dyadic-reverse-degree-medium-row-closure.md\`;
- \`checkpoints/c01-small-row-abstract-sharpness.md\`;
- \`checkpoints/c02-fixed-potential-difference-slices.md\`;
- \`checkpoints/c03-all-level-rooted-row-load-factorization.md\`;
- \`notes/c04-anchor-absorption-via-c01-direct-sum.md\`;
- \`notes/integrator-fixed-j-row-normalized-transfer.md\`.

### C01 row box

For a fixed compressed alternate inner endpoint and dyadic original-row sizes \(N_g\asymp G\), \(N_h\asymp H\),
\[
D_{G,H}(V)
\ll
M^{o(1)}\frac{n^2}{GH\max(G,H)}.
\]
Hence every block with
\[
GH\max(G,H)\ge n^{2+o(1)}
\]
is paid. With \(G\ge H\), the live box is
\[
\boxed{G^2H<n^{2+o(1)}}.
\]
The bound is sharp for the abstract information used; another fixed-\(t\) fibre/Cauchy/row-budget argument cannot improve it.

### C03 all-level factorization

Before using the exact-\(t\) matching, the all-level reverse load factorizes as
\[
D_{G,H}(V)
\ll
M^{o(1)}
\frac{r_G^-(y)\,r_H^+(u)}{GH},
\]
where \(r_G^-(y)\) and \(r_H^+(u)\) are rooted counts of original chords incident to the two relevant physical roots. Thus the cross-\(t\) obstruction is exactly a product of rooted reciprocal-row loads.

### C04 anchor repair

Choose the B03 physical anchor \(r_0\) as a deterministic endpoint already present in C01's alternate outer pair \(\widehat U_0\). Retain
\[
\sigma=(r_0,k,m,U,V,\text{slot}).
\]
The rooted B03 theorem gives fibre \(\le4\), and \(r_0\) costs no new factor \(n\) because it lives inside C01's existing outer-anchor Hilbert direct sum. The low-codegree C04 branch is therefore safe. Only the high refined-\(C_4\) mass remains nonlinear.

### Exact-J pruning

For
\[
\Psi(q)=4R(q)-k(q)^2=\psi_t(d),
\qquad
J(q,q')=\Psi(q)-\Psi(q'),
\]
C02 proves every fixed exact \(J\)-slice is
\[
O(n^{5-1/23750+o(1)}).
\]
The integrator transfer shows this survives the true \(1/(N_gN_h)\) row weights and first-prime average:
\[
\|\overline V\|_{2,J}^2
\ll
n^{-3-1/23750+o(1)}.
\]
Therefore every exact-\(J\) menu of size at most \(n^{1/23750-o(1)}\) is already paid in the actual A01 normalization.

### Current common residual

A surviving counterexample must simultaneously:
1. lie in the small-row box \(G^2H<n^{2+o(1)}\);
2. have large rooted row loads across many exact carries;
3. have exact \(J\)-support larger than \(n^{1/23750-o(1)}\);
4. after anchored B03 refinement, either generate high genuine \(C_4\) mass across many full labels or enter B01's phase/lift-rich branch.

Do not return to phase-slice counting, fixed-\(J\) bounds, or anchor-free B03 fibres. The immediate high-value target is a charged/canonical map from the C03 rooted incidences to anchored B03 full labels, followed by a square-function/orthogonality estimate on the phase-rich or lift-rich side.


## 2026-12-03 latest handoff — corrected frontier after C01/C04 retractions

Read first:
- \`checkpoints/c03-exact-k-direct-sum-replication-audit.md\`;
- \`notes/c01-shared-frequency-scaled-gram-repair.md\`;
- \`checkpoints/c02-fixed-potential-difference-slices.md\`;
- \`notes/c02-exact-pair-score-shift-dispersion.md\`;
- \`checkpoints/c02-rooted-j-natural-turn-code.md\`;
- \`checkpoints/c02-pair-state-projection-no-go.md\`;
- \`notes/c04-canonical-pair-code-global-codegree-repair.md\` (RETRACTION).

Do **not** use:
- the old \(24^2=576\) C01 shared-Gram degree argument;
- the old C04 claim that the canonical pair-code gives a global projected-codegree state of degree \(4\).

### Exact live operator

The first non-isometric map is
\[
B(V)\mapsto (B(V))_{K\in\mathcal K(V)},
\qquad K=t/p,
\]
with
\[
\|\mathcal D_{G,H}\|^2
=
\sup_VD_{G,H}(V)
\ll
M^{o(1)}\frac n{GH}.
\]
The region \(GH\ge n\) is closed. Work only in \(GH<n\).

The symplectic identity
\[
K=\det((U_0,V_0),(U_1,V_1))
\]
describes the replication labels exactly, but fixed-\(K\) fibres are not the issue: the cost is copying one endpoint into many \(K\)-slices.

### Exact live dispersion

For the projected-fibre pair:
\[
A(J)\ll n^{4+o(1)}\quad(J\ne0),
\]
and
\[
\mathcal E_\tau\ll n^{4+o(1)}
\]
for every exact pair-score shift \(\tau\). Thus a power excess \(n^{5+\eta}\) must be simultaneously superlinear in both \(J\) and \(\tau\).

On a fixed nonzero exact level,
\[
(J,\Delta\Sigma,\Delta\Tau)
\]
has subpower rooted clean-turn fibre. It may be added to a weight-preserving path/conflict extraction, but its signed sum around a closed cycle telescopes.

### Highest-value next steps

1. **Signed route:** retain the true row phase/cofactor chirp before absolute values on the high-direction small-row branch. The corrected A01 scaled-Gram fibre is subpower for one true dual-hyperbola scaling \(\lambda\), but summing all \(\lambda\)'s still needs genuine orthogonality, not support cardinality.
2. **Cartesian path route:** transfer a polynomial fraction of the broad \((J,\tau,\Delta\Sigma,\Delta\Tau)\) mass into one genuine A05 fixed-\((p,t)\) role-separated graph with the reciprocal row weights intact. Then use the rooted subpower turn-code theorem plus B03 path code. The turn code is only a conflict label; a non-coboundary B04/cofactor voltage is still needed for final contradiction.
3. **Do not** seek another generic planar-projection or constant-fibre theorem. C02's parabola countermodel proves those hypotheses can miss the target by a full factor \(n\).


## 2026-12-03 handoff — after weighted center-codegree insertion and spectral split

Read first:
- \`notes/integrator-generic-shared-center-kt4.md\`;
- \`notes/c04-trivial-frequency-split-and-same-frequency-no-go.md\`;
- \`checkpoints/c01-fixed-order-return-sidon-subtheta.md\`;
- \`notes/integrator-return-sidon-fourier-moment.md\`.

### Do not reopen

- boundary-diagonal Young/Plancherel: correct but insufficient globally;
- generic two-state shared-center codegree: already inserted at the true \(K_t^4\) scale;
- joint trivial frequency: already paid;
- Droll/Aquila exceptional-set energy as a direct closure route: audited and rejected;
- another fixed-label/fixed-center companion fibre theorem: no longer the bottleneck.

### P0-A — Jacobian critical locus

C01's generic map
\[
(X,j_1,j_2)\mapsto(Z_1,Q_1,Z_2,Q_2)
\]
has rank three off a bounded-degree critical locus. Generic shared-center \(S_4\) is closed. The only shared-center local obstruction is concentration on the true rank-drop locus.

Target:
- replace the single chosen Jacobian minor by the actual full rank-drop ideal if necessary;
- classify/factor its physical components under fixed-\(t\), endpoint-disjoint, positive-tail constraints;
- charge them to existing pole/alignment/shared-root/resonant lanes, or prove a weighted \(M^{o(1)}\)-thin bound.

Do not call the zero set of one minor the full critical set unless all \(3\times3\) minors have been checked.

### P0-B — all-distinct-center nontrivial-frequency rectangle

C08's sharp model shows center codegree cannot see this sector. Use the physical cycle machinery.

Current endpoint:
- C08 gives root-private theta / clean supergraph cycles;
- C01 gives a polynomial return-Sidon subtheta at one fixed return order \(m\le17\);
- the weighted Fourier fourth moment on that Sidon coordinate is already optimal.

Target:
\[
\text{identify }\Delta=c_m(F_i^{-1}F_j)
\]
with an already-retained nontrivial C04/C07 additive frequency, or prove a bounded-multiplicity algebraic/unitary transfer to it.

A new Fourier projector in \(\Delta\) is not allowed.

### P1 — edge-concentrated small-row branch

Use C03's global homogeneous-resonance collapse:
- only \(M^{o(1)}\) resonant gap pairs;
- only \(nM^{o(1)}\) resonant records at fixed \(t\);
- resonance-majority forces the opposite reciprocal-row mass to be at least \(DG/n\) or \(DH/n\).

Combine with C02's centerwise exact-line/phase-or-lift spread. Do not return to conic classification merely to improve the \(O(n)\) fixed-gap record count; that count is qualitatively sharp.


## 2026-12-03 handoff — after matching-cover p^{-1} and fixed-delta exhaustion

Read first:
- \`notes/c04-half-label-walk-matching-cover.md\`;
- \`checkpoints/c08-cross-boundary-coherence-paid.md\`;
- \`notes/integrator-matching-cover-critical-line-ledger.md\`;
- \`checkpoints/c03-generic-code-row-difference-refinement.md\`;
- \`checkpoints/c01-row-difference-fourier-gauge-obstruction.md\`;
- \`checkpoints/c01-low-order-return-voltage-identification.md\`.

### Do not reopen

- boundary-retained vs boundary-forgotten half-label coherence on the edge-uniform branch: **paid**;
- the missing first-prime \(p^{-1}\) placement: **paid by physical matching cover**;
- fixed-\(\delta\) Mellin-scaling fibre counts: **paid**;
- bare Fourier in \(\delta=g-h\): **ruled out as gauge**;
- treating the old two-edge \(J_{11}=0\) hypersurface as the true exact-germ exceptional set: **superseded** by the \(c_{14}\) codimension-two result;
- \(m=2\) return coefficient as a new spectral coordinate: **false framing**; it is exactly the existing multilevel voltage.

### P0-A — critical pair saturation

The new p^{-1} reduces the edge-uniform dyadic comparison to
\[
\rho S_{G,H}GH\ll n^{4+o(1)}.
\]
This is the physical maximum line. Seek a **strict** saving or a stability/inverse theorem for near-saturation under:
- fixed exact nonzero level;
- endpoint-disjointness;
- cross-code;
- cleaned phase chart;
- true row weights.

A mere bounded local fibre cannot give the needed strictness.

### P0-B — concentrated cross-delta carrier

The phase-rich small-row generic measure may be refined by
\[
(c,\delta),\qquad\delta=g-h,
\]
with no \(L^2\) cost, and each fixed-\(\delta\) full-frequency Gram relation has absolute degree. Yet \(\delta\)-Fourier is only a diagonal conjugation.

Therefore a power-large union over many \(\delta\)'s must first be converted to:
- a rooted multi-row/multi-carry carrier; or
- a petal-disjoint/root-private multi-edge family.

Only then apply a non-coboundary coordinate such as the paired B09 phase, B04 multilevel voltage, or centered-residue holonomy.

### P0-C — higher return order

On the common-boundary return theta:
- \(m=2\): existing voltage spectrum; weighted Sidon fourth moment is ready.
- \(m=5\): second additive voltage \(E\); check whether it is already present in an existing physical spectral/intertwining state.
- \(m=8\): Heisenberg central coordinate \(Z\); it is non-coboundary but not currently a legal new projector.
- \(m\ge9\): continue exact jet classification only if it feeds a real operator/cycle step.

Use higher return coefficients as deterministic conflict colours unless their spectral placement is proved.


## 2026-12-03 handoff — character-typing no-go + rooted native Bessel

Read first:
- `checkpoints/c05-row-carry-b09-commutation.md`;
- `notes/integrator-a03-vs-opposite-first-phase-typing-no-go.md`;
- `checkpoints/c01-a03-opposite-quotient-holonomy-gauge-no-go.md`;
- `checkpoints/c01-fixed-character-shift-angular-row-book.md`;
- `notes/integrator-rooted-native-split-product-fibre.md`;
- `checkpoints/c02-critical-joint-label-sidon-threshold.md`.

### Do not reopen / do not use

- exact record-level (t) as an endpoint copy coordinate: **paid** by the legitimate chord-carry Fourier gauge;
- (W_square) = vertex gauges × opposite first-phase product: **false**;
- (W_square) = vertex gauges × any natural opposite quotient-holonomy product/conjugate: **false**;
- a second independent (p^{-1}) from the same rooted ((zeta,
u)) relative-label space: **normalization-sharp no-go** at the Sidon threshold.

### P0 — fixed-character, fixed-shift cross-row synthesis

A centered cross-row power excess already localizes to
[
(chi_*,	au_*),qquad chi_*
e1,
]
with a polynomial angularly coherent original-row-pair book.

Keep the real A03 kernel
[
chi_*(W_square)
=
chi_*(-Delta ADelta B).
]
Do not substitute a B09 phase kernel for it.

The next operator theorem should either:

1. factor the true (W_square)-retaining middle kernel through the legitimate row/cofactor **vertex** Bessel maps at fixed ((chi_*,	au_*)), with no new edge-copy map; or
2. exhibit the first unavoidable copy map and its exact norm.

### P0 — critical fixed-center/fixed-boundary branch

Once (q_*) and the physical boundary are fixed, the true native label
[
(Delta C,Delta ADelta B),qquad Delta ADelta B
e0,
]
has only (M^{o(1)}) physical outer-record fibre and a Hilbert-valued Bessel norm (M^{o(1)}).

This is the correct scalar character coordinate:
[
W_square=-Delta ADelta B.
]

Thus the clean-core critical book is already near-rainbow in the actual A03 native label. The next task is **relative/two-port synthesis of two near-rainbow native ports under the same physical character**, not another single-port fibre theorem.

Any use of a new relative label must be checked against C02's Sidon-threshold warning before counting it as an additional power saving.


## 2026-12-03 latest handoff — dual-prime integer carry is the canonical P0 frontier

Read first:
- `notes/support-native-transverse-excess-at-typical-prime-pairs.md`;
- `notes/support-native-crt-single-pair-matrix.md`;
- `checkpoints/c01-dual-prime-vertical-record-projection-order.md`;
- `notes/support-cross-prime-rich-carrier-incidence.md`;
- `notes/integrator-private-ratio-additive-cycle-no-go.md`.

### Canonical source

A fixed-power scalar excess forces, for almost every typical pair of independent root-scale native primes
[
p,qasymp n,
]
a true one-pair-per-CRT-cell physical matrix with
[
n^{3+delta-o(1)}
]
zero integer mixed-carry rectangles. The scalar equality is literally
[
L_{ij}-L_{ij'}-L_{i'j}+L_{i'j'}=0.
]

### Canonical transpose

Fix p-rows (i,i'). Common q-columns are genuine q-native records at exact levels
[
h_j=s_{ij}-s_{i'j}.
]
Zero curl means two such records have the same exact (h).

After resolving a same-(h) pair by the true q-native difference code
[
(	au,z)=(Delta C,-Delta A,Delta B),
]
the scalar source is
[
sum_{	au,z}H_h(	au,z),
]
while the existing four-state theorem controls
[
sum_{	au,z}|H_h(	au,z)|^2.
]

This is the precise projection-order gap. Do not hide it behind cell uniqueness or Cauchy over an ambient code of polynomial size.

### Paid sectors

- fixed (h) is **not** a small fibre; polynomial common-translate lists are real;
- matching/Sidon CRT support is insufficient;
- the original p-character becomes only a diagonal gauge after the q transpose;
- private large-prime power classes of
  [
  (b-a)/(b-d)
  ]
  do not contradict additive zero-carry cycles;
- rich fixed-degree exact carriers above square-root cell occupancy are already paid by cross-prime incidence:
  [
  n^{o(1)}(n^{-
u}E_8+n^5).
  ]

### Highest-value successor

Attack only the surviving curve-poor broad-code regime.

A useful theorem must do one of:

1. obtain a signed/nonprincipal upper for the **linear** native-code mass before positivity;
2. force a rich bounded-degree characteristic-zero carrier from broad code/coherence;
3. prove directly an (n^{3+o(1)}) upper for true cubic zero-curl rectangles on a positive-density family of typical ((p,q)).

Any proposed new invariant must be checked for physical provenance and projection order before being counted as an independent saving.

### Repository integration note

There is a long-lived advanced history divergent from current main. Draft PR #30 was opened only to test mergeability and is not safe for wholesale merge. The decisive advanced checkpoints above have been selectively copied to current main. Treat main plus these recovered files as canonical; use the advanced branch only as a source for additional individually audited checkpoints.



## 2026-12-03 handoff addendum — do not use B06 or one-port anti-Sidon as generic closure

New required reading:
- `notes/integrator-carry-translation-stability-b06-interface.md`;
- `notes/integrator-fixed-port-relative-sidon.md`.

Two shortcuts are now ruled out.

1. **Critical line -> long B06 AP** is not automatic.  The exact carry identity shows polynomial carry chains require a power-small relative rowwise deficit from the maximum (D_gN_g); the current (n^4) critical-line saturation is only exponent-level.  B06 also fixes a physical root-gap divisor absent from the A01 carry state.

2. **Physical cubic label -> anti-Sidon** is false on one generic fixed-source/fixed-boundary port.  Every nontrivial translate of that port curve intersects it only (O_P(1)) times, so every subset has relative energy (O_P(K^2)).

Therefore any remaining strict saving must exploit coupling between several port curves / rows / exact-level states.  C06 has been tasked to stress-test the genuine synchronized two-port book at the critical scale; a one-port near-Sidon example is no longer informative because it is now a theorem.


## 2026-12-03 latest handoff — complete synchronized two-port reservoir

Required reading:
- notes/integrator-zero-curl-heavy-strip-inverse.md
- notes/integrator-crt-strip-to-clean-two-port-theta.md
- checkpoints/c01-heavy-strip-joint-nonprincipal-parseval-lower.md
- checkpoints/c01-heavy-strip-weighted-joint-parseval-effective-support.md
- checkpoints/c01-heavy-strip-joint-ttstar-critical-line-audit.md

The CRT zero-curl source now yields polynomial-size globally root-private synchronized books. A K-leaf book deterministically yields \(\Theta(K^3)\) genuine two-port walks and \(\Omega(K^4)\) clean common-boundary words with the original row weights. This is exactly the existing C01/C02/C04/C08 two-port carrier.

For \(K^2\lesssim q\), the genuine joint nonprincipal transform retains the pair-atom \(\ell^2\) mass with no field-size loss. The weighted lower is \(Q=\sum a_e^2\), while the positive source is \(P=\sum a_e\). Current TT* codegree is only critical-line sharp, so projection order and local incidence are no longer the bottleneck.

Highest-value successors:
1. whole-book rich exact carrier -> cross-prime incidence payment;
2. scalar-weight inverse forcing large \(Q/P\);
3. strict synchronized multi-port spectral norm;
4. super-square-root book concentration.

A fully physical curve-poor synchronized model saturating the \(K^2\) line is also valuable: it would kill the signed route cleanly and redirect to integer-carry geometry.


## 2026-12-03 handoff — absolute-shift / rainbow-carry frontier

Read first:
- `checkpoints/c02-fixed-label-multicarry-short-boundary-cycle.md`;
- `notes/integrator-rainbow-multicarry-cycle-packing.md`;
- `notes/c04-relative-template-source-recovery-no-go.md`;
- `notes/c04-fixed-outer-anchor-constant-word-substar.md`.

### Do not reopen

- arbitrary short-cycle extraction: upgraded to bounded **rainbow** carry cycles;
- repeated carry colours inside the cycle: removed;
- carry-only cycle phases: exact cocycle, tautological;
- adding more relative one-port anchors: dimensionally sharp no-go;
- using the generic center-rank theorem by pretending moving outer target chords are fixed: invalid.

### Current P0

C01 fixes one physical complete word label ((H_*,
u_*)) across many exact carries. C02 reduces the family to a parallel-boundary configuration or bounded rainbow boundary cycles. C04 shows the remaining free group datum is one **absolute** one-port base label / shift (a_f).

Attack the map
[
(	ext{exact carry},	ext{center score},	ext{lift jump},	ext{fixed physical boundary})
mapsto a_f.
]

Acceptable outcomes:
1. bounded/subpower fibre for (a_f);
2. broad (a_f) forces a bounded-degree characteristic-zero carrier, then use the already-integrated isogeny / cross-prime payments;
3. an explicit physical counterfamily proving (a_f) is genuinely independent, in which case abandon the spectral source-recovery route and attack the rainbow exact-carry geometry.

On the rainbow branch keep all carry colours pairwise distinct. For (m=0), count genuine additive relations; for (m
e0), use finite resultant/carrier elimination. Do not count the alternating constant word-label identity as an extra equation.


## 2026-12-03 handoff — strip-incidence / exact-carrier extraction is P0

Read first:
- \`checkpoints/c01-critical-star-broad-absolute-shift-menu.md\`;
- \`checkpoints/c01-critical-star-port-label-low-doubling.md\`;
- \`notes/c04-translated-overlap-ambient-dimension-no-go.md\`;
- \`checkpoints/c01-fixed-target-relative-pair-rank.md\`;
- \`checkpoints/c08-uniform-exact-pair-score-fibre.md\`;
- \`checkpoints/c02-terminal-curve-cross-prime-threshold.md\`.

### Exact state

A terminal repeated-\(T_*\) star is physically broad in exact base score \(S\): one fixed \(S\) has only \(M^{o(1)}\) center pairs, with no exceptional score bucket.

Every near-max partner simultaneously has a broad critical-shift menu and large low-doubling physical one-port label subsets on both ports.

However the ambient translated equality
\[
F_{e_0}(d)=aF_f(d')
\]
is generically a surface. Its near-linear overlap is meaningful only because \(d,d'\) lie in the same synchronized exact-lift strip.

### P0 theorem shape

On one synchronized strip with exact scores
\[
S_C=a+b_C+pqL_C,
\]
prove:

\[
|\{(C,C'):F_{e_0}(d_C)=aF_f(d_{C'})\}|
\ge K^{1-o(1)}
\]
for a broad family of \(a\)'s

\[
\Longrightarrow
\]
either a power-rich bounded-degree exact relation among the lift/score variables, or fixed-power expansion of the physical label set.

Any exact bounded-degree power-rich curve is already paid; do not continue with genus-point counting after that point.

### Legal routes

1. **Strip-incidence expansion:** exploit the exact score/lift sampling inside the two-dimensional translated correspondence.
2. **Broad-shift carrier extraction:** keep \(a\) as an incidence variable and eliminate physical outer witnesses only after a bounded-degree projection theorem.
3. **Rainbow nonzero holonomy:** use the supersaturated bounded rainbow configurations to force a finite characteristic-zero resultant.
4. **Zero holonomy:** first use the new high-order energy / popular \(k\)-sum; ordinary BSG is still not automatic.

### No-go list

- CP70 \(a_f\) is not a canonical function.
- More relative anchors do not recover the absolute state.
- Native additive \(\gamma\) is a two-sided unitary gauge before the wedge and cancels after it.
- Naive p/q determinant lifting is short by a factor two at critical height.
- Ambient translated overlap is generically two-dimensional.
