# B08 AGENT LOG — exact two-switch integer extremizers

Date: 2026-12-02 (UTC+8)
Owner branch: research/aux-b08-switch-extremizers
Output boundary: auxiliary/B08/ only.

## CURRENT CORRECTED FRONTIER — 2026-12-02

This block supersedes any earlier stale summary below.

- **Finite strong-height witness:** checkpoint 08 gives a genuine bipartite \(C_{10}\) at \(P=X^3+X,\ p=20231,\ t=2p,\ T=p,\eta=0\). It has ten distinct four-root supports, 30 distinct physical roots, both switch heights \(H_1\ge59,H_2\ge37>\sqrt p/4\), both ratios \(\alpha,\beta\) injective, and five B04 colors rainbow.
- **New B03 path-level transfer:** checkpoint 13 pulls each fixed low-height value of either middle-edge switch back to a bounded-degree hypersurface in the four-coordinate code. Since there are \(O(H^2)\) low values, B03 avoids the whole menu at \(H=n^{\gamma/2-\varepsilon}\), retaining \(n^{1+3\gamma-o(1)}\) root-private three-edge paths whose middle edges are high in both switches. This is not yet a cycle-packing improvement: path multiplicity / theta closure remains open.
- **Asymptotic power-high cycle packing:** checkpoint 09 applies the existing two-switch low-height theorem to both pairings. In A05's maximal-band cell, deleting rows touched by either low branch leaves \(n^{1+\gamma-o(1)}\) rows with both heights \(>n^{\gamma/3-\theta}\), hence A05/Janzer gives \(n^{1+\gamma-o(1)}\) edge-disjoint fully rainbow even cycles. This is a conditional transfer within A05's maximal-band alternative.
- **Matching-side obstruction:** checkpoint 10 refines A08.17 to one common exact \((p,t,T,\eta)\) cell with two injective nonzero row colors and both switches bounded-height; it remains linear and root-disjoint. Exact selectors alone do not force high height or cycles.
- **Graph correction:** checkpoint 07's collapsed directed-DAG test was invalid for the A05 bipartite graph. Its DAG conclusion is withdrawn. Keep left/right vertex copies separate.
- **Remaining gap:** the \(\sqrt p/4\) threshold has a finite \(C_{10}\) witness but no growing superlinear family. The polynomial threshold \(n^{\gamma/3-\theta}\) does have the A05 cycle-packing transfer. The next target is the number of distinct low-height line directions that can coexist in one heavy exact \((p,t,T,\eta)\) cell.

Status: **OPEN** — A05 has a superlinear cycle packing at height n^{gamma/3-o(1)} and a stronger n^{gamma/2-o(1)} middle-edge path family; the asymptotic sqrt(p)/4 cycle threshold remains open.

## Current target

The strongest remaining asymptotic target is one exact \((p,t,T,\eta)\) cell with \(n^{1+\delta}\) distinct physical supports whose two switch heights are both at least a fixed positive multiple of \(\sqrt p\), with distinct rows and actual rainbow cycles. The current accepted cycle packing remains at \(H_1,H_2>n^{\gamma/3-\theta}\). Checkpoint 13 raises the middle-edge threshold to \(n^{\gamma/2-\varepsilon}\) in a root-private three-edge path family, but does not yet convert those paths into \(n^{1+\gamma-o(1)}\) distinct high-high edges or cycles. The finite C10 in checkpoint 08 meets the stronger \(\sqrt p/4\) threshold, but is not yet a growing family.


## Latest results

1. **Critical-height interval fixtures.** For \(A_n=\{n,2n,\ldots,n^2\}\), \(M=n^2\), \(P(X)=X^3\), exact pair-score joins at selected \(p\asymp n^2\) levels give at most 254 unique supports for \(n\le2000\), with 1016 high oriented records at the largest fixture. All four gaps, roots, row colours, \(h,q,R,\Delta_{\rm sec},\Omega\) are \(p\)-units; both ratio heights are at least \(\sqrt p/4\). This is finite evidence, not an \(O(n)\) theorem.
2. **Real cycles exist.** The \(n=300,p=51343\) fixture has a rainbow 8-cycle with 8 distinct four-root supports, 8 graph vertices and 16 private companion roots (24 distinct roots total). Both switch channels are separately rainbow. It rules out a matching-only claim, but the full fixture has only 76 unique supports.
3. **Cycle-free control.** At the same \(n=300\) root set, \(p=54833\) and a different exact level give no qualifying simple rainbow cycle of length 3–8.
4. **Non-interval scan.** Targeted searches on two/three interleaved progressions, separated blocks, quadratic sparse sets, random sparse sets and digit grids found at most four unique supports at any sampled high-height level. These scans are sampled over levels, not exhaustive over all \(T\).
5. **Same-anchor line-pencil obstruction.** At the A08 base point \(A_0\), exact elimination and a mod-43 irreducible quintic show that the only rational line direction on its nonzero cubic level is the known A08 direction \(V_0\). This blocks a second line through that same anchor; it does not constrain other base points.

## Exponent and evidence ledger

- Main interval family: \(M=n^2\), \(p/n^2\) bounded away from 0 and infinity, hence \(M/p=O(1)\).
- Largest tested interval: \(n=2000\), \(p=1206263\), \(T/p=8424000000000\), 1016 high oriented records, 254 unique supports, no qualifying cycles of length 3–8.
- Largest cycle witness: \(n=300\), \(p=51343\), \(T/p=2457000000\), 304 high oriented records, 76 unique supports, 67 cycle support-sets of lengths 3–8, and a seeded greedy packing lower bound of four pairwise root-disjoint cycles.
- Every interval fixture has one observed radius residue per fixed joint shape \((\alpha,\beta,w\bmod p)\), consistent with the proved two-radius conic cut.
- Four oriented copies per unordered root support are a sign-role symmetry and are always deduplicated.

## Dependencies and source pins

- B08 task packet: auxiliary/2026-12-02/B08.md, blob 065c65491a2ed0dc2c5ce65ca3630921eb136355.
- Shared two-switch conic cut: notes/support-two-switch-conic.md, blob 9ff18d6cc5e3b40ef6aa1f3b21135f8ff383b776.
- Live integrator synthesis: checkpoints/integrator-main-agent-synthesis-2026-12-02.md, main blob 0161eab201cb8911f7365708e095e6f4141bb5d4.
- A08 affine base point/direction: notes/a08-critical-height-affine-taxicab-obstruction.md, blob e1af866c34f62a61d1d8f0ab2079d6847c467f06.
- B01/B02 provide the primitive-lattice and exact second-digit interfaces; B03/B04 provide moving-exception and cycle-monodromy interfaces. The crossed second digit is dependent, so do not count it as a second independent congruence.

## Durable artifacts

- checkpoint-01-actual-high-height-cycles.md — exact interval fixtures and the 8-cycle witness.
- checkpoint-02-scale-and-structured-support.md — \(n=1000,2000\) extension and targeted non-interval scans.
- checkpoint-03-same-anchor-line-pencil.md — exact same-anchor rational-direction obstruction.
- two_switch_actual_integer_search.py — pure-standard-library interval regression, including full generic-unit filters.
- noninterval_support_scan.py — SymPy-assisted targeted scan of non-interval architectures.

## Failed candidates / warnings

- Do not treat the four sign-role orientations of one support as four independent records.
- Do not call a short cycle a superlinear family; the 8-cycle is real but only linear-sized support has been found.
- Do not claim the joint conic cut gives a total-support bound: it controls radii after fixing the joint shape, not the number of occupied shapes.
- Small unions of progressions, blocks, grids, and random sparse sets did not produce a useful superlinear candidate in the sampled level windows.
- The A08 base point cannot be expanded into a rational multi-line pencil through that same point.

## Next active move

Search for **different integral base points on one common nonzero cubic level** that support distinct rational line directions, then test whether their coordinate projections can live in one sparse root set. Start from the exact line conditions
\[
F(V)=0,\quad \sum_i\varepsilon_i A_iV_i^2=0,\quad
\sum_i\varepsilon_i A_i^2V_i=0,\quad F(A)=T,
\qquad \varepsilon=(1,-1,-1,1).
\]
Do not reuse the same-anchor A08 direction. Optimize unique four-root supports \(Q(n)\), and accept a candidate only if it reaches \(Q(n)\ge n^{1+\delta}\) with both heights high, full generic units, distinct row colours, and actual private-companion rainbow cycles. Keep the length-eight witness and the cycle-free control as regressions. If this line-family route fails, derive the strongest surviving parameter obstruction and move to a genuinely nonlinear multi-parameter root architecture.

Do not edit global STATUS/HANDOFF from this branch.


## 2026-12-02 continuation — rational line direction square/cube-class criterion

- Proved that a rational affine line A+rV on a nonzero level F=T must satisfy F(V)=0 and the tangent-cone conditions Q_V(A)=L_V(A)=0.
- Computed the discriminant of Q_V restricted to its tangent plane exactly as (a²d)²(abcd), proving the necessary square-product condition abcd square.
- When abcd is square, the tangent cone has two rational generators W±. A line on F=T exists exactly when T/F(W±) is a rational cube. Each direction yields at most two geometric lines.
- Recovered the A08 line exactly: A0=V0+W+, F(W+)=T0; the other tangent branch fails the cube-class test.
- Found a second nondegenerate square-product direction (243,484,1587,1600), but both tangent-generator level ratios fail the cube test for T0.
- Exact positive-direction scan through height 10,000 found only the A08 symmetry class and this second nonmatching class. The paired-coordinate degeneracy scan through 10,000 found no T0 cube-class match.
- This is an exact line-direction theorem plus finite search, not an asymptotic bound. The next route is a nonlinear multi-parameter family or a global rational-point analysis of the square/cube-class locus.

## 2026-12-02 continuation — A08.20 high-height family is matching-only

- Read current B01 source at branch head \`8f6f122e0e4bea417c4b3ad87dba59a8d258d624\`, file \`auxiliary/B01/exact-line-label-spread.md\` blob \`a70e331f7b5a1991ccbea27d0b5c1bb3de0cc8d9\`.
- Reconstructed its deterministic \(b=400,\ p=478801\) depth-one root set: 392 selected parameters, 1,568 globally distinct physical roots, \(M=955205\), and \(M/p=1.995\).
- Independently compiled a C++ prototype of the exhaustive ordered-pair-score join over all \(1,568\cdot1,567\) ordered chords at exact \(T=p\). It returned exactly 1,568 four-distinct records, 392 unordered supports, and exactly four sign-role orientations per support. Every support is one original parameter packet; there are no cross-packet records.
- All 1,568 records pass the checked local first-prime unit package. Of them, 892 orientations (223 supports) have both switch projective heights at least \(\sqrt p/4\).
- The designated orientation on those 223 supports is separately rainbow in both switch row colours; its height ranges are \(H_\alpha=217\ldots649\), \(H_\beta=173\ldots399\). The exact B01 lifts remain \((U,V)=(0,-1)\).
- The 392 supports are pairwise root-disjoint. Therefore any graph using one edge per physical support is a matching; the designated high-high subfamily has 223 edges and 446 distinct endpoints. No cycle using distinct supports is possible. The four orientations of one support cannot be counted as four independent edges.
- Durable files:
  - \`a08_20_cross_packet_audit.cpp\` — deterministic reconstruction, exhaustive score join, unit/height/lift assertions.
  - \`checkpoint-05-a08-20-cross-packet-matching.md\` — exact counts, scope and interpretation.
- This is a finite negative control, not an asymptotic upper bound. It shows that critical scale, both high heights, fixed lifts and two-channel rainbow colours still do not force cycle-rich overlap.
- **Next:** leave disjoint packets and search asynchronous cross-packet coupling at one exact \((p,T)\). Any successor must create shared physical endpoints between distinct supports while preserving both high heights, the full unit package, and private-companion rainbow cycles. Keep the A08.20 exhaustive join as the negative control.
- No A01–A09 owner log, main STATUS, global HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 continuation — exact q-depth and both switch channels

- Read B04 checkpoint 05 (exact common-selector cycle pair) and B01's current A08.20 quadratic packet source. Kept the affine A08.17 line out of the primary construction.
- Added \`q_depth_two_switch_regression.py\` and \`checkpoint-06-q-depth-two-switches.md\`.
- **B04 cycle control:** scale the six exact B04 records by \(\lambda=24\) and replace \(X^3+X\) by \(X^3+576X\). The exact level is \(t=2p\lambda^3=559346688\), with \(p=20231\), \(g_0=24\), \(h_0=1152\), \(T=p\), common borrow \(\eta=0\), and common lift shift \((0,27648)\). The scalar depth is \(v_2(t)=10\), while both switch-gap minima are at least 3. The two cycles and nonzero commutator survive dilation; the scaled quadratic commutator coefficient is \(6774\bmod p\). Both projective heights remain below \(\sqrt p/4\), so this is a cycle/depth control, not a high-high example.
- **A08.20 high-height control:** scale the B01 \(b=400\), \(p=478801\) family by 2 under \(P(X)=X^3\). All selected records have exact \(t=8p\), \(g_0=2\), \(h_0=4\), \(T=p\), and both switch-gap minima exactly 1, while \(v_2(t)=3\). The 392 selected packets have borrow counts \(\eta=0:257,\ -1:85,\ 1:50\); the \(\eta=0\) slice has common lifted shift \((0,8)\). Of these, 136 supports are high in both switches and rainbow in both row colours; 117 remain after restricting to \(u\ge200\). The exact join classification transfers bijectively from checkpoint 05 because every score is multiplied by 8, so the 392 supports remain root-disjoint and matching-only.
- Rechecked the A08.20 counts for \(b=50,120,400\): selected packets \(43,114,392\); \(\eta=0\) counts \(32,80,257\); high-high \(\eta=0\) counts \(17,47,136\); upper-half high-high \(\eta=0\) counts \(14,40,117\). The primes are \(7351,42841,478801\).
- The conditional parameter argument is recorded: for prime \(p_b=3b^2-3b+1\), the upper-half parameters \(u\ge b/2\) have both switch heights at least \(\sqrt{p_b}/4\). A bounded-degree conflict graph (degree at most 106) selects \(\gg b\) root-disjoint, two-colour-rainbow packets; the three possible borrow values leave \(\gg b\) with a common \(\eta\). This is a conditional growing linear family only: infinitude of prime values \(p_b\) is not claimed, and no superlinear/cycle-rich family is obtained.
- Exact integer formulas and the sample counts were independently rechecked in a separate Python calculation. The committed standard-library regression is the reproducible source; it has not yet been run by a GitHub Actions workflow.
- **Next:** search for a genuinely nonlinear family that combines the B04 shared-anchor cycle overlap with the A08.20 high-high property, under one exact \((p,t,T,\eta)\) and both q-depth constraints. Do not count orientations as separate supports and do not reuse the disjoint A08.20 packets as a cycle construction.
- No A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 continuation — high-high common-selector overlap is still acyclic

- Extended the B04 exact-selector search from the six pinned edges to every integer root in \([1,M]\), fixing \(P_0(X)=X^3+X\), \(p=20231\), \(t_0=2p\), \(g_0=1\), \(h_0=2\), \(T=p\), \(\eta=0\), and the full local p-unit package.
- At \(M=2000\), the exhaustive ordered-pair join has 1,360 oriented records and 340 four-root supports. Of these, 1,060 orientations are high in both switches, representing 265 physical supports. Both projective-height ranges are \(36\ldots141\), above \(\sqrt p/4\).
- Unlike A08.20, these high-high supports overlap: 359 unordered support pairs share exactly one physical root. But Kahn's exact topological sort shows the full high-high orientation graph is a DAG on 778 vertices, with 1,060 directed orientations. After deduplicating to one orientation per support, it is still a DAG: 265 supports on 417 graph vertices.
- A deterministic conflict deletion in the five B04 labels \((g,\rho,\Omega/g,\beta,\ell)\) retains 243 fully rainbow supports on 387 vertices; this graph is also acyclic. Thus the result is not merely a lack of colors or disjoint matching supports.
- Scaling all roots by 24 and using \(P(X)=X^3+576X\) gives exact \(t=559346688\), \(T=p\), \((g_0,h_0)=(24,1152)\), common \(\eta=0\), lift shift \((0,27648)\), \(v_2(t)=10\), and both high-high switch-gap minima in \(\{3,4\}\). The DAG and projective heights are unchanged.
- Durable files:
  - \`b04_high_height_common_selector_dag.py\` — exhaustive pair join, exact selectors, two projective heights, DAG tests and five-label rainbow extraction.
  - \`checkpoint-07-high-high-common-selector-dag.md\` — exact counts, overlap and scope.
- The exact scan was independently recomputed in Python; the committed regression is reproducible source and has not yet been run by a GitHub Actions workflow.
- **Next:** find a nonlinear candidate whose high-high common-selector supports are not merely overlapping but contain directed cycles after support deduplication, and whose support count exceeds the endpoint count. The current B04 finite family has neither.
- No A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 correction and continuation — genuine bipartite high-high C10

- **Correction to checkpoint 07:** its directed-DAG test merged A05's left and right vertex classes and therefore did not test the A05 bipartite graph. A05 cycles alternate native-forward/native-backward traversal. The earlier statement that the high-high graph is a DAG is withdrawn; the raw scan counts and support-overlap count remain valid. The correction is also inserted at the top of checkpoint 07.
- Re-read A05's current maximal-band integration and exact traversal convention. Its physical graph supplies edge-disjoint rainbow even cycles, with the exact adjacent-turn identity \(D_i=(\Sigma_{i+1}-\Sigma_i)/2=P(d_i)-P(c_{i+1})\); native edge carries must alternate signs under traversal.
- The same B08 exact-selector scan at \(P=X^3+X\), \(p=20231\), \(t=2p\), \(M_{\rm scan}=2000\) has 1,360 exact-selector oriented records (340 supports) before the height cut, and 1,060 high-high oriented records on 265 physical supports after the cut.
- Extracted a real high-high bipartite \(C_{10}\), with left endpoints \((117,400,743,633,947)\), right endpoints \((165,549,784,669,890)\), and ten distinct four-root supports. Each edge has two private companions; all 30 physical roots in the cycle are distinct. Thus no four-orientation support is counted more than once.
- All ten edges share \((p,t,g_0,h_0,T,\eta)=(20231,40462,1,2,20231,0)\) and exact lift \((0,2)\). Both projective heights exceed \(\sqrt p/4\), with minima 59 and 37. The actual switch ratios \(\alpha,\beta\) are each injective on the ten edges.
- Every physical point lies on the actual switch conic with nonzero tangent denominator. The five B04 colors \((g,\rho,\Omega/g,\beta,\ell)\) are individually rainbow; the ten exact integer \(\Omega\)'s are also distinct.
- Reconstructed the true alternating A05 traversal. Its signed levels alternate \(+t,-t\), all ten exact turns are nonzero p-units, and their gcd is exactly 2.
- Durable:
  - \`bipartite_high_high_c10.py\` — exhaustive high-high scan plus exact C10 regression.
  - \`checkpoint-08-bipartite-high-high-c10.md\` — full record, exact selectors, roots, switch heights/ratios, colors, conic tangents, and turns.
- This is a finite positive witness only. It is not a superlinear family, and the full A05 palette \((h,A,B,C,R,\Omega,N)\) has not been certified for this cycle.
- **Next:** quantify the two low-height branches inside A05's maximal-band exact \((p,t,T,\eta)\) cell. If their union is below the Janzer edge-density threshold, high-high cycle packing follows; otherwise classify/pay the exceptional conic components. Keep this C10 and the A08.20 matching as opposite controls.
- No primary owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 integration — power-high two-switch cycle packing from the shared low-height theorem

- Read the pinned shared input \`notes/support-two-switch-conic.md\` at commit \`792af678b1bfa5c2c870be0521b5771879d0af8f\`. Its §1 proves
  \[
  N_{\rm low}(H)\ll M^\epsilon n\bigl(H^2+H^3M/p\bigr)
  \]
  for one projective gap ratio. Its hypotheses are met on the A05 two-unit sector.
- The second B08 switch is not a new estimate: swapping the two negative variables \(y,z\) leaves \(P(x)-P(y)-P(z)+P(w)=t\) unchanged and turns \(\alpha=(x-y)/(z-w)\) into \(\beta=(x-z)/(y-w)\). The existing cross-transition row cleanup supplies the second nonzero score row; the zero-gap cases are inside the paid zero-row sector.
- Let \(\gamma=\delta_*/4\), so A05 has \(n^{1+\gamma-o(1)}\) common-\((p,t,T,\eta)\) rows and \(M/p=n^{o(1)}\). For any fixed \(0<\theta<\gamma/3\), set \(H=n^{\gamma/3-\theta}\). Each low branch has at most \(n^{1+\gamma-2\theta+o(1)}\) records (choose the arbitrary \(M^\epsilon\) loss sufficiently small). Their union can therefore contaminate fewer rows than A05 supplies.
- Delete every row containing a low-height record in either switch. This leaves \(n^{1+\gamma-o(1)}\) distinct rows, every retained record high in both switches at height \(>n^{\gamma/3-\theta}\). The A05 conflict parameter is inherited by edge deletion, so Janzer still extracts \(\gg n^{1+\gamma-o(1)}\) edge-disjoint fully rainbow even cycles from this high-high subgraph.
- Durable: \`checkpoint-09-power-high-cycle-transfer.md\`. This is a conditional transfer inside the already-proved A05 maximal-band alternative, not a new standalone proof of the scalar eighth.
- Stronger \(\sqrt p/4\) height is still open asymptotically. The exact C10 in checkpoint 08 proves compatibility at that stronger finite threshold. The next improvement target is to exploit the common primitive determinant \(T\), common lifted shift, and two nonzero row colors to improve the low-height count inside the exact selector cell.
- No primary owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 continuation — the low-height per-line loss is sharp even after common T and eta

- Reused A08.17's exact affine fixed-level family \(X_r=pA_0+rV\), with \(V=(289,78,2809,2808)\), \(F(A_0)=C_0\ne0\), and \(F(X_r)=t=p^3C_0\).
- Both B08 switches are constant low-height ratios on this family:
  \[
  \alpha=(x-y)/(z-w)\equiv211,\qquad
  \beta=(x-z)/(y-w)\equiv12/13\pmod p.
  \]
  Outside a finite exceptional prime set and for \(p\equiv2\pmod3\), both first-prime row colors are nonzero and separately injective in \(r\).
- A08.17's root-residue conflict graph gives \(K\gg\sqrt p\) parameters with pairwise disjoint four-root supports. A07 gives \(g_0h_0\mid t\); since \(p\nmid g_0h_0\), the product divides the fixed \(C_0\). Thus there are only constantly many \((g_0,h_0)\) possibilities. Pigeonhole these and the three possible borrow values \(\eta\in\{-1,0,1\}\). This leaves \(\gg\sqrt p\) records with one exact \(T=t/(g_0h_0)\), one \(\eta\), and both injective row colors.
- Hence a low-low root-disjoint matching of linear size persists inside one exact \((p,t,T,\eta)\) cell at \(M\asymp p\asymp n^2\). The per-line \(O(n)\) loss in the shared low-height theorem cannot be improved to \(o(n)\) using only common \(T,\eta\) and the two nonzero row colors.
- Finite regression at \(p=10007\): 88 residue-disjoint parameters, 48 occupied selector buckets, largest bucket size 14 at \((g_0,h_0,\eta)=(1,37,0)\), with exact \(T=-30093134635108135273963259266560\); both row colors remain injective on the 14-record common bucket.
- Durable:
  - \`a08_low_low_common_selector_control.py\`
  - \`checkpoint-10-low-low-common-selector-matching.md\`
- This is the linear matching-side control; it does not contradict A05's superlinear row count. The remaining global question is whether a superlinear number of distinct low-height line directions can coexist in one heavy exact cell.
- No primary owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 continuation — complete Fermat-surface coordinates for the square/cube line gate

- Found and read Elkies's complete rational parametrization of the Fermat cubic surface \(w^3+x^3+y^3+z^3=0\) (Harvard note: \`https://people.math.harvard.edu/~elkies/4cubes.html\`). This gives a global three-parameter coordinate system for every rational direction \(F(V)=0\), rather than searching four coordinates independently.
- In symmetric parameters \((A:B:C)\), the four Fermat coordinates are \(G(A,B,C),G(-A,B,-C),G(-A,-B,C),G(A,-B,-C)\) for the explicit cubic \(G\) recorded in checkpoint 11. Under \(V=(w,-x,-y,z)\), the B08 square-product condition is the explicit double-cover equation \(U^2=\prod_{\epsilon}G(\epsilon_1A,\epsilon_2B,\epsilon_3C)\).
- The tangent-generator cube-class condition from checkpoint 04 becomes a second equation \(Q_\pm^3F(W_\pm(A,B,C,U))=T\). Thus the global rational-line problem is reduced to an explicit double/cube cover over \(\mathbb P^2\); no rational-point classification is claimed.
- The coordinate lines \(A=0,B=0,C=0\) factor exactly into opposite-pair or repeated-coordinate directions, so they are degenerate square-product components already covered by the paired-coordinate cleanup. The nondegenerate locus has \(ABC\ne0\).
- The A08 direction corresponds to parameter point \((-559:-37:1470)\); the second known square-product direction corresponds to \((-201799:20461:379308)\). A bounded parameter scan \(\max(|A|,|B|,|C|)\le40\) found 12 nondegenerate square-product directions, all in the signed/projective orbit of the second known direction.
- Durable:
  - \`elkies_square_product_param_scan.py\`
  - \`checkpoint-11-elkies-square-cube-cover.md\`
- This is a new global coordinate reduction and a finite independent scan, not a proof of finiteness. The asymptotic \(\sqrt p/4\)-high family remains open.
- No primary owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 continuation — superlinear joint-shape entropy in the A05 heavy cell

- Applied §2 of the shared \`support-two-switch-conic.md\` to the actual shape lists \(\mathcal L_w\) realized at each anchor in the common exact \((p,t,T,\eta)\) cell.
- The anchor-dependent fibre bound is \(N(\{\mathcal L_w\})\ll M^\epsilon B(n+\sum_w|\mathcal L_w|)\), with \(B=1+M/p=n^{o(1)}\). Since A05 has \(n^{1+\gamma-o(1)}\) distinct rows, choosing one record per row forces \(\sum_w|\mathcal L_w|\ge n^{1+\gamma-o(1)}\), hence average \(n^{\gamma-o(1)}\) distinct joint shapes per anchor.
- On the two-unit sector, the two Jacobi colors \(\Omega/g\) and signed crossing analogue determine at most four joint shapes. Therefore their color-pair incidence also has superlinear size.
- This separates the low-low A08 matching (one fixed \((\alpha,\beta)\) per anchor, only \(O(n)\) shape incidences) from the A05 heavy cell, which must use many variable conic branches. The finite C10 supplies a real cycle with ten distinct \(\alpha\)'s and ten distinct \(\beta\)'s.
- Durable: \`checkpoint-12-joint-shape-entropy.md\`.
- The shape-entropy lower bound does not by itself force \(\sqrt p\)-height: there are still \(O(p^2)\) possible joint shapes. The remaining problem is to show that the full Jacobi palette moves most shape incidences off the low-height rational grid, or to bound the nonexceptional conic branch over the integers.
- No primary owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

## 2026-12-02 continuation — B03 low-height code pullback

- Added \`checkpoint-13-b03-high-high-path-transfer.md\`.
- For a middle edge \((X,X',c,d)\), fixed low ratio \(\alpha=\lambda\) or \(\beta=\lambda\) forces one of the explicit cubic equations \(G_{\alpha,\lambda}(c,d)=0\) or \(G_{\beta,\lambda}(c,d)=0\). Their pullbacks through B03's at-most-12-branch decoder are nonzero bounded-degree hypersurfaces in \((D_1,Q_1,D_2,Q_2)\).
- The low-height residue menu has size \(O(H^2)\). Taking \(H=n^{\gamma/2-\varepsilon}\) puts both switch menus below B03's \(n^{\gamma-\varepsilon_0}\) capacity. Applying the sequential avoidance separately at each middle anchor leaves \(n^{1+3\gamma-o(1)}\) actual root-private three-edge paths with both middle-edge heights above this threshold.
- Added \`low_height_switch_code_pullback_checks.py\`; its exact coefficient/exception regression passed over \(p=101,103,107,127\), with three depressed cubics per field and all nonzero \(\lambda\)-slices.
- Scope is intentionally path-level. It does not assert distinct middle edges, edge-disjoint paths, a theta, or a stronger cycle packing. The immediate remaining work is a path-to-theta/common-boundary multiplicity argument; checkpoint 09 remains the accepted cycle theorem.
- No primary owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.

