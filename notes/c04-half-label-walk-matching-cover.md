# C04 checkpoint 40 — fixed half-label walk fibres have subpower matching cover

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED edge-uniform cross-boundary half-label collision bound. Scalar eighth remains OPEN outside the edge-uniform branch / on the remaining concentrated structural branches.

C08's latest boundary-coherence reduction defines the center-forgotten genuine
two-port walk measure
\[
\bar\mu(\ell),\qquad
\ell=(Z,Q)\in\mathbf F_p\times\mathbf F_p^\times,
\]
and the boundary-free absolute half-label collision
\[
S_{\rm half}
=
\sum_\ell \bar\mu(\ell)^2.
\]

The remaining edge-uniform target is
\[
S_{\rm half}
\ll
M^{o(1)}p^{-1}\mathcal P_t^2,
\]
where \(\mathcal P_t\) is the total retained two-port walk mass.

This checkpoint proves exactly that target from the already-integrated
single-port joint-label rigidity.

Let
\[
m_r=\frac1{N_{g(r)}},
\qquad
w_{rs}=m_rm_s
\]
for a retained covariance edge \((r,s)\), and let
\[
\boxed{
K_t
=
\sum_{(r,s)\in E_t}w_{rs}^2
}
\]
be the exact covariance-edge \(L^2\) statistic.

A genuine two-port walk
\[
W=(s-r-u)
\]
has weight
\[
\omega(W)
=
w_{rs}w_{ru}
=
m_r^2m_sm_u.
\]

For each fixed half-label \(\ell=(Z,Q)\), form the bipartite graph
\(\Gamma_\ell\) whose

- left vertices are retained port-1 covariance edges \((r,s)\);
- right vertices are retained port-2 covariance edges \((r,u)\);
- graph edges are exactly the retained two-port walks \(W=(s-r-u)\) with
  half-label \(\ell(W)=\ell\).

Then
\[
\boxed{
\Delta(\Gamma_\ell)\le M^{o(1)}
}
\]
on both sides.

Indeed, fixing one covariance edge fixes the corresponding physical source
port and its actual port label \((\zeta,\theta)\).  Fixing the total walk
label \((Z,Q)\) therefore prescribes the other port's joint physical label
\((\zeta',\theta')\).  C07's all-boundary one-port theorem
(commit \`e91f452845eddd222cbf1fd67476dda067c2861b\`) says:

> one fixed live source port plus one prescribed joint
> \((\zeta',\theta')\) determines the complete target chord, including
> boundary and companion, with \(O_P(1)\) residue multiplicity across all
> boundaries.

The original fixed-\(t\) record provenance above that chord costs only
\(M^{o(1)}\).  Hence one fixed left covariance edge has only \(M^{o(1)}\)
right partners in \(\Gamma_\ell\), and symmetrically on the right.

Because \(\Gamma_\ell\) is bipartite, König edge-colouring decomposes it into
\[
M^{o(1)}
\]
matchings.

For one such matching \(\mathcal M\),
\[
\begin{aligned}
\sum_{W=(e_1,e_2)\in\mathcal M}\omega(W)
&=
\sum_{W\in\mathcal M}w_{e_1}w_{e_2}\\
&\le
\frac12
\sum_{W\in\mathcal M}
\left(w_{e_1}^2+w_{e_2}^2\right).
\end{aligned}
\]
No covariance edge is reused inside a matching, so
\[
\boxed{
\sum_{W\in\mathcal M}\omega(W)
\le
K_t.
}
\]

Therefore every fixed half-label fibre has mass
\[
\boxed{
\bar\mu(\ell)
\le
M^{o(1)}K_t.
}
\]

Since
\[
\sum_\ell\bar\mu(\ell)
=
\mathcal P_t,
\]
we obtain
\[
\boxed{
S_{\rm half}
=
\sum_\ell\bar\mu(\ell)^2
\le
\left(\max_\ell\bar\mu(\ell)\right)
\sum_\ell\bar\mu(\ell)
\le
M^{o(1)}K_t\mathcal P_t.
}
\tag{1}
\]

On the C02/C07 edge-uniform branch,
\[
\frac{K_t}{\mathcal P_t}
\le
p^{-1+o(1)}
\]
(or \(n^{-2+\varepsilon+o(1)}\) in the dyadic slack convention).  Hence
\[
\boxed{
S_{\rm half}
\le
M^{o(1)}p^{-1}\mathcal P_t^2.
}
\tag{2}
\]

This is exactly the boundary-free half-label collision estimate requested by
C08 checkpoint \`e45186a5\`.

---

## 1. Why the fixed-edge degree is the correct place to use C07

C08's abstract countermodel shows that aggregate **center** codegree does not
control cross-boundary coherence: disjoint center sets may carry identical
half-labels.

The present argument does not use center codegree.

It fixes one actual covariance edge, hence one actual physical source port.
The half-label then determines the other port label.  The C07 theorem acts
at precisely this typed level and recovers the other physical target chord
across all boundaries.

Thus the disjoint-center abstract extremizer is excluded by a different
piece of physical provenance: it would require one covariance edge to have
power-many same-half-label partners, contradicting the all-boundary one-port
joint-label fibre.

---

## 2. Exact matching-cover statement

For every live half-label \(\ell\), the walk family
\[
\mathcal W_\ell
=
\{W:\ell(W)=\ell\}
\]
has covariance-edge matching-cover number
\[
\boxed{
\operatorname{mcov}(\mathcal W_\ell)
\le
M^{o(1)}.
}
\tag{3}
\]

This is the two-port analogue of the C06 matching-safe philosophy, but the
payment is even more direct: the matching mass is bounded by the already
existing edge \(L^2\) statistic \(K_t\), not by a new combinatorial budget.

No ordered-boundary factor appears.

---

## 3. Consequence for C08's cross-boundary coherence

C08's latest exact reduction gives, with \(\bar\mu\) as above,
\[
\mathcal E_{\rm C08}
\le
\mathcal P_t^2 S_{\rm half}.
\]
Insert (1):
\[
\boxed{
\mathcal E_{\rm C08}
\le
M^{o(1)}
K_t\mathcal P_t^3.
}
\tag{4}
\]

On the edge-uniform branch \(K_t/\mathcal P_t\le p^{-1+o(1)}\),
\[
\boxed{
\mathcal E_{\rm C08}
\le
M^{o(1)}
p^{-1}\mathcal P_t^4.
}
\tag{5}
\]

This is the same critical \(p^{-1}\) saving that boundary-retained Young
already proved before the boundaries were summed.  Here it survives the
boundary sum because the fixed-half-label fibre is decomposed into
covariance-edge matchings before any boundary forgetting.

---

## 4. Scope and successor

Closed here:

- boundary-free absolute half-label collision on the edge-uniform branch;
- cross-boundary coherence loss of size \(p\) in that branch;
- no use of aggregate-center orthogonality;
- no extra voltage projector;
- no direct sum over boundary pairs.

Still live:

1. the complementary edge-concentrated branch where
   \(K_t/\mathcal P_t\) is power-larger than \(p^{-1}\);
2. already-separated zero/constant phase and bad-denominator lanes;
3. any branch where the deterministic port split / exact covariance-edge
   provenance is not available (these must be checked before importing (2)).

The highest-value successor is therefore the edge-concentrated inverse:
show that power-large \(K_t/\mathcal P_t\) forces one of the already-existing
rooted book / common-boundary theta / dense-supergraph structures from C08
checkpoints 35--38, then apply their return/germ machinery.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
