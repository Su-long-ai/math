# C04 checkpoint 42 — correct dyadic edge-energy inverse on the actual C01 residual row box

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED correction / exact dyadic K_t ledger. Scalar eighth remains OPEN.

C02 checkpoints b686d8c and bf8291c reduce positive concentration to the
actual live covariance-edge L2 energy
\[
K_t=\sum_{(q,r)\in E_t}m_q^2m_r^2,\qquad m_q=1/N_{g(q)}.
\]

Their suggested successor informally says that C01 already pays
\(GH\ge n^{1+o(1)}\). That shorthand is not the integrated C01 theorem.

Main commit 82f8283 proves the dyadic reverse-degree closure
\[
\boxed{GH\max(G,H)\ge n^{2+o(1)}.}\tag{1}
\]
Hence, after symmetry \(G\ge H\), the actual unresolved C01 row box is
\[
\boxed{G^2H<n^{2+o(1)}.}\tag{2}
\]

This checkpoint rewrites the K_t-concentrated inverse on exactly that box.
The result is useful but weaker than a superlinear B01 line-family inverse:
edge concentration alone does not force enough records on one primitive line
to invoke the phase-or-lift dichotomy.

## 1. Dyadic live covariance blocks

Fix the selected hard exact level t. For dyadic populations
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
let \(E_{G,H}\) be the number of ordered live endpoint-disjoint covariance
edges whose two original score rows lie in those population classes.

On this block,
\[
m_qm_r\asymp\frac1{GH}.
\]
Therefore
\[
\boxed{D_{G,H}\asymp\frac{E_{G,H}}{GH},}\tag{3}
\]
and
\[
\boxed{K_{G,H}\asymp\frac{E_{G,H}}{G^2H^2}
=\frac{D_{G,H}}{GH}.}\tag{4}
\]

There are only \(n^{o(1)}\) dyadic row pairs, so all pigeonhole losses are
subpower. Summing (4),
\[
\boxed{
\frac{K_t}{D_t}
=
\sum_{G,H}\frac{D_{G,H}}{D_t}\frac1{GH}
}\tag{5}
\]
up to \(n^{o(1)}\).

Thus \(K_t/D_t\) is exactly the D_t-weighted harmonic statistic of the row
product \(GH\).

## 2. What edge concentration really forces

Assume the intrinsic C02 concentrated branch
\[
K_t>n^\varepsilon\frac{D_t^2}{n^4}.\tag{6}
\]
Then (5) gives
\[
\sum_{G,H}\frac{D_{G,H}}{D_t}\frac1{GH}
>
n^\varepsilon\frac{D_t}{n^4}.
\]
Hence at least one live dyadic block satisfies
\[
\boxed{
GH<n^{-\varepsilon+o(1)}\frac{n^4}{D_t}.
}\tag{7}
\]
On the hard level \(D_t\ge n^{2+2\delta-o(1)}\),
\[
\boxed{
GH<n^{2-2\delta-\varepsilon+o(1)}.
}\tag{8}
\]

This does not give \(GH<n\) for small \(\delta,\varepsilon\).

## 3. Insert the actual integrated C01 row closure

Any block satisfying (1) is already paid in the endpoint sum. Therefore a
scalar counterexample may be restricted to
\[
GH\max(G,H)<n^{2+o(1)}.\tag{9}
\]

Orient \(G\ge H\). Then
\[
\boxed{G^2H<n^{2+o(1)}.}\tag{10}
\]

Combining (8),(10), the true edge-concentrated residual lies in
\[
\boxed{
G\ge H,\quad
G^2H<n^{2+o(1)},\quad
GH<n^{2-2\delta-\varepsilon+o(1)}.
}\tag{11}
\]

In exponent notation \(G=n^{g+o(1)},H=n^{h+o(1)}\),
\[
\boxed{2g+h<2,\qquad g+h<2-2\delta-\varepsilon.}\tag{12}
\]
In particular, on the balanced residual \(g=h<2/3+o(1)\).

## 4. A K_t-heavy block need not carry a superlinear record family

B01's phase-or-lift theorem starts from a record family of size
\(n^{1+\sigma-o(1)}\) and deduces polynomial spread in exact primitive line
labels.

The dyadic K_t inverse does not automatically supply such a family.

For example, a matching of L live covariance edges between rows of sizes
G,H has
\[
D_{G,H}\asymp L/(GH),\qquad
K_{G,H}\asymp L/(G^2H^2),\tag{13}
\]
while no row or primitive line need support a superlinear family.
This is compatible with the existing A08 matching controls.

Therefore
\[
\boxed{
K_t\text{-concentrated}
\not\Rightarrow
\text{B01 phase-or-lift rich}
}\tag{14}
\]
from current row-size information alone.

## 5. The missing edge-to-vertex inverse

For one row g define its live bad-edge weighted degree
\[
d_t(g)=
\sum_{\substack{(q,r)\in E_t\\g(q)=g}}m_qm_r.\tag{15}
\]

For a dyadic block,
\[
D_{G,H}
=\sum_{g:N_g\asymp G}d_{G,H}(g).\tag{16}
\]

To invoke B01 one first needs a theorem saying that a K-heavy block forces
some source row or physical anchor to support \(n^{1+\sigma-o(1)}\)
**distinct live records**, not merely weighted covariance edges.

Equivalently the next useful statistic is a weighted edge-to-vertex energy,
such as
\[
\sum_g d_{G,H}(g)^2,\tag{17}
\]
or a rooted analogue, strong enough to distinguish:

- a matching-like concentrated edge set;
- a genuinely high-degree row/anchor carrier.

Only the second branch is immediately phase-or-lift rich.

## 6. Highest-value successor

Do not invoke B01 directly from (6). First prove an edge-to-vertex
dichotomy on one K_t-heavy dyadic block:

1. **matching-like branch:** weighted bad-edge degrees are uniformly small.
   Exploit the effective support deficit
   \[
   D_t^2/K_t<n^{4-\varepsilon}
   \]
   directly, preferably through C07's global joint-label almost-matching
   theorem.

2. **high-degree branch:** some row/physical anchor carries a genuinely
   superlinear family of distinct live records. Only here apply B01's
   phase-or-lift theorem.

This is the type-safe way to connect the new K_t inverse to the older
small-row arithmetic.

No global STATUS.md or HANDOFF.md edit is made.
