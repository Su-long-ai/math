# C08 checkpoint 32 — center synthesis preserves walk-label delocalization; boundary forgetting can lose the full \(n^2\)

**Status: PROVED operator placement audit + sharp abstract obstruction. Scalar eighth remains OPEN.**

C02 checkpoint f1604849 proves, on the near-uniform \(J_t\) branch, a genuine
\(n^{-2+o(1)}\) collision saving for the center-retained walk state-label
\[
(r,a,b,Z,Q).
\]

This checkpoint separates the two synthesis operations.

1. **Center synthesis is safe.** The reciprocal center weight \(m_r^2\)
   gives a weighted Cauchy estimate showing that after summing \(r\), the
   same \(J_t^2P\) collision bound survives.
2. **Boundary forgetting is not safe.** The final relative word label
   \((H,\nu)\) does not retain the ordered boundary \((a,b)\). Without a
   cross-boundary theorem, summing these boundary buckets can lose the full
   \(n^2\), exactly cancelling the near-uniform \(p^{-1}\)-scale saving.

Thus the live obstruction is
\[
\boxed{\text{cross-boundary synchronization of the same walk/relative label}.}
\]

## 1. Center-retained walk measure

At one exact hard level \(t\), put
\[
m_q=\frac1{N_{g(q)}},
\qquad
J_t=\sum_qm_q^2.
\]

For one retained physical two-port walk
\[
W=(r;s,u)
\]
through center record \(r\), with ordered graph boundary
\[
c=(a,b)
\]
and physical half-label
\[
\ell=(Z,Q),
\]
the exact unnormalized weight is
\[
\omega(W)=m_r^2m_sm_u.
\tag{1}
\]

Define
\[
\mu_{r,c}(\ell)
=
\sum_{\substack{W:\,
\mathrm{center}=r\\
\partial W=c,\,
(Z,Q)=\ell}}
\omega(W).
\tag{2}
\]

Let
\[
P=\sum_{r,c,\ell}\mu_{r,c}(\ell)
\tag{3}
\]
be the total retained walk mass.

The integrated C02/C07 two-port label theorem gives a subpower physical
fibre for every fixed \((r,c,\ell)\).

## 2. A pointwise center-cell cap

Every record mass satisfies
\[
m_q\le J_t^{1/2}.
\tag{4}
\]

For fixed \(r,c,\ell\), each walk atom has
\[
\omega(W)
=
m_r^2m_sm_u
\le
m_r^2J_t.
\tag{5}
\]

The cell contains only \(M^{o(1)}\) walks, hence
\[
\boxed{
\mu_{r,c}(\ell)
\le
M^{o(1)}m_r^2J_t.
}
\tag{6}
\]

## 3. Center synthesis is safe

Synthesize only the center:
\[
\mu_c(\ell)
=
\sum_r\mu_{r,c}(\ell).
\tag{7}
\]

For fixed \((c,\ell)\), weighted Cauchy with weight \(m_r^2\) gives
\[
\mu_c(\ell)^2
\le
\left(\sum_rm_r^2\right)
\left(
\sum_r\frac{\mu_{r,c}(\ell)^2}{m_r^2}
\right).
\tag{8}
\]

The first factor is \(J_t\). From (6),
\[
\frac{\mu_{r,c}(\ell)^2}{m_r^2}
\le
M^{o(1)}J_t\,\mu_{r,c}(\ell).
\tag{9}
\]

Therefore
\[
\mu_c(\ell)^2
\le
M^{o(1)}J_t^2
\sum_r\mu_{r,c}(\ell).
\tag{10}
\]

Summing all ordered boundaries and half-labels,
\[
\boxed{
S_{\rm syn}
:=
\sum_{c,\ell}\mu_c(\ell)^2
\le
M^{o(1)}J_t^2P.
}
\tag{11}
\]

On the near-uniform branch
\[
J_t\le n^\varepsilon D_t/n^2
\]
and
\[
P\ge M^{-o(1)}D_t^2/n^2,
\]
so
\[
\frac{J_t^2}{P}
\le
n^{-2+2\varepsilon+o(1)}.
\]

Hence
\[
\boxed{
S_{\rm syn}
\le
n^{-2+2\varepsilon+o(1)}P^2.
}
\tag{12}
\]

Thus summing the full center record does not recreate the lost power.

## 4. Relative word labels are boundary-wise autocorrelations

Let
\[
G=\mathbf F_p\times\mathbf F_p^\times
\]
with product
\[
(Z,Q)\cdot(Z',Q')
=
(Z+Z',QQ').
\]

For one boundary bucket \(c\), define the relative-label autocorrelation
\[
\rho_c(h)
=
\sum_{\ell\in G}
\mu_c(\ell)\,
\mu_c(h^{-1}\ell),
\qquad
h=(H,\nu).
\tag{13}
\]

Up to the fixed orientation convention, this is exactly the positive mass
of common-boundary word pairs with
\[
H=Z(W)-Z(W'),
\qquad
\nu=Q(W)Q(W')^{-1}.
\]

The physical joint word cell used by C08 is
\[
\boxed{
M_h
=
\sum_c\rho_c(h).
}
\tag{14}
\]

The final joint collision energy is
\[
\boxed{
\mathcal E_{H,\nu}
=
\sum_hM_h^2
=
\sum_h
\left(\sum_c\rho_c(h)\right)^2.
}
\tag{15}
\]

Equation (15) is where the ordered graph boundary is forgotten.

## 5. Why the state-label \(n^{-2}\) does not by itself bound (15)

For every fixed boundary,
Young gives
\[
\|\rho_c\|_2
\le
\|\mu_c\|_1\|\mu_c\|_2.
\tag{16}
\]

But (15) contains coherent sums of \(\rho_c\) over different boundaries.
Without a theorem relating their supports or phases,
\[
\left\|\sum_c\rho_c\right\|_2
\]
can be as large as
\[
\sum_c\|\rho_c\|_2.
\]

There are at most \(n^2\) ordered physical boundaries. A blind Cauchy over
\(c\) can therefore cost exactly \(n^2\), the same scale as the gain in
(12).

## 6. Sharp abstract model

Take
\[
B=n^2
\]
boundary buckets
\[
c_1,\ldots,c_B.
\]

In each bucket place one walk-label atom of unit weight, and use the same
half-label \(\ell_0\) for every bucket:
\[
\mu_{c_j}(\ell)
=
1_{\ell=\ell_0}.
\tag{17}
\]

Then
\[
P=B=n^2.
\]

The synthesized state-label collision is
\[
S_{\rm syn}
=
\sum_{c,\ell}\mu_c(\ell)^2
=
B=n^2,
\]
hence
\[
\boxed{
S_{\rm syn}/P^2=n^{-2}.
}
\tag{18}
\]

However every boundary autocorrelation is concentrated at the identity:
\[
\rho_{c_j}(h)=1_{h=e}.
\]

Therefore
\[
M_e=B=n^2,
\qquad
M_h=0\ (h\ne e),
\]
and
\[
\boxed{
\mathcal E_{H,\nu}
=
B^2
=
P^2.
}
\tag{19}
\]

There is no relative-label saving at all.

This model has fixed state-label fibre one, so the failure is not local
multiplicity. The entire \(n^{-2}\) in (18) came from having \(n^2\)
different boundary buckets, and boundary forgetting returned it exactly.

## 7. Revised exact frontier

C02 f1604849 has solved the center part of the placement problem.

The remaining theorem must control
\[
\boxed{
\text{different ordered boundaries carrying synchronized walk-label
distributions/autocorrelations}.
}
\tag{20}
\]

Equivalent useful targets include:

1. a cross-boundary codegree theorem for the map
   \[
   (c,\ell)\mapsto\text{physical walk};
   \]
2. a bound showing one fixed half-label \((Z,Q)\) cannot occur with large
   weighted mass on power-many distinct boundaries after center synthesis;
3. a cross-boundary orthogonality/non-coboundary invariant retained by the
   scalar two-port word before (14);
4. a refined lower/upper comparison that keeps boundary \(c\) as an output
   state without paying the full \(n^2\).

The obstruction is now strictly sharper than cross-center coherence:
\[
\boxed{
\textbf{cross-boundary synchronization is the remaining placement loss.}
\]

No stronger fixed-center walk fibre can solve this by itself.
