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


## Checkpoint 06 — alternating even cycles, common native cell, and nonzero cubic commutator

- Found two native-edge-disjoint \(C_4\)'s for \(P=X^3+X\), both based at graph anchor \(84\), with exact common \(p=59\), \(t=159182=59\cdot2698\), ordered \((g_0,h_0)=(1,2)\), \(T=79591=59\cdot1349\), and \(\eta=0\). Every primitive entry \(s,r,a,b\) is a \(p\)-unit.
- The traversal signs are exactly \((-t,+t,-t,+t)\) on both cycles. The exact midpoint identity \(D_i=(\Sigma_{i+1}-\Sigma_i)/2\) holds on all eight turns; their common gcd is \(m=2\), and every turn is a \(p\)-unit.
- All eight physical switch-conic points and local branches are verified. The B04 labels \(g,\rho,\Omega/g,\beta,\alpha\) are rainbow; the tangent-refined pair \((\Omega/g,\ell)\) is rainbow even though \(\ell\) alone repeats once on the second cycle.
- At the common anchor, \(F=3x+36x^2+39x^3+23x^4+15x^5\) and \(G=3x+36x^2+20x^3+8x^4+16x^5\) modulo \(59\). Here \(\kappa_2=0\), but the first active coefficient is \(\kappa_3=31\), and the commutator is \(x+31x^3+48x^4+9x^5+O(x^6)\).
- The A05 coordinates \(A,B,C,R,\Omega,N\) are rainbow on each cycle, but \(h\) repeats (F: \(7,7,1,-11\); G: \(19,25,-11,-11\)). This is not yet a full A05-packed cycle pair. The two cycles share graph vertex \(84\) and physical roots \(\{43,71,84,101\}\); they are edge-disjoint.

Durable:
- \`auxiliary/B04/CHECKPOINT-06-ALTERNATING-EVEN-CYCLE-HIGHER-JET.md\`
- \`auxiliary/B04/experiments/b04_alternating_even_shared_anchor_higher_jet.js\`

### Updated successor

Move to the next allowed even length while retaining the same exact native \((p,t,g_0,h_0,T,\eta)\) and alternating-turn encoding; remove the \(h\)-collision and count the common-selector cycles whose first active commutator jet vanishes. Keep the \(1/N_g\) normalization and integer \(\Omega\) in any aggregate argument. No scalar-eighth closure is claimed.


## Checkpoint 07 — fully A05-rainbow common-selector C4 with no identity component

- Found an actual \(P=X^3+X\) four-cycle with exact \((p,t,g_0,h_0,T,\eta)=(43,-34228,1,1,-34228,-1)\) and lift shift \((-43,-795)\). All twelve physical roots are distinct.
- All seven A05 integer labels \(h,A,B,C,R,\Omega,N\) are injective on the cycle. B04's rooted colors \((\alpha,L)\), \(g\), \(\rho\), \(\beta\), and \((\Omega/g,\ell)\) are also injective; no unpaired claim is made for \(\alpha\) or \(\Omega/g\).
- The traversal levels alternate \((-t,+t,-t,+t)\); the exact companion turns are \((-3488,-12220,14920,788)\), with common chord modulus \(m=4\).
- The actual selected local return germ at anchor \(32\) is \(23x+5x^2+23x^3+x^4+4x^5+O(x^6)\pmod{43}\).
- Checked all 16 leading-branch choices, using inverse Laurent coefficients on the reversed first and third edges. Exactly one branch has \(M=1\), and it has \(H=10,J=24\). Thus no branch satisfies \((M,H,J)=(1,0,0)\), so the fixed-shape composite has no identity component. Multihomogeneous Bézout gives at most 32 geometric closed cycles.
- Direct homogeneous conic enumeration gives exactly five ordered \(\mathbf F_{43}\)-projective closed cycles, including the physical one \((10,36,22,41)\).

Durable:
- \`auxiliary/B04/CHECKPOINT-07-FULL-RAINBOW-C4-NO-IDENTITY.md\`
- \`auxiliary/B04/experiments/b04_full_rainbow_c4_holonomy.py\`

### Updated successor

Do not seek nonflatness in every arbitrary long-cycle packing. Derive the short-\(C_4\) exceptional locus where some branch has \(M=1,H=0\), pull it back to exact \((p,t,T,\eta)\) and rooted gap variables, and count those exceptional selector cells. Check the integer-resultant tracker hypotheses before using its divisor bound; retain the original row normalization and integer \(\Omega\).


## Checkpoint 08 — C4 multiplier resonance compressed to a quartic resultant

- For inverse/native/inverse/native traversal, \(M=1\) is equivalent to \(\mu_1\mu_3=\mu_2\mu_4\). The pairwise-product quartics \(\Pi_{13},\Pi_{24}\) have a common root exactly when some leading branch has \(M=1\); this is one explicit resultant in the four edge shapes rather than 16 separate branch tests.
- On checkpoint 07, \(\Pi_{13}=z^4+35z^3+42z^2+21z+21\) and \(\Pi_{24}=z^4+22z^3+26z^2+4z+21\) over \(\mathbf F_{43}\), with gcd \(z-15\). The unique branch lift is \((20,4,33,36)\), and its inverse-aware jet is \((M,H,J)=(1,10,24)\).
- Added the pair-product quartic and gcd check to the checkpoint 07 regression.

Durable:
- \`auxiliary/B04/CHECKPOINT-08-C4-MULTIPLIER-RESULTANT.md\`
- updated \`auxiliary/B04/experiments/b04_full_rainbow_c4_holonomy.py\`

### Updated successor

Pull the quartic multiplier resultant back to the fourth record's actual rooted gap variables. Factor it, check every component against the integer tracker’s nonvertical and nonresonant-specialization hypotheses, and only then count the M=1 candidates. On those candidates, retain the exact branch lifts and test H before J; no saving is claimed from the resultant zero set alone.


## Checkpoint 09 — exact cubic lift proves no identity component for the fully-rainbow C4

- Lifted the physical score identity exactly over \(\mathbf Q\): the native switch relation is \(A_2\Delta^3+3A_1W\Delta^2+3(\alpha-1)(W^2+D_c)\Delta=27a^2t\), a \((3,3)\) correspondence. Its mod-\(43\) reduction, after division by the physical unit \(\Delta\), is the B04 conic; over \(\mathbf Q\) the nonzero \(t\) must be retained.
- The exact leading polynomial on each edge is \((\mu-1)Q_i(\mu)\). The full degree-nine pair-product polynomials for edges (1,3) and (2,4) have gcd exactly \(z-1\), so the only possible \(M=1\) branch is \(\mu_1=\mu_2=\mu_3=\mu_4=1\).
- That extra branch has exact \(W^{-2}\) coefficient \(-\delta_1+\delta_2-\delta_3+\delta_4=6483878496/124729\ne0\). Thus the exact C4 composite has no identity component over \(\mathbf Q\), not merely over \(\mathbf F_{43}\).
- Independent exact derivative check at the physical point gives \(2569818270805357/689277897337\ne1\). The exact \((3,3)\) cycle intersection bound is \(2\cdot3^4=162\) geometric closed cycles.

Durable:
- \`auxiliary/B04/CHECKPOINT-09-EXACT-CUBIC-LIFT-NO-IDENTITY.md\`
- \`auxiliary/B04/experiments/b04_exact_cubic_c4_no_identity.py\`

### Updated successor

Derive the general exact C4 exceptional polynomials: extra common roots of the degree-nine pair-product polynomials, and vanishing of the alternating \(W^{-2}\) coefficient. Pull these exact rational equalities back to integer gap variables, clear denominators, factor, verify the rooted tracker’s nonvertical/nonresonant hypotheses, and count exceptional cycles across a growing maximal-band selector cell. Do not substitute mod-\(p\) congruences for exact equalities.


## Checkpoint 10 — exact all-unity branch becomes an additive path voltage

- For a native edge (e=(D,C,A,B)), put (r=C-D) and (h=D-C-B+A). On the exact characteristic-zero (mu=1) branch,
  [
  W'=W+rac{9a^2t}{W^2}rac r h+O(W^{-3}).
  ]
  Reversal changes the sign. Thus every oriented common-(t) path carries the exact rational additive voltage
  [
  mathcal V(mathcal P)=sum_earepsilon_e,r_e/h_e.
  ]
- Two common-boundary paths (mathcal P,mathcal Q) have all-unity cycle coefficient (9a^2t(mathcal V(mathcal P)-mathcal V(mathcal Q))). This is the exact theta/common-boundary form of the extra branch.
- On a closed cycle, ordinary graph closure gives (sumarepsilon_e r_e=0), but the weighted voltage need not vanish.
- Fixing the first (m-1) edges and the closing graph pair fixes (r_m). Vanishing voltage uniquely forces
  [
  h_m=-arepsilon_m r_mBig/sum_{i<m}arepsilon_i r_i/h_i.
  ]
  If the denominator is zero there is no solution; if the forced value is nonintegral there is no physical closing record. If integral, (A_m-B_m=r_m+h_m) is fixed and the exact cubic level leaves at most two companion pairs.
- Therefore the all-(mu=1) branch has bounded closing multiplicity and no longer needs the general rooted-resultant tracker. The hard exact identity mechanism is now the **nontrivial** leading-multiplier resonance (extra common roots beyond (z-1) in the degree-nine pair-product polynomials).
- Checkpoint 07 gives voltage (-21048/124729) and reproduces exactly the checkpoint-09 coefficient (6483878496/124729). Its forced exceptional closing defect is (-5423/7), hence no integer closing record. Both checkpoint-06 C4 controls also have nonintegral exceptional closing defects.

Durable:
- `auxiliary/B04/CHECKPOINT-10-ALL-UNITY-PATH-VOLTAGE.md`
- `auxiliary/B04/experiments/b04_all_unity_path_voltage.py`

### Updated successor

Pull only the **extra** common-root condition
[
gcd(widehatPi_{13},widehatPi_{24})
e z-1
]
back to exact integer gap/turn variables. In parallel, use the new path voltage in a genuine theta/common-boundary extraction: distinct path voltages automatically kill the all-unity branch for every pairwise cycle. Do not claim this controls the nontrivial multiplier branches or the full scalar eighth.


## Checkpoint 11 — nontrivial multiplier resonance factors into six closing curves

- Removed the unavoidable ((z-1)) factor from each exact degree-nine pair-product polynomial:
  [
  widetildePi_{ij}=q_iq_jPi_{ij}.
  ]
  An extra common leading product is equivalent to
  [
  operatorname{Res}(widetildePi_{13},widetildePi_{24})=0.
  ]
- Resultant multiplicativity factors this exactly into nine pairwise resultants between
  ({q_1,q_3,Pi_{13}}) and ({q_2,q_4,Pi_{24}}).
- After fixing edges 1,2,3, three factors are fixed prefix conditions. If none vanishes, the closing edge lies on one of only six exact shape curves.
- The raw closing quadratic has coefficient degree at most 3 in ((alpha,L)); after clearing (A_2^2), the closing pair-product quartic has coefficient degree at most 6. Hence the six closing equations have total shape degrees at most
  [
  6,6,12,12,12,24.
  ]
- Substituting the physical shape
  [
  alpha=(A-B)/(C-D),qquad L=(B-D)/(C-D)
  ]
  and multiplying by the appropriate power of (C-D) gives an **exact integer polynomial of the same bounded degree**. This is no longer a mod-(p) divisibility statement.
- On checkpoint 07 all nine exact pairwise resultants are nonzero, and their product equals the direct degree-8 versus degree-8 resultant. The dependency-free Fraction/Sylvester regression passes.

Durable:
- `auxiliary/B04/CHECKPOINT-11-PAIR-PRODUCT-RESULTANT-FACTORIZATION.md`
- `auxiliary/B04/experiments/b04_pair_product_resultant_factorization.py`

### Updated successor

Work component-by-component, not with the giant resultant. Pull the six closing equations into B03/support-integration rooted gap coordinates, eliminate the remaining companion endpoint against the exact cubic-difference equation, and check the rooted tracker hypotheses. Separately classify/pay the three early-resonant prefix resultants. Checkpoint 10 has already removed the all-unity branch from this algebraic workload.


## Checkpoint 12 — closing resonance becomes an exact rooted-gap tracker dichotomy

- Root a closing edge at (x=A), with (J=A-B), (R=C-D), (y=D). The exact level becomes the quadratic
  [
  E_x(J,R,y)=3aRy^2+R(3aR+2b)y+R(aR^2+bR+c)-G_x(J)=0,
  ]
  where (G_x(J)=P(x)-P(x-J)-t).
- Its y-discriminant is
  [
  Delta_y
  =Rleft(12aG_x(J)+R(4b^2-12ac-3a^2R^2)ight).
  ]
  Since (G_x(0)=-t
e0), the (R)-adic valuation is exactly one. Hence (E_x) is irreducible over (mathbf Q(J,R)).
- A checkpoint-11 shape factor (F(alpha,L)), degree (dle24), pulls back exactly to
  [
  K_x(J,R,y)=R^dF(J/R,(x-J-y)/R),
  ]
  of total degree at most (d).
- Eliminating (y) gives (H_x(J,R)=operatorname{Res}_y(E_x,K_x)). By irreducibility, either (E_xmid K_x) (a genuine resonant rooted component) or (H_x) is a nonzero exact two-gap tracker.
- Uniform degree:
  [
  deg H_xle5dle120.
  ]
  Thus each of the six closing curves is either one explicit resonant physical component or a bounded-degree exact tracker.
- Before invoking the existing divisor tracker, remove any (R)-content and check the primitive (R=0) specialization and nondivisibility by (G_x(J)). These checks are now finite.

Durable:
- `auxiliary/B04/CHECKPOINT-12-ROOTED-GAP-TRACKER-REDUCTION.md`
- `auxiliary/B04/experiments/b04_rooted_gap_tracker_reduction.py`

### Updated successor

Compute the six polynomial remainders (K_xmod E_x). Classify exactly when a remainder vanishes identically; in the nonresonant cases, strip (R)-content and verify the rooted zero-gap/non-(G_x) tests. Only after this finite classification should B03's menu avoidance or the divisor tracker be charged globally.


## Checkpoint 13 — endpoint elimination is structurally resonant for the rooted tracker

- Corrected checkpoint 12's hoped-for direct tracker use. The physical closing equation has the form
  [
  E(J,R,y)=R,Q(J,R,y)-G(J).
  ]
  If an exact pre-elimination resonance condition (K(J,R,y)) still has positive (y)-degree (m) at (R=0), then
  [
  operatorname{Res}_y(E,K)(J,0)
  =operatorname{Res}_y(-G(J),K(J,0,y))
  =(-G(J))^m
  ]
  up to a nonzero scalar normalization.
- Hence direct endpoint elimination automatically creates the exact (G(J))-factor forbidden by the existing rooted divisor tracker. This is structural, not a finite-witness accident.
- On checkpoint 07, the six checkpoint-11 closing mechanisms have zero-gap endpoint degrees
  [
  4,4,8,8,8,16,
  ]
  so their direct elimination specializations carry (G^4,G^4,G^8,G^8,G^8,G^{16}), respectively.
- Therefore stop the route “shape resonance -> eliminate endpoint -> apply the existing rooted tracker.” Do not divide a specialization-only (G)-factor out of the full resultant without a separate divisibility proof.
- Legitimate successors are:
  1. derive a genuinely endpoint-free gap invariant **before** using the physical equation; or
  2. keep the endpoint algebraic and pull the six exact resonance conditions into B03's four-coordinate turn code, using hypersurface avoidance rather than the zero-gap divisor tracker.

Durable:
- `auxiliary/B04/CHECKPOINT-13-ELIMINATION-TRACKER-NOGO.md`

### Updated successor

Use B03's four-coordinate code on a short common-boundary/theta extraction, where the relevant middle-edge resonance is a bounded-degree algebraic hypersurface before endpoint elimination. In parallel, search for a gap-only invariant. Do not reopen the direct elimination-to-tracker route.


## Checkpoint 10 — exact Q-level no-identity proof for both mainline alternating C6 cycles

- Lifted both mainline common-selector \(p=20231,t=40462,T=20231,\eta=0\) alternating six-cycles from the reduced conic to the exact rational cubic relation.
- For each cycle, the three leading branches on every edge are the simple roots of \((\mu-1)Q_i(\mu)\). The odd/even triple-product polynomials have degree 27, exact gcd \(z-1\), and a simple root at 1 on each side. Hence the only \(M=1\) tuple among all 729 branch tuples is the all-\(\mu=1\) tuple.
- The unique possible unit-multiplier branch has exact alternating \(W^{-2}\) coefficient \(-1087596649827/67184\) for cycle F and \(-5450024497563/478192\) for cycle G, both nonzero. Each exact composite therefore has no identity component over \(\mathbf Q\).
- Independent physical return derivatives are \(26704053241585448109826312153/121036313046543002083069713988 \) and \(518836341303429336884069713483/2000113939520361601626520662916\), both different from 1.
- The fixed ordered six-cycle system has exact multihomogeneous bound \(2\cdot3^6=1458\).

Limitations retained: 13 physical roots, four native edges and five graph vertices are shared between the two cycles; each cycle has one repeated A05 \(h\)-color and low switch heights. No aggregate saving is claimed.

Durable:
- \`auxiliary/B04/CHECKPOINT-10-EXACT-CUBIC-SIX-CYCLE-NO-IDENTITY.md\`
- \`auxiliary/B04/experiments/b04_exact_cubic_six_cycle_no_identity.py\`

### Updated successor

Search for a fully A05 \(h\)-rainbow exact six-cycle with lower cross-cycle overlap. For any candidate, run the exact cubic leading-branch product-polynomial gcd and the alternating \(\Delta_{-2}\) test. In parallel, formulate the general exceptional locus (a nontrivial common product or vanishing alternating coefficient) in exact rooted integer variables; do not turn finite witnesses into an asymptotic saving.


## Checkpoint 11 — exact all-branch no-identity on the critical-height high-high C10

- Reused B08's actual high-high bipartite C10 in the exact common selector cell \((p,t,g_0,h_0,T,\eta)=(20231,40462,1,2,20231,0)\). It has 30 distinct physical roots, all ten edges above the critical \(\sqrt p/4\) threshold in both switch ratios, and turn gcd 2.
- Lifted every edge to the exact rational \((3,3)\) correspondence. Each edge has three simple leading branches; the alternating C10 has 59,049 branch tuples.
- Computed the degree-243 odd/even product polynomials modulo three good auxiliary primes \(1013,1031,1039\). Each modular gcd is \(z-1\), with nonzero derivatives at 1. Since the exact monic product polynomials are integral over each local ring \(\mathbf Z_{(q)}\), the modular degree-one gcd proves the exact rational gcd is \(z-1\). The only possible \(M=1\) branch is therefore all ten \(\mu_i=1\).
- The all-ones branch has exact alternating \(W^{-2}\) coefficient \(528230386923288152787/100241253312200\ne0\). The exact C10 composite has no identity component over \(\mathbf Q\).
- The selected physical return derivative is the exact rational shown in checkpoint 11 and differs from 1. The multihomogeneous fixed-cycle bound is \(2\cdot3^{10}=118098\).

Limitations retained: the C10 is not fully A05-rainbow because \(h=71\) repeats on edges 3–5; it is one finite cycle and gives no aggregate saving.

Durable:
- \`auxiliary/B04/CHECKPOINT-11-EXACT-CUBIC-HIGH-HIGH-C10-NO-IDENTITY.md\`
- \`auxiliary/B04/experiments/b04_exact_cubic_high_high_c10_no_identity.py\`

### Updated successor

Search the exact high-high selector bank for a bounded even cycle with the full seven-label A05 palette. Reuse the degree-\(3^k\) product-polynomial criterion and exact \(\Delta_{-2}\) test. In parallel, use B03 four-coordinate path-code avoidance to vary a short middle-edge jet inside a high-high path family; preserve the finite-jet no-go for arbitrary long cycles and do not claim an aggregate saving from one C10.


## Checkpoint 14 — opposite-chord root escapes the zero-gap tracker obstruction

- Checkpoint 13's no-go is correct for the original root at A: the zero-gap pullback retains positive degree in the eliminated endpoint, so the full resultant specializes to a power of the rooted cubic.
- Re-rooted the same fully A05-rainbow checkpoint-07 closing edge at the opposite chord endpoint C=32. In the new coordinates J=C-D, R=A-B, y=B, t_C=34228, the transformed pullback satisfies K(J,0,y)=c_F J^d, independent of y, for all six closing factors. Thus the checkpoint-13 positive-y-degree degeneration does not apply.
- The exact resultant has removable physical R-content R^m, with m=4,4,8,8,8,16. Since R=A-B is nonzero on endpoint-distinct records, stripping this factor is legitimate; this is not division by a specialization-only G(J) factor.
- After stripping R^m, all six trackers are irreducible over Q with degrees 12,12,24,24,24,48. Their zero-gap specializations are exactly 3^m q_F(J)^2. The cubic G_C(J)=J^3-96J^2+3073J-34228 is irreducible mod 29, and each q_F mod G_C is nonzero; the six mod-101 remainder vectors are recorded in CHECKPOINT-14.
- Hence all six nontrivial closing curves satisfy the rooted integer tracker hypotheses at this fixed physical root, giving M^{o(1)} actual closing completions per fixed three-edge prefix.

Durable:
- auxiliary/B04/CHECKPOINT-14-ROOTED-TRACKER-ALTERNATE-ANCHOR-ESCAPE.md
- auxiliary/B04/experiments/b04_rooted_tracker_specialization.py

Regression: PASS locally with SymPy exact arithmetic.

## Updated successor

Pull the six q_F mod G_C coefficients back to the three prefix records, identify the proper algebraic bad-prefix locus, and count it using the actual two-increment path code. In parallel, bound the three early-resonant prefix classes. Do not claim a global C4 exception count or scalar-eighth closure.
