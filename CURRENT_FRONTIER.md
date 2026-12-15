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

**Proved partial bound:** $E^+(\mathcal S(X;(\log X)^{3/2}))\ll X^{1-\eta}$ for one fixed $\eta>0$, using Bourgain's arbitrary-modulus product estimate and true fourth-root markers. The requested exponent $3/4-\delta$ is still open. See the [current checkpoint](checkpoints/polylog-friable-energy-bourgain-fixed-power.md) and the [primitive reduction](checkpoints/polylog-friable-energy-primitive-envelope.md).

[Real arc reduction](notes/polylog-friable-energy-real-ramanujan-arcs.md): all ordinary \(q\le X^{5/12-\epsilon}\) at width \(X^{-1}\) are paid. A hyperbolic cutoff leaves \(q\asymp X^{7/12+\eta}\) with negligible real offsets, and can discard sufficiently small fixed-density sets of those moduli. A [positive covariance receiver](notes/polylog-friable-energy-positive-covariance.md) independently pays the large common-divisor and low-multiplicity parts of genuine filtered cofactor gaps. The remaining estimates are open.

[Selection evidence](checkpoints/2026-12-15-upstream-selection.md) is
historical. No external claim or submission was made.

## Read order

1. This file for the current selection and status.
2. [TASK_BOARD.md](TASK_BOARD.md) for the queue; [AGENT_TASK_POOL.md](AGENT_TASK_POOL.md)
   for the handoff rules.
3. [Proof notes](notes/original-cubic-upstream-exact.md) and
   [historical ledgers](HANDOFF.md) for reusable details, not current assignments.

A path missing from GitHub main is not a proof of openness. Check the
official task's exact statement and claim/verification state, then check
accepted equivalents and the pinned upstream sources separately.
