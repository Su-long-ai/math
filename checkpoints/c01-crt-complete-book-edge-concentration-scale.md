# C01 checkpoint — the complete CRT heavy-strip reservoir is intrinsically edge-concentrated unless \(K\) is near the full prime scale

**Status: PROVED exact scale audit / route reduction. Scalar eighth remains OPEN.**

The previous checkpoint restores the genuine C02 cross-code on the new
root-private CRT heavy-strip reservoir at constant loss.

This makes the existing C08 edge-uniform / edge-concentrated dichotomy
available on the same carrier.

The resulting scale calculation is decisive:

> a \(K\)-leaf complete heavy-strip book has
> \[
> K_t/P\asymp K^{-1}.
> \]
> Since the active transposed native prime satisfies \(q\asymp n\), the C08
> edge-uniform threshold \(q^{-1+o(1)}\) is reached only when
> \(K\ge n^{1-o(1)}\).

Thus every genuinely sub-full polynomial heavy strip is automatically in
the **edge-concentrated** branch.  Reapplying the general edge-uniform HBL
cannot be the next step.

---

## 1. Dyadic complete book

Let
\[
\mathcal B=\{R_1,\dots,R_K\}
\]
be the root-private exact-\(h\) CRT strip after dyadic refinement
\[
N_{g(R)}\asymp G.
\]

Use the C08/C04 record mass
\[
m_R=\frac1{N_{g(R)}}\asymp G^{-1}.
\tag{1}
\]

Every two distinct leaves form a valid endpoint-disjoint covariance edge in
the fixed-\(h\) record graph.

Hence the covariance graph induced by \(\mathcal B\) is complete up to the
fixed orientation/role constants.

---

## 2. Exact covariance-edge \(L^2\) scale

C08 uses
\[
K_t
=
\sum_{(r,s)\in E_h}(m_rm_s)^2.
\tag{2}
\]

On the complete \(K\)-book,
\[
(m_rm_s)^2\asymp G^{-4}
\]
and there are
\[
K(K-1)\asymp K^2
\]
oriented edges.

Therefore
\[
\boxed{
K_t(\mathcal B)
\asymp
K^2G^{-4}
}
\tag{3}
\]
up to \(M^{o(1)}\) and fixed role constants.

---

## 3. Exact cross-code two-port walk scale

A two-port walk
\[
W=(s-r-u)
\]
has weight
\[
\omega(W)
=
m_r^2m_sm_u
\asymp
G^{-4}.
\tag{4}
\]

The cross-code retention checkpoint proves that a \(1-o(1)\) fraction of
the ordered triples of distinct leaves survive the genuine cross-code
condition, and a deterministic opposite-port split keeps a fixed positive
fraction.

Thus the retained two-port walk mass is
\[
\boxed{
P(\mathcal B)
\asymp
K^3G^{-4}.
}
\tag{5}
\]

Again no row population has been replaced by a crossed degree.

---

## 4. The edge concentration ratio

Divide (3) by (5):
\[
\boxed{
\frac{K_t(\mathcal B)}{P(\mathcal B)}
\asymp
\frac1K.
}
\tag{6}
\]

This ratio is structural.  It is simply the inverse number of available
outer neighbors per center in the complete book.

The C08 half-label theorem becomes edge-uniform only when
\[
\frac{K_t}{P}
\le
q^{-1+o(1)}
\tag{7}
\]
for the active native prime.

Since here
\[
q\asymp n,
\]
(6)--(7) require
\[
\boxed{
K\ge n^{1-o(1)}.
}
\tag{8}
\]

---

## 5. Consequence for polynomial heavy strips

The heavy-strip inverse guarantees only
\[
K\ge n^{\delta-o(1)}
\]
for an arbitrary fixed small
\[
\delta>0.
\]

For any branch with
\[
K=n^{\kappa+o(1)},
\qquad
0<\kappa<1,
\]
one has
\[
\frac{K_t}{P}
=
n^{-\kappa+o(1)}
\gg
n^{-1+o(1)}
\asymp
q^{-1+o(1)}.
\tag{9}
\]

So the book is power edge-concentrated by
\[
\boxed{
\frac{qK_t}{P}
\asymp
\frac qK
=
n^{1-\kappa+o(1)}.
}
\tag{10}
\]

This is not an exceptional defect of the carrier.  It is the natural scale
of a complete \(K\)-vertex graph.

---

## 6. What the general half-label HBL gives on this book

The already-proved physical matching-cover theorem gives
\[
S_{\rm half}
\ll
M^{o(1)}K_tP.
\]

Substituting (3),(5),
\[
\boxed{
S_{\rm half}
\ll
M^{o(1)}
K^5G^{-8}.
}
\tag{11}
\]

The walk mass is
\[
P\asymp K^3G^{-4},
\]
so (11) corresponds only to an effective half-label support of size
\[
\frac{P^2}{S_{\rm half}}
\gg
M^{-o(1)}K.
\tag{12}
\]

Thus the generic matching-cover theorem sees only \(K\) effective labels
among \(K^3\) walks.

This is far from the full additive × multiplicative group scale
\[
|G_{\rm label}|
\asymp
q^2.
\]

No contradiction or full spectral delocalization can follow from (11) when
\(K\ll q\).

---

## 7. The edge-concentrated inverse returns the same complete book

The usual interpretation of a large
\[
K_t/P
\]
is that walk mass is concentrated around a small number of heavy covariance
edges/centers.

On the present carrier, however, every center has
\[
\asymp K
\]
neighbors with equal dyadic edge weight.

So (6) is already saturated by the **uniform complete book itself**.

Applying the generic edge-concentrated inverse cannot reveal a more
localized obstruction without using extra synchronized CRT structure; it
can simply return the same \(K\)-leaf book.

This is a sharpness model for the abstract dichotomy.

---

## 8. Exact route reduction

The C08 edge-uniform theorem remains useful only on the extreme branch
\[
K\ge n^{1-o(1)}.
\]

For the genuine polynomial-strip regime
\[
n^{\delta-o(1)}
\le K\ll n,
\]
the next theorem must improve on the generic \(K_tP^3\) architecture using
the complete-book data:

1. both ports are coupled by the same fixed p-row pair;
2. all leaves share the same exact q-native level \(h\);
3. every pair of leaves is endpoint-disjoint;
4. fixed outer pair has only \(16\) possible physical boundaries as the
   center varies;
5. boundary roots identify their unique book leaves;
6. the exact cross-code survives at constant loss.

Another generic edge-uniform / edge-concentrated split cannot make progress.

---

## 9. Successor

The live target is now a **complete-book relative-label theorem**.

For one fixed ordered outer pair \((s,u)\), let the center range over the
\(K\) leaves and consider the genuine two-port half-label
\[
(H_{\rm gr},Q_{\rm phys}).
\]

Prove either:

- its relative-label energy is \(K^{2+o(1)}\) uniformly (Sidon-scale),
  with enough cross-boundary control to improve the global common-boundary
  collision; or
- a power collision forces a bounded-degree exact carrier on a
  \(>\sqrt{\text{cell occupancy}}\) subset, which is paid by the recovered
  cross-prime incidence theorem.

This is the first route that uses information absent from the general C08
HBL.
