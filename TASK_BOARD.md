# Research Task Board

> Canonical current state: [CURRENT.md](CURRENT.md)

## Active

| ID | Priority | State | Target | Durable file |
|---|---:|---|---|---|
| J01 | P0 | PROOF_READY | upstream `L-goldbach-euler-loss-unit-disc` | `GoldbachResearch/Upstream/EulerLossUnitDisc.lean` |

J01 frozen statement:

```
∀ z : ℂ, ‖z‖ < 1 → 1 - z ≠ 0
```

The mathematical proof is elementary. Delivery still requires the upstream official claim/submit flow and authoritative CI verdict.

## Closed / retired

The former scalar target

```
E8(P,A) <= M^epsilon |A|^5
```

is closed via the verified upstream cubic theorem and locally replayed here. The A01–A09 and C01–C08 workstreams are no longer live prerequisites for that theorem.

Their pre-closure board is preserved at:

- `archive/2026-12-15/TASK_BOARD.scalar-era.md`
- `archive/2026-12-15/AGENT_TASK_POOL.scalar-era.md`

Do not assign new agents to those legacy slots unless the explicit goal is an independent proof, strengthening, or historical audit.
