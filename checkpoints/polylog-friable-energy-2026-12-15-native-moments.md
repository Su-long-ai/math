# Smooth-energy resumable checkpoint — 2026-12-15 22:34 UTC

**OPEN** · \(\texttt{L-goldbach-polylog-friable-dyadic-additive-energy}\)

At the original frozen \(y=(\log X)^{3/2}\), prove
\(E^+(F_X)\ll X^{3/4-\delta}\) for the exact even dyadic
stock and some fixed \(0<\delta<1/12\).
The fixed-power \(X^{1-\eta}\) bound has genuinely
improved. No argument reaches the requested exponent.

**Verified base.** Main
[0a54f986](https://github.com/Su-long-ai/math/commit/0a54f98621a83a1394534b19d3a99caff0a8ad42),
with successful
[main Actions 49664265364](https://github.com/Su-long-ai/math/actions/runs/49664265364)
and exact [development job 152969932830](https://github.com/Su-long-ai/math/actions/runs/49663985333/job/152969932830).
The finite replay includes 36 two-row completions,
3,136 exact conductor projections, 23 signed native
gap reads and 1,268 genuine wrapped-product tests.
It does not prove the asymptotic statements by itself.

**Public state directly rechecked 22:33 UTC:**
[official task record](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)
read \(\texttt{proved=false,resolved=false,latest=null}\),
\(\texttt{readiness=ready,claims_closed=false}\),
zero active claims and pending verifications,
three historical claims all released. Exact-ID GitHub
search found no PR and only the unmodified section
of [#9721](https://github.com/CGandGameEngineLearner/goldbach-proofs/issues/9721)
with a finite enumeration; it is not acceptance.
The [directly relevant arXiv theorem](https://arxiv.org/html/2612.05935v1#S1.SS3)
remains the v1 \(\Psi^3\exp(-c\log X/\log\log X)\)
bound, not the frozen power. The recent
[simultaneous-progressions result](https://arxiv.org/html/2611.01522#S1.SS1)
has a different \((\log x)^C\) admissible range.
No outside submission or claim has been made.

## Preserve these improvements

1. **Unconditional global exponent.** The
   [unequal-factor conductor recurrence](../notes/polylog-friable-energy-factorized-conductor-second-moment.md)
   gives every strict saving below
   \(\nu(\tau+\eta/(4-3\eta))\), within the native
   Bourgain constants and with a sufficiently large fixed
   factor count. Exact gcd peeling and true beyond-wrap
   second moments are used. It strictly improves the
   recorded small-inverse-constant recurrence; the
   resulting saving is still well below \(1/4\).
2. **Actual retained carrier, not synthetic roots.**
   [Strict fixed-gap moments](../notes/polylog-friable-energy-fixed-gap-ratio-moments.md#5-strictly-small-non-diagonal-moments-on-nearly-all)
   remove nontrivial multiplicative collisions on the
   energy-bearing \((h,g)\)-rows at every fixed order,
   after real same-gcd blocking and bounded endpoint
   dyads. The four-root
   [private-palette ratio theorem](../notes/polylog-friable-energy-whole-word-ratio-moments.md)
   does the same for \(ab/(cd)\) on a true additive
   word stock of size \(E\,T^{-o(1)}\). Moderate
   matched edges use a genuine flattening norm;
   nearly entire shared pairs are two literal
   linear rows or an identical word. These
   are multiplicative/character statements on
   the anchored additive source, not additive upper
   bounds at the identically-one character.
3. **Native smooth-modulus signed budget.**
   [Rare-character lemma](../notes/polylog-friable-energy-native-rare-character-gaps.md)
   breaks the prior \(q^{2/3}\) count of high top-prime
   Mellin coefficients via an exact over-wrap moment
   and the real smooth-gap theorem. It retains a separate
   signed full-primitive root-versus-true-gap character
   identity and the cheap low-conductor projection.
   Applying a hypothetical centered
   \(\sum_{\chi\in K}|R_\chi|^2\ll qE\) is already
   much stronger than generic norms. Even with the
   optimistic \(\eta=1/4\), the budget remains
   \(3/4+1/156\); the exact extra target then is
   \(q^{-4/117-\epsilon}\) on a squared side. These
   optimistic numbers are **not present claims**.
4. **Do not treat auxiliary scenarios as closure.**
   [Full-angle short-label flatness](../notes/polylog-friable-energy-full-angle-long-label-characters.md)
   controls absolute \(N_q q^{-\gamma}\), not the
   relative whole-angle fourth energy.
   [CRT eight-cycle](../notes/polylog-friable-energy-centered-crt-receiver.md)
   is a useful sufficient target for strong true
   mixing; the [fixed-prime pattern countermodel](../notes/polylog-friable-energy-native-rare-character-gaps.md#3-primitive-cycle-and-subgroup-guardrails)
   prevents a universal averaged primitive
   statement for arbitrary actual factorized stocks.
   [Native conic retunes](../notes/polylog-friable-energy-native-gap-retunes.md)
   need a genuinely compatible third proper-divisor
   pair; its finite witness proves possibility, not
   abundance. The tensor singleton-cell countermodel
   is not smooth and only excludes an argument from
   the AP cap and high energy alone.

## Next falsifiable stages

- Prove a **signed** sparse-native bound at high Mellin
  conductors on the genuine \(R_\chi\) coefficients.
  Keep the complete same-modulus sums over literal
  gap \(h\). A positive moment detecting high
  top-prime bias by \(|S_\chi|^{2k}\) also contains
  a principal contribution \(N^4/\varphi(q)\);
  it is too large. Prove a centered bound, do not
  erase the off-equality aliases. One candidate is
  the genuinely zero-principal weight
  \(|S_\chi|^{2k}|1-\chi(t)|^2\) for actual top
  prime ratios \(t\), which reads an exact
  difference of two congruent-product counts.
  Its desired cancellation is unproved.
- An order-growing owner count must confront real
  smooth entropy, not just the combinatorial cost.
  On a ratio row with \(R=T^{\rho+o}\), let
  \(s=L^d\), \(L=\log T\), \(d<1/2\).
  Every product is a true ratio of two
  \(y\)-smooth integers \(\le T^s\), so Rankin
  and Cauchy force
  \(E_s^\times\ge T^{(2\rho-\frac23(1-2d)-o(1))s}\).
  The fixed-order Gaussian scale cannot remain
  valid for \(d>1/2-3\rho/4\), which is \(7/16\)
  at \(\rho=1/12\). For the globally private
  four-root carrier, each color's product is
  separately bounded by \(T^s\); the corresponding
  leading threshold is \(d>1/2-3\beta/8\),
  namely \(7/32\) at \(\beta=3/4\).
  A direct independent prime-phase bias reaches
  the same exponents. A constant-width critical
  window exists in an uncolored row; positive
  bias already forces non-Gaussian mass in part
  of that window. Do not assume uniform Gaussian
  estimates through it. The unresolved source
  is an arithmetic use of the forced high-order
  relations, not a Gaussian extrapolation.
- Before any completion statement, independently
  review the unconditioned proof at the exact
  exponent with all unit/root stock/fixed- vs
  growing-order quantifiers, replay the same
  commit, and recheck the public task record.


## Later continuation, 23:20–23:40 UTC

Direct official task API rechecked at 23:20:54 UTC:
`ready`, `proved=false`, `resolved=false`, `latest=null`,
open claims, zero active claims and pending verifications,
three historical claims all released. Two user reports are
not claims, verifications, or proofs. The target remains OPEN.

- [Powered true two-root](../notes/polylog-friable-energy-powered-two-root-carrier.md)
  is an actual same-stock positive inner square plus a signed outer
  phase, with rigorous near-root-mean-square high moments for the
  off-zero physical terms. The preserved real zero is not a
  nuisance approximation. [Exact main CI](https://github.com/Su-long-ai/math/actions/runs/49672447420)
  passed the powered readings and prior native regressions.
- [Native dilation ledger](../notes/polylog-friable-energy-dilation-alias-receivers.md)
  now records the all-nonprincipal sufficient variance,
  and [genuine current-cutoff samples](../notes/polylog-friable-energy-native-signed-alias-ledger.md)
  measure signed rather than absolute wrap. A true
  [rank/quotient menu boundary](../notes/polylog-friable-energy-valuation-palette-boundary.md)
  pays low-dimensional aliases, not the unclassified remainder.
- [Separable native two-root](../notes/polylog-friable-energy-separable-carrier.md)
  gives lossless exact scalar off-zero L², uniquely decoded
  vector readings, and a genuine assigned-sign contrast. Its
  independent signed upper remains missing. For native Mellin
  variance, rule out proof steps that would silently extend
  high-conductor estimates to arbitrary imprimitive fixed
  stocked charts.


## Continuation at 00:02 UTC, 16 December

The last directly verified task API snapshot remains
23:20:54 UTC on 15 December (still OPEN). Later search
could not read the JSON endpoint; no fresh positive claim
or proof is inferred. The exact separable-carrier chart
is in main `e570b4b2` with [main CI 49676500196](https://github.com/Su-long-ai/math/actions/runs/49676500196)
success. The fixed genuine imprimitive-core counterexample
shows that lowering the all-nonprincipal variance before
splitting named modes is too broad; the true signed cubic
pays that same fixed mode directly.

The latest [packed symplectic and edge work](../notes/polylog-friable-energy-symplectic-carrier.md)
proves an (n^2)-scale off-equality bound at every fixed
moment without modifying the physical equality. The
equally real finite two-prime construction removes ghost
words at once, while the full-field trace sign must be
(UVU^*V^T), not the tempting wrong sign. [Exact development CI](https://github.com/Su-long-ai/math/actions/runs/49678838223)
verified 6,261 completed packed-flow moment entries,
6,261 triple-edge entries and 2,400 finite no-ghost probes;
these are finite identities, not acceptance for the theorem.

The [actual private/cofactor matrix carrier](../notes/polylog-friable-energy-native-literal-primitive-matrix.md)
provides a separate non-squarefree source cover, new
paid literal gcd-product and actual marked-depth sectors,
and an explicit moduli-preserving determinant alias for
a quadratic retune. Keep the chosen actual rows, h, and
cofactors throughout. Remaining sufficient directions are
an independent signed upper for a packed carrier on
a paid-density angle/probe region, or an arithmetic bound
on the original high-multiplicity unit-score crossings.
No global exponent improvement and no external submission.


## Continuation at 00:35 UTC, 16 December

The direct official task API has no newer confirmed snapshot after
23:20:54 UTC. Exact upstream GitHub ID search repeated at 00:35 UTC found
only the historical mention in [issue #9721 §5](https://github.com/CGandGameEngineLearner/goldbach-proofs/issues/9721)
and no pull request for this ID; GitHub search is not live official
status. The global target remains OPEN.

- [Primitive Mellin lift](../notes/polylog-friable-energy-primitive-mellin-lift.md):
  valid primitive-only p³ support, exact signed Teichmüller gate, and
  a normalized p^(-7/52) one-side bound on a fixed context. Main
  [49682517354](https://github.com/Su-long-ai/math/actions/runs/49682517354)
  passed at 803cc7c0.
- [Higher-depth support](../notes/polylog-friable-energy-native-high-depth-context.md):
  the high convolution norm is p^(-1) on at most p² keys for fixed
  genuine lower digits. Completion of the actual low conductors
  already imposes those raw context constraints; do not use them
  a second time. Main d8b47e5d
  [49683712979](https://github.com/Su-long-ai/math/actions/runs/49683712979/job/153039472137)
  passed the exact 592-support-key replay and the original primitive checks.
- [Compensated tangent](../notes/polylog-friable-energy-compensated-tangent-gram.md):
  after restoring true factors the older high key reads the next
  same-score relation, not a second simultaneous cofactor digit.
  At deeper conductor the genuine adaptive tangent does read an
  invertible same-shore cofactor phase; exact primitive Gram and
  restricted joint-mode decomposition expose the remaining same-S
  floor. No improved global exponent. Continue on a genuinely
  nonsymmetric or distinct-word source before the same-score
  completion; do not multiply local gains from the same filter.


## Continuation at 00:50 UTC, 16 December

Main d9a73afc
[49685459067](https://github.com/Su-long-ai/math/actions/runs/49685459067/job/153045490637)
passed the complete tangent regression. Current exact ID search last
checked 00:35 UTC; the last directly verified task API remains the
23:20:54 UTC open snapshot. No completion or upstream submission.

The [new different-score note](../notes/polylog-friable-energy-inverse-score-cyclic-rank.md) gives actual integer-rate
frequencies with exact (X^{2/3+o(1)}) off-equality RMS and true
same-source fixed moments, including a direct residual whose
decoder needs no coprimality assumption. A signed upper independent
of those moments is still needed. The same note proves arbitrary
shifted cyclic occupancy for original smooth marks and the genuine
rank-two Type III factorial upper. The latter pays the non-singleton
sector below the requested exponent at an explicit parameter choice;
it does not bound the truly singleton sector. These two open barriers
are not interchangeable. Resume either by finding a sparse signed
upper for the actual crossed operator, or by treating the single
short-triple solution with its actual fourth cofactor retained.


## Continuation at 00:56 UTC, 16 December

Main 431e6f22 is the exact inverse-score/cyclic/rank-two source;
the development replay [49687195821](https://github.com/Su-long-ai/math/actions/runs/49687195821/job/153051457354)
passed 9,080 inverse words, 107,748 direct residual words,
612 cyclic lines and 3,841,945 rank-two witnesses. These finite
tests do not certify an asymptotic exponent.

- [Natural scalar line](../notes/polylog-friable-energy-scalar-mellin-line.md):
  optimal exact integer-rate RMS after denominator/true-gcd
  bookkeeping on every fixed pure power, and fixed-degree
  bounded-height polynomial retunes. The true off-equality
  minus degeneration is separately paid. A genuinely
  nondegenerate completed Mellin Hessian exists off the
  double diagonal, but completing the sparse atomic pair
  weights still overpays. Do not exchange large prime-grid
  sampling for real integer time at pair-dependent inverses.
- [All-four-odd carrier](../notes/polylog-friable-energy-four-odd-carrier.md):
  an exact algebraic same-word sign with four odd residue
  deviations and clean real protected zeros. Genuine sign
  reflections produce nonzero modular shadows in the local
  ring, so small-ring cancellation cannot be imported into
  the large-resolution phase without an independent coupling.
- Still OPEN: only the repeated-short-triple Type III sector
  is below \(X^{3/4}\); the singleton sector needs arithmetic
  before dropping the retained fourth-root mask. No submission.


## Continuation at 01:18 UTC, 16 December

Main 4dc31b69
[49688711841](https://github.com/Su-long-ai/math/actions/runs/49688711841/job/153056618760)
passed the exact scalar source (515,862 unwrapped scalar checks
and 4,096 four-odd checks in the development run), and the full
cyclic/Type III suite. No source submission or claim.

- [Actual fourth cofactor and unpaid angles](../notes/polylog-friable-energy-actual-fourth-cofactor-arcs.md):
  the sharper rank-two count for $V\ge Q$ is
  $X^{1-\nu/3+\sigma+o(1)}$. Preserve genuine fourth row $w$
  by literal divisibility, removing $h=0$ before using divisor
  overlap. Outside already paid hyperbolic arcs, actual rotated
  neighbors in the congruence modulo $g$ cost
  $(Q/g^2)^{1/3+o(1)}$, not just $(Q/g)^{1/3+o(1)}$.
  The weighted common-$q$-gcd and $w/g$ tail dispose of the
  corresponding common-dilation extremizers. Remaining low
  sharing where $g$ exceeds the common $q$ gcd still costs,
  and no genuine repeated common-long-frame source has been
  proved from the original excess.
- [Genuine Gram paths](../notes/polylog-friable-energy-true-gram-paths.md):
  joint height/cardinality extremality gives divisor gains
  without assuming the extremizer has full stock size.
  Trim all raw-root large gcd locations on the SAME
  genuine rainbow trace. For short open Perron paths choose
  length before the gcd threshold; this is the way to obtain
  actual private palettes without a hidden long-length loss.
  Exact multiplicatively twisted moments are small even
  for correlated polynomial-density prime-torus laws; a
  real same-word signed transfer is missing.

Last directly verified official API at 23:20:54 UTC on
15 December; last exact upstream GitHub issue/PR ID search
at 00:35 UTC, 16 December, found only historical #9721 §5
and no PR. The global target is still OPEN.

## 01:44 UTC — two exact comparison orientations and paid genuine planes

* [Two actual late-weight orientations](../notes/polylog-friable-energy-rooted-late-sum.md) regroup the same physical nonzero Cauchy comparisons by crossed sum or difference, allowing both independently adapted late masks in degree-balanced pieces. Development run [49694416524](https://github.com/Su-long-ai/math/actions/runs/49694416524/job/153075951580) checked 43,446 exact true off-diagonal comparisons.
* The [literal fourth cofactor](../notes/polylog-friable-energy-actual-fourth-cofactor-arcs.md#5-pay-the-whole-same-w-frame-comparison-by-using-both-moving-roots) now pays the whole genuine same-cofactor, same-long-frame cross-label angular comparison. The different-cofactor raw-angle average is a different test; no common long-frame supply is known.
* The [balanced plane census](../notes/polylog-friable-energy-balanced-plane-height.md) treats independent small kernel vectors and very high genuine rank-two rows, plus the supporting geometry. The [growing exact product supply](../notes/polylog-friable-energy-growing-balanced-collisions.md) forces giant genuine balanced components, while the [top-prime obstruction](../notes/polylog-friable-energy-top-prime-autocorrelation-obstruction.md) retains the desired AP and private-prime features without full smooth cofactors.

The selected target remains open. The best global bound is unchanged. No third-party claim or submission was made.

## 01:53 UTC — live official read and incremental cutoff obstruction

The public exact task JSON was read directly at 01:47:00.866 UTC in [read-only Actions 49695741663](https://github.com/Su-long-ai/math/actions/runs/49695741663/job/153080409441). It reports `proved=false,resolved=false,latest=null,readiness=ready,claims_closed=false,active_claims=0,pending_verifications=0,reported_users=2`. The public record still lacks `created_at,published_at,opened_at`. An independent exact upstream GitHub PR index query had zero matches; the issue index only returned the historical #9721. A search index is not the authoritative official task state.

The exact research main source `26a0ec4552b9e909e730c636b5787fb0cf45c42a` passed [49695345144](https://github.com/Su-long-ai/math/actions/runs/49695345144/job/153079081078), including 43,446 exact two-orientation comparisons. This later update is documentation-only.

* The same [growing balanced stock](../notes/polylog-friable-energy-growing-balanced-collisions.md) cannot be clustered into small equal-size blocks with low true product-boundary mass.
* [One-prime cutoff increments](../notes/polylog-friable-energy-one-prime-increment.md) isolate the literal four-root term with only one new prime to exponent one. A small genuinely signed logarithmic-scale gain there would solve the fixed-power goal. Exact insertion, a genuine shortened cofactor and height envelope do not force the gain without full smooth roots; the digital $3+1$ affine model makes this explicit.

No global exponent improvement or third-party submission.

## 02:02 UTC — precise effect of cutoff closure

The [single-new-prime note §5](../notes/polylog-friable-energy-one-prime-increment.md#5-exact-closure-lifts-and-why-their-norm-does-not-yet-match) records two exact no-overlap expansions: a contemporaneous primitive/rough short-stock expansion, and a genuine all-short-stock future-cutoff expansion. The former still does not bound the untrimmed short norm; the latter has a future-envelope dependence. Neither improves the global exponent. Docs only; no new code replay is implied.

## 02:06 UTC — true critical-block rigidity

[Long true product tapes](../notes/polylog-friable-energy-long-product-tapes.md) now give the universal critical-scale low-cut aggregation, two independently verified true-word rigidity statements for short changes and active light edges, and a smooth-edge affine comparison showing why exact local completions cannot be multiplied. This is not a signed upper or an exclusion of genuine giant components. Docs only.

## 02:16 UTC — exact current-index reservoir and raw phase obstruction

The [one-prime receiver §6–7](../notes/polylog-friable-energy-one-prime-increment.md#6-raw-termwise-preserving-polynomial-phases-are-formally-trivial) now shows that a fixed-degree raw termwise-preserving phase is formally trivial at every prime-power depth on the full true dyadic stock. It also moves the future reservoir to the contemporaneous primitive-core cutoff via actual common tags, but incurs the exact tag-layer multiplicity or a factorial boundary cost. Neither is a same-source global upper. Docs only.


## 02:24 UTC — real finite 3+1 test and limits of cutoff bookkeeping

[One-prime §§8–9](../notes/polylog-friable-energy-one-prime-increment.md#8-height-corrected-reservoir-and-an-arbitrary-order-bookkeeping-obstruction)
records the positive soft-height same-index donor, its harmless terminal palette extension, and a formal arbitrary-prime-order obstruction: the existing gap ledger and exact gcd-multiplier bookkeeping alone allow fixed-power growth. The formal obstruction is not a true smooth additive word family.

Standalone development commit [56160d71](https://github.com/Su-long-ai/math/commit/56160d71d8354635ac460459c618cc5d07f8d613) passed [exact Actions 49700631804](https://github.com/Su-long-ai/math/actions/runs/49700631804/job/153096805725) on nine genuine smooth cutoff pairs. At these finite and much denser-than-asymptotic heights, the normalized mixed $3+1$ ratio is 0.388–0.485 and the centered projected cubic $L^2$ inequality is close to saturated. The explicit true two-by-two dilation-gap receiver is a separate possible source. No global exponent improvement or new main code test.


## 02:34 UTC — primitive short-pair receiver, genuine distinct-donor cross

[Mixed gcd receiver](../notes/polylog-friable-energy-gcd-mixed-receiver.md) now proves a same-cutoff (p^{-1}) donor on the literal short-pair coprime comparison, and pays small short-pair gcd and unrestricted tiny-prime powers in the common-bank budget. A distinct two-donor Cauchy comparison retains the actual double-shared-pair fraction on the same gap. Its clean long-pair sector has an injective lift at a larger height under a separate reference bound; the genuine shared-prime long-pair cross and varying envelope still remain.

[Exact dev Actions 49702537130](https://github.com/Su-long-ai/math/actions/runs/49702537130/job/153103128492) passed 18 full/dyadic cases, exact gcd splits and full-prefix donor inequalities. At the largest case, gcd (1) alone accounts for only 17.64% / 10.30% of the off-diagonal comparison, so fixed small-g capture is not assumed. This checkpoint is a docs-only main change; no global bound upgrade.


## 02:45 UTC — exact primitive Mellin transfer and chronology

The [Mellin cutoff transport](../notes/polylog-friable-energy-mellin-cutoff-transport.md)
cancels the common Euler gcd factor in the centered Cauchy
receiver, after a common physical-height integral or with
homogeneous product weights. On the full primitive mixed
comparison, every donor multiplier is reconstructed as the
actual intersection of the two lifted pair gcds, including
non-prime multipliers. This is not a sharp-height primitive
Cauchy claim. The resulting references remain full. The exact
Bernoulli chronological derivative avoids assuming earlier
cutoff energies are comparable, but its present coefficient
is above the endpoint. The [own-mark partials](../notes/polylog-friable-energy-gcd-mixed-receiver.md#4-prime-local-own-mark-sectors-of-the-two-donor-comparison)
pay two favorable true ratios and a cleaner branch with both
arms marked; the large common-factor cross is still missing.
These are docs-only additions and there is no change to the
global unconditional exponent.


## 02:59 UTC — an exact two-axis debit and its missing matching bound

[Two-axis dormant-prime box potential](../notes/polylog-friable-energy-dormant-box-potential.md) retains both literal rectangle gaps. Its second Cauchy puts the newly inserted prime on an axis actually weighted by the potential, so deleting the dormant mark gives a real negative debit. The formal bank coefficient now reaches the endpoint, but full zero-gap weights are too large. Active-row corrections remove those spurious weights at the price of real matching rows; a true finite smooth (3+1) word with zero nonzero (p)-gap reference proves that a pure off-diagonal estimate is impossible. No quantitative matching upper is claimed. [Exact Actions 49705277647](https://github.com/Su-long-ai/math/actions/runs/49705277647/job/153112265832) verifies the literal opposite-edge identities in 54 finite cases.

Public exact task metadata rechecked at 02:48:00.459548 UTC in [read-only Actions 49704588589](https://github.com/Su-long-ai/math/actions/runs/49704588589/job/153109960501): unproved, unresolved, ready, with zero active claims or pending verifications; official timestamp fields still absent. Exact upstream GitHub results again show no PR and only historical #9721. Main global exponent unchanged.


## 03:04 UTC — integrated exact mixed fixture and single-axis debit

The [single-axis refinement](../notes/polylog-friable-energy-dormant-box-potential.md#5-one-axis-version-leaves-only-the-first-active-matching-error)
uses the genuine opposite-edge swap to avoid a second matching correction,
while keeping the same (p)-weighted axis for the negative debit.
First active matching and the mixed self-pair errors are unclosed.
The already audited development fixture is copied byte-for-byte
from [5ce7be39](https://github.com/Su-long-ai/math/commit/5ce7be391582f838ef4d2eb0cea20f837dc68e79)
to the ordinary main research workflow as a separate exact job.
No mathematical completion or global exponent upgrade.


## 03:09 UTC — legal matching witnesses and both main jobs green

Main research source [85badfa4](https://github.com/Su-long-ai/math/commit/85badfa49829b92c2374515202a950ec71d0d6cd)
passed both jobs in [49706932495](https://github.com/Su-long-ai/math/actions/runs/49706932495):
the independent exact suite and the now integrated 18-case mixed-cutoff
fixture. [Development matching audit 49707306219](https://github.com/Su-long-ai/math/actions/runs/49707306219/job/153118971165)
verified 48 exact ledgers and found 729 real sole-new words across
two legal future-product cases where every matching cell is a
small singleton and the nonzero old comparison is zero. This is
a concrete audit of the missing sparse-row correction, not an
asymptotic obstruction or a new global estimate.


## 03:14 UTC — same-word sum rescue and a remaining exact common singleton

[Literal sum regrouping](../notes/polylog-friable-energy-dormant-box-potential.md#7-literal-sum-regrouping-partial-rescue-same-comparison)
keeps the same earned cutoff comparison and moves part of
the difference-matched stock onto legitimate nonsingleton
sum rows. [Exact dev run 49708009515](https://github.com/Su-long-ai/math/actions/runs/49708009515/job/153121331138)
checks eight legal cases with exact same-word intersection:
the strongest full-prefix prime fixture moves 46.95%, but
both legal product witnesses are still simultaneous singleton
stocks. No change to the open global bound.


## 03:22 UTC — paid small labels and genuine short-height matching obstruction

[Dormant potential §8](../notes/polylog-friable-energy-dormant-box-potential.md#8-a-polynomial-low-label-sector-and-a-genuine-short-height-family)
pays the matching correction for polynomial label height
\(n\le T^{1/7-\epsilon}\) near the endpoint. When \(n>T/p\)
both singleton conditions are automatic and the two
comparison pairs are true smooth ternary equations after
polylogarithmic primitive reduction. A growing legal
original-palette even fixture gives \(p^{4-o(1)}\)
matching words at frozen \(T\asymp p^2\), not at the
required polynomial master-height. It invalidates
uniform zero-error removal, not the target.


## 03:30 UTC — height-extreme matching obstruction and a genuine graph source

[Simultaneous matching notes](../notes/polylog-friable-energy-matching-synthetic.md)
separate an explicit polynomial-height synthetic obstruction
from the actual smooth stocks. It respects the native cutoff
multiples, both singleton readings, AP caps, the height envelope,
and (in a variant) private old smooth marks in every real root.
Unmarked cofactors need not be smooth, so it is not a target
counterexample. The genuine intermediate labels give a dense
bipartite matching graph and short rainbow cycles with literal
cancellation on distinct short smooth roots. The existing
uniform gap estimate pays a slightly larger sector on thin raw
residue fibers, not every residue fiber. Docs only; the global
bound is unchanged.


## 03:43 UTC — exact raw marked-axis check and high-label receivers

[Raw marked-axis comparison](../notes/polylog-friable-energy-dormant-raw-axis.md)
moves 576 of 580 and 122 of 149 of the two legal product
witnesses from original dual singles into first-stage
rich cells. [Exact development run 49712064252](https://github.com/Su-long-ai/math/actions/runs/49712064252/job/153134747230)
shows that the next short array is singleton throughout
both witnesses; this is a real second obstruction, not
a paid sector. The true high-label two-menu count is
below the target on its restricted stock for
\(\nu>7/9\) near the endpoint, but no menu coverage is
proved. A high-label bipartite source under thin true
gap multiplicities extends the [matching graph](../notes/polylog-friable-energy-matching-synthetic.md#3-a-high-label-graph-when-the-true-opposite-gap-multiplicity-is-thin).
The verified development experiment is integrated into
the ordinary main fixture with its short-width zero check.
No global exponent improvement.


## 03:55 UTC — native mixed-conductor recovery and moment

Both jobs of [49712400337](https://github.com/Su-long-ai/math/actions/runs/49712400337)
passed on a2a85385. The [new double-rate note](../notes/polylog-friable-energy-high-tag-double-rate.md)
uses true q^3 primitive rates and their common known effective
loss to reconstruct a marked word up to its actual common gcd
for \(\nu>2/3\). At fixed \(j\), complete joint multiplicative
moments have an integer smooth product-residue upper, near
diagonal as \(\nu\uparrow1\). A real high-label line supplies
many distinct primitive rates, but a stronger synthetic
fixed-\(j\) line shows why only controlling single-residue
occupancy and short-factor scale does not pay it. Development
[49713651565](https://github.com/Su-long-ai/math/actions/runs/49713651565)
checked the earlier 729 and five actual nonunit words.
Global bound unchanged; signed transfer still missing.

The official task was read at 03:47:23.575240 UTC in
[read-only 49712896945](https://github.com/Su-long-ai/math/actions/runs/49712896945/job/153137467962).
It remains unproved, unresolved and ready, with zero active
claims or pending verifications, reported_users=1, and all
three public timestamp fields absent. Exact upstream PR/issue
search finds no PR and only historical #9721 §5.


## 04:09 UTC — uniform high-label signed off-equality error

The [actual signed-carrier note](../notes/polylog-friable-energy-high-tag-signed-carrier.md)
uses two forward and one reversed contrast from the same
literal q^3 ratios. On each true denominator/gcd slice they
recover every offeq word. A second count using the existing
same-stock smooth gap pair saving gives a uniform RMS power
margin below \(T^{3/4}\) for the full high label range
\(\nu>2/3\) with a fixed lower margin, **including the upper
endpoint**; choose the target \(\beta<3/4\) close enough.
A deterministic two-axis packing also works for \(\nu>7/8\).
This preserves the true zero-frequency equality mass; the
same-form diagonal-containing signed upper is still missing.
The new finite scan includes 42 genuine extreme prefix
dual-singleton words with both whole gap rows plural,
plus nonvacuous high even-dyad controls; no asymptotic claim.

Main db156f45 passed both jobs in
[49714039318](https://github.com/Su-long-ai/math/actions/runs/49714039318),
including the mixed-depth and new same-j exact moments.
A [full gcd-weight donor identity](../notes/polylog-friable-energy-dormant-gcd-donor.md)
shows why the short reference can pack with factorial weights,
and exactly why truncated caps or a later donor bank do not
by themselves close the original prime recursion.
No global theorem or third-party submission.

[Offeq exact scan](https://github.com/Su-long-ai/math/actions/runs/49715542256/job/153146243133)
checked 226,838 original unequal-gap candidates, including
native nonunit choices, with no claimed natural whole-prime
loss or cross-label frequency collision in those finite banks.


## 04:09 UTC — same-carrier offeq scope now all polynomial tags

The [fixed-depth extension](../notes/polylog-friable-energy-high-tag-signed-carrier.md#7-fixed-deeper-native-reads-extend-the-same-estimate-to-every-polynomial-tag)
uses the same physical forward/reverse ratios at \(q^{m+1}\)
with fixed \((m+1)c_0>2\). The uniform three-axis offeq
saving then covers every \(n\ge T^{c_0}\), not just
\(n>T^{2/3}\). A single fixed depth serves the chosen
cutoff range. Combined with the earlier low-label
bound, the remaining challenge is a genuine
diagonal-containing signed upper, not uncontrolled
false equalities at polynomial labels.


## 04:22 UTC — reciprocal cancellation and its same-mask obstruction

The [genuine unmasked reciprocal note](../notes/polylog-friable-energy-unmasked-reciprocal.md)
now gives a strict fixed-power saving on literal smooth dyads
with factorizable weights, using exact canonical factor cuts,
inverse additive moments before composite multilinear
expansion, and a separate true averaged old-prime spectrum
bound over future smooth labels. The first real congruence
\(x\equiv a\bmod n\) is not covered: keeping it literally freezes
short block directions, while the absolute complete-character
expansion loses the density gain. Fixed-residue inverse moments
can still be exactly diagonal where their genuine digit heights
allow no wrap. None of these inputs supplies the required joint
signed upper. No new global exponent.


## Resumed 2026-12-16 04:45 UTC: one scalar, real window, and exact arch notch

[Windowed moderate retunes](../notes/polylog-friable-energy-windowed-moderate-retune.md)
prove a protected one-gate wide stock containing the same literal
mixed equality mass. The simplest receiver is the one actual
rational \(h/(xabc)\). A true nonzero old tagged gap gives a root
of polynomial height, so different readings have true polynomial
denominators. At one equal nonzero frequency an \(O(H)\) choice
of \(h'\) fixes the actual root product; all roots and its true
old labels then have only divisor-many choices. Repeated
fixed-numerator genuine smooth auxiliary probes, by reciprocity,
therefore beat the target on the offeq noise without any native
frequency axis, mixed AP gate, or cofactor gcd guard.
The unrolled field phase uses the actual same-shore
difference/product map; a product-dependent exact real-window
Fourier notch deletes its otherwise large complete common-drift
resonance without losing the protected zero except for the known
\(\varphi(\mathfrak P)/\mathfrak P\) multiplier. A local
twisted hyper-Kloosterman bound and the unshifted exact
multiplicative Gauss factorization are checked on paper.
**The independent signed upper on the actual weighted root
vectors still has not been proved. The global problem is open.**
[Development Actions 49720310608](https://github.com/Su-long-ai/math/actions/runs/49720310608)
passed both jobs with exact scalar/real-window fixtures.


## Resumed 2026-12-16 04:57 UTC: ordinary high-digit arch gate

The [actual prime-power arch gate](../notes/polylog-friable-energy-primepower-arch-gate.md)
retains every literal zero without a real short window.
Include actual \(P^r\mid h\) at an independently varied ordinary
\(P\) and a unit numerator at sufficient \(P\)-adic depth on
the same literal \(h/(xabc)\). For one exact nonzero rational
the true smooth root-product multiplier is at most \(T/P^r\),
so the averaged nonzero RMS has a fixed power below the target
for \(\lambda>2/(r+6)\) near the high label endpoint.
The complete twisted local tensor is an exact four-Gauss shear
with low total conductor and primitive individual shifted
characters; [dev finite job 153168456431](https://github.com/Su-long-ai/math/actions/runs/49722283740/job/153168456431)
checked both nonzero and vanishing modes. This eliminates the
local common-arch resonance but does not provide a global
upper for the genuine nonprincipal old characters. A small
ordinary-completion principal-\(n\) branch is paid separately,
not claimed to already be the same large no-wrap bank.

The [official read-only check at 04:47:11 UTC](https://github.com/Su-long-ai/math/actions/runs/49721018656/job/153164331888)
returned ready, `proved=false`, `resolved=false`, `latest=null`,
claims open, zero active claims and pending verifications.
Two reported users are not claims. No creation/publication
fields are present, and the exact upstream PR search remained empty.


## 05:10 UTC: weighted high-mode barrier and exact second variation

[Prime-power gate §6](../notes/polylog-friable-energy-primepower-arch-gate.md#6-true-lower-old-conductors-on-the-deep-merged-receiver)
pays low old primitive-conductor projections
up to about \(T^{5/8}\) on the actual deep
ordinary gate. The largest true primitive
old conductor retains essentially all of
the actual literal source, so the high
part cannot be removed as a guessed
mean-zero residual.

[True Bernoulli second variation](../notes/polylog-friable-energy-bernoulli-second-variation.md)
records the exact private-to-two-repeated-pair
Cauchy comparison and a near-lossless finite-height
radial primitive kernel. It also records the
genuine \(P^{1/3+o(1)}\) AP count at polylog-width
for good roots, and an actual short-remainder
same-height shape map with its sign and
supply limits. Required weighted repeated-gcd
moment is not paid. No global exponent
or official proof status changes.


## 05:38 UTC: exact weighted owner-pose transfer and genuine diagonal obstruction

[Finite owner-pose tilt](../notes/polylog-friable-energy-owner-tilt.md)
compares the two actual owner poses at each prime-power depth
and proves the proper weighted cross first moment at finite
height **including its physical diagonals**. In a separate
absolute count, primitive imbalanced words with too few private
valuation-one marks pay \(T^{2/5+a+O(\epsilon+\kappa)+o(1)}\)
under the bank tilt \(p^a\), \(1/3<a<.35\). Choose the smaller
internal gcd and its two powerful residual roots first; the
literal score pins the larger gcd among actual divisors,
and a binary quadratic norm completes the other pair.

Deleting both ordered and reversed pair diagonals does not
preserve the weighted comparison. The complete genuine
\(5\)-smooth height-8 score-11 inventory already has all four
two-prime owner profiles isolated and a positive mixed-pose
coefficient with no matching nontrivial comparator.
[Exact development CI](https://github.com/Su-long-ai/math/actions/runs/49727601455/job/153185770080)
verified 379 score cells, including genuine unequal valuation
depths and common powers. The large primitive self trace can
exceed the whole target by a fixed power. A height cap on
selected gcd products pays the resulting trace only until
the primary degree saturates; the intermediate singleton
degree is the next test, not a claimed proof.


## 05:51 UTC: genuine primitive scores and high-primary payment

[Primitive normalized scores](../notes/polylog-friable-energy-primitive-score.md)
have an exact PSD kernel at the actual maximum homogeneous height,
with no common-gcd blowup or opposite-book height assumption.
The sharp cap itself fails PSD on three actual pairs; finite
rectangular prime caps have a separate positive form.
For the unit-score-tilted potential all normalized-row degree
patterns are paid for primary product \(G\ge T^{.98}\), and
the rich-rich Schur comparison alone pays any polynomial \(G\)
with fixed positive margin. A real cross-product move strips
both secondary gcds and has an exact inverse, even with a rough
coefficient. Its rich-rich comparison can use proper factorial
energies without the tilted trace, but intermediate singleton
rows remain unpaid. These are separate estimates, not a global
recursion. The official read-only status at 05:45:33 UTC remained
ready and open, with no active claims or pending verifications.


## 06:03 UTC: positive finite primitive cutoff and stronger low-private sector

[Finite primitive score windows](../notes/polylog-friable-energy-finite-score-window.md)
factor the score AR kernel and the arch height through genuine
upper exponent boxes. The output has exactly zero mass past the
physical cutoff; padding all admitted local modes to a single
geometric slack produces a common scalar window with a subpower
height buffer, no Euler approximation. The strict true-unit
weight has a separate fast positive approximate factorization;
using its raw AR exponent as if it were enhanced would be wrong.
[Finite exact CI](https://github.com/Su-long-ai/math/actions/runs/49731017404/job/153196892274)
checked common padding, 3,600 nonidentically scaled supported
books and over 3,000 true hard zeros.

In the low-private imbalanced sector, count both possible
orders of choosing one internal gcd and its two divided
roots, keeping the actual cube sizes in both orders. The
raw exponent improves to \(2/5-\rho/30+o(1)+O(\epsilon+\kappa)\);
the tilted exponent is at most
\(\max(2/5+\gamma,11/30+a)+o(1)+O(\epsilon+\kappa)\).
The former unit-weight endpoint is therefore no longer
a low-private barrier. The harder case is a valuation-one
primary repeat erased from both roots of the lower
normalized book; the set of possible p can still have no
second witnessed pivot, and the true comparator trace is
not controlled by the new height cutoff.


## 06:16 UTC: genuine erased-owner rows and tighter sector LP

[Score singletons](../notes/polylog-friable-energy-score-singletons.md)
shows a direct \(R^{-1}\) payment from actual proper pairs of
pairs at the high normalized score. The exact LP improves
the all-profile unit-tilted high-primary region to \(G\ge T^{.78}\);
one-low repeat-only source is paid relative to the distinct unit-score
envelope at all scales. If the true residual score quotient is
smooth or its rough part is at most \(T^{.06}\), low rows also pay.
Neither different envelope nor rough residual is silently removed.

The complete literal-cutoff stock at \(T=154\) has a true middle-height
erased valuation-one prime and both transported profiles singleton,
even with both secondary gcds 1. The \(T=1375\) word also has both
profiles singleton with a selected gcd product less than \(T\)
and its erased transported book physically shorter. Exact compatible
stars can preserve selected foreign labels, and with native strict
unit tilt \(\gamma=a\) pay a polynomial opposite scale whenever a
second real compatible neighbor exists. The degree-one words remain
genuine. [Exact development CI](https://github.com/Su-long-ai/math/actions/runs/49732981623/job/153203261002)
passed both witnesses, the real two-neighbor transfer, and the
rational LP. The global target remains open.


## 06:28 UTC: genuine common-neighbor score stars

[Residual score graph stars](../notes/polylog-friable-energy-score-graph-stars.md)
use exact normalized vertices and actual scores \(gA,gB\),
not arbitrary residue boxes. If both degree directions are
polynomial, the two real-star gains sum to
\((3(\beta-a)-1)(d_L+d_R)>0\) after a small margin. The inverse
multiplicity uses the actual other-side degree once the old
literal \(g\) is decoded among divisors. A degree-one direction
has no star and is counted directly. Both-low bare input is
therefore paid relative to the larger native residual envelope;
in the residual potential a genuinely degree-thin direction
is paid for \(\rho\ge.36\), and the unfavorable one-sided case
for \(\rho\ge.52\). The intermediate weighted potential and
private increment are not closed.
[Development CI](https://github.com/Su-long-ai/math/actions/runs/49734946069/job/153209679466)
passed genuine primitive transports in both score signs and the
exact exponent arithmetic. No global proof or external action.


## 06:50 UTC, 16 December: literal score transport and the real marked deficit

- True primitive physical-row replacement pays polynomially sparse selected opposite rows relative to the same native homogeneous envelope. It can preserve actual foreign labels in the same true CRT class; aligned and crossed carrier supply must be separated.
- The joint foreign score/owner product has a finite PSD decomposition into actual residue-orbit class indicators; discard a class only if it carries no proper physical edge. This retains all proper offdiagonal coefficients and pays the unmarked raw diagonal, including physical three-root chains. The same argument does **not** pay tagged carrier singletons.
- Conditional absolute fission improves the singleton trace to an exponent above .77822 relative to a proper residual envelope, not to .748. The genuine centered mid-conductor band and small weighted marked classes are the new precise goals. Main smooth-energy theorem **OPEN**, existing unconditional global exponent unchanged.
- [Exact development run](https://github.com/Su-long-ai/math/actions/runs/49738122340/job/153220050063). [Proof and finite identities](../notes/polylog-friable-energy-physical-row-transport.md).


## 06:59 UTC, 16 December: genuine top-cutoff marked singleton and paired native inverse

- At physical X=4000, the primitive true word (1173,1445;1250,1368) uses private p=23 at the actual cutoff. Its three literal rows have 91, 182, and 185 ordered books in the full allowed stock. Strict unit labels alone leave the original dyad as the only marked physical carrier in every chart, checking both possible owner slots. This refutes automatic recharting on an individual genuine word; no claim about aggregate bad mass.
- Different actual native owner masks can be compared through the common positive foreign kernel; on each proper copy, peeling the actual gcd retains the opposite owner as a strict native unit label. Two crossed proper comparisons within a single same-class square decode both full gcds from their two real scores. Cross-class terms and tagged same-mask degenerates are still unpaid.
- [Proof, exact scopes, and reproducible tests](../notes/polylog-friable-energy-tagged-singleton-transport.md). [Exact branch run](https://github.com/Su-long-ai/math/actions/runs/49739473735/job/153224467491) checks 15,786 paired native inverses. Main theorem **OPEN**.


## 07:19 UTC, 16 December: strict macromark transport and the precise remaining supply

- Actual bare row macromarks and one real integer score Cauchy promote to a strict-score envelope by U^(β+a−1). Joint strict old labels can be retained and merged in the two real comparison legs. At low cap the true diagonal budgets pay; at full cap a proper active comparison leg suffices for positive transfer, not when both projected rows lack a proper comparison.
- Signed single score at a=.270, β=.748: conditional total weighted primitive pair trace pays at β0=.743 along the same high proper envelope. Thus both projected diagonals pay with no cap at these parameters. Availability of outside-score real macro divisors is separately paid by a genuine two-alternative chart and fixed-support count. Initial *aligned class* size and macromark supply are not proved; source native row heat is not enough.
- Two-label synthetic grid has weighted tagged singleton mass >T^.7533 at label product ≤T^.64, with exact ordinary AP cap, many actual private prime labels and genuine hot classes, but not all roots smooth. The tail is relatively small by a power against its own same weighted denominator. It excludes only the absolute argument lacking genuine root arithmetic.
- [Exact branch checks](https://github.com/Su-long-ai/math/actions/runs/49742336903/job/153233722482); [macro note](../notes/polylog-friable-energy-strict-macromark.md), [synthetic scope](../notes/polylog-friable-energy-synthetic-tagged-mass.md). Main target **OPEN**.


## 07:31 UTC, 16 December: high-overlap inverse and one common native envelope

- Conditional strict primitive-pair trace at .743 pays every native row with one low normalized endpoint, not just both-low. Both-high actual Schur has a negative exponent in the native gcd product. Thus the full residual and strict native envelopes are comparable up to subpowers at a=.270; the alternate weighted aligned-class step is still a separate issue.
- Four-edge true product pair (ad/J,bc/J) has nonzero score s h/J and preserves the original strict tag. Its inverse is a genuine rank-two congruence lattice with smooth AP cost (1+J/max(|s|,|h|))^{2/3}, paying all j≥1 at macroscopic selected score and an extra retained-unit-factor band. This is all row degrees, not a singleton presumption.
- Short rough parts, exact same rough quotient, and paired short true rough mismatch produce separate positive transformed sectors. A second exact synthetic model tests the specific one-label source with no aligned same-A witness despite hot real native rows, arbitrary-step AP cap and available actual macros; its squarefree roots are not asserted fully smooth.
- [Exact branch regressions](https://github.com/Su-long-ai/math/actions/runs/49744226364/job/153239897268) checked 33,160 real product maps, the reduced lattice, and actual shape transforms. Main smooth-energy target **OPEN**.


## 07:37 UTC, 16 December: asymmetric native owner transfer and its exact scope

- The single strict score envelope at .748 also pays the full native mixed potential with owner exponent .334 and unit exponent .270. Both high real Schur and low real row profiles have an exact negative label exponent via the .743 primitive pair trace; one-low/high uses geometric mean of the true trace and a proper norm.
- Therefore same-A comparisons in an aligned source class already produce owner A and old unit D in the same real score. The positive .334−1/3 gain needs no projected comparison. It still does not furnish the incoming same-A comparisons.
- Cross orientation owner/strict weights are separate. Only a small-foreign-label, moderate-owner sector has been paid, including its actual tagged trace using the same conditional .743 bound. The more general cross-active labels or old aligned singleton mass remains open. [Strict macro proof](../notes/polylog-friable-energy-strict-macromark.md#7-asymmetric-native-owner-and-strict-exponents).

### 07:46 UTC: a broader genuine crossed-label sector

The [true unit-core calculation](../notes/polylog-friable-energy-strict-macromark.md#8-the-genuine-cross-axis-sector-from-the-full-native-unit-core) avoids the arbitrary foreign-label diagonal by keeping the crossed label as a dyadic ratio to the true native smooth score core. All four genuine row profiles obey the same relative exponent. At beta=.7498, gamma=.29 and owner exponent .3334 it pays sigma−q<119(g+h)/1740 with a fixed margin. The original objective remains OPEN, including the large-crossed-label, rough-native-core sector. Finite exact checks are in the strict macro regression, not an asymptotic proof of the open sector.

### 07:48 UTC: rich crossed-address self-promotion

[The true address-norm comparison](../notes/polylog-friable-energy-strict-macromark.md#9-a-genuinely-rich-crossed-address-can-promote-itself) uses polynomially rich actual normalized address cells to match a real unit outside its exact score. Every proper copy retains the old crossed label with a new true owner in the same orientation; relative gain is U^(-.0199) on that one squared norm. Combining both possible promoted legs with the native unit-core charges pays another larger crossed-label region. The genuinely small address cells and the global bound remain open.

### 07:54 UTC: absolute low-address count and a calibrated lattice shadow

The [combined genuine bound](../notes/polylog-friable-energy-strict-macromark.md#10-small-owners-the-absolute-low-address-budget-closes-the-split) covers all address profiles under an explicit small-owner inequality, including owner product exponent .01 and crossed label .09 with a rough native core. A separate spread gate charges genuinely small address cells on adequately rich full normalized rows with the true S-bank loss. The [synthetic integer model](../notes/polylog-friable-energy-crossed-lattice-shadow.md) has exact owner scales, a rough core, strict squarefree label, AP caps and a real divisor-injective product; its roots are not all friable. It calibrates the crude fixed lattice count, not the global energy. The remaining intermediate and large crossed labels are not solved.

### 08:07 UTC: sparse genuine label families at the higher weight

The [restricted self-bootstrap](../notes/polylog-friable-energy-restricted-label-trace.md) reuses its own maximum true divisor label, not the complete short score's prime profile. With score exponent .334, it yields a relative pair trace at .7496 under the verified cardinal saving .26/6. This pays specific genuine families and strengthens native/cross weights when their relevant true normalized parts lie in those families. It does not cover the unrestricted predominantly squarefree top-bank trace, and it is not a proof of the requested bound.

### 08:13 UTC: exact half-bank marked cycles on trace failure

The [cycle supplier](../notes/polylog-friable-energy-trace-marked-cycles.md) uses the same real primitive pair trace and a whole-path extension of the Janzer local-conflict count. A putative near-critical medium-bank trace yields 24 distinct absolute real roots and genuine labels with a .15 polynomial fresh factor against each following and preceding half. One thirteen-label run thereby has a true lcm above T²; each modulus still belongs to its own edge. A same-source upper on those cycles, not a scalar CRT substitution, is now the falsifiable next task.

### 08:19 UTC: a uniform real progression gain to the square-root index scale

The [layered contour proof](../notes/polylog-friable-energy-layered-mellin-short-ap.md) uses genuine short product moments over the *same* time and unit residue bank. It saves a fixed power relative to real index capacity on every polynomial interval/AP width H/m>V^(1/2+fixed margin), not just a near-full shortness window. The sharper top moment and its Markov loss both use the enlarged product height. This result is distinct from an assertion at the square-root endpoint or a global energy gain.

### 08:24 UTC: surviving literal rough valuation-one factors and full-cycle count

[Whole-path true trace](../notes/polylog-friable-energy-trace-marked-cycles.md) now uses a bipartite degree dyad to preserve E/N losslessly up to logs, pays concrete low-union cycles and the entire .62–.76 short quotient band on actual low score rows. Genuine quotient size, small-prime mass, and powerful mass exclusions force a valuation-one ordinary (>log²) divisor >T^.02 on every retained excess edge, unit to both full roots and the remaining cofactor. [Restricted native labels](../notes/polylog-friable-energy-restricted-label-trace.md) now pay the full powerful part at the higher weight; the remaining native labels also contain a genuine lower-top singleton product. Ordinary unmasked sign/alias and coupling of singleton rows are still unpaid.

### 08:25 UTC: the same paired real drift up to the two-thirds scale

[Layered pair Young](../notes/polylog-friable-energy-large-paired-mellin.md) now controls the genuine shared real log phase far past the previous tiny-polynomial window: at effective U=W·epsilon for split heights (or U=WV/H for a truly localized small gap), each real layer and the mixed bottom terms save for U below V_small^(2/3−fixed margin). Horizontal joins are explicitly spread only inside their adjacent actual t-cells. This is a real L² estimate, not the needed literal-equality extraction, and it is not multiplied by an independent native-residue saving.

### 08:29 UTC: sharpened ordinary factor from the actual score menu

[Same-d score Cauchy](../notes/polylog-friable-energy-trace-marked-cycles.md#on-the-low-rows-a-uniform-genuinely-rough-ordinary-carrier) keeps the exact proper score square plus the stock's own linear diagonal. It pays the upper sliver ν≥.754; the combined bad part has a subpower reciprocal half-moment, so every still-excess physical edge has q>T^.24 squarefree valuation-one ordinary, j<T^.091 coprime, h=±d q j. Its native-plus-ordinary square d q² exceeds real height and gives exact no-wrap **on that edge only**. This strengthens, but does not close, the genuine signed receiver.
