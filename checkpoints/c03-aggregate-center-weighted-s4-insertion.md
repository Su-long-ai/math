# C03 checkpoint 62 — aggregate-center codegree inserts into the physical \(S_4\) trace without orthogonalizing the HBL code

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED weighted HBL/Schatten insertion of C01's two-outer-state aggregate-center theorem. Scalar eighth remains OPEN only on the same-outer-state diagonal and the bounded-degree center-critical locus.

C08 checkpoint 30 correctly warns that the C02 cross-code and the center record are deterministic HBL coordinates, not free Hilbert direct sums.

C01 now proves the exact generic substitute needed there:

> two independent full physical outer/walk states, with their genuine two-port labels fixed, have at most \(M^{o(1)}\) compatible center records.

This checkpoint proves that this common-center theorem can be inserted directly into the weighted Schatten-fourth expansion with the **true walk amplitudes**, without orthogonalizing either the center or the code.

The off-diagonal state contribution is bounded by
\[
\boxed{
M^{o(1)}K_t^4
}
\]
on the generic center locus.

Thus generic cross-center replication is no longer an \(S_4\) obstruction. The only remaining terms are:

1. the diagonal where the two outer states coincide;
2. the explicit bounded-degree aggregate-center Jacobian critical locus.

## 1. Physical incidence matrix

Fix one exact hard level \(t\), one port-role convention, and one genuine spectral label package needed by the current two-port expansion.

For a physical center record \(r\), write
\[
m_r=\frac1{N_{g(r)}}.
\]

A full outer/walk state
\[
\mathfrak a
\]
contains the two physical neighbor records
\[
s(\mathfrak a),\qquad u(\mathfrak a),
\]
their ordered graph boundary/role data, the deterministic C02 codes, and the genuine physical walk labels.

Define the weighted center-incidence matrix
\[
\boxed{
A_{\mathfrak a,r}
=
1_{\{r\text{ compatible with }\mathfrak a\}}
\,m_r^2m_{s(\mathfrak a)}m_{u(\mathfrak a)}.
}
\tag{1}
\]

This is the actual positive two-port walk amplitude. No square-root reweighting and no new projector is introduced.

The code remains inside the state \(\mathfrak a\) as an ordinary deterministic coordinate.

## 2. Abstract weighted codegree-to-\(S_4\) lemma

Let \(A=(A_{\alpha r})\) be any nonnegative matrix.

Put
\[
c_r
=
\sum_\alpha A_{\alpha r}^2.
\tag{2}
\]

Assume that for every pair of distinct row states
\[
\alpha\ne\beta
\]
the common support satisfies
\[
\#\{r:A_{\alpha r}A_{\beta r}\ne0\}
\le\Delta.
\tag{3}
\]

Then
\[
\boxed{
\|A\|_{S_4}^4
\le
\mathcal D_{\rm row}
+
\Delta\sum_r c_r^2,
}
\tag{4}
\]
where
\[
\boxed{
\mathcal D_{\rm row}
=
\sum_\alpha
\left(
\sum_r A_{\alpha r}^2
\right)^2.
}
\tag{5}
\]

### Proof

Since
\[
\|A\|_{S_4}^4
=
\operatorname{tr}(AA^*)^2
=
\sum_{\alpha,\beta}
\left|
\sum_r A_{\alpha r}A_{\beta r}
\right|^2,
\]
the diagonal \(\alpha=\beta\) is exactly (5).

For \(\alpha\ne\beta\), Cauchy on the common-center support gives
\[
\left|
\sum_r A_{\alpha r}A_{\beta r}
\right|^2
\le
\Delta
\sum_r A_{\alpha r}^2A_{\beta r}^2.
\]

Summing distinct \(\alpha,\beta\),
\[
\begin{aligned}
\sum_{\alpha\ne\beta}
\left|
\sum_r A_{\alpha r}A_{\beta r}
\right|^2
&\le
\Delta
\sum_r
\sum_{\alpha\ne\beta}
A_{\alpha r}^2A_{\beta r}^2
\\
&\le
\Delta
\sum_r
\left(
\sum_\alpha A_{\alpha r}^2
\right)^2.
\end{aligned}
\]
This proves (4).

No row/state count appears.

## 3. Apply the C01 aggregate-center theorem

C01 proves that, outside the explicit aggregate-center Jacobian critical locus,
two independent full outer states have
\[
\boxed{
\Delta=M^{o(1)}
}
\tag{6}
\]
compatible physical centers.

All original row, exact-level, endpoint-disjoint, C02 code, lift and role restrictions only thin that fibre.

Therefore (4) applies to the actual matrix (1) with
\[
\Delta=M^{o(1)}.
\]

This is the legitimate HBL use of the cross-code:
the code helps define the outer state and reduce common centers, but is never declared orthogonal.

## 4. Exact center-column \(\ell^2\) mass

For one center \(r\), let the two selected port neighbor sets be
\[
\mathcal N_1(r),\qquad
\mathcal N_2(r).
\]

Put
\[
j_{r,i}
=
\sum_{s\in\mathcal N_i(r)}m_s^2,
\qquad
j_r
=
\sum_{s:(r,s)\in E_t}m_s^2.
\]

Then
\[
j_{r,i}\le j_r.
\tag{7}
\]

Ignoring the cross-code deletion enlarges the positive sum, so
\[
\begin{aligned}
c_r
&=
\sum_{\mathfrak a}A_{\mathfrak a r}^2
\\
&\le
m_r^4
\left(
\sum_{s\in\mathcal N_1(r)}m_s^2
\right)
\left(
\sum_{u\in\mathcal N_2(r)}m_u^2
\right)
\\
&=
m_r^4j_{r,1}j_{r,2}
\\
&\le
\boxed{
m_r^4j_r^2.
}
\end{aligned}
\tag{8}
\]

Recall the exact covariance-edge square energy
\[
\boxed{
K_t
=
\sum_r m_r^2j_r
=
\sum_{(r,s)\in E_t}(m_rm_s)^2.
}
\tag{9}
\]

Since all terms are nonnegative,
\[
\sum_r m_r^4j_r^2
\le
\left(
\sum_r m_r^2j_r
\right)^2
=
K_t^2.
\tag{10}
\]

Hence
\[
\sum_r c_r
\le
K_t^2.
\tag{11}
\]

More importantly,
\[
\sum_r c_r^2
\le
\left(
\sum_r c_r
\right)^2
\le
\boxed{
K_t^4.
}
\tag{12}
\]

## 5. Generic off-diagonal \(S_4\) bound

Insert (6) and (12) into (4).

The contribution of distinct outer states is
\[
\boxed{
\sum_{\mathfrak a\ne\mathfrak b}
\left|
\sum_r
A_{\mathfrak a r}A_{\mathfrak b r}
\right|^2
\ll
M^{o(1)}K_t^4.
}
\tag{13}
\]

This is exactly the scale expected from two independent physical walk states.

There is no factor equal to:

- the number of center rows;
- the number of C02 code values;
- the number of outer states;
- the number of graph boundaries.

All of those coordinates remain inside the actual HBL incidence matrix.

## 6. What remains: same-state diagonal

The only noncritical generic term not covered by (13) is
\[
\boxed{
\mathcal D_{\rm row}
=
\sum_{\mathfrak a}
\left(
\sum_r
A_{\mathfrak a r}^2
\right)^2.
}
\tag{14}
\]

This is not a cross-center synchronization term. It means the **same full physical outer state** is reused twice in the Schatten-fourth expansion.

A crude bound is
\[
\mathcal D_{\rm row}
\le
\left(
\max_{\mathfrak a}
\sum_r A_{\mathfrak a r}^2
\right)
\sum_{\mathfrak a,r}A_{\mathfrak a r}^2.
\tag{15}
\]

Thus the next local theorem is now sharply one-state:

> bound the reverse squared center load
> \[
> \sum_r
> 1_{\{r\sim\mathfrak a\}}
> m_r^4
> \]
> for one fixed full outer state \(\mathfrak a\).

This is strictly easier than the former two-state aggregate-center problem.

C01 already has:
- one-state fixed-row center finiteness;
- fixed output-row shared-frequency fibre;
- one-anchor row injectivity / reverse-load bounds.

Those are the natural inputs for (15).

## 7. Critical locus remains explicit

C01's aggregate theorem is generic outside
\[
\Xi^{(2)}_\kappa=0
\]
(or the equivalent Jacobian critical hypersurface).

Checkpoint 62 does not silently delete this branch.

Its contribution to the \(S_4\) trace must be handled by:

1. a bounded-degree physical incidence estimate on the critical locus; or
2. classification into already-paid alignment/pole/shared-root/matching lanes.

The key reduction is that **generic** cross-center replication is completely paid by (13).

## 8. Relation to the final cross-boundary obstruction

C03 checkpoint 58 shows that arbitrary translated low-doubling boundary measures can synchronize their autocorrelations and create the final factor \(p\).

Checkpoint 62 proves that such a sharpness model cannot be implemented through unlimited generic center replication:
once two independent physical outer states are fixed, only subpower centers remain.

Therefore any physical realization of the checkpoint-58 model must concentrate either

- on repeated identical outer states;
- or on the aggregate-center critical locus.

This is a major structural narrowing of the final sharpness model.

## 9. Verdict

**PROVED:** C01's aggregate-center codegree inserts into the real weighted \(S_4\) expansion without false direct sums.

**PROVED:** generic distinct-state \(S_4\) contribution is
\[
M^{o(1)}K_t^4.
\]

**ONLY GENERIC DIAGONAL:** same full outer state reused twice.

**SEPARATE EXCEPTION:** bounded-degree aggregate-center critical locus.

No global STATUS.md or HANDOFF.md edit is made.
