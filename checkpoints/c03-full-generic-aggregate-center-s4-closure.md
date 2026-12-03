# C03 checkpoint 63 — the entire generic aggregate-center \(S_4\) trace is \(M^{o(1)}K_t^4\)

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED full generic weighted \(S_4\) closure after C01 aggregate-center codegree. Scalar eighth remains OPEN only on the explicit aggregate-center Jacobian critical locus.

Checkpoint 62 inserts C01's theorem

\[
\text{two distinct full outer states}
\Longrightarrow
M^{o(1)}
\text{ common centers}
\]

into the actual weighted center-incidence matrix and proves that the
**off-diagonal state** part of the Schatten-fourth trace is
\[
M^{o(1)}K_t^4.
\]

It left the same-state diagonal
\[
\mathcal D_{\rm row}
=
\sum_{\mathfrak a}
\left(\sum_r A_{\mathfrak a r}^2\right)^2
\]
as a separate term.

That term is automatically at the same target scale by positivity and the
already-computed total incidence \(L^2\) mass.

Therefore, outside C01's explicit Jacobian critical locus,
\[
\boxed{
\|A\|_{S_4}^4
\ll
M^{o(1)}K_t^4.
}
\tag{1}
\]

No further generic center/boundary/outer-state coherence remains.

## 1. Recall the physical incidence matrix

For one full physical outer/walk state \(\mathfrak a\) and center record \(r\),
checkpoint 62 uses
\[
A_{\mathfrak a,r}
=
1_{\{r\sim\mathfrak a\}}
\,m_r^2m_{s(\mathfrak a)}m_{u(\mathfrak a)},
\tag{2}
\]
where
\[
m_q=\frac1{N_{g(q)}}.
\]

For one center,
\[
c_r
=
\sum_{\mathfrak a}A_{\mathfrak a,r}^2
\le
m_r^4j_r^2,
\tag{3}
\]
with
\[
j_r
=
\sum_{s:(r,s)\in E_t}m_s^2.
\]

The covariance-edge square energy is
\[
K_t
=
\sum_r m_r^2j_r.
\tag{4}
\]

Checkpoint 62 already proves
\[
\boxed{
\sum_r c_r\le K_t^2.
}
\tag{5}
\]

## 2. Same-state diagonal is just the square of the total incidence \(L^2\) mass

Put
\[
R_{\mathfrak a}
=
\sum_r A_{\mathfrak a,r}^2.
\]

Then
\[
\mathcal D_{\rm row}
=
\sum_{\mathfrak a}R_{\mathfrak a}^2.
\]

Since all \(R_{\mathfrak a}\ge0\),
\[
\sum_{\mathfrak a}R_{\mathfrak a}^2
\le
\left(
\sum_{\mathfrak a}R_{\mathfrak a}
\right)^2.
\tag{6}
\]

But
\[
\sum_{\mathfrak a}R_{\mathfrak a}
=
\sum_{\mathfrak a,r}A_{\mathfrak a,r}^2
=
\sum_r c_r.
\]

Using (5),
\[
\boxed{
\mathcal D_{\rm row}
\le
\left(\sum_r c_r\right)^2
\le
K_t^4.
}
\tag{7}
\]

Thus reusing the same full outer state twice is already a first-moment
diagonal and needs no new reverse-load theorem.

## 3. Distinct-state contribution

C01's aggregate-center theorem gives, on the generic locus,
\[
\Delta=M^{o(1)}
\]
common centers for every pair
\[
\mathfrak a\ne\mathfrak b.
\]

Checkpoint 62's weighted codegree lemma then gives
\[
\boxed{
\sum_{\mathfrak a\ne\mathfrak b}
\left|
\sum_r
A_{\mathfrak a,r}A_{\mathfrak b,r}
\right|^2
\ll
M^{o(1)}K_t^4.
}
\tag{8}
\]

## 4. Full generic Schatten-fourth bound

Add (7) and (8):
\[
\boxed{
\|A\|_{S_4}^4
=
\sum_{\mathfrak a,\mathfrak b}
\left|
\sum_r
A_{\mathfrak a,r}A_{\mathfrak b,r}
\right|^2
\ll
M^{o(1)}K_t^4.
}
\tag{9}
\]

This bound is fully weighted and keeps:

- the original reciprocal row populations;
- the full center record;
- both physical outer records;
- the deterministic C02 codes;
- the genuine voltage/quotient labels;
- endpoint-disjointness and exact level.

No deterministic coordinate is converted into a false Hilbert direct sum.

## 5. Interpretation in the second-frequency problem

C01's one-port second-frequency target is precisely an \(S_4\)-type
cross-center moment. The known first-moment target is \(J_t^4\), and the
desired second-moment scale is \(J_t^8\).

Checkpoint 63 shows that once the second-frequency expansion has produced
two **independent** full physical outer states, generic center synthesis
costs only
\[
M^{o(1)}
\]
over the intrinsic edge-square scale.

Thus the one-frequency abstract extremizer from C01 cannot be realized on
the generic physical center variety merely by synchronizing many centers.

Any physical power-size second-frequency spike must concentrate on the
aggregate-center critical geometry.

## 6. The only remaining center branch

C01's aggregate-center map
\[
(X,j_1,j_2)
\mapsto
(Z_1,Q_1,Z_2,Q_2)
\]
has a three-by-three Jacobian minor
\[
\Xi^{(2)}_\kappa.
\]

Every positive-dimensional two-state center fibre lies in
\[
\boxed{
\Xi^{(2)}_\kappa=0.
}
\tag{10}
\]

Checkpoint 63 proves that the complement of (10) is fully \(S_4\)-safe.

Therefore a fixed-power excess forces a fixed-power fraction of the relevant
weighted \(S_4\) mass onto the bounded-degree critical hypersurface (10).

This is now an exact inverse statement, not merely a possible exceptional
menu.

## 7. Correct successor

Do not seek another generic center-fibre or another generic boundary
codegree theorem.

The only live center problem is:

> classify / bound the physical fixed-\(t\) mass on
> \[
> \Xi^{(2)}_\kappa=0.
> \]

A sufficient theorem is either:

1. every rooted physical slice of (10) is covered by \(M^{o(1)}\)
   endpoint-disjoint matchings / bounded-degree path colours; or
2. every positive-dimensional contracted component of (10) lies in an
   already-paid alignment, pole-cancelled, shared-root, equal-port, or
   homogeneous-resonance family.

The C06 anchored B03 hypersurface-avoidance theorem and the new C08
alternating path-germ colours are natural tools, but a quantitative weighted
insertion is still required.

## 8. Verdict

**GENERIC AGGREGATE-CENTER \(S_4\): CLOSED.**

\[
\boxed{
\|A\|_{S_4}^4
\ll
M^{o(1)}K_t^4
}
\]
off the explicit critical hypersurface.

**ONLY LIVE CENTER OBSTRUCTION:**
\[
\Xi^{(2)}_\kappa=0.
\]

No global STATUS.md or HANDOFF.md edit is made.
