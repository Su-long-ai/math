# Research Task Board

> **Current closure pool:** see [AGENT_TASK_POOL.md](AGENT_TASK_POOL.md) and parent Issue #21 for the live C01–C08 projected-fiber closure slots. These take priority for new agents while the scalar off-diagonal residual is active.


Main frontier: https://github.com/Su-long-ai/math/issues/1

Primary target:
```
E8(P,A) <= M^epsilon |A|^5
```

This file is the repository-side mirror of the active Issue frontier. GitHub Issues are authoritative for task lifecycle; this board is the compact view used by agents and the integrator.

| ID | Priority | State | Workstream | Issue | Branch |
|---|---|---|---|---|---|
| A01 | P0 | ACTIVE | Signed dispersion with the first-prime mark | #2 | `research/a01-signed-dispersion` |
| A02 | P0 | ACTIVE | Quartic resultant incidence | #3 | `research/a02-resultant-incidence` |
| A03 | P1 | ACTIVE | Additive/multiplicative energy of resultants | #4 | `research/a03-resultant-energy` |
| A04 | P1 | ACTIVE | Broad defect graph / graph inverse | #5 | `research/a04-defect-graph` |
| A05 | P0 | ACTIVE | Deterministic hereditary good core | #6 | `research/a05-deterministic-core` |
| A06 | P2 | ACTIVE | Remaining anisotropic rank-three boxes | #7 | `research/a06-anisotropic-rank3` |
| A07 | P1 | ACTIVE | Generic nonzero fixed-level target | #8 | `research/a07-generic-fixed-level` |
| A08 | P1 | ACTIVE | Counterexample / obstruction laboratory | #9 | `research/a08-counterexample-lab` |
| A09 | P1 | ACTIVE | External theorem extraction / residual matching | #10 | `research/a09-external-tools` |

## State machine

`ACTIVE -> REVIEW -> CLOSED(PROVED)`

`ACTIVE -> REFUTED -> ACTIVE(successor)` or `CLOSED(REFUTED)`

`ACTIVE -> BLOCKED(exact missing input) -> ACTIVE`

A completed or refuted workstream does not leave an agent idle. The integrator immediately assigns the highest-yield successor from the open frontier.

## Integration priority

1. theorem reducing unrestricted high-branch mass;
2. rigorous counterexample eliminating a major forcing route;
3. new deterministic inverse theorem;
4. closure of a substantial fixed-level / anisotropic sector;
5. isolated local lemma.

## Agent durable state

Each research branch owns `AGENT_LOG.md`. It must contain:
- current CLAIM;
- IMPACT;
- proof mechanism;
- exponent ledger;
- obstructions / failed candidates;
- files changed;
- exact NEXT step.

Global `STATUS.md` and `HANDOFF.md` are integrator-only to avoid parallel conflicts.
