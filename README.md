# math

**Read first:** [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md).

## Sparse cubic eighth moment

For every fixed $f\in\mathbb Z[X]$ of degree three, $\varepsilon>0$,
real $M\ge1$ and $A\subseteq[1,M]\cap\mathbb Z$,
$T_8(A)\ll_{f,\varepsilon} M^\varepsilon |A|^5$.

The proof uses @canmeng-fu's earlier accepted scalar triple-collision
theorem. This repository rebuilt all 92 upstream Lean sources and
checked both the unrestricted integral and the exact public filtered
cut. This is not a first-proof claim or a proof of the usual Goldbach
conjecture.

[Short proof](notes/original-cubic-upstream-exact.md)
· [Lean](experiments/cubic_upstream/Exact.lean)
· [Provenance and axioms](checkpoints/original-cubic-upstream-exact.md)
· [Passing main replay](https://github.com/Su-long-ai/math/actions/runs/49408285769/job/152076303226).

## Active: smooth number energy

[L-goldbach-polylog-friable-dyadic-additive-energy](https://www.goldbach.tech/api/task?lemma=L-goldbach-polylog-friable-dyadic-additive-energy) is the
active target. No proof or upstream submission has been claimed.
See the [latest checkpoint](checkpoints/polylog-friable-energy-primitive-envelope.md) and the
[selection evidence](checkpoints/2026-12-15-upstream-selection.md).

## Repository map

- [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md): current selection.
- [TASK_BOARD.md](TASK_BOARD.md): compact queue.
- [AGENT_TASK_POOL.md](AGENT_TASK_POOL.md): handoff rules.
- [STATUS.md](STATUS.md) and [HANDOFF.md](HANDOFF.md): historical ledgers.
- [checkpoints/](checkpoints/), [notes/](notes/), [experiments/](experiments/):
  verified results, obstructions and reproducible checks.
- [GoldbachResearch/](GoldbachResearch/): Lean modules.

Keep upstream attribution and verification receipts with every imported
result. Never commit claim or lease tokens, credentials, or private
submission material.
