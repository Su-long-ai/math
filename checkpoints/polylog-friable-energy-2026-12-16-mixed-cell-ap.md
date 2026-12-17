# Local smooth-energy research checkpoint: 2026-12-16 14:07 UTC

**OPEN** · L-goldbach-polylog-friable-dyadic-additive-energy

Frozen checkout base [524c1ee](https://github.com/Su-long-ai/math/commit/524c1ee31018867c7ff552416ff6fa61e0b5690a).
Read [CURRENT_FRONTIER.md](../CURRENT_FRONTIER.md) for the existing
project and [the previous checkpoint](polylog-friable-energy-2026-12-15-native-moments.md)
for the upstream scope. The task remains \(E^+(F_X)\ll X^{3/4-\delta}\)
for the even smooth dyad with \(y=(\log X)^{3/2}\).
The new files below are research-branch work, not an upstream
submission, not a Lean build, and not a claim of a global proof.

## Results checked in this pass

1. [Joint quotient and all fixed even moments](../notes/polylog-friable-energy-joint-quotient-moments.md):
   re-use the **same** quotient scale for the rough squarefree part
   and its bad complement. The surviving medium-band low rows have
   \(q^2/|k|>T^{.201}\) and \(dq^2>T^{1.201}\) after fixed slack.
   Their reduced angular polynomial has normalized long-window
   \(L^{2s}\le T^{.62647+o(1)}\) for every fixed \(s\).
   This does **not** bound the actual zero frequency.
2. [Mixed cells and a prescribed AP past square root](../notes/polylog-friable-energy-mixed-cell-ap.md):
   using the existing genuine nonzero gap exponent \(\theta<1/3\),
   the cell self-square saves a fixed power at joint resolution
   \(V^\kappa\le R=mW\le V^{1-\eta}\). A single prescribed unit AP
   in a real window of width \(V/W\) saves a fixed power over
   \((V/R)^{1/3}\) on compact subranges of
   \(0<\log_V R<1/(1+3\theta)\); the upper endpoint is strictly
   above \(1/2\). The crucial inverse recovers a same-mark divisor
   from one residual root, the fixed unit residue and the real window.
   The zero cofactor gap was removed **before** invoking the gap bound.

Run from the checkout root:

    python3 -B experiments/polylog_friable_joint_quotient.py
    python3 -B experiments/polylog_friable_mixed_cells.py

The first passed exact endpoint inequalities, 1,072 primitive signed
rows, 3,486 genuine fourth-order angle relations and 260,044 synthetic
sixth-order stress relations. The second passed exact symbolic
power margins at eight sample inputs, 3,400,450 equal-cell ordered
pairs, 44,148 unit cells and 11,268 same-mark offdiagonals, of which
9,878 are above square root. These finite checks are not a proof
of a uniform asymptotic bound.

## Next steps and failure modes

* For primitive projective lattice pairs \(x\equiv a y\bmod m\),
  compare distinct pairs sharing actual marks. The residual
  determinant \(u v'-u'v\) is a nonzero multiple of the modulus.
  It is a difference of genuine smooth products. In the balanced
  translated case keep the two small residuals as additional
  labels, so the translation gives just a prescribed affine
  shift. Audit the inversion, nonunit content and actual height
  loss before using any resulting plane estimate.
* On a smooth modulus bank, pool the above same-mark offdiagonals
  **before** applying the weighted proper-score estimate. This
  gives information about one chosen address per modulus, not all
  its addresses for free. The unresolved generic medium trace
  still contains sparsely occupied true addresses.
* A near-saturating AP supplies many genuine simultaneous-shift
  smooth roots after fixing several short index differences.
  A bound gaining with the number of such shifts would extend the
  range. No such uniform gain has been established here.
* No conclusion follows for a three-dimensional rank fibre merely
  by applying a two-dimensional determinant bound. Similarly the
  reduced rational angles do not telescope along a physical
  cycle; the actual integer differences do.

## Verified additions at 14:26 UTC

[Projective and translated extensions](../notes/polylog-friable-energy-projective-mixed-cells.md):
primitive smooth pairs in a genuine ratio window with a simultaneous
projective unit congruence save a fixed power over \((PQ/R)^{1/3}\)
through the square-root crossover in the area \(PQ\).
A translated unit congruence near linear height also improves,
giving a uniform \(S^{2/3-c}\) bound for each private balanced
four-coordinate equation with fixed coefficients of size \(S\).
Summing that over all coefficient vectors still costs
\(S^{2-c}\), not the required \(S^{3/2-\delta}\).
For ordinary index lattices with tiny reduced modulus the extra
physical coordinate is essential; without it a lattice fixing
one coordinate to a multiple of the index can saturate the cap.

[Pooled maximal unit addresses](../notes/polylog-friable-energy-pooled-unit-aliases.md):
at strict proper score parameters \(\beta=.7498,\gamma=.334\),
the bank-normalized RMS maximum residue saves a fixed power relative
to \(K^{1/4}(T/Q)^{1/3}\) for modulus exponent below
\(.889917\ldots\) on the exponent-full smooth bank. This is not
an unconditional bound on \(K\). The rare-character exponent
obtainable at these parameters is \(1/2+\epsilon\);
the actual singleton ledger caps the test height at \(Q^{3/2}\).

Additional finite checks:

    python3 -B experiments/polylog_friable_projective_cells.py
    python3 -B experiments/polylog_friable_pooled_aliases.py

Passed 28,900 projective paired witnesses, 598 translated pairs,
91,120 cyclic lattice points, plus 35 maximizing modulus addresses
with 5,266 nonzero aliases and 798 genuine gcd rows.

The [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was directly rechecked at about 14:24 UTC. It gave proved=false,
resolved=false, zero active claims and pending verifications, three
released claims, and the exact same Lean quantifiers. Main still
pointed to the frozen checkout base at the 14:21 UTC check.

## Verified addition at 15:10 UTC

The [balanced bracket jets note](../notes/polylog-friable-energy-balanced-bracket-jets.md)
uses a hot literal positive row supplied by the primitive extremizer.
Its new arithmetic condition is not just existence of a formal
auxiliary polynomial: **every** small integral bracket combination
on the specified balanced support has simultaneous jets vanishing
up to order \((1/2-o(1))k\) at the actual books, including prescribed
nonconstant powers. The support deletion and a Boolean-cube
pigeonhole produce a family of rank \((1-o(1))\) times the
central bracket dimension. This is not a contradiction: even
the number of prescribed jet equations is small compared with
that dimension. In particular, a nonzero formal bracket
combination need not evaluate nontrivially.

    python3 -B experiments/polylog_friable_bracket_jets.py

Passed 73,350 finite bracket/jet checks, including 32,429 nonzero
evaluations, 44,010 powered evaluations and 22,014 nonzero values
where both the \(h\)-factor and a coprime prime divisor were active.
The fixture has no claim of asymptotically strong height margins.

Next question: can one certify a low-height combination with
nonzero evaluation (or a low-order jet), using the actual arithmetic
of many distinct representations? Merely giving every coordinate
a balanced marginal, or counting the dimension of the deleted
support, does not certify this. On a disjoint-palette row, imposing
balance separately on the two halves of one target monomial
can already delete that monomial; that circular argument must
not be treated as a nonvanishing proof.

## Verified addition at 15:53 UTC

[Shattered frames and genuine affine rank](../notes/polylog-friable-energy-shattered-rank.md):
the projected masks of **any three** private colors are injective;
weighted shattering gives distinct actual frames at
\(Q\ge R^3 T^{-o(1)}\), for a family of \(R\) words. If \(R\)
is close to \(T^{3/4}\), these have exponent close to 9/4 or
larger. For all but the chosen pivot primes, each free prime
divides the index of the pivot-difference lattice in its
saturation. This forces three independent true differences
on every switched face of free weight \(>2y^2T^2\).
Removing at most three markers then gives a common physical
frame with four affinely independent actual completions.
The modular-rank refinement (3) and a simultaneous scalar
certificate are proved in the same note.

    python3 -B experiments/polylog_friable_shattered_rank.py

Verified 298 actual smooth words, 13,982 shattered masks across
four projections, 173,314 / 325,233 / 230,591 / 83,854 tested
faces of ranks 0 / 1 / 2 / 3, and 458,752 exact scalar bit
checks over 65,536 **non-smooth** CRT stress masks. The latter
explain why bare divisibility and the hyperplane are insufficient.

Next: subface rank is not yet a count on the complete smooth
fillers. In a fixed sum row, weighted shattering supplies
\(M T^{-o(1)}\), not \(M^2\), near-matching pairs with large
real overlap for \(M\) books. In a split word \(h=A u+B v\)
with \(u-u'=B k,\ v'-v=A k\), the old strict label \(S\mid h\)
persists exactly in the invariant address
\(u/B\equiv-v/A\bmod S\). Grouping by this address and \(k\)
does not require a free opposite prefix, but two different
same-side prefixes produce a crossed label and actual owners
on distinct orientations. The same-axis owner bound cannot
be applied to that mixed potential. Fourier pointwise Cauchy
over \(k\) also creates a large decoupled zero mode unrelated
to the physical diagonal.

## Verified addition at 16:18 UTC

[Integer powers and isolated leaders](../notes/polylog-friable-energy-bracket-continuation.md):
with a fixed common prime-divisor budget \(W=o(k/\log k)\)
on a genuine row cluster of width \(T^{-\delta}\), real
Hermite interpolation propagates the arithmetic zeros at
0 and 1 through \(2^s\) while consuming only
\(O_\delta((s+1)W)\) pins out of \(m=k/2\).
A simple second interpolation excludes every isolated
leading frequency of relative separation at least
\(1000 k^2/2^s\) on such a pinned support. This also
excludes a Hamming region near a two-clump leader.

    python3 -B experiments/polylog_friable_bracket_continuation.py

Verified 285,096 exact integer pins (166,348 nonzero), 8,568
formal derivative expansions (5,712 nonzero), and 216
conservative scalar margin checks. As before, this is not
a test of the asymptotic energy estimate.

Next obstruction: a typical middle-layer coordinate is at
Hamming distance \(m+O(\sqrt k)\) from a given leader,
whereas the affordable pin count is \(m-O_\delta(W\log k)\)
with \(W\gg\sqrt k\). Do not infer a contradiction by
dimension alone. A related full-cube formulation asks for a
short signed measure supported on prime-balanced words,
annihilating all low-degree polynomials but nonzero at a
specified geometrically exposed balanced word. Over the
rationals this is dual to ruling out a low-degree polynomial
equal to the point indicator on the balanced support. A
height estimate would still be needed in that formulation.

## Verified addition at 16:40 UTC

[Simultaneous height at one selected coordinate](../notes/polylog-friable-energy-adelic-bracket-height.md):
sample two geometrically separated and internally regular
clumps by a joint entropy tree. For \(k=2m\asymp (\log h)^4\),
\(\rho\asymp(\log\log h)^{-3}\), the normalized diagonal
requirements \(D'_S\) of (6) are **all** \(h^{o(\rho k)}\),
with \(D'_{S_0}=1\). The allowed matching-bracket lattice
projects onto the whole integer line at \(S_0\), by optimizing
matchings separately at each prime. But every vector with
nonzero \(S_0\)-coefficient has height at least
\(h^{(1/2-o(1))\rho k}\), by the real two-clump chart and
arithmetic pins. This compares simultaneous lift height to
individual divisibilities, not just to rank or projection gcd.

    python3 -B experiments/polylog_friable_adelic_bracket_height.py

Passed 280 exact projected ideal checks, 210 matchings,
53,760 chart substitution tests, including 7,290 nonzero
transformed products. These checks concern the finite identities,
not the asymptotic sampling or a solution of the open task.

Next: a small lift nonzero at the selected coordinate would
exclude such a row, but separate prime-wise Bézout certificates
do not control its height. Neither a short vector supported
elsewhere nor a common multiple over all transversals gives
the required bound. Keep the main target open.

## Verified addition at 16:49 UTC

The first five stages have been published as
[one research-branch snapshot](https://github.com/Su-long-ai/math/commit/b2d6cf60d180618c5da2222e836f9fe4895e2160).
No change to the main branch is part of this checkpoint.

[Partial-label height obstruction](../notes/polylog-friable-energy-partial-label-height-barrier.md):
for any \(1/2<a<3/4\) the elementary partial-smooth
construction produces polynomially many primitive books
of one actual sum, with marked mass \(a\log h+o(\log h)\)
on each side. Keeping the genuine primes and adding **formal**
ones can reproduce full label mass, small individual
deficiencies, the unit projection ideal, and the numerical
common-prime overlap inequality, yet force normalized lift
height \(h^{(a-1/2-o(1))\rho k}\). The formal additions do
not divide the roots. Do not seek a converse using only
these coarse incidence properties.

    python3 -B experiments/polylog_friable_partial_label_height.py

Checked eight genuine primitive books, all 28 pairwise
overlap inequalities (eight formal overlap products do not
divide), 70 normalized masks, and 140 projection ideals.
The intended next step must retain exact label-to-root
arithmetic or use another route. Main energy bound still open.

## Verified addition at 17:08 UTC

[Average primitive Plücker debit](../notes/polylog-friable-energy-prefix-plucker-average.md)
strengthens the upstream large-prefix argument for two or more
genuine witnesses. The exact projection lattice has index
\(J=\max|\Delta|/\gcd|\Delta|\); the gcd of an actual projected
pair divides \(J\) even without pairwise coprimality. The
cofactor sum \(\sum J^{-1/3}\ll X^{o(1)}U^2\) follows from the
largest pivot and a shared congruence. Near equality, switching
to the maximal minor retains a large permutation modulus; the
mixed-cell estimate then gives a strict saving for \(D\gg
U^{2+\epsilon}\). This does not bound the singleton inventory.

    python3 -B experiments/polylog_friable_prefix_plucker_average.py

Passed 6,162 ordered row pairs, 9,612 maximal projections,
37,968 primitive completions (5,616 with projected gcd greater
than one), 21,588 scalar preimages, 2,050,401 pivot triples and
1,035,351 anchor triples. Finite checks cover the algebra and a
grid of exponents, not the asymptotic estimates. Next: the true
single-witness and signed ordinary-score sectors need a mechanism
that retains the arithmetic of the roots as well as the labels.

## Verified addition at 17:24 UTC

[Absolute mixed-dilation estimate](../notes/polylog-friable-energy-absolute-dilation-gram.md):
with the strict signed single-score envelope \(K\), all
\(y\)-smooth cofactor dilates through \(U\) and fixed subpower
root weights through \(D\) satisfy
\[
 \int\left(\sum_u |F_u(\alpha)|\right)^4\,d\alpha
 \ll X^{o(1)}\big(D^{2/3}U^{4/3}+K D^{.7498}U^{.710}\big).
\]
The true gcd bin saves in the Cauchy color count, offsetting
the shorter reduced multipliers. A separated sampling argument
at the level of a pair of dilated polynomials handles the
primitive rational receiver, including gcd-dependent root masks.
The strictly tilted variant (8) still has a large-label
address diagonal: it cannot be omitted by setting a measured
nonzero difference to zero.

    python3 -B experiments/polylog_friable_absolute_dilation_gram.py

Checked 467 color squares including 228 noncoprime colors,
46,248 non-diagonal terms, 291 gcd blocks, 2,988 addresses,
264 reduced rational samples, 2,376 gcd-mask inversions,
and the exact exponent inequalities. This pays the indicated
absolute receiver relative to \(K\), not \(K\) itself.
The prior Plücker note now also explicitly credits the earlier
common-dyad strict \(s>15/16\) result.

## Verified addition at 17:38 UTC

[Strict reciprocal entropy bound](../notes/polylog-friable-energy-reciprocal-entropy.md).
After actual cancellations, every valuation layer of a
denominator appears at least twice. On a perfect matching,
the factors occurring only at one matched pair are pairwise
coprime across pairs and each divides a fixed nonzero integer
once the remaining layers are known. Contracting a matching
therefore leaves a two-cover with only subpower information
loss. Omitting a matching gives the strict exponent \(8/5\)
for the four-term off-diagonal and a weighted version at
every fixed even order. A common positive sum-row ratio
\(x/y=h/y-1\) is an exact application.

    python3 -B experiments/polylog_friable_reciprocal_entropy.py

Passed 648 four-term and 2,322 six-term solutions without a
canceling pair, 115 inhomogeneous no-pair cases, 39,408 matched
divisibility checks and 299 contracted-cover and entropy tests.
The coefficient-clearing and cancellation checks are exact;
the Shannon sums are numerical checks of the finite inequalities.
This is a reciprocal result, not a proof of the original additive
energy. Next use the reciprocal mean on an actual score shore
and distinguish individual frequency control from transfer
through the signed two-root correlation.

## Verified addition at 17:46 UTC

[Hybrid reciprocal window](../notes/polylog-friable-energy-hybrid-reciprocal-window.md).
A common good prime controls adaptive 1-separated Mellin samples
at all reciprocal frequencies. The rational diagonal uses the
preceding entropy estimate; all other terms are averaged over
actual divisors of nonzero cleared numerators localized by
product height. The elementary gcd-window argument gives a
false-term exponent margin at least \(15073/750000\) and
retains the literal root and score phases.

    python3 -B experiments/polylog_friable_hybrid_reciprocal_window.py

Checked 1,010,000 product pairs including 356 strict reciprocal
equalities, 1,848 score books, both enumerations of 64 unequal
close comparisons, 61,550 primitive-kernel evaluations and the
adaptive Hölder and parameter inequalities. The Fourier integral
checks use finite numerical quadrature. This is not a pointwise
upper for the paired root source. Next look for a way to retain
its sign or to control the diffuse native address tail separately.

## Verified addition at 18:12 UTC

[Exact product-profile pins](../notes/polylog-friable-energy-exact-profile-pins.md).
Using the same real cluster, increase the sample size to
\(k\asymp L^\alpha,\ \alpha>7/2\). Track only the high inclusion
pins and allow their derivative budget to vary during the doublings.
The log of the number of true product profiles is \(O(L^{3/2})\);
the resulting exact Vandermonde recovery costs \(o(k)\) pins.
A prime-power Newton filter gives a cheaper exact projection for
small modular addresses. The almost full-rank supply does not
on its own provide a vector violating a projected test.

    python3 -B experiments/polylog_friable_exact_profile_pins.py

Passed 1,471 integer expansions, including 288 nonzero evaluations,
106 profile pins, 1,880 pin extensions, 64 integer Vandermonde
rows and 4,550 prime-power Newton filters. These are algebra checks,
not a proof of the main asymptotic claim.

Public upstream check: at 17:51 UTC the
[official record](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
still returned unproved, unresolved, zero active claims, zero pending
verifications and three historical releases. In the
[Goldbach upstream repository](https://github.com/CGandGameEngineLearner/goldbach-proofs)
the exact-ID PR search returned no result; the
[issue mention in §5](https://github.com/CGandGameEngineLearner/goldbach-proofs/issues/9721)
is finite enumeration, not a counterexample or a proof. The ID
was not found in the
[pinned public catalogue snapshot](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/f2cd408e3591a71fa2985829072077e64aceec01/research/gaps.json);
do not infer a status change from that absence. The official
API still supplied the exact quantified statement. No claim or
submission has been made to the upstream project.

## Verified addition at 18:22 UTC

[Adaptive native packets](../notes/polylog-friable-energy-adaptive-native-packets.md).
The random small-divisor obstacle in CRT §13 has an adaptive
alternative: first select real digit packets by conditional entropy,
then prune genuine books, then draw the frequencies. One packet keeps
a fixed fraction on each good row. The deep prime-power version uses
short frequency sets at the original modulus and takes no root-digit
independence. A fixed common divisor at subpower loss is conditional
on a common top-prime cluster. No coherent-diagonal estimate follows.

    python3 -B experiments/polylog_friable_native_packets.py

Three genuine finite primitive smooth test lists, one reused for
two different schedules, test 29 packet choices, 43 surviving
color groups and 4,430 frequency choices. The character comparisons
use numerical complex arithmetic, not a symbolic equality oracle.

## Verified addition at 18:34 UTC

[Arbitrary-depth reciprocal lift](../notes/polylog-friable-energy-reciprocal-plane.md).
Integral binomial expansion on a genuine lattice basis of prime
profile differences works at every prime including 2. All
coordinates have a joint lift modulo \(h^R\) with only \(d+2\)
parameters. Short symbolic forms then have exact high multiplicity
at the actual tuple, and a real clump imposes a mixed determinant
rank bound. The note records why the rank supply alone cannot
guarantee any violation of those conditions.

    python3 -B experiments/polylog_friable_reciprocal_plane.py

Passed 13,720 reciprocal lifts through depth seven (1,582 at
\(h\equiv2\bmod4\)), 1,844 negative-index rows, 1,062 true
mixed minors including 877 nonzero determinants, and 4,200
exact directional jet divisibilities on a model reciprocal line.

## Verified addition at 18:46 UTC

[Smooth-shell window without an auxiliary prime](../notes/polylog-friable-energy-smooth-shell-window.md).
The genuine smooth divisor at the root difference controls the
nonzero-shift score population. For each fixed shift, separating its
full supported prime part and selecting one extra greedy divisor
leaves \(T^{1/3+o(1)}\) words. The fixed-difference local maximum
then gives every signed band down to width \(T^{-.055}\) with
a square-root root gate, or \(T^{-.12}\) with the full gate.
Only the proper primitive envelope is used at weight .334.
One must still exploit the pairing, not just a score maximum.

    python3 -B experiments/polylog_friable_smooth_shell_window.py

Passed 525 scores, 794 true modular recoveries including repeated
shared factors, 730 short marks, the finite primitive Möbius
expansion and three centered-band quadrature comparisons. The
minimum exact high-row exponent margin before enlargement is
\(3173/1500000\). The bands are tested numerically on finite data.

Read-only check at 18:45 UTC: [the official task record](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
still has no proof, resolution, active claim or pending verification.
The latest inspected [Goldbach main merge](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/72e86e5f9262e5cb8e897183bf1bff4d768133a0)
and adjacent verification commits concerned other targets.

## Verified addition at 19:13 UTC

[Two-spoke reciprocal recovery](../notes/polylog-friable-energy-reciprocal-stars.md).
After removing the zero-triple exceptions, any two missing pure
spokes at a center are recovered up to a divisor menu. An entropy
cover using only the leaves gives the stronger four- and five-term
bounds. Conditioning on a denominator extends the gain to six
terms. The projective transform is essential in this argument;
there is still no estimate of the requisite strength on raw roots.

    python3 -B experiments/polylog_friable_reciprocal_stars.py

Passed 29,766 factorizations (including 1,148 pairs of nonunit
spokes), 219 exceptional zero triples, 832 leaf covers, 4,116
recovery menus and 838 mutual-information covers. The entropy
arithmetic uses floating point with tolerance; the divisor
identities are exact.

## Verified addition at 19:24 UTC

[Collective CRT overlap and smaller smooth gates](../notes/polylog-friable-energy-shifted-shells.md).
Freeze the pair gcds from all shifted smooth labels. Their lcm
is the second-largest valuation prime by prime; the residual
factors are pairwise coprime but can still share primes with it.
A single greedy partial product recovers the actual integer
in any real interval up to two choices when the full lcm is
long enough. The short-lcm error can be averaged over shifts.
This reduces the root gate from the earlier square-root example
to \(T^{.27}\) at band width \(T^{-.001}\). The one-shore
energy saving is not a signed true-pair estimate.

    python3 -B experiments/polylog_friable_shifted_shells.py

Passed 973 exact CRT classes, 1,490 cases with a residual
prime dividing the overlap lcm and 533 collective overlaps
larger than any pair gcd. The 129-element finite score set
had energy 407,417 by both enumerations. The smallest rational
power margin including Schwartz-window enlargement was
\(277/500000\).

## Verified addition at 19:44 UTC

[Scalar logarithmic lift](../notes/polylog-friable-energy-scalar-log-lift.md).
Both true reciprocal shores are polynomials of degree \(O(R)\)
in one integer parameter modulo \(h^R\). The two poles give
a rank alternative by a nonzero resultant. For numerator
multipliers use the relation \(x+y=h\), average actual
interpolation denominators over primes of \(h\), and apply
a unimodular exponential-coefficient system. This rules out
\(3R\) addresses in any unit-step progression of length
\(h^{1/8}\) modulo \(h^R\) when \(R\ge\max(512,8W)\),
\(W\) the maximum log-lcm in base \(h\). In particular this
supplies an actual nonvanishing argument on those cores, not
on arbitrary hot rows.

    python3 -B experiments/polylog_friable_scalar_log_lift.py

Passed 7,028 reciprocal-power lifts, including 1,092 at
\(h\equiv2\bmod4\), 52 nonzero divisible minors and two
deliberate exceptional shores. Also checked 275 exact scaled
coefficients, 50 unimodular systems, 32 Lagrange rows and
the exponent margins.

Read-only audit at 19:26 UTC: [the official task record](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was still unresolved, unproved, with zero current claims and
pending verifications. [Goldbach upstream merge 93ae290](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/93ae2905f1a1c5d1ae291e5d5fd4b548a9663561)
concerned two triangle-log-saving records, not the active question.

## Verified addition at 19:55 UTC

[Centered Gram and ordinary score lattices](../notes/polylog-friable-energy-centered-score-lattice.md).
For arbitrary sparse multipliers with complex weights, the centered
quadratic Gram is controlled by a single divisor count on nonzero
frequencies. Use the resulting ordinary fourth moment at the
shortest-vector scale inside each rank-one or rank-two lattice;
support-two mergers are absorbed against the original moment.
For \(D=T^{.754}\) the resulting difference correlation has
exponent \(<.977\) with the factor \(K^{5/6}\) for the bare
energy envelope. This does not yet control the sparse paired
trace or the full envelope.

    python3 -B experiments/polylog_friable_centered_score_lattice.py

Passed six exact moment and weighted-centering fixtures, 2,356
true words across all three ranks, and the rational exponent
comparisons. Rank two contained 592 zero and 136 proper mergers,
16 support-three and 24 full-support cases.

Read-only check: [Goldbach upstream 10d701b](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/10d701bc55afa36623e75397ab330707c34f7dd8)
adds a binary digit weight energy result and triangle-log-saving
files, not the requested smooth dyadic estimate.

## Verified addition at 20:11 UTC

[Fixed-depth exponential rectangles](../notes/polylog-friable-energy-rectangular-log-determinant.md).
A rectangular basis, cleared by rows, gives the joint lower
bound \(J^{1/(s-1)}B^{1/(b-1)}\gg_{b,s}H\) for the root
and address spreads on sufficiently deep full prime components.
Selecting rows by actual root differences and interpolating a
perturbation of a confluent Vandermonde certifies nonvanishing.
Thus an arbitrary fixed power of \(h\) can now be excluded at
a suitable fixed depth, without an lcm hypothesis. The ambient
order remains much larger than the excluded interval.

    python3 -B experiments/polylog_friable_rectangular_log_determinant.py

Passed 35 confluent systems, 1,380 paired local isometries
(672 of positive valuation), and 25 exact leading determinant
valuations, including ten nonunit raw directions and five
partial prime components. Also checked 500 exponent choices.

Read-only check: [upstream b7b48cf](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/b7b48cfd7fd4461e8d040cb5151ccdc462da484f)
changed two Erdős/Beal16 targets, not the smooth energy question.

## Verified addition at 20:29 UTC

[Nested prime layers on a bracket jet](../notes/polylog-friable-energy-bracket-profile-path.md).
With defect \(D\), a balanced bracket coefficient has valuation at
least one half the sum of \((|\mathrm{discrepancy}|-D)_+\) over the
positive and negative layers of the valuation profile. The same
exchange recurrence works over the reals after charging for the
number of exchanges. This is a necessary condition; large defects
can still exceed the relevant scope discrepancies.

    python3 -B experiments/polylog_friable_bracket_profile_path.py

Passed 54 literal substitution jets, 472 forward/reverse exchange
recurrences with 15,932 terms, and 1,134 literal coefficient checks,
including 28 simultaneous opposite-shore gains. The chart checks
include 56 multilevel, 72 rounding and eight nontrivial real cases.

Read-only audit: [the task record](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was still unproved with no active or pending claims at 20:18 UTC.
[Upstream 139038c](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/139038cee0f0c8fdd98dc16209427385e26aec16)
only changed TriangleLogSaving/Wmj3.lean.

## Verified addition at 20:40 UTC

[Full residue-tree estimate](../notes/polylog-friable-energy-bracket-residue-tree.md).
Reroot at a contributing edge of any \(p\)-adic residue tree and
straighten the perturbed matching expansion integrally. Every
positive-degree correction pays for all ancestor label increases.
The residual top-child matching symbols inject in every characteristic.
This adds all branches for fixed ordinary coefficients; the stronger
web labels are local to their chosen cyclic order.

    python3 -B experiments/polylog_friable_bracket_residue_tree.py

Passed the whole modular jet kernel at precision 40 in 60 cases over
\(p=2,3,5,7\), including 56 trees with three disjoint clusters.
Of 3,600 matching coordinates, 1,844 had a positive predicted bound
and 226 attained it. Also checked 165,888 contributing monomials.

Read-only [upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/139038cee0f0c8fdd98dc16209427385e26aec16...4de077c10937297f8edb02735a6a0b3878d0738e)
covered Brownian buried points, Erdős P124 and a triangle log-saving
target, not the active smooth energy estimate.

## Verified addition at 21:00 UTC

[Regular clumps and a literal marker obstruction](../notes/polylog-friable-energy-regular-marker-sampling.md).
Symmetrization and contraction lower the sampling power to any
\(\alpha>1/2\) in the height obstruction. A separate construction
using shared shattered banks, refinement by packet rank, and
redundantly spanning balanced marker columns gives genuine
regular samples where hard support deletion cannot preserve a
nonzero anchor. The latter is an obstruction to one argument,
not an upper bound on the number of true books.

    python3 -B experiments/polylog_friable_regular_marker_sampling.py

Passed 96 single-column deletions, ten swap-count identities,
6,950 exact support-mask isolations and twelve full Boolean
multilinear degree checks.

Read-only audit: the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
remained unproved with no active or pending claims at 20:42 UTC.
The [upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/4de077c10937297f8edb02735a6a0b3878d0738e...349d97fa4ab2e21a12571ccfe340896670293624)
only changed the triangle log-saving Wmb2 target.

## Verified addition at 21:20 UTC

[Filtered two-cap estimate](../notes/polylog-friable-energy-filtered-bracket-lifts.md).
For the two caps within \(r\asymp k\) exchanges of the actual
anchor or its complement, a nonzero anchor still requires
\(\log_h\) height at least \((2-o(1))\rho r\) on these caps.
No size or divisibility tests are needed on the middle band.
The chart change uses the rank-one degeneration of its matrix;
the filtered object is not itself asserted to be invariant. The
required simultaneous integral lift is not established.

    python3 -B experiments/polylog_friable_filtered_bracket_lifts.py

Passed 101 filters with 5,097 pinned integer sums, 4,072 gap
coefficients, 401 recovered coordinates and a further 975
positive scalar tests.

At 21:19 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
still had no proof, active claim or pending verification.
The [upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/349d97fa4ab2e21a12571ccfe340896670293624...cbe602e6f557ca359e48a5407cbb76d1a784a444)
changed the toroidal four-connected and OEIS A237720 targets
only.

## Verified addition at 21:52 UTC

[Assignment determinant](../notes/polylog-friable-energy-assignment-determinant.md).
A nonzero minor costs the mask Hilbert degree sum in total
prime transport, with an extra archimedean gain for clustered
columns. The rank and determinant tests work for common product
residues even at composite moduli and without factorial losses.
Principal binary minors have a positivity certificate. Simple
presence / absence designs and full bilinear cubes have separate
barriers. No family beating the cost has been constructed.

    python3 -B experiments/polylog_friable_assignment_determinant.py

Passed all 255 nonempty three-bit principal families and their
overlap polynomials, three composite grids, sixteen full bilinear
assignments and twelve common-residue fibres.

At 21:49 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
reported no proof, active claim or pending verification. The
[eleven-commit upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/cbe602e6f557ca359e48a5407cbb76d1a784a444...fe8668954a56e23f891d0c19098c474cd8c48456)
concerned triangle log-saving, Erdős 269, twin primes, OEIS A391791
and orchard density, not the smooth-energy target.

## Verified addition at 22:15 UTC

[Product trades and moment rank](../notes/polylog-friable-energy-profile-moment-rank.md).
The Jacobian of an additive polynomial map and an elementary
regular-fibre bound give near-full moment rank for actual short
equal-product trades. The same proof after normalization works
at high prime-power precision, and simultaneous residue selection
bounds the large-prime part of the bulk Smith factors. Neither
full rank nor small integral representatives are implied.
A Taylor and congruence test specifies the missing converse.

    python3 -B experiments/polylog_friable_profile_moment_rank.py

Passed 529 product trades, 266 fixed-list field tests, 36 rank
tests, 14,700 regular prime-power tuples, 16,053 CRT cells and
24 two-place products.

At 22:14 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
still had no proof, active claim or pending verification. The
[upstream head](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/fe8668954a56e23f891d0c19098c474cd8c48456)
was unchanged.

## Verified addition at 22:21 UTC

[Whole signed rough-ray shell](../notes/polylog-friable-energy-rough-ray-shell.md).
At rank one a small smooth prefix and a primitive rough ray
are recovered together from a congruence. At rank two the
residual label gcd has a separate dyad, cancelling a possible
loss in the primitive linear-equation step. The result also
covers arbitrarily unequal smooth parts and all signs.
At equal thresholds at least \(T^{3/4}\) the nonzero gated
difference square is \(\lesssim T\), unconditionally.
The full mixed correlation is relative to the proper primitive
envelope; the energy problem without these gates remains open.

    python3 -B experiments/polylog_friable_rough_ray_shell.py

Passed three single-band fixtures, genuine short/large rays,
rank-two step checks including nontrivial residual gcd, and
5,448 signed pairs over 290 gaps with 4,292 four-root words.

## Verified addition at 22:30 UTC

[Two-sided incidence operator](../notes/polylog-friable-energy-scope-normalization.md).
A mixed prime-and-bit channel, entropy-maximizing posterior
decomposition, and deterministic synchronized deletion yield
two separated clumps with smaller-side normalization of every
prime. For every harmonic level up to a twentieth of a clump,
the sum of the local coupling depths has operator norm
\(O(rL^{1-\xi})\). This is a real operator estimate, not the
needed simultaneous integral construction.

    python3 -B experiments/polylog_friable_scope_normalization.py

Passed 256 bit tests, 126 complementary scopes, exact deletion
and covariance checks, and 18,451 harmonic-chain instances
including 49 dense cases.

## Verified addition at 22:48 UTC

[One-window signed interpolation](../notes/polylog-friable-energy-radial-interpolation.md).
Arbitrary signed integer book coefficients, shifted windows,
and individual denominator contributions are allowed. Two Taylor
expansions, one in the radial approximation error and one in
the log of the true monomial, recover a full gap power even for a
tiny real separation. The short interpolation rule, equivalently
a height-sensitive separation from the lower-moment space,
has not been constructed.

    python3 -B experiments/polylog_friable_radial_interpolation.py

Passed 56 signed grids, 728 records and 10,106 mixed jet tests,
4,176 shifted affine lines and 4,832 modular-clock records.

At 22:47 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was unresolved with no proof, active claim or pending verification.
The [nineteen-commit upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/fe8668954a56e23f891d0c19098c474cd8c48456...fe351498989ea74b1b33117d0cb7d89c6acb845a)
did not modify this target.

## Verified addition at 23:00 UTC

[Single scalar, binary logarithm slices and two signs](../notes/polylog-friable-energy-scalar-window.md).
A single generator of the principal residue subgroup controls
all integer powers with \(r\) binomial congruences. The positive
window uses \(O(r^3\log h)\) exact integer digit rows and
\(O(r^4\log h)\) congruences, with the same leading cost as
the full prime-coordinate argument. A separate Laurent filter
uses one real clump and only the base \(r\) congruences.
Even when the rational selector is guaranteed, the short
integer selector is not. A rounded dual phase close to an
arbitrary multiple of the two-sign indicator is explicit.

    python3 -B experiments/polylog_friable_scalar_window.py
    python3 -B experiments/polylog_friable_radial_interpolation.py

Passed 1,680 digit-slice estimates, 7,812 scalar congruence
and power tests, 33 Laurent jet fixtures and 420 rounded modular
phase checks. The preceding radial replay also passed again.

## Verified addition at 23:09 UTC

[Private ordinary quotient collisions](../notes/polylog-friable-energy-private-quotient-collisions.md)
and [balanced endpoint jet trades](../notes/polylog-friable-energy-endpoint-jet-trades.md).
A large true score menu gives a short collision preserving both signed
products but changing a reciprocal moment. In either that setting
or a large primitive sum row, one exact product fibre supports a
positive-dimensional fraction of signed high-order endpoint trades;
the proof uses independent blocks and a quotient-space sum count.
The number of summands still costs a fixed power per slot.
No fixed-power energy saving is inferred.

    python3 -B experiments/polylog_friable_private_quotient_collisions.py
    python3 -B experiments/polylog_friable_endpoint_jet_trades.py

Passed the private-pole, lcm and root-rank fixtures (33 genuine rows,
largest repeated triple fibre of size 16), exponent margin \(181/3750\),
1,296 block sums, 15,552 sequential jet checks, double-endpoint
difference rank two and three strict parameter ledgers.

At 23:07 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was unresolved with no proof, active claim or pending verification.
The [six-commit upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/fe351498989ea74b1b33117d0cb7d89c6acb845a...0fe3c7a2a63c75e2f72ac42f8d7d5db9269aed6b)
did not modify this target.

## Verified addition at 23:24 UTC

[Common weighted feature lifts](../notes/polylog-friable-energy-common-feature-lift.md).
With \(k/\sqrt{\log h}\to\infty\) of polylogarithmic size, a
hypothetical large actual row supplies many bounded matching
weighted vectors on any polynomial-in-log binary feature family.
The proof uses the projection trace across all variable primes,
then only a packet of prime powers in the pivot quotient count.
For the digits of all reciprocal residues the image is nonzero
in many directions. A two-piece real sign test still leaves open
whether the constant component can be large enough for a
contradiction. No upper bound below the target is claimed.

The [ordinary-pole result](../notes/polylog-friable-energy-private-quotient-collisions.md)
now supplies one pair with a large denominator for every eligible
polynomial moment, conditionally across the feasible medium band.

    python3 -B experiments/polylog_friable_common_feature_lift.py
    python3 -B experiments/polylog_friable_private_quotient_collisions.py
    python3 -B experiments/polylog_friable_endpoint_jet_trades.py

Passed 20 prime scopes, the local minor-torsion checks modulo
3 and 9, 49 common images, 23 signed powers, five jet divisibilities,
405 sign polynomials and the medium pole-gap margin \(18121/9375000\).
The preceding endpoint-jet regression passed again.

At 23:24 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
still had no proof, active claim or pending verification.
The [five-commit upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/0fe3c7a2a63c75e2f72ac42f8d7d5db9269aed6b...c4c46e18a070765a95bad2a43b8e6bf36235d60f)
did not modify this target. The official payload now had a nonzero
reported-user count, with no supporting public proof or refutation
identified in the repository search.

## Verified addition at 23:38 UTC

[Designated-coordinate lifting](../notes/polylog-friable-energy-designated-coordinate.md).
A height-minimizing extension controls the loss of extra paired
directions. The mixed projection has small rational height; a
dominant-power estimate forces a nonzero constant coordinate even
under arbitrary modular tests, with the finite bank fixed before
the exponent tends to infinity. Neither the order of these limits
nor the relative size is yet the one needed for the earlier
angular contradiction.

[Adaptive fresh poles](../notes/polylog-friable-energy-fresh-pole-rank.md).
In the normalized band \(.7495\le\nu\le .7515\), a hypothetical
large genuine menu supplies up to \(\lfloor(\log T)^{20}\rfloor\)
independent reciprocal-moment witnesses, all pairs inside a
single exact product fibre, each supported on at most
\(2\lfloor\sqrt{\log T}\rfloor\) rows. An upper on that rank
would suffice for this branch. The main proof remains open.

    python3 -B experiments/polylog_friable_designated_coordinate.py
    python3 -B experiments/polylog_friable_fresh_pole_rank.py
    python3 -B experiments/polylog_friable_common_feature_lift.py

Passed 18 complementary-volume identities, 45 paired inequalities,
four dominant-minor fixtures, a nonzero constant coordinate of
\(-26\) with exact half-window cancellation, the fixed key
\((520,1)\) and adaptive poles 43 then 17. The earlier common
feature regression passed again.

The [seven-commit upstream comparison](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/c4c46e18a070765a95bad2a43b8e6bf36235d60f...359608e233514bdc3342c38924c12374f1c559b2)
includes three Goldbach results for irreducible polynomials over
the field of three elements, not the integer smooth-energy target.

## Verified addition at 23:53 UTC

[Private midpoint extraction and one universal integer test](../notes/polylog-friable-energy-midpoint-filter.md).
Taking a scale supremum of the *sum* over relative cells permits
simultaneous private pruning with no additional fixed-power loss.
For \(0<\epsilon<1/24\) the surviving row has log-ratio width
\(O(h^{-\epsilon})\) and exponent \(1/12-5\epsilon/3-o(1)\).
Symmetry gives a single matching modular row with integer
coefficients bounded by \((2k+1)^{6e^2}\) in the auxiliary
polynomial. The angular estimate is uniform over the short lifts
satisfying that row. This does not supply a lift with a sufficiently
large relative constant coordinate.

    python3 -B experiments/polylog_friable_midpoint_filter.py
    python3 -B experiments/polylog_friable_designated_coordinate.py
    python3 -B experiments/polylog_friable_common_feature_lift.py

Passed 162 relative-cell dilations, 43 exact midpoint stencils,
3,010 unit Laurent tests and every projected degree check. Both
earlier regressions passed again.

The [upstream change](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/359608e233514bdc3342c38924c12374f1c559b2...1fe803ffa09449411467e083f874d74c848b1615)
concerned a triangle log-saving cut. The [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
remains unresolved with no proof, refutation, active claim or
pending verification at this check.

## Verified addition on 17 December at 00:14 UTC

[Real prime-fibre core](../notes/polylog-friable-energy-prime-fibre-core.md).
The positive cubic pairing, followed by two projection budgets
and a joint peeling, forces one large real level with many prime
directions at every surviving point. At the limiting top band,
each point needs at least \(L^{21/16-o(1)}\) directions, each
with at least \(L^{5/8-o(1)}\) points, and the common cofactor
sum has prescribed size and positive alignment. These are
necessary conditions, not exclusion of that configuration.
The high Fourier-support premise alone is insufficient even on
a product of unequal prime-size coordinates.

    python3 -B experiments/polylog_friable_prime_fibre_core.py
    python3 -B experiments/polylog_friable_midpoint_filter.py

Passed the numerical projection and orthogonality checks on
247 prime fibres, 533 positive bins, 12 whole-grid moments
and 5,005 unequal-alphabet inputs, plus the exact 7,234 path
checks. The midpoint-filter regression passed again.
The [upstream change](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/1fe803ffa09449411467e083f874d74c848b1615...b2bab083e1b6cbea21bf0b77df82944d1f1e7328)
only updated the triangle log-saving H9 proof.

## Verified additions on 17 December at 00:33 UTC

[One Fourier level at every macro scale](../notes/polylog-friable-energy-macro-fibre-gram.md).
A homogeneous squarefree profile allows exact pointwise supply by
the actual projected cofactors, at any fixed exponent below the
zero-frequency threshold. Centering on incident fibres gives
\(W_\tau\ge E T^{-\min(\Delta,\tau(1-\beta))-o(1)}\) for the
true nonzero smooth-divisible gap square. The enlarged weighted
inventory in the Gram excludes a fixed strip at the very top
of the amplitude range, without a continuous minor-arc estimate.
Near the lower endpoint a strict smooth label survives on a
primitive near-diagonal difference row with a multiplicity gain.
The remaining weighted gap bound has not been proved.

[Average unit AP suppliers](../notes/polylog-friable-energy-average-ap-supplier.md).
The strict-envelope trace can discard exceptional native,
ordinary and joint moduli for a single worst address, even
beyond square-root cofactor resolution. This is relative to
the same envelope, not an upper on the envelope itself.

    python3 -B experiments/polylog_friable_macro_fibre_gram.py
    python3 -B experiments/polylog_friable_average_ap_supplier.py
    python3 -B experiments/polylog_friable_prime_fibre_core.py
    python3 -B experiments/polylog_friable_mixed_cells.py

Passed 47 profile/mark checks, 108 centered high fibres, 40 Gram
checks on 1,284 packed points, 2,100 strict divisor checks and
6,072 exponent fixtures. The exact AP margins were \(9/2000\)
and twice \(199/75000\); the scope replay gave 2,657 actual
scopes and 2,935 allocations. Both earlier regressions passed.
The [two upstream commits](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/b2bab083e1b6cbea21bf0b77df82944d1f1e7328...edf6696c68db5b52e2d066168519a4129ab00ae5)
updated only the triangle log-saving Mx10 file. The [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was still unresolved and without a proof, refutation, active claim
or pending verification at the 00:32 UTC check.

## Verified additions on 17 December at 00:48 UTC

[Sharp high moments and a real minor-arc estimate](../notes/polylog-friable-energy-high-restriction.md).
At every fixed logarithmic smoothness exponent \(B>1\), the rational
grid Gram first forces a near-sharp moment at a fixed high order.
Sampling the shorter stock at the real denominator scale and an
exact sorted factorization then give a power saving in
\(Q_X(\theta)=\min_{q\ge1}(q+X\|q\theta\|)\) for the original sum.
The exponent is uniform for bounded multiplicative twists. This
yields sharp high-moment exponents, arbitrary-weight restriction at
a higher fixed order, and a character-average estimate summable over
all smooth moduli up to a prescribed fixed power. There is no
numerical low-order threshold from this argument. The missing
fourth exponent is not a consequence of interpolation at the
available orders. Separately, [primitive projective addresses](../notes/polylog-friable-energy-average-ap-supplier.md)
use nonzero crossed products and unique recovery of the marked
ratio to extend the medium trace supplier.

    python3 -B experiments/polylog_friable_high_restriction.py
    python3 -B experiments/polylog_friable_macro_fibre_gram.py
    python3 -B experiments/polylog_friable_average_ap_supplier.py

The new finite replay passed the exact marked count of 57,197,941
six-term words, 93 translated grid checks, 670 unique sorted
factorizations, 61 interval transforms, 955 complexity tests,
364 sampling tests and 39 character/prime-boundary checks. The
earlier Gram regression passed again. The new primitive crossed
product inventories contain 2, 5,796 and 748 witnesses respectively.
These checks do not prove the asymptotic theorem.
The [latest four upstream commits](https://github.com/CGandGameEngineLearner/goldbach-proofs/compare/edf6696c68db5b52e2d066168519a4129ab00ae5...01eb628f8660fc0caedf0e513b399c9ac2e81ec5)
update TriangleLogSaving Fr4 and Mbr07 only.

## Verified additions on 17 December at 01:16 UTC

[Reduced rational shells](../notes/polylog-friable-energy-rational-shells.md).
Use reduced numerators and separate the single zero difference
before estimating the convolution multiplier. At \(B=3/2\)
the high-moment and arbitrary-weight thresholds become
\(2+4/(3c)\) and \(2+8/(3c)\). A second AP restriction on
the earlier roots pays singular quadratic roots for composite
product moduli. In particular the actual six-term equal-sum,
equal-unit-product count is \(\le X^{5/3+o(1)}D^{-1/3}\)
through \(D\le X^{1+3c}\). On the homogeneous profile the
denominator-growth argument allows overlap with the new label
and forces \(v\le1/3-c/2\). At \(\Delta=0\) the child and
parent denominator complexities both have maximal exponent.

[Linear-order binomial filter](../notes/polylog-friable-energy-binomial-filter.md).
A finite difference with a zero buffer gives the full normalization
\(L_d\binom{2k}d2^{2k-d}\) and an exact binomial generating
function for each angular error. Integer-valued coefficients
suffice. The fixed-bank linear order now works when the angle
is small compared with the square root of the affordable order
fraction. The relative lower bound is still missing. The original
unrestricted fourth moment remains open.

    python3 -B experiments/polylog_friable_rational_shells.py
    python3 -B experiments/polylog_friable_binomial_filter.py
    python3 -B experiments/polylog_friable_high_restriction.py
    python3 -B experiments/polylog_friable_midpoint_filter.py
    python3 -B experiments/polylog_friable_macro_fibre_gram.py

The new checks passed 435 arc gaps, 6,300 Ramanujan sums, 72
hybrid inventories with 133,418 words, 158,158 CRT splits
(including 9,242 singular), 13,440 reduced denominator checks,
1,160 growth margins, 275 filters, 6,072 moments, 1,375 exact
derivative identities and 39,974 two-half congruences.
The previous three regressions passed again.
The [upstream head](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/01eb628f8660fc0caedf0e513b399c9ac2e81ec5)
was unchanged. At 01:07 UTC the [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was still unresolved without a proof, refutation, active claim
or pending verification.

## Verified additions on 17 December at 08:05 UTC

[Paired quadratic phases](../notes/polylog-friable-energy-signed-chirp.md).
For \(h=x-y\) and nonzero \(s\) the two integer frequencies
\((h-s)(x+y,s)\) recover each nonmatch up to divisor multiplicity.
This retains the entire Cartesian product in common \(q\)-residues
and gives RMS \(T^{.483+o(1)}\) for the false terms of the
ordinary medium inventory. Averaging before squaring over
\(T^{.09}\) ordinary moduli pays all false terms simultaneously
for every smooth label, including the original .334 weights.
The direct unrestricted version would have real part at least
half the energy outside measure \(T^{-1/12+o(1)}\) in a putative
counterexample. What is missing is an independent signed upper
on such a set of angles. The main proof is open.

[Inverse addresses](../notes/polylog-friable-energy-inverse-address-bilinear.md).
A noncollinear reciprocal cofactor triple restricts the actual
modulus to divisor-many possibilities, and the true mark ratio is
then recoverable. In independent prime or primitive numerator
averages the separated score bilinear sum saves .0265. This
is not a .0265 saving on the paired trace.

    python3 -B experiments/polylog_friable_signed_chirp.py
    python3 -B experiments/polylog_friable_inverse_address_bilinear.py

The quadratic replay checked 7,200 separated identities, 8,165
nonzero two-angle frequencies in the energy example, 4,224
ordinary triples and 1,343 exponent cases. The inverse replay
checked prime and composite recovery, 8,800 retunings, 27,072
aliases and all 289 quadratic coefficient pairs modulo 17.
The [upstream head](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/3e3df5937120473210e4546de662fc47979cf672)
was 146 commits ahead of the previous check. An exact-ID search
found no new solution. The [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
at 08:02 UTC remained unresolved, without an accepted proof,
refutation, active claim or pending verification.

## Verified additions on 17 December at 08:38 UTC

[Simultaneous monomial products](../notes/polylog-friable-energy-product-monomials.md).
A fixed number of independent factors with power cap on all divisor
fibres gives a power saving against a primitive additive phase on
any fixed list of distinct positive powers. The only critical
induction step is two coordinates. There a graph of popular
sums yields many arithmetic dilators; the induced almost additive
map must equal the identity on most prime-power components,
contradicting the original distinct-power dilators. The argument
uses Bourgain's one-coordinate arbitrary-modulus theorem as input.

[Real polynomial estimates](../notes/polylog-friable-energy-polynomial-restriction.md).
Applied to the actual smooth stock these give minor-arc decay
and sharp high moments of the polynomial sums, including bounded
multiplicative twists. The two-angle energy transform itself has
sharp high moments with exponent \(4p/3-4\); a common linear shift
also allows the signed all-label modulus averages. This still
does not rule out a nearly constant part of size \(X^{3/4}\).
The main proof is open.

    python3 -B experiments/polylog_friable_polynomial_restriction.py
    python3 -B experiments/polylog_friable_high_restriction.py
    python3 -B experiments/polylog_friable_signed_chirp.py

The new finite checks passed 126,624 power-class cases, 142
smoothing characters, 674 ring ledger checks, 1,852 correction
checks, 36,698 real sampling pairs and 1,011 grid/trace checks.
The two earlier replays passed again. The finite examples do
not prove the asymptotic estimates.
The [upstream head](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/bfdf422584dc43ad78f252f187cc508d4a6af01c)
advanced 24 commits; the changed Goldbach conjecture files did
not include this task. The [official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
at 08:37 UTC remained unresolved, without an accepted proof,
refutation, active claim or pending verification.

## Verified additions on 17 December at 08:52 UTC

[Product-indexed quadratic phases](../notes/polylog-friable-energy-product-chirp.md).
With \(D=x-y-z+w\), every nonzero frequency \(D(x+y)zw\)
determines the four positive roots up to divisor multiplicity.
The single-angle centered RMS is at most \(T^{o(1)}N^2\),
improving the critical exceptional fraction from
\(T^{-1/12+o(1)}\) to \(T^{-1/6+o(1)}\). Separating each
distinct product by its first \(2k\) powers gives the fraction
\(T^{-k/6+o(1)}\) for each fixed \(k\) on the corresponding
family, also on an explicit integer line. A polynomial sampling
transfer gives the sharp high-moment exponent
\(4p/3-(r+1)(2r+3)\) in degree \(r\) on the full smooth stock.
Neither result bounds the constant term independently.

    python3 -B experiments/polylog_friable_product_chirp.py
    python3 -B experiments/polylog_friable_polynomial_restriction.py
    python3 -B experiments/polylog_friable_high_restriction.py
    python3 -B experiments/polylog_friable_signed_chirp.py

All four finite replays passed. The product replay checked
1,110 and 686 nonzero scalar frequencies, 64,351 fourth-moment
and 17,807 sixth-moment packed frequencies, 1,888 rational
arc cases, 35,073 height inequalities and 1,515 exact Fejér
histograms. These are finite checks only. The
[upstream head](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/fe887d8301c67913f0f59089f9ba1c3ce3e37f90)
was recorded at the check. The
[official S01 task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was ready and unresolved with no active claims or pending
verifications; its frozen statement still requires a strict
saving below \(3/4\).

## Verified additions on 17 December at 09:24 UTC

[Short integral brackets](../notes/polylog-friable-energy-bracket-lattice.md).
An integral inclusion-basis calculation gives average logarithmic
covolume \(O(\sqrt{k})\) on the balanced bracket space. An exact
two-chain rank count removes the factor \(k\) from the cost of a
bad scope. Using positive pins first gives simultaneous vanishing
on a near-full independent family even for \(k\le h^\theta\),
fixed \(\theta<1\), with defect
\(O(\sqrt{k}(\log h)^{1/4}\sqrt{\log\log h})\) for a family of
bounded powers of cardinality polynomial in \(\log h\).
This remains a necessary condition; no contradiction to S01's
hypothetical large private row is claimed.

    python3 -B experiments/polylog_friable_bracket_lattice.py
    python3 -B experiments/polylog_friable_bracket_jets.py
    python3 -B experiments/polylog_friable_bracket_continuation.py
    python3 -B experiments/polylog_friable_bracket_profile_path.py
    python3 -B experiments/polylog_friable_bracket_residue_tree.py
    python3 -B experiments/polylog_friable_adelic_bracket_height.py
    python3 -B experiments/polylog_friable_midpoint_filter.py
    python3 -B experiments/polylog_friable_scope_normalization.py

All eight replays passed. The new integer checks include 45
unimodular layer bases, five exact squared covolumes, 90 scope
restriction ranks, 550 pinned identities and 97 strict
divisibility snaps. At 09:21 UTC the
[official task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
remained ready and unresolved without active claims or pending
verifications. The observed
[upstream revision](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/41b4584b90a683fc451e01b9df8b6a9a200cde0b)
is a status reference, not a verification of this argument.

## Verified additions on 17 December at 09:52 UTC

[Progression-normalized short-trade quotients](../notes/polylog-friable-energy-relative-smith.md).
Maximizing the progression population times a small power of the
step gives a single substock with a concentration bound at every
modulus. The affine step cancels in the relative lattice quotient.
Together with the regular-fibre argument this bounds the product
of the large-prime parts after the first
\(\lceil L^{1/2+\eta}\rceil-1\) positions by
\(\exp(O(L^{3/2}\log L))\) for trade cutoff equal to the degree,
where \(L=\log h\). No reverse short trade or energy bound follows yet.

    python3 -B experiments/polylog_friable_relative_smith.py
    python3 -B experiments/polylog_friable_profile_moment_rank.py
    python3 -B experiments/polylog_friable_midpoint_filter.py
    python3 -B experiments/polylog_friable_common_feature_lift.py
    python3 -B experiments/polylog_friable_shattered_rank.py

All five local replays passed. In 36 quotient tests the relative
factors stayed fixed while eight absolute Smith lists changed.
The new replay also checked 597 residue caps and 8,688 regular
lifting steps in a two-prime example with relative factors
\(539,539,11\) in descending order. At 09:51 UTC the
[official S01 task](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
was ready, unresolved, with zero active claims and zero pending
verifications. The observed
[upstream head](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/d6d47c68e8bea7f27c0cb41144a2b7a59d039f81)
is a status reference only.

## Verified additions on 17 December at 10:12 UTC

[Lean reduction to the high-multiplicity primitive positive gaps](../notes/polylog-friable-energy-lean-primitive-tail.md).
On the unchanged positive smooth stock, a gcd split and weighted
dilation prove the finite energy inequality without a divisor loss.
A finite Euler majorant gives subpower mass for each fixed
\(1/3<s<1\). After low rows are removed the remaining sufficient
condition is \(T_X(s,X^\theta)\ll X^\theta\), with
\(0\le\theta<3/4-2s\). This last estimate is **not proved**.

Local replay on Lean 4.36.0 and mathlib
`fc4f59e577feb1a4956671bc04ac18aaaf8cd842`:

    lake build
    lake build GoldbachResearch.SmoothEnergy.Tail
    python3 -B experiments/polylog_friable_lean_audit.py

The full build completed (18,372 jobs); the audit checked the
literal statement digest and ten declarations using only standard
axioms. The public S01 task remained ready and unresolved with no
active claim or pending verification at 10:12 UTC; the
[upstream revision](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/d5f508c32cdd01a334c64c36654eda9a36b75bab)
is recorded for comparison. This is not a submission or a claim.

## Verified additions on 17 December at 10:39 UTC

[Mixed precisions and the clipped group inequality](../notes/polylog-friable-energy-relative-smith.md#4-a-joint-bound-for-the-capped-volume)
now charge each regular residue guess once while allowing different
Smith powers in the same tuple. The new all-prime comparison also
works for an abstract finitely generated group and includes a
separate treatment of free generators.

    python3 -B experiments/polylog_friable_relative_smith.py

Replay: 36 relative quotient cases; 4,344 regular two-prime pairs;
19,440 mixed-precision regular triples across 960 record cells;
360 exact clipped-product comparisons including two groups with
free directions. These are finite checks, not a verification of
the asymptotic estimate needed for S01. The
[upstream snapshot](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/f09066a70dc766cc240f6f1a6b712c66808bb26c)
and public task were checked: S01 remained unresolved with no
active claims or pending verifications. The separate
[Lean build of the primitive-tail reduction](https://github.com/Su-long-ai/math/actions/runs/50028934338)
has passed; the primitive tail remains open.

## Verified additions on 17 December at 10:55 UTC

The [Lean midpoint branch](../notes/polylog-friable-energy-lean-midpoint.md)
proves the finite comparison, short-stock spacing, uniform divisor
and prime-cutoff bounds, small-height absorption and an explicit
conditional implication for the literal S01 goal. No new smoothness
cutoff is applied after dividing by the gcd. Replay:

    lake build
    lake build GoldbachResearch.SmoothEnergy.Midpoint
    python3 -B experiments/polylog_friable_lean_audit.py

The local project build (18,394 jobs) succeeded. With Lean 4.36.0
and mathlib fc4f59e577feb1a4956671bc04ac18aaaf8cd842, all 29 audited
declarations depend only on propext, Classical.choice and Quot.sound.
The [task API](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
again matched the frozen statement SHA-256
875e8019cd441a820234fd0d84d2c3e1f476f590eb748567628f00ea519113f4.
At this check [upstream main](https://github.com/CGandGameEngineLearner/goldbach-proofs/commit/4dca5a0457466263ea0880fbcfae5f2139d6d57c)
had advanced, but S01 remained ready, unproved and unresolved with
zero active claims or pending verifications. Neither the weighted
large-height row estimate nor the primitive positive-gap tail is
proved. No upstream claim or submission was made.

## Variational marks on 17 December at 11:11 UTC

[One equality law, from prime labels to growing orders](../notes/polylog-friable-energy-variational-marks.md).
Optimize the fourth moment on the squarefree smooth stock against
an \(\ell^q\) constraint with \(16/9<q<2\). The exact marginal
law gives a common payment for the largest atom and the zero-gap
term. For any \(\kappa<3/4-4/(3q)\) positive, a failure forces
individual marked nonzero-gap lower bounds and factorial moments
for every order \(1\le r\le\rho\log X/\log\log X\) with
\(0<\rho<2\kappa/(3-4/q)\). The mark is selected privately on
the input word and all four output roots are units on the same
nonzero difference.

    node experiments/polylog_friable_variational_marks.mjs

Exact BigInt replay in V8: 15,171 weighted word instances across
three weight choices and 63 label checks, with 47 nonzero unit-gap
cases and 35 nonzero mixed cases. These check the finite identities,
not the still-missing upper for the weighted tails or the S01 theorem.
