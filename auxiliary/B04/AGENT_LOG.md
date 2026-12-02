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

- Proved a fixed-anchor fibre bound for the projective pair \((\Omega/g,\ell)\): at most 16 modular transition configurations on the generic chart, hence \(O((1+M/p)^3)=M^{o(1)}\) actual records per anchor.
- Finite tangent slopes reduce to \(F(L,\mu)=R(L,\mu)=0\); their resultant is a nonzero quartic in \(L\). The exceptional \(r_1=0\) branch contributes at most two further \(L\)'s, each with at most two \(\mu\)'s.
- Infinite tangent slope is handled directly by \(\operatorname{Res}_\mu(F,Q')=3A_2H(L)\); on \(A_2\ne0\), the nonzero quadratic \(H\) has at most two roots.
- Shape-degenerate charts, \(\alpha=1\), and centered-zero anchors are charged to existing reductions.
- This pair color can be appended to A05's conflict palette without losing the superlinear exponent. It is not yet integrated into A05's owner branch.
- Added a 256-sample deterministic \(p=101\) regression plus special coefficient-degenerate cases; all pass, maximum observed finite-slope fibre four.

## Checkpoint 04 — shared-anchor commutator

- Derived the quadratic commutator coefficient \(\kappa_2=a_G(1-\lambda_F)/\lambda_G+a_F(\lambda_G-1)/\lambda_F\) for two return germs fixing the same root.
- Constructed two four-edge cycles for \(P=X^3+X\) over \(\mathbf F_{101}\), sharing exactly one root and otherwise root-disjoint.
- The two cycles are rainbow and disjoint across row color, Jacobi phase, crossed ratio, and tangent slope.
- Their return germs are \(43x+89x^2+76x^3+25x^4+53x^5\) and \(47x+50x^2+71x^3+43x^4+27x^5\); their commutator is \(x+7x^2+85x^3+46x^4+59x^5\).
- The modular witness does not have a common exact \(t_0,T\); the eight exact levels divided by \(p\) are all different. It is not an A05 counterexample or a main-proof saving.

### Remaining

The direct-cycle identity-jet locus, higher jets when \(\Lambda_{\rm cyc}=1\), and the exact common-\((p,t,T)\) two-cycle lift remain open. No signed cancellation estimate or scalar-eighth closure is claimed.

### Immediate successor

Lift the shared-anchor commutator to the actual A05 common-\((p,t_0,T)\) cell. Either construct two cycles with the same exact level and primitive determinant and show \(\kappa_2\ne0\) for many pairs, or prove \(\kappa_2=0\) there and compute the first nonzero higher jet. Keep the \(1/N_g\) row normalization, integer \(\Omega\), and common lifted-root shift.

No primary owner files or global STATUS/HANDOFF were edited.

## Checkpoint 05 — common exact selectors do not force commuting return maps

- Found two actual \(P(X)=X^3+X\) physical cycles with the same \(p=20231\), exact \(t=40462=2p\), primitive determinant \(T=20231\), and exact lifted shift \((p\eta,K-\eta)=(0,2)\).
- The cycles are \(29\to6\to35\to29\) and \(29\to41\to48\to29\). Every edge has \((g_0,h_0)=(1,2)\), all four primitive entries are \(p\)-units, and both cycles are rainbow/disjoint across \(g,\rho,\Omega/g,\beta,\ell\).
- At the common graph anchor \(29\), the return germs are \(F=4810x+5110x^2+16277x^3+4243x^4+11705x^5\) and \(G=1314x+19291x^2+6896x^3+9485x^4+15904x^5\) modulo \(p\).
- Their commutator is \(x+728x^2+4855x^3+4554x^4+1035x^5\), so the common exact selectors do not force \(\kappa_2=0\).
- Scope: both cycles have length three (not the even cycles supplied by A05's Janzer packing), and their full root sets intersect in \(\{6,29,35,41,44\}\), although their graph-vertex sets intersect only at \(29\). This is a finite obstruction to a local commutativity claim, not a global saving.

Durable:
- \`auxiliary/B04/CHECKPOINT-05-COMMON-EXACT-SELECTORS-COMMUTATOR.md\`
- \`auxiliary/B04/experiments/b04_common_t_T_two_cycle_commutator.js\`

### Updated successor

Search for even-cycle pairs with the same exact \((p,t,T,\eta)\), one shared graph anchor, and progressively fewer reused companion roots. Then test whether nonzero commutator jets persist across a growing family; any aggregate application must retain the original \(1/N_g\) weights and integer \(\Omega\).
