# Upstream selection after the cubic proof

**Audited 2026-12-15 at 05:44–05:46 UTC. RECOMMENDED / HOLD.**
This is a choice of next question, not a proof or an assignment.

## Recommendation

[L-goldbach-polylog-friable-dyadic-additive-energy](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy)

For integer $X$, let $F_X$ consist of the even integers in $(X/2,X]$
whose prime factors satisfy $q^2\le(\log X)^3$. For
$r_X(k)=|\{(a,b)\in F_X^2:a+b=k\}|$, the frozen task asks for
$C>0$, $0<\delta<1/12$ and $X_0\ge4$ such that
$\sum_k r_X(k)^2\le C X^{3/4-\delta}$ for every integer $X\ge X_0$.
The Lean sum is over `Finset.range (2 * X + 1)`.

**Live evidence.** The [compact ready list](https://www.goldbach.tech/api/tasks?limit=100&ready_only=1&view=compact)
returned 701 distinct entries across its pages. There were 544 with
ready status, zero active claims, zero pending verifications, and
neither a displayed hard flag nor challenge-only flag. These are counts
of that snapshot, not a proof of global difficulty order. The selected
individual record separately showed `proved=false`, `resolved=false`,
`claims_closed=false`, `readiness=ready`, `blocking_count=0`,
`active_claims=0`, `pending_verifications=0` and `latest=null`.
Its assigned path was absent at [upstream d5175831](https://github.com/CGandGameEngineLearner/goldbach-proofs/tree/d51758310726e943cb427c082e02c3af5cd02c0f/lean/Conjectures/Goldbach);
no matching proof PR was found in the checked public search.
An absent path alone is not evidence of openness.

## Fit and difficulty

The task is a nonnegative ordered four-root collision count with no
moving prime-pair convolution. It is closer to our readout and energy
ledger than a signed fixed-even prime Type-II bound. Reusable examples
are the [collision and moment conventions](../notes/original-cubic-upstream-exact.md)
and our [joint CRT lift checkpoint](c01-simultaneous-crt-lift-shift-nonexpansion.md).
Their *methods* can carry over; the cubic estimate and the conditional
CRT lemmas do not imply the new bound.

[Harper–Matthiesen–Shparlinski, arXiv:2612.05935v1, Theorem 1.1 and `1.2–1.3](https://arxiv.org/html/2612.05935v1#S1.SS3)
covers this smoothness scale, but yields a subpower improvement over
$\Psi(X,y)^3$ rather than a fixed power of the required size:
at $y=(\log X)^{3/2}$ this is an $X^{1+o(1)}$-scale upper bound.
The favorable large-polylogarithmic regime of
[Majeed–Shparlinski, arXiv:2506.22192v1](https://arxiv.org/html/2506.22192v1#S1.SS3)
does not apply at $3/2$. This is the preferred **genuinely open**
candidate among those compared, not an elementary lemma or a promise
of a short solution. There is still a real smooth-number estimate to
prove. No new proof or experiment was started.

## Why the prior queue is not current

| Candidate | Official task state observed | What to do with its record |
|---|---|---|
| [CharacterOrthogonal](https://www.goldbach.tech/api/task?lemma=L-goldbach-character-orthogonal) | proved and resolved; accepted run 45400387146 | No new task. Preserve the [local branch proof](https://github.com/Su-long-ai/math/blob/b6752803ead1a3606f561fbd5fe1c6809f755982/GoldbachResearch/Upstream/CharacterOrthogonal.lean) and its [passing axiom audit](https://github.com/Su-long-ai/math/actions/runs/49472421889/job/152295811414). |
| [EulerLossUnitDisc](https://www.goldbach.tech/api/task?lemma=L-goldbach-euler-loss-unit-disc) | proved and resolved; accepted run 45426582350 | No new task. Preserve [local source](../GoldbachResearch/Upstream/EulerLossUnitDisc.lean) and [passing build](https://github.com/Su-long-ai/math/actions/runs/49471222493). |
| [MajorArcAsymptotic](https://www.goldbach.tech/api/task?lemma=L-goldbach-major-arc-asymptotic) | refuted and resolved; run 1796113713810632 | Do not treat a false proved flag as proof work still available. |
| [ShortModularDilationLift](https://www.goldbach.tech/api/task?lemma=L-goldbach-short-modular-dilation-lift) and [WeightedCharacterJointProductMoment](https://www.goldbach.tech/api/task?lemma=L-goldbach-weighted-character-joint-product-moment) | live exact endpoints returned task not found; statements still occur in the GitHub catalogue | Good mathematical fit is not evidence of availability. |
| [Type-II B1×B1](https://www.goldbach.tech/api/task?lemma=L-goldbach-frontier-type2-b1-b1) | unresolved; awaiting premises and one active claim in the snapshot | Preserve the [structural map](../notes/upstream-frontier-type2-b1-b1-map.md); near cofactors are not the remaining signed far estimate. |
| [CubicBalancedGoldbachValues](https://www.goldbach.tech/api/task?lemma=L-goldbach-cubic-balanced-goldbach-values) | unresolved, ready, one active claim | The short-prime condition needs new estimates not supplied by the scalar cubic result. |
| [AlreadSectorDegree](https://www.goldbach.tech/api/task?lemma=L-goldbach-alread-sector-degree) | platform-ready, no claims or pending verification | The matching [external Lean proof is already independently verified](https://math.mit.edu/~drew/alpoge-anon-claude/project-07/index.html#PolynomialValuesProvedB). A readable port is not a new mathematical result. |

The former cubic task is archived as a resolved research dependency
via prior upstream work. The exact filtered cut has a different
registry status; see its [replay checkpoint](original-cubic-upstream-exact.md).

Repository snapshot before the documentation refresh:
[15b2624d](https://github.com/Su-long-ai/math/commit/15b2624d644055bdb04be9b846ad3d7f03d2a867).
The evidence is time-specific. Recheck the official task and accepted
equivalents immediately before any separately authorized assignment.
