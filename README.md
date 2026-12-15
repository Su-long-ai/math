# math

## Current state

The former scalar cubic target `L-goldbach-cut-5b31165ddb202c44682a5942` is closed as a research dependency.

For every fixed cubic (f\in\mathbb Z[X]), (arepsilon>0), (M\ge1), and integer support (A\subseteq[1,M]),

[
T_8(A)\ll_{f,\varepsilon} M^\varepsilon |A|^5.
]

The priority result is upstream: @canmeng-fu's accepted proof predates our closure. This repository rebuilt the pinned upstream proof, checked all 92 source modules and axiom sets, and retains its independent geometric/PTE/spectral routes as research assets.

**Read first:** [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md).

For the closed cubic theorem:
- [short proof](notes/original-cubic-upstream-exact.md)
- [Lean transfer](experiments/cubic_upstream/Exact.lean)
- [rebuild / provenance / limits](checkpoints/original-cubic-upstream-exact.md)

## Active successor

Immediate upstream-open strike:
- `L-goldbach-character-orthogonal`
- branch: `research/upstream-character-orthogonal`

Next substantive frontier:
- `L-goldbach-frontier-type2-b1-b1`
- deep-minor Type-II corner with both factors in ((n^{1/16},n^{1/4}])

See [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md) and [TASK_BOARD.md](TASK_BOARD.md) for the current queue.

## Repository map

- `CURRENT_FRONTIER.md`: canonical active source of truth.
- `TASK_BOARD.md`: compact active queue.
- `AGENT_TASK_POOL.md`: successor slots and agent rules.
- `STATUS.md`, `HANDOFF.md`: historical research ledger; old OPEN markers are not the present bottleneck.
- `checkpoints/`: durable theorem/obstruction checkpoints.
- `notes/`: proof reductions and literature notes.
- `experiments/`: reproducible computation and pinned proof replays.
- `GoldbachResearch/`: Lean modules.
- `.github/workflows/`: proof and regression CI.

## Provenance rule

Never claim priority over an earlier upstream proof. Keep exact upstream revision, statement, imported modules, build result and axiom audit with every imported closure.

Never commit claim/lease tokens, credentials, or other private submission material.
