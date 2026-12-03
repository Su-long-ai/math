# C02 checkpoint — the C01 small-row box forces edge concentration unless one exact level is ultra-heavy

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED integration of the intrinsic edge-\(L^2\) split with C01's paid large-row region. Scalar eighth remains OPEN on one ultra-heavy edge-uniform branch and one genuine edge-concentrated small-row branch.

C01 checkpoint
\`c01-one-anchor-row-injectivity-reverse-load.md\`
pays every dyadic original-row block with
\[
GH\ge n^{1+o(1)}.
\]
Therefore the common endpoint-disjoint row-normalized residual may be
restricted to
\[
\boxed{GH<n^{1+o(1)}}
\tag{1}
\]
on every surviving covariance atom, after target-sized paid terms are
removed.

Combine this with the C02 covariance-edge energy
\[
D_t=\sum_{e\in E_t}w_e,
\qquad
K_t=\sum_{e\in E_t}w_e^2,
\qquad
w_{(q,r)}=\frac1{N_{g(q)}N_{g(r)}}.
\]

On the live box (1),
\[
w_e\ge n^{-1-o(1)}.
\]
Hence
\[
\boxed{
K_t\ge n^{-1-o(1)}D_t.
}
\tag{2}
\]

This is much stronger than the universal incidence floor
\[
K_t\ge D_t^2/n^{4+o(1)}
\]
unless \(D_t\) is already of order \(n^3\).

Consequently, for every fixed \(\varepsilon>0\), the C02 edge-uniform branch
\[
K_t\le n^\varepsilon D_t^2/n^4
\]
can survive the C01 small-row reduction only if
\[
\boxed{
D_t\ge n^{3-\varepsilon-o(1)}.
}
\tag{3}
\]

Thus the missing \(p^{-1}\) edge-uniform problem is confined to an
**ultra-heavy exact level** whose endpoint-disjoint row-covariance mass is
already at the global \(n^3\) target scale.

For all levels below \(n^{3-\eta}\), choosing
\(\varepsilon<\eta\) forces the genuine edge-concentrated branch.

---

## 1. Dyadic edge identity

On one ordered dyadic row block
\[
N_g\asymp G,\qquad N_h\asymp H,
\]
let
\[
D_{G,H}(t)
=
\sum_{\substack{(q,r)\in E_t\\
N_{g(q)}\asymp G,\,
N_{g(r)}\asymp H}}
m_qm_r
\]
and
\[
K_{G,H}(t)
=
\sum_{\substack{(q,r)\in E_t\\
N_{g(q)}\asymp G,\,
N_{g(r)}\asymp H}}
m_q^2m_r^2.
\]

Every edge weight is within a factor four of
\[
(GH)^{-1}.
\]
Therefore
\[
\boxed{
K_{G,H}(t)
\asymp
\frac{D_{G,H}(t)}{GH}.
}
\tag{4}
\]

This is an exact dyadic relation, not Cauchy.

After C01 removes \(GH\ge n^{1+o(1)}\), (4) gives
\[
K_{G,H}(t)
\ge
n^{-1-o(1)}D_{G,H}(t)
\]
blockwise. Summing the surviving blocks gives (2).

---

## 2. Edge-uniform + small-row implies ultra-heavy D

Assume
\[
K_t\le n^\varepsilon\frac{D_t^2}{n^4}.
\tag{5}
\]
Using (2),
\[
n^{-1-o(1)}D_t
\le
n^\varepsilon\frac{D_t^2}{n^4}.
\]
Since \(D_t>0\),
\[
D_t
\ge
n^{3-\varepsilon-o(1)}.
\]
This proves (3).

Thus the edge-uniform branch is not a generic near-uniform hard-level
scenario after C01 is integrated.  It is an ultra-heavy-level scenario.

---

## 3. Ordinary hard levels are automatically edge-concentrated

The standard hard-level localization gives only
\[
D_t\ge n^{2+2\delta-o(1)}.
\tag{6}
\]

If
\[
\delta<\frac12
\]
and choose
\[
0<\varepsilon<1-2\delta,
\]
then
\[
n^{2+2\delta+o(1)}
<
n^{3-\varepsilon-o(1)}.
\]

Therefore any hard level whose mass is genuinely on the natural
\(n^{2+2\delta}\) scale cannot satisfy the edge-uniform condition (5).

It must obey
\[
\boxed{
K_t>
n^\varepsilon D_t^2/n^4,
}
\tag{7}
\]
hence is in the intrinsic edge-concentrated branch.

No assumption that every hard level has exactly the lower-bound scale is
made; the point is the dichotomy:
either the level is edge-concentrated, or it is ultra-heavy.

---

## 4. Ultra-heavy levels are globally sparse

The positive record mass satisfies
\[
D_t\le A_t^2,
\qquad
A_t=\sum_{q\text{ at }t}m_q,
\]
so (3) implies
\[
A_t\ge n^{3/2-\varepsilon/2-o(1)}.
\tag{8}
\]

Globally,
\[
\sum_tA_t\le n^{2+o(1)}.
\]
Hence the number of ultra-heavy edge-uniform levels is at most
\[
\boxed{
n^{1/2+\varepsilon/2+o(1)}.
}
\tag{9}
\]

Thus even before any monodromy input, the uniform-edge residual has been
compressed from arbitrary exact levels to a sublinear family of levels,
each carrying nearly \(n^{3/2}\) reciprocal record mass.

This is not yet enough to close them, but it is a genuine new global
restriction.

---

## 5. Physical-edge density on the ultra-heavy branch

Let
\[
E_{\rm phys}(t)=|E_t|
\]
be the number of ordered physical bad covariance edges.

On the C01 live box,
\[
w_e\ge n^{-1-o(1)},
\]
so
\[
D_t
=
\sum_{e\in E_t}w_e
\ge
n^{-1-o(1)}E_{\rm phys}(t)
\]
is the wrong direction for a lower edge count.

But universally \(w_e\le1\), so
\[
\boxed{
E_{\rm phys}(t)\ge D_t.
}
\tag{10}
\]

Therefore an ultra-heavy level has at least
\[
n^{3-\varepsilon-o(1)}
\]
ordered physical endpoint-disjoint covariance edges among at most
\(n^{2+o(1)}\) active fixed-level records.

Its average unweighted record-graph degree is at least
\[
\boxed{
n^{1-\varepsilon-o(1)}.
}
\tag{11}
\]

So the ultra-heavy edge-uniform branch is automatically a genuinely dense
record graph, suitable for the higher B04/Heisenberg path machinery.

---

## 6. Updated exact split

After combining C01 and C02, the live obstruction is now:

### A. Edge-concentrated small-row
\[
K_t>n^\varepsilon D_t^2/n^4,
\qquad
GH<n^{1+o(1)}.
\]
Then a genuine bad edge contains a strictly sublinear row endpoint, by
\`c02-covariance-edge-l2-tightening.md\`.

This is the B01 phase-or-lift branch.

### B. Ultra-heavy edge-uniform
\[
K_t\le n^\varepsilon D_t^2/n^4,
\]
which forces
\[
D_t\ge n^{3-\varepsilon-o(1)}
\]
and record-graph average degree
\[
n^{1-\varepsilon-o(1)}.
\]

This is no longer a generic operator-placement problem; it is a dense
single-level monodromy problem.

The higher C01 return coordinates
\[
(\mathcal V_1,\mathcal V_2,\mathcal V_3)
\]
are the natural next input on this branch.

---

## 7. Successor

1. **Edge-concentrated:** localize \(K_t\) to one dyadic \(G,H\) block
   inside \(GH<n^{1+o(1)}\), then use the fact that the concentration lives
   on actual bad edges to extract B01 phase/lift spread.

2. **Ultra-heavy:** use the \(n^{1-\varepsilon}\) record-graph minimum/average
   degree after pruning to extract many short root-private paths with three
   independently variable companion edges. Apply C01's generic rank-three
   Heisenberg return map to the same exact level.

No scalar-eighth closure is claimed.
