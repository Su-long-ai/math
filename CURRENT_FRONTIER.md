# Current Frontier — 2026-12-15

This is the canonical entrypoint for active work.

## Closed parent target

The former parent target, `L-goldbach-cut-5b31165ddb202c44682a5942`, is no longer an open research dependency.

For every fixed cubic (f\in\mathbb Z[X]), every (arepsilon>0), every (M\ge1), and every integer support (A\subseteq[1,M]),

[
T_8(A)\ll_{f,\varepsilon} M^\varepsilon |A|^5.
]

Priority/provenance: @canmeng-fu's upstream proof predates our closure. This repository rebuilt the pinned upstream proof, checked all 92 source modules and axiom sets, and separately retained the geometric/PTE/spectral work as alternative research assets.

Read:
- `notes/original-cubic-upstream-exact.md`
- `checkpoints/original-cubic-upstream-exact.md`
- `experiments/cubic_upstream/Exact.lean`

## Repository state

- `CURRENT_FRONTIER.md`: active source of truth.
- `TASK_BOARD.md`: compact live queue.
- `STATUS.md`, `HANDOFF.md`: historical research ledger; preserve, but do not infer the current bottleneck from old OPEN markers.
- `AGENT_TASK_POOL.md`: successor pool; the old scalar C01–C08 pool is retired.
- `notes/`, `checkpoints/`, `experiments/`: durable archive and reusable theorem inventory.

No old proof route is deleted merely because the parent theorem is now available upstream.

## Upstream audit

Audit source: `CGandGameEngineLearner/goldbach-proofs` main catalogue on 2026-12-15.

The catalogue contains many registered gaps, including elementary formalization lemmas and hard challenge targets. Absence of a Lean file on upstream main is used only as a current-open signal, not as a priority ranking.

### Immediate strike: U01

`L-goldbach-character-orthogonal`

[
\sum_{j=0}^{M-1} e^{2\pi i jk/M}
=
\begin{cases}
M,& M\mid k,\\
0,& M\nmid k.
\end{cases}
]

Why this one:
- the upstream file is absent;
- upstream already has `RootResonance` and `PhaseGeometric`;
- our repository has extensive phase/Fourier/CRT normalization work;
- it is a real reusable interface, not a finite certificate or administrative registration;
- proof risk is low enough to obtain a clean new result before attacking another frontier target.

Working branch: `research/upstream-character-orthogonal`.

## Next substantive frontier: F01

`L-goldbach-frontier-type2-b1-b1`

This is the catalogue's explicitly “most tractable corner cell” of the deep minor-arc Type-II matrix. Both factors lie in ((n^{1/16},n^{1/4}]). It is the best high-value successor for our accumulated dispersion / spectral / projection / CRT machinery after U01.

Do not confuse F01 with the retired cubic scalar cut: it is a different prime-weight minor-arc problem.

## Secondary watchlist

1. `L-goldbach-major-arc-asymptotic` — standard-looking and useful, but less directly tied to our strongest accumulated machinery.
2. `L-goldbach-cubic-balanced-goldbach-values` — thematically close to our cubic work, but the new difficulty is moving short-prime localization, not the cubic eighth moment itself.
3. `L-goldbach-arc-minor-saving` / `L-goldbach-dyadic-correlation-floor` — endpoint-level targets; do not attack before cheaper cells/interfaces are exhausted.

## Successor policy

Prefer, in order:
1. an upstream-open statement already implied by our durable results;
2. an open with a short exact bridge to our existing Fourier/CRT/spectral lemmas;
3. the smallest hard frontier cell whose proof would strictly advance the endpoint;
4. only then a new large standalone route.

Every claimed upstream closure must be checked against the exact frozen statement and compiled with the pinned Lean/Mathlib version before being called solved.
