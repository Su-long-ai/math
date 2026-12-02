# B08 AGENT LOG — exact two-switch integer extremizers

Date: 2026-12-02 (UTC+8)
Owner branch: research/aux-b08-switch-extremizers
Output boundary: auxiliary/B08/ only.
Status: **OPEN** — no superlinear high-height band has been found or ruled out.

## Current target

For one exact nonzero integer level \(T\) and one prime \(p\mid T\), find or obstruct \(n^{1+\delta}\) distinct physical four-root supports whose two switch ratios
\[
\alpha=(x-y)/(z-w),\qquad \beta=(x-z)/(y-w)\pmod p
\]
both have projective height comparable to \(\sqrt p\). Require four distinct roots, full local first-prime units, distinct row colours, and actual rainbow cycles with private companion roots. Count unordered four-root supports, not the four role orientations.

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

