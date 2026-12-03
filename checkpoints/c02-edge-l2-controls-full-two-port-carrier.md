# C02 checkpoint — the full positive two-port carrier is controlled by covariance edge L2

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED edge-energy closure of all ambient \(B_t,J_t\) concentration. Scalar eighth remains OPEN only at the uniform-edge \(p^{-1}\) gap / edge-concentrated small-row branch.

Continue from
\`checkpoints/c02-covariance-edge-l2-tightening.md\`.

Let \(E_t\) be the live ordered endpoint-disjoint covariance graph at the
selected exact nonzero level, with record weights
\[
m_q=\frac1{N_{g(q)}}.
\]
Recall
\[
D_t=\sum_{(q,r)\in E_t}m_qm_r
\]
and
\[
\boxed{
K_t=\sum_{(q,r)\in E_t}m_q^2m_r^2.
}
\tag{1}
\]

The preceding checkpoint proves that one fixed physical joint word cell has
mass
\[
M_{H,\nu}\ll M^{o(1)}K_t^2.
\tag{2}
\]

The remaining positive factor in the old collision upper was
\[
\Theta_{\rm all}\ll B_t^{*\,2}J_t^{*\,2}.
\]
This checkpoint replaces it by
\[
\boxed{
\Theta_{\rm all}
\ll
M^{o(1)}n^2K_t^2.
}
\tag{3}
\]

Consequently
\[
\boxed{
\mathcal E_{H,\nu}^{\rm live}
\ll
M^{o(1)}n^2K_t^4.
}
\tag{4}
\]

Thus \(B_t^*\) and \(J_t^*\) disappear completely from the live positive
joint-collision upper.  The only remaining concentration statistic is the
\(L^2\) energy of the **actual bad covariance edges**.

---

## 1. Boundary bucket square mass for one center

Fix an active center record \(q\).

For one retained C02 port, let
\[
L_q(a)
=
\sum_{\substack{r:(q,r)\in E_t\\
\text{selected graph boundary}=a}}
m_r.
\tag{5}
\]

Every record counted in \(L_q(a)\)

- lies on the same exact nonzero level \(t\);
- contains the fixed physical boundary root \(a\) in one prescribed role;
- is a genuine endpoint-disjoint neighbor of \(q\).

For fixed \(a\), fixed role and exact \(t\), choose one other root in the
same-sign pair.  There are at most \(n\) choices; the opposite pair then has
one prescribed exact binary cubic score and hence only \(M^{o(1)}\)
completions.

Therefore one boundary bucket contains at most
\[
M^{o(1)}n
\tag{6}
\]
physical neighbor records.

Cauchy inside the bucket gives
\[
L_q(a)^2
\le
M^{o(1)}n
\sum_{\substack{r:(q,r)\in E_t\\
\partial_q(r)=a}}
m_r^2.
\tag{7}
\]

Sum over the boundary root \(a\).  One neighbor record can enter only a
bounded number of physical port roles, so
\[
\boxed{
\sum_aL_q(a)^2
\ll
M^{o(1)}n\,j_q,
}
\tag{8}
\]
where
\[
j_q
=
\sum_{r:(q,r)\in E_t}m_r^2.
\tag{9}
\]

The identical bound holds for the second port boundary distribution
\[
R_q(b).
\tag{10}
\]

No global root load \(B_t\) is used.

---

## 2. One-center two-port boundary matrix

For one center \(q\), before the cross-code sign is inserted, the positive
two-port boundary matrix is bounded by
\[
W_q(a,b)
=
m_q^2L_q(a)R_q(b).
\tag{11}
\]

Its Hilbert--Schmidt norm factorizes:
\[
\begin{aligned}
\|W_q\|_{HS}^2
&=
m_q^4
\left(\sum_aL_q(a)^2\right)
\left(\sum_bR_q(b)^2\right)\\
&\ll
M^{o(1)}
n^2m_q^4j_q^2.
\end{aligned}
\]
Hence
\[
\boxed{
\|W_q\|_{HS}
\ll
M^{o(1)}n\,m_q^2j_q.
}
\tag{12}
\]

A deterministic port split, cross-code sign, exact lift, A02/B03 code or
endpoint deletion only restricts entries or inserts unit/bounded
coefficients.  It cannot increase the positive majorant (12).

---

## 3. Center synthesis costs no ambient \(J_t\)

Let
\[
W=\sum_q \varepsilon_qW_q
\]
denote any signed/cross-code center synthesis, with
\[
|\varepsilon_q|\le1
\]
or with a bounded finite Hilbert decoration.

By the triangle inequality in boundary Hilbert space,
\[
\|W\|_{HS}
\le
\sum_q\|W_q\|_{HS}.
\]
Using (12),
\[
\|W\|_{HS}
\ll
M^{o(1)}n
\sum_qm_q^2j_q.
\]
But
\[
\sum_qm_q^2j_q
=
K_t
\]
by the previous edge-energy checkpoint. Therefore
\[
\boxed{
\|W\|_{HS}^2
\ll
M^{o(1)}n^2K_t^2.
}
\tag{13}
\]

The left side is exactly the positive common-boundary two-port word mass
\(\Theta_{\rm all}\), up to the already-fixed bounded role/orientation
multiplicity.

This proves (3).

---

## 4. Joint collision depends only on \(K_t\)

The completed live voltage/phase pair-state theorem and the preceding
edge-energy checkpoint give
\[
\max_{H,\nu}M_{H,\nu}
\ll
M^{o(1)}K_t^2.
\tag{14}
\]

Also
\[
\sum_{H,\nu}M_{H,\nu}
=
\Theta_{\rm all}
\ll
M^{o(1)}n^2K_t^2.
\tag{15}
\]

Thus
\[
\begin{aligned}
\mathcal E_{H,\nu}^{\rm live}
&=
\sum_{H,\nu}M_{H,\nu}^2\\
&\le
\left(\max_{H,\nu}M_{H,\nu}\right)
\sum_{H,\nu}M_{H,\nu}\\
&\ll
M^{o(1)}
n^2K_t^4.
\end{aligned}
\]
Hence
\[
\boxed{
\mathcal E_{H,\nu}^{\rm live}
\ll
M^{o(1)}n^2K_t^4.
}
\tag{16}
\]

This is stronger than both previous ambient-load forms whenever their large
\(B_t\) or \(J_t\) mass is not genuinely carried by bad edges.

---

## 5. The incidence floor reproduces the exact \(n^2\) residual

Cauchy over live covariance edges gives
\[
K_t
\ge
M^{-o(1)}\frac{D_t^2}{n^4}.
\tag{17}
\]

At this fully uniform edge scale,
\[
n^2K_t^4
=
M^{o(1)}
n^2
\frac{D_t^8}{n^{16}}
=
\boxed{
M^{o(1)}
\frac{D_t^8}{n^{14}}.
}
\tag{18}
\]

C08's genuine positive joint-collision lower is
\[
\boxed{
\mathcal E_{H,\nu}
\gg
M^{-o(1)}
\frac{D_t^8}{n^{16}}.
}
\tag{19}
\]

Therefore the sole residual is again exactly one factor
\[
n^{2+o(1)}
\asymp p.
\]

Crucially, this conclusion no longer involves separate hypotheses about
\(B_t\) or \(J_t\).

---

## 6. Intrinsic branch split

The hard level now has a two-way split stated entirely on the bad covariance
edge measure.

### Edge-uniform branch
For small fixed \(\varepsilon>0\),
\[
\boxed{
K_t
\le
n^\varepsilon\frac{D_t^2}{n^4}.
}
\tag{20}
\]

Then
\[
\mathcal E_{H,\nu}^{\rm live}
\ll
n^{2+4\varepsilon+o(1)}
\frac{D_t^8}{n^{16}}.
\tag{21}
\]

Exactly one genuine first-prime-scale saving remains necessary.

No root-load or record-load concentration survives as an independent
explanation.

### Edge-concentrated branch
\[
\boxed{
K_t
>
n^\varepsilon\frac{D_t^2}{n^4}.
}
\tag{22}
\]

Then the previous checkpoint gives a genuine bad edge with one endpoint row
\[
N_g
\le
n^{1-\delta-\varepsilon/2+o(1)},
\tag{23}
\]
and effective bad-edge support
\[
D_t^2/K_t<n^{4-\varepsilon}.
\]

This is the only positive concentration branch left.

---

## 7. Why this matters for the near-uniform walk theorem

The recent center-retained walk-label delocalization was stated under a
near-uniform \(J_t\) condition.

Equation (16) shows that this is stronger than necessary for the positive
collision ledger.  A large ambient \(J_t\) causes no loss unless it also
raises \(K_t\).

So the correct future near-uniform hypothesis is (20), not a separate
\(B_t/J_t\) pair.

The desired \(p^{-1}\) theorem should act directly on the covariance-edge
measure and preserve
\[
K_t,
\]
because that is the exact Hilbert quantity surviving both pair-state Schur
and common-boundary center synthesis.

---

## 8. Successor

There are now only two high-value tasks.

1. **Edge-uniform:** replace the factor \(n^2\) in (16) by \(n^{o(1)}\)
   using one genuine physical voltage/character/monodromy coordinate before
   the boundary-bucket Cauchy step.  This is exactly the missing
   \(p^{-1}\).

2. **Edge-concentrated:** dyadically localize \(K_t\) to actual row sizes
   \((G,H)\).  C01 already pays \(GH\ge n^{1+o(1)}\), so any surviving
   concentration must live in the real small-row box \(GH<n^{1+o(1)}\).
   Apply B01/C02 phase-or-lift structure there.

No further ambient \(B_t,J_t\) localization is needed.

No scalar-eighth closure is claimed.
