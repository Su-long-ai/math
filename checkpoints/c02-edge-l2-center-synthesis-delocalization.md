# C02 checkpoint — edge L2 makes the walk-label p^{-1} saving survive center synthesis

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED center-forgetting theorem on the actual two-port walk measure. Scalar eighth remains OPEN only at the final C08 word/Schatten insertion and the edge-concentrated small-row branch.

The near-uniform walk-label theorem retained the full center record in the
cell label
\[
(r,a,b,Z,Q)
\]
and obtained a physical \(p^{-1}\)-scale collision saving.  The abstract
center-pencil countermodel showed that one cannot forget \(r\) from that
statement using pairwise curve codegree alone.

The covariance edge \(L^2\) statistic
\[
K_t
=
\sum_{(r,s)\in E_t}
(m_rm_s)^2,
\qquad
m_q=\frac1{N_{g(q)}},
\tag{1}
\]
removes this obstruction.

Let \(\mathcal W\) be the actual retained two-port walks produced by the
C02/C04 deterministic port split.  A walk
\[
W=(s-r-u)
\]
has true weight
\[
\omega(W)=m_r^2m_sm_u
=(m_rm_s)(m_rm_u).
\tag{2}
\]

For its physical state label keep
\[
\Lambda(W)=(a,b,Z(W),Q(W)),
\tag{3}
\]
but **do not keep the center**.

Then every live state cell satisfies
\[
\boxed{
\mu(\lambda)
:=
\sum_{\Lambda(W)=\lambda}\omega(W)
\ll
M^{o(1)}K_t.
}
\tag{4}
\]

Consequently, with
\[
P=\sum_{W\in\mathcal W}\omega(W),
\]
\[
\boxed{
\sum_\lambda\mu(\lambda)^2
\ll
M^{o(1)}K_tP.
}
\tag{5}
\]

On the edge-uniform branch
\[
K_t\le n^\varepsilon D_t^2/n^4
\]
and the positive Cartesian/port amplification gives
\[
P\ge M^{-o(1)}D_t^2/n^2.
\]
Hence
\[
\boxed{
\sum_\lambda\mu(\lambda)^2
\le
n^{-2+\varepsilon+o(1)}P^2.
}
\tag{6}
\]

Thus the full first-prime-scale collision saving survives **after center
synthesis**.

The simultaneous two-port pencil from the abstract sharpness model cannot
occur on the edge-uniform physical branch: a pencil of large synthesized
cell mass forces \(K_t\) to be large and is automatically routed to the
edge-concentrated branch.

---

## 1. Two covariance edge weights per walk

For a live ordered covariance edge
\[
e=(r,s)\in E_t
\]
put
\[
w_e=m_rm_s.
\tag{7}
\]

Then
\[
K_t=\sum_{e\in E_t}w_e^2.
\tag{8}
\]

A retained two-port walk through center \(r\) and outer records \(s,u\)
has exactly
\[
\omega(W)=w_{rs}w_{ru}.
\tag{9}
\]

The deterministic port map and role-switch preserve this product exactly.
No crossed-row population replaces \(N_{g(s)}\) or \(N_{g(u)}\).

---

## 2. Fix one synthesized physical walk label

Fix
\[
\lambda=(a,b,Z_0,Q_0).
\]

For each center \(r\), let
\[
\mathcal W_r(\lambda)
=
\{(s,u):
W=(s-r-u)\in\mathcal W,\,
\Lambda(W)=\lambda\}.
\tag{10}
\]

The completed fixed-center two-port voltage/phase theorem gives
\[
\boxed{
|\mathcal W_r(\lambda)|
\le M^{o(1)}
}
\tag{11}
\]
on the full live nonconstant-phase carrier, after all finite exceptional
lanes are included.

Therefore
\[
\begin{aligned}
\mu_r(\lambda)
&:=
\sum_{(s,u)\in\mathcal W_r(\lambda)}
w_{rs}w_{ru}\\
&\le
M^{o(1)}
\left(
\sum_{(s,u)\in\mathcal W_r(\lambda)}w_{rs}^2
\right)^{1/2}
\left(
\sum_{(s,u)\in\mathcal W_r(\lambda)}w_{ru}^2
\right)^{1/2}.
\end{aligned}
\tag{12}
\]

Define
\[
A_r(\lambda)
=
\sum_{(s,u)\in\mathcal W_r(\lambda)}w_{rs}^2,
\qquad
B_r(\lambda)
=
\sum_{(s,u)\in\mathcal W_r(\lambda)}w_{ru}^2.
\tag{13}
\]
Then
\[
\boxed{
\mu_r(\lambda)
\ll
M^{o(1)}
\sqrt{A_r(\lambda)B_r(\lambda)}.
}
\tag{14}
\]

---

## 3. Sum the centers by Cauchy

Forget the center:
\[
\mu(\lambda)=\sum_r\mu_r(\lambda).
\]

By (14) and Cauchy,
\[
\mu(\lambda)
\ll
M^{o(1)}
\left(\sum_rA_r(\lambda)\right)^{1/2}
\left(\sum_rB_r(\lambda)\right)^{1/2}.
\tag{15}
\]

Every covariance edge \((r,s)\) can occur in the first-port projection of
the fixed cell only a bounded/subpower number of times: once the edge and
fixed boundary/label are prescribed, the opposite port is part of the
fixed-center \((Z,Q)\) fibre (11).  Thus
\[
\sum_rA_r(\lambda)
\ll
M^{o(1)}
\sum_{(r,s)\in E_t}w_{rs}^2
=
M^{o(1)}K_t.
\tag{16}
\]
The same argument gives
\[
\sum_rB_r(\lambda)
\ll
M^{o(1)}K_t.
\tag{17}
\]

Substituting into (15),
\[
\boxed{
\mu(\lambda)
\ll
M^{o(1)}K_t.
}
\tag{18}
\]

This proves the synthesized cell cap (4).

---

## 4. Global synthesized walk-label collision

The state cells partition the retained walk mass:
\[
\sum_\lambda\mu(\lambda)=P.
\tag{19}
\]

Therefore
\[
\begin{aligned}
\sum_\lambda\mu(\lambda)^2
&\le
\left(\max_\lambda\mu(\lambda)\right)
\sum_\lambda\mu(\lambda)\\
&\ll
M^{o(1)}K_tP.
\end{aligned}
\]
Hence
\[
\boxed{
C_{\rm syn}
:=
\sum_{a,b,Z,Q}\mu_{a,b}(Z,Q)^2
\ll
M^{o(1)}K_tP.
}
\tag{20}
\]

This is strictly stronger than retaining the center and then asking for a
separate operator intertwining theorem.

---

## 5. Edge-uniform branch gives the physical \(p^{-1}\)

On the edge-uniform branch,
\[
K_t
\le
n^\varepsilon\frac{D_t^2}{n^4}.
\tag{21}
\]

The genuine Cartesian-to-two-port positive amplification gives
\[
P
\ge
M^{-o(1)}
\frac{D_t^2}{n^2}.
\tag{22}
\]

Thus
\[
\frac{K_t}{P}
\le
n^{-2+\varepsilon+o(1)}.
\tag{23}
\]

Using (20),
\[
\boxed{
C_{\rm syn}
\le
n^{-2+\varepsilon+o(1)}
P^2.
}
\tag{24}
\]

Since
\[
p=n^{2+o(1)},
\]
this is exactly one genuine first-prime factor
\[
p^{-1+o(1)}.
\]

No Fourier normalization or artificial voltage projector is used.

---

## 6. Why the abstract simultaneous pencil is routed away

Suppose one physical synthesized cell has mass
\[
\mu(\lambda)\gg K_t.
\]
Equation (18) says this is impossible.

More quantitatively, a linear center pencil in one fixed
\((a,b,Z,Q)\)-cell forces the sum of squared covariance-edge weights attached
to the pencil to be of the same order as its center coherence.  Therefore
the pencil raises \(K_t\).

So the abstract model from
\`c02-center-synthesis-pencil-sharpness.md\`
is not a counterexample to (24): in that model the edge \(L^2\) energy is
concentrated, and it belongs to the complementary branch.

This identifies the exact physical input absent from the abstract model.

---

## 7. Relation to the C08 center-state factorization

C08 writes the genuine two-port operator schematically as
\[
K_{\xi,\chi}=X_{\xi,\chi}DY_{\xi,\chi}.
\]

The old near-uniform theorem kept the center index in the analysis space,
so a separate statement was required to pass through \(D\).

Equation (20) performs that center sum **in physical space before any
spectral transform**, while retaining the ordered boundary pair and both
true walk labels \((Z,Q)\).

Therefore the center-replication obstruction itself is removed.

The only remaining placement question is narrower:

> convert the boundary-retained walk-label collision (20) into the
> relative word-label collision used by the C08 Schatten-fourth identity,
> without forgetting the ordered boundary pair too early.

This is now a common-boundary convolution problem, not a center-synthesis
problem.

---

## 8. Updated branch split

### Edge-uniform
\[
K_t
\le
n^\varepsilon D_t^2/n^4.
\]
The **synthesized walk measure itself** already has the required
\(p^{-1+o(1)}\) label delocalization (24).

### Edge-concentrated
\[
K_t
>
n^\varepsilon D_t^2/n^4.
\]
A genuine endpoint-disjoint bad edge has a strictly sublinear row endpoint
and effective edge support \(<n^{4-\varepsilon}\).

Thus center synthesis is no longer a shared obstruction between the two
branches.

---

## 9. Successor

For the edge-uniform branch, prove a boundary-retained Young/Plancherel
inequality taking
\[
\mu_{a,b}(Z,Q)
\]
to the C08 relative labels
\[
(H,\nu)
=
(Z-Z',QQ'^{-1})
\]
while preserving the \(n^{-2}\) collision gain.

The common-boundary restriction means each relative word pairs two walks
with the **same** \((a,b)\); the ordered boundary should therefore stay as a
Hilbert state through this convolution.

For the edge-concentrated branch, continue the dyadic small-row
phase-or-lift route.

No scalar-eighth closure is claimed.
