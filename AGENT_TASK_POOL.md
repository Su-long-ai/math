# Current Agent Task Pool — Post-cubic successor phase

Read [CURRENT_FRONTIER.md](CURRENT_FRONTIER.md) first.

## Retired pool

The former scalar projected-fiber C01–C08 pool is no longer active. Its parent theorem is supplied by an earlier accepted upstream proof and has been rebuilt locally. Keep all C-branch checkpoints as alternative-method assets; do not spend new cycles closing their old residual merely to reproduce the parent theorem.

The same applies to the long-horizon A01–A09 board unless one of its results is directly reusable for a new upstream gap.

## Live slots

| Slot | Priority | State | Core target |
|---|---:|---|---|
| U01 | P0 | ACTIVE | Exact Lean proof of upstream `L-goldbach-character-orthogonal`; match frozen statement and compile |
| F01 | P0 | READY | Map our signed dispersion / projected spectral / CRT machinery onto `L-goldbach-frontier-type2-b1-b1`; produce either a proof or the first exact missing estimate |
| V01 | P1 | READY | Independent verifier for any claimed upstream closure: statement identity, normalization, imports, axiom audit |
| S01 | P1 | READY | Scan new upstream verified commits and remove any task already covered before starting fresh research |

## U01 acceptance

Target:
[
\sum_{j=0}^{M-1} e^{2\pi i jk/M}
=
\mathbf 1_{M\mid k}\,M.
]

Use the exact upstream theorem name `Conjectures.Goldbach.CharacterOrthogonal`.

The proof should reuse the root-of-unity resonance/geometric-sum mechanism, avoid extra assumptions, and compile under Lean 4.36 / Mathlib v4.36.0.

Working branch: `research/upstream-character-orthogonal`.

## F01 handoff

Target: `L-goldbach-frontier-type2-b1-b1`.

Do not begin by rebuilding generic circle-method infrastructure. First inventory the pieces already present here that can transfer:
- signed/nonprincipal spectral savings;
- exact Fourier/character gauges;
- CRT and prime-power row decompositions;
- projection-order audits;
- fourth/eighth-energy controls.

The first acceptable outcome is either:
1. the full (o(n)) deep-minor bound; or
2. a rigorously isolated single missing estimate with every other normalization paid.

## Agent rule

A finished local lemma is not the end of a round. After a slot closes, immediately move to the highest-value live successor. Historical `STATUS.md` / `HANDOFF.md` entries may be consulted for reusable results but do not define the current frontier.
