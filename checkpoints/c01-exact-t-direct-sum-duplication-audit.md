# C01 checkpoint 07 — exact-\(t\) direct sum does not remove the fan load

**Status: PROVED normalization / operator no-go.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

C01 checkpoint 03 proves that for a fixed compressed alternate inner endpoint
\(V\) and a fixed exact nonzero level \(t\), the reverse physical fibre is
\(M^{o(1)}\).  Since the original row-covariance target is itself summed in
exact \(t\), it is tempting to retain \(t\) as an orthogonal Hilbert
coordinate through B09 and conclude that only the fixed-\(t\) reverse degree
matters.

That shortcut is false.  Exact \(t\) is an **edge label**
\[
t=t(O,V)=T(\widehat U_0)-T(\widehat V_0),
\]
not a label of either endpoint alone.  Orthogonalizing the edge label
duplicates the endpoint coefficient on every nonempty \(t\)-slice.  The
duplication is exactly the fan-load loss isolated by the preceding C01/C03
checkpoints.

## 1. Abstract one-anchor model

Fix one outer endpoint \(O\) and one first prime \(p\).  Let
\[
\mathcal V_p(O)
\]
be its inner prime class and partition it by exact level:
\[
\mathcal V_p(O)=\bigsqcup_t \mathcal V_{p,t}(O).
\]
Put
\[
d_t(O,p)=|\mathcal V_{p,t}(O)|,\qquad
L(O,p)=\#\{t:d_t(O,p)>0\}.
\]

The positive cubic exact pair-score fibre gives
\[
\boxed{\max_t d_t(O,p)\le D,\qquad D=M^{o(1)}.}
\tag{1}
\]
The coarse A01 first-prime class bound gives
\[
\boxed{\sum_t d_t(O,p)=|\mathcal V_p(O)|\le n^{1+o(1)}.}
\tag{2}
\]

For arbitrary inner coefficients \(b_V\), the exact-\(t\) refined class sum
satisfies
\[
\sum_t
\left|\sum_{V\in\mathcal V_{p,t}(O)}b_V\right|^2
\le
D\sum_{V\in\mathcal V_p(O)}|b_V|^2.
\tag{3}
\]
At first sight this is much stronger than the coarse class Cauchy bound,
whose squared norm is \(n^{1+o(1)}\).

## 2. The outer coefficient is replicated \(L(O,p)\) times

Let the physical bilinear coefficient on this one-anchor family be
\[
a_O\sum_{V\in\mathcal V_p(O)}b_V.
\]
If \(t\) is made a direct-sum output coordinate, the outer vector becomes
\[
a_O\longmapsto (a_O)_{t:\,d_t(O,p)>0}.
\]
Its Hilbert norm is therefore
\[
\boxed{
\sum_t |a_O|^2 1_{\{d_t>0\}}
=
L(O,p)|a_O|^2.
}
\tag{4}
\]

So the refined endpoint factorization has squared-norm cost
\[
D\,L(O,p).
\tag{5}
\]
There is no theorem forcing \(L(O,p)=M^{o(1)}\).  Indeed (2) permits
\[
L(O,p)\asymp n
\]
when the exact-\(t\) fibres are matching-like, and A08/B08-type linear
matching controls show that such a scale cannot be ruled out abstractly.

In the extremal singleton-slice model,
\[
d_t=1\quad(1\le t\le m),\qquad m\asymp n,
\]
equation (3) has norm \(1\), but (4) duplicates the outer coefficient \(m\)
times.  The product cost is exactly \(m\), the same as coarse Cauchy on one
prime class.

Thus:
\[
\boxed{
\text{fixed-\(t\) fibre gain}
\;\times\;
\text{outer \(t\)-duplication}
\text{ can still be }n^{1+o(1)}.
}
\tag{6}
\]

## 3. Direct-sum formulation of the same fact

Let \(K_t\) be the exact-\(t\) support matrix between outer and inner
endpoints.  The edge-disjoint operator can be written formally as
\[
K=\sum_t K_t.
\]
The orthogonal direct sum
\[
\widetilde K=\bigoplus_t K_t
\]
is indeed controlled by
\[
\|\widetilde K\|=\sup_t\|K_t\|.
\]
But the original endpoint vectors do not live in the direct-sum domain.
They must first be embedded by the incidence replication map
\[
(J_{\rm out}a)_{O,t}
=
1_{\{\exists V:K_t(O,V)\ne0\}}a_O.
\]
Exactly,
\[
\boxed{
\|J_{\rm out}\|^2
=
\sup_O
\#\{t:\exists V,\ K_t(O,V)\ne0\}.
}
\tag{7}
\]
The analogous inner replication map has the reverse exact-level load.

Therefore replacing \(K\) by \(\bigoplus_tK_t\) merely moves the fan load
into \(J_{\rm out}\) or \(J_{\rm in}\); it does not remove it.

This is the operator-theoretic version of C03 checkpoint 03's rooted
all-\(t\) factorization.

## 4. Why B09 support restriction does not contradict this

C01's support-restriction lemma correctly says that a B09 partial monomial
unitary remains a contraction after restricting to a fixed exact \(t\).
So every individual \(K_t\) is safe.

What is not free is **reusing the same endpoint coefficient across all
those restricted operators**.  Support restriction controls the norm of
each slice; it does not assert that the endpoint embeddings into all slices
are isometric.

Hence there is no contradiction between:

* fixed-\(t\) reverse fibre \(M^{o(1)}\);
* zero-loss B09 restriction by exact \(t\);
* and the still-open all-\(t\) fan-load problem.

## 5. Impact

**REFUTED shortcut.**
\[
\text{“Keep exact \(t\) as a Hilbert coordinate, then fixed-\(t\) Schur closes C01.”}
\]
The missing endpoint replication has squared norm equal to the number of
exact levels incident to that endpoint.

**LIVE residual.**  On the remaining dyadic small-row box
\[
GH<n^{1+o(1)},
\]
C01 checkpoint 05 already gives
\[
D_{G,H}(V)\ll M^{o(1)}\frac{n}{GH}.
\]
A further saving must use arithmetic correlation among the different
exact-\(t\) slices (or an averaged second moment), not merely declare them
orthogonal.

**NEXT.**  Expand
\[
\sum_V D_{G,H}(V)^2
\]
and retain the canonical anchored/two-representative B03 code from
C03/C04.  The low-codegree part is paid by the corrected \(\Delta=4\)
lemma; any fixed-power excess must become genuine two-state rectangle mass.
