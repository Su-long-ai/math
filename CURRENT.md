# Current frontier — 2026-12-15

## Closed primary target

The former primary target `L-goldbach-cut-5b31165ddb202c44682a5942` is no longer open.

For every fixed cubic `f ∈ ℤ[X]`, every `ε > 0`, every `M ≥ 1`, and every positive integer support `A ⊆ [1,M]`,

```
T8(A) ≪_{f,ε} M^ε |A|^5.
```

Upstream priority belongs to @canmeng-fu's verified `PolynomialTripleCollisions` / `PolynomialEighthMomentSupport` work. This repository rebuilt the upstream chain, checked its axioms, specialized it to the exact public cut, and also retains separate geometric/PTE/spectral research routes. No priority claim is made here.

## Repository navigation

- `CURRENT.md`: canonical current state and active frontier.
- `README.md`: compact project overview and proved result.
- `STATUS.md`: historical append-only research ledger; older OPEN labels below the current proved header are historical.
- `HANDOFF.md`: historical handoffs and obstruction catalogue; not the live task list.
- `TASK_BOARD.md`: current compact task board.
- `AGENT_TASK_POOL.md`: retirement notice for the old scalar closure pool.
- `archive/2026-12-15/`: preserved pre-closure task board and agent pool.
- `checkpoints/`, `notes/`, `experiments/`: durable proof assets.

## Upstream audit rule

The upstream catalogue can lag the repository state. In particular, a gap may still have `claims_closed=false` after its Lean proof has landed on `main`. Before treating a gap as open:

1. read the current frozen entry in upstream `research/gaps.json`;
2. check whether the assigned Lean file already exists on upstream `main`;
3. only then treat it as a candidate OPEN;
4. use the official desk/CLI claim flow before any upstream submission.

## Current jump target

Selected after the cubic cut closure:

`L-goldbach-euler-loss-unit-disc`

Frozen statement:

```
∀ z : ℂ, ‖z‖ < 1 → 1 - z ≠ 0
```

At the 2026-12-15 audit, its catalogue entry was open and
`lean/Conjectures/Goldbach/EulerLossUnitDisc.lean` was absent from upstream `main`.

A direct proof is maintained in
`GoldbachResearch/Upstream/EulerLossUnitDisc.lean`.
It is deliberately tiny: if `1-z=0`, then `z=1`, contradicting `‖z‖<1`.

Next delivery step: compile in the pinned Lean 4.36.0 environment, then claim and submit through the upstream official confidential desk flow when that channel is available.
