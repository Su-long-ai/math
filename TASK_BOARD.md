# Research Task Board

Canonical active context: [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md).

The old A01–A09 and C01–C08 scalar-closure boards are **retired as active queues** because their parent cubic (T_8\ll M^\varepsilon |A|^5) target is now available from a prior accepted upstream proof. Their branches, issues, notes and checkpoints remain research history and reusable assets.

| ID | Priority | State | Target | Branch / note | Why now |
|---|---:|---|---|---|---|
| U01 | P0 | ACTIVE | `L-goldbach-character-orthogonal` | `research/upstream-character-orthogonal` | Missing upstream file; direct reuse of phase/Fourier/CRT machinery; low proof risk |
| F01 | P0 | NEXT | `L-goldbach-frontier-type2-b1-b1` | new successor after U01 | Upstream calls it the most tractable Type-II corner; closest hard target to our dispersion/spectral assets |
| U02 | P1 | WATCH | `L-goldbach-major-arc-asymptotic` | standard major-arc route | Useful interface; likely formalization-heavy but mathematically standard |
| E01 | P1 | WATCH | `L-goldbach-cubic-balanced-goldbach-values` | exceptions route | Cubic theme matches us, but the missing input is short-prime localization rather than cubic (T_8) |

## State machine

`ACTIVE -> REVIEW -> CLOSED(PROVED)`

`ACTIVE -> REFUTED -> ACTIVE(successor)`

`ACTIVE -> BLOCKED(exact missing input) -> ACTIVE`

## Selection rule

Choose the highest global-value task that maximizes reuse of already verified machinery. Do not keep attacking a closed parent target merely because historical notes still say OPEN.

## Verification rule

Before calling an upstream gap solved:
1. match the exact frozen catalogue statement;
2. compile on the pinned Lean/Mathlib version;
3. record upstream revision and reusable imports;
4. run `#print axioms` or the project's equivalent transitive axiom audit;
5. only then move the board to the next successor.
