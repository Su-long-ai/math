# B08 checkpoint 09 — the existing low-height cut yields a power-high superlinear cycle family

**Status: proved conditional transfer inside A05's maximal-band branch; the \(\sqrt p/4\) height threshold remains open asymptotically.** This is the first route from the two-switch height estimates to A05's superlinear physical cycle packing. It uses the existing exact low-height theorem in \`notes/support-two-switch-conic.md\` (pinned at commit \`792af678b1bfa5c2c870be0521b5771879d0af8f\`) and A05's already-proved maximal-band row count. No new analytic estimate is assumed.

## 1. Inputs already proved in the repository

Write
\[
\gamma=\delta_*/4>0.
\]
A05's maximal-band extraction supplies one genuine prime and one exact cell with
\[
p\asymp M\asymp n^{2-o(1)},\qquad p\mid t,
\]
and, after common primitive determinant \(T\) and common lifted shift \(\eta\) are selected, at least
\[
R_{\rm row}\ge n^{1+\gamma-o(1)}
\]
distinct physical score rows. Before the row thinning, the exact \((p,t)\) cell has
\[
m_{p,t}\ge n^{1+2\gamma-o(1)}
\]
actual four-distinct records. In particular \(M/p=n^{o(1)}\).

The shared two-switch note proves that, for either fixed pairing of the four roots, the number of actual records with projective gap-ratio height at most \(H\) is
\[
N_{\rm low}(H)
\ll_{P,\varepsilon}
M^\varepsilon n\left(H^2+H^3\frac Mp\right).
\tag{1}
\]
The proof counts the primitive approximant \((k,m)\), the integer lift \(u\) in
\[
k j-m j'=pu,
\]
and then uses the fixed-level cubic curve cut for each affine line. This is not a random-incidence assumption. The note also records that the per-line \(O(M^\varepsilon n)\) scale is sharp on the A08 affine family, so we do not claim a stronger bound.

The relevant two switch ratios are
\[
\alpha=\frac{x-y}{z-w}\pmod p,\qquad
\beta=\frac{x-z}{y-w}\pmod p.
\]
The second ratio is exactly the first ratio after swapping \(y\) and \(z\):
\[
(x,y,z,w)\longmapsto(x,z,y,w).
\]
The cubic record equation is invariant under this swap. On the existing two-unit sector, both pairings have nonzero score rows and both gap denominators are \(p\)-units; the zero-row sectors are the already-paid \(O(n^{1+o(1)})\) part of the A05 cleanup. Therefore (1) applies to both \(\alpha\) and \(\beta\). The common \((T,\eta)\) subcell is a subset of the original \((p,t)\) cell, so the same upper bound applies to its records.

## 2. Choose a height threshold that is small enough to pay both bad branches

Fix
\[
0<\theta<\gamma/3,\qquad H=n^{\gamma/3-\theta}.
\]
Using \(M/p=n^{o(1)}\),
\[
H^2=n^{2\gamma/3-2\theta},
\qquad
H^3M/p=n^{\gamma-3\theta+o(1)}.
\]
Since \(\theta<\gamma/3\), the cubic-lift term dominates. Choose the arbitrary \(\varepsilon>0\) in (1) sufficiently small compared with \(\theta\), absorbing \(M^\varepsilon=n^{o(1)}\). We obtain, for each switch,
\[
N_{\rm low}(H)
\le n^{1+\gamma-2\theta+o(1)}.
\tag{2}
\]
The union of the two bad branches therefore also has at most
\[
N_{\alpha\text{-low}\,\cup\,\beta\text{-low}}
\le n^{1+\gamma-2\theta+o(1)}
\tag{3}
\]
records.

Call a physical score row bad if it contains at least one record in this union. The number of bad rows is at most the number of bad records. Since the common-\((p,t,T,\eta)\) cell has \(n^{1+\gamma-o(1)}\) rows, while (3) has a fixed exponent saving \(2\theta\), deleting all bad rows leaves
\[
\boxed{R_{\rm HH}\ge n^{1+\gamma-o(1)}}
\tag{4}
\]
distinct rows. Every record in each retained row is high in **both** switches:
\[
\boxed{
H_p(\alpha)>n^{\gamma/3-\theta},\qquad
H_p(\beta)>n^{\gamma/3-\theta}.
}
\tag{5}
\]
This row-level deletion is the important point. Merely proving that many high-high records exist would not suffice, because A05 needs one edge in each of many distinct score rows.

## 3. The high-high subgraph inherits A05's cycle packing

Choose one actual record from each retained row, preserving the common exact
\[
(p,t,T,\eta)
\]
and the existing physical/rainbow conflict conditions. This gives at least \(n^{1+\gamma-o(1)}\) edges, each satisfying (5).

Deleting edges cannot increase the local rooted/arithmetic conflict parameter used in A05's Janzer even-cycle extraction. Hence the same fixed \(k\) with \(1/k<\gamma\) can be used on this high-high subgraph. Repeatedly extract and delete one fully rainbow \(C_{2k}\) until the residual falls below the Janzer threshold. The result is
\[
\boxed{\gg n^{1+\gamma-o(1)}}
\]
pairwise edge-disjoint physical even cycles, all in one exact \((p,t,T,\eta)\) cell, and every edge on every cycle has both switch heights at least \(n^{\gamma/3-\theta}\).

Each cycle inherits A05's \(6k\) distinct physical roots and its full A05 rainbow palette. The cycles may share vertices across the packing, exactly as in the existing A05 theorem.

Thus the high-height branch is not forced into a linear matching: **a power-high two-switch subgraph already contains a superlinear edge-disjoint cycle packing in the maximal-band regime.**

## 4. Exact scope and remaining gap

This transfer does **not** establish the stronger threshold
\[
H_p(\alpha),H_p(\beta)\ge \sqrt p/4.
\]
At the critical scale \(p\asymp n^2\), that threshold is order \(n\), whereas (5) is only \(n^{\gamma/3-\theta}\). The finite \(C_{10}\) in checkpoint 08 shows that the stronger threshold is compatible with a real cycle, but does not give a growing family.

The new asymptotic conclusion is conditional on A05's maximal-band alternative and uses the shared two-switch low-height theorem as an existing input. It does not close the unrestricted scalar eighth, nor does it prove signed cofactor cancellation.

### Next target

Improve (1) inside the common primitive-determinant cell, rather than for all \((p,t)\) records. In particular, exploit the exact \(T\), the common lifted shift \((p\eta,K-\eta)\), and the two nonzero first-prime row colors to reduce the per-line fibre below \(M^\varepsilon n\) for all but a paid exceptional component. Any such improvement raises the simultaneous \(\alpha,\beta\) height threshold while preserving the row-level deletion argument. Keep checkpoint 08's \(\sqrt p/4\) C10 and checkpoint 05's matching-only A08.20 family as the two finite controls.

No primary A01–A09 owner log, global STATUS/HANDOFF, or file outside \`auxiliary/B08/\` was changed.
