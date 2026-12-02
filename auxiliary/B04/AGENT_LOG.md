# B04 agent log

Branch: research/aux-b04-cycle-monodromy

## Checkpoint 01 — quadratic-switch monodromy

- Attached the two-switch shape \((\alpha,L)\) to the same four roots of an A05 physical edge.
- Derived the exact centered quadratic correspondence, its leading multipliers, and the generic Laurent holonomy coefficients \((M,H,J)\).
- Proved that if every branch choice fails \((M,H,J)=(1,0,0)\), the composite has no identity component; multihomogeneous Bézout bounds fixed ordered shape-tuple cycles by \(2^{m+1}\).
- Classified the pure-cube \(D=0\) stratum: each edge correspondence splits into two scalings, and a closed physical cycle makes the selected multiplier product 1. This is a group-like identity, not a contradiction.

## Checkpoint 02 — mixed orientations and finite-point tangent holonomy

- Proved the three-step crossed detour contains the direct correspondence component and the four-edge local square has a diagonal identity component.
- Derived \(\lambda_{\rm loc}=\mu-2Q(\mu)/Q'(\mu)=\mu(1-2\theta/(WW'))\) and the direct-cycle tangent product.
- Proved detour tangent product equals the direct tangent multiplier and local square tangent product is 1.
- Added pure-cube and generic-cubic finite-field regressions; generic cycle tangent holonomy is \(43\ne1\), and no formal branch has zero identity jet.

## Checkpoint 03 — tangent-refined Jacobi color

**Source pins:** main \`e37b74885d4fc5d47c09ec40bcd9a8ce9c8b044d\`; A05 \`1bd2c3dd46d22f9faf03736f6622535a50b45d83\`; B02 \`eea72f5e38c4007e0cd82a1256ce86b82ff69cc7\`.

- Proved a fixed-anchor fibre bound for the projective pair \((\Omega/g,\ell)\): at most 16 modular transition configurations on the generic chart, hence \(O((1+M/p)^3)=M^{o(1)}\) actual records per anchor.
- Finite tangent slopes reduce to \(F(L,\mu)=R(L,\mu)=0\); their resultant is a nonzero quartic in \(L\). The exceptional \(r_1=0\) branch contributes at most two further \(L\)'s, each with at most two \(\mu\)'s.
- Infinite tangent slope is handled directly by \(\operatorname{Res}_\mu(F,Q')=3A_2H(L)\); on \(A_2\ne0\), the nonzero quadratic \(H\) has at most two roots.
- The nonvanishing proof handles \(\ell=1\), \(s=(\alpha-1)^{-1}\), and the infinite-slope chart explicitly; \(p>3,\alpha\ne0,1\).
- Shape-degenerate charts, \(\alpha=1\), and centered-zero anchors are charged to existing reductions.
- This pair color can be appended to A05's conflict palette without losing the superlinear exponent. It is not yet integrated into A05's owner branch.
- Added a 256-sample deterministic \(p=101\) regression plus special coefficient-degenerate cases; all pass, maximum observed finite-slope fibre four.

### Remaining

The direct-cycle identity-jet locus and higher jets when the return tangent multiplier is 1 remain open. The new local color does not prove signed cancellation or close the scalar eighth.

### Immediate successor

Use the tangent-refined color to compare two genuinely different return cycles through a shared physical root. Compute their local return germs and test whether the common-fixed-point commutator has a nonzero second/third jet on the rainbow common-\((p,t,T)\) family. Keep the row normalization, integer \(\Omega\), and common lifted-root shift.

No primary owner files or global STATUS/HANDOFF were edited.