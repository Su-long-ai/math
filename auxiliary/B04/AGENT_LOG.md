# B04 agent log

Branch: research/aux-b04-cycle-monodromy

## Checkpoint 01 — quadratic-switch monodromy

**Source pin:** main/branch base 792af678b1bfa5c2c870be0521b5771879d0af8f.

### Completed this round

- Recovered the live A05 physical cycle orientation and attached the two-switch shape \((\alpha,L)\) to the same four roots.
- Proved the exact centered quadratic correspondence (2), its leading multipliers, and the generic Laurent holonomy coefficients \((M,H,J)\).
- Proved: if every branch choice fails \((M,H,J)=(1,0,0)\), the composite has no identity component; multihomogeneous Bézout bounds the fixed ordered shape-tuple cycles by \(2^{m+1}\).
- Classified the pure-cube \(D=0\) stratum: each edge correspondence splits into two scalings, and a closed physical cycle makes the selected multiplier product equal 1. This is an identity degeneration, not a contradiction.
- Added deterministic finite-field regressions. Both pass. They are explicitly modular-only and are not represented as common exact-\((p,t,T)\) integer witnesses.

### Durable outputs

- auxiliary/B04/CHECKPOINT-01.md
- auxiliary/B04/experiments/b04_cycle_holonomy_checks.js

### Open

The generic group-like locus \((M,H,J)=(1,0,0)\), split/degree-drop shape strata, and the pure-cube exact lift remain open. No main/A-owner files, global STATUS/HANDOFF, or upstream repository were modified.

### Immediate successor

Build the mixed-orientation transfer from the crossed pairing of the same roots, then couple it to the exact lift identities
\[
t_0/p=u_iq_i-j_i'v_i
\]
and the exact non-cocyclic transition sum \(\Sigma_i^\times\), retaining the common primitive determinant \(T\). Do not compose independently chosen conic roots.