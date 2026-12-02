# B04 agent log

Branch: research/aux-b04-cycle-monodromy

## Checkpoint 01 — quadratic-switch monodromy

**Source pin:** main/branch base 792af678b1bfa5c2c870be0521b5771879d0af8f.

### Completed

- Attached the two-switch shape \((\alpha,L)\) to the same four roots of an A05 physical edge.
- Derived the exact centered quadratic correspondence, its leading multipliers, and the generic Laurent holonomy coefficients \((M,H,J)\).
- Proved that if every branch choice fails \((M,H,J)=(1,0,0)\), the composite has no identity component; multihomogeneous Bézout bounds fixed ordered shape-tuple cycles by \(2^{m+1}\).
- Classified the pure-cube \(D=0\) stratum: each edge correspondence splits into two scalings, and a closed physical cycle makes the selected multiplier product 1. This is a group-like identity, not a contradiction.
- Added deterministic finite-field regressions. They are modular checks only, not common exact-\((p,t,T)\) integer witnesses.

### Open

The generic group-like locus \((M,H,J)=(1,0,0)\), split/degree-drop shape strata, and the pure-cube exact lift remain open. No main/A-owner files or global STATUS/HANDOFF were modified.

## Checkpoint 02 — mixed orientations and finite-point tangent holonomy

**Source pins:** current main synthesis \`e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d\`; A05 \`1bd2c3dd46d22f9faf03736f6622535a50b45d83\`; B02 \`eea72f5e38c4007e0cd82a1256ce86b82ff69cc7\`.

### Completed

- Enumerated all relevant oriented switch charts on one actual four-root record.
- Proved the three-step crossed detour \(D\to B\to A\to C\) contains the direct correspondence component \(D\to C\); wrote the exact shape transformations and affine intermediate-root identities.
- Proved the four-edge square \(D\to C\to A\to B\to D\) has a diagonal identity component. Its exact levels are only \(t,-t,t,-t\); this is the same one-record scalar relation, not a new equation.
- Derived the finite-point tangent multiplier
  \[
  \lambda_{\rm loc}=\mu-2Q(\mu)/Q'(\mu)
  =\mu(1-2\theta/(WW')),
  \]
  and the cycle product \(\Lambda_{\rm cyc}=\prod_i(1-2\theta_i/(W_iW_{i+1}))\).
- Proved the detour tangent product equals the direct tangent multiplier and the local square tangent product is 1.
- Added a standard-library regression. It passes pure-cube and generic-cubic root-disjoint cycles; in the generic example \(\Lambda_{\rm cyc}=43\ne1\), all four local tangent multipliers are nonzero, and no formal branch has zero identity jet.

### Scope / non-claims

- The mixed orientation does not add an independent conic, carry, or holonomy condition.
- B02 independently proves the two crossing second-digit expressions are the same exact \(t/p\); this branch does not count them twice.
- The tangent multiplier is a local simplicity test, not a bound for the aggregate number of A05 cycles.
- No common exact-\((p,t,T)\) integer witness or scalar-eighth saving is claimed.
- The generic direct-cycle identity-jet locus and the higher jets when \(\Lambda_{\rm cyc}=1\) remain open.

### Immediate successor

Leave one-record pairings. Use A05's root-reuse/sunflower-versus-matching dichotomy to look for two genuinely different return cycles through a shared physical anchor, or a multi-cycle family without a shared anchor. Compare return maps/common fixed-point components using the tangent invariant while retaining row colors, integer \(\Omega\), common primitive \(T\), and the common lifted-root shift.

No primary owner files or global STATUS/HANDOFF were edited.