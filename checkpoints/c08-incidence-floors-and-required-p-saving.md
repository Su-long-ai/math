# C08 checkpoint 25 — incidence floors force an irreducible \(n^{-2}\) operator saving

**Status: PROVED quantitative no-go / route reduction. Scalar eighth remains OPEN.**

Checkpoint 24 shows that the current generic joint-collision comparison is
\[
\frac{D_t^8}{n^{16}}
\quad\text{versus}\quad
B_t^2J_t^6.
\tag{1}
\]

One possible reaction is to try to select an even better hard level with much
smaller \(B_t\) and \(J_t\).

This cannot by itself close the comparison.

There are elementary incidence floors
\[
\boxed{B_t\gg M^{-o(1)}D_t/n}
\tag{2}
\]
and
\[
\boxed{J_t\gg M^{-o(1)}D_t/n^2.}
\tag{3}
\]

Consequently the expression \(B_t^2J_t^6\), even at its smallest scale
compatible with the same endpoint mass \(D_t\), is
\[
\boxed{
B_t^2J_t^6
\gtrsim
M^{-o(1)}
\frac{D_t^8}{n^{14}}.
}
\tag{4}
\]

The collision lower is \(D_t^8/n^{16}\). Therefore any proof that keeps the
generic upper in the form \(B_t^2J_t^6\) requires at least one additional
factor
\[
\boxed{n^{-2+o(1)}\asymp p^{-1}}
\tag{5}
\]
from an operator/spectral mechanism. No stronger localization in \(B_t,J_t\)
alone can remove this final gap.

---

## 1. Shared-root incidence floor for \(B_t\)

Give each fixed-\(t\) record \(R\) weight
\[
m_R=\frac1{N_{g(R)}}.
\]
Put
\[
A_t=\sum_Rm_R.
\]

For each physical root \(x\),
\[
A_x(t)=\sum_{R:x\in V(R)}m_R,
\qquad
B_t=\sum_xA_x(t)^2.
\]

Every retained four-distinct record contributes to exactly four endpoint
buckets, so
\[
\sum_xA_x(t)=4A_t
\tag{6}
\]
up to the fixed role convention.

There are at most \(n\) physical roots. Cauchy gives
\[
B_t
\ge
\frac{(4A_t)^2}{n}
\gg
\frac{A_t^2}{n}.
\tag{7}
\]

Since the endpoint-disjoint covariance mass satisfies
\[
D_t\le A_t^2,
\tag{8}
\]
we obtain
\[
\boxed{
B_t\gg D_t/n.
}
\tag{9}
\]

Thus \(D_t/n\) is the absolute uniform-root scale. A hard-level theorem
cannot force \(B_t\) below it.

---

## 2. Record-space incidence floor for \(J_t\)

Let
\[
R_t=\#\{\text{retained fixed-}t\text{ records}\}.
\]

For each row \(g\), the existing fixed-translation partner theorem gives
\[
C_g(t)\le M^{o(1)}N_g.
\]
Since
\[
\sum_gN_g=n^2,
\]
we have
\[
R_t=\sum_gC_g(t)\le M^{o(1)}n^2.
\tag{10}
\]

Now
\[
J_t=\sum_Rm_R^2.
\]
Cauchy on the record set gives
\[
A_t^2
=
\left(\sum_Rm_R\right)^2
\le
R_tJ_t
\le
M^{o(1)}n^2J_t.
\tag{11}
\]

Hence
\[
J_t\ge M^{-o(1)}\frac{A_t^2}{n^2}
\ge
M^{-o(1)}\frac{D_t}{n^2}.
\tag{12}
\]

This proves (3).

So \(D_t/n^2\) is the absolute uniform-record scale for \(J_t\).

---

## 3. Best possible \(B,J\)-only substitution still misses \(n^2\)

Insert the floors (9), (12) into the shape of the current generic upper:
\[
B_t^2J_t^6.
\]

At the optimally spread scale
\[
B_t\asymp D_t/n,
\qquad
J_t\asymp D_t/n^2,
\]
one gets
\[
B_t^2J_t^6
\asymp
\frac{D_t^2}{n^2}
\frac{D_t^6}{n^{12}}
=
\boxed{\frac{D_t^8}{n^{14}}.}
\tag{13}
\]

Checkpoint 24's collision lower is
\[
\boxed{\frac{D_t^8}{n^{16}}.}
\tag{14}
\]

Therefore even perfect root and record equidistribution leaves the upper
larger than the lower by \(n^{2+o(1)}\).

This is not a defect of the current hard-level selection. It is intrinsic to
the \(B_t^2J_t^6\) operator form.

---

## 4. The missing scale matches one genuine voltage Fourier saving

At the first-prime scale
\[
p=n^{2+o(1)}.
\]
Thus the irreducible factor in (5) is exactly
\[
p^{-1}.
\]

This matches the scale of the already-proved row-global
shared-character/true-voltage transforms when the voltage Fourier coordinate
is inserted as a genuine physical projector **before** absolute values.

It does not mean that one may append another \(p^{-1}\) to the positive
joint-cell count. C08's projector-normalization audit still applies.

The conclusion is only structural:

> a successful route based on the current \(B,J\) collision architecture
> must extract one real \(p^{-1}\)-scale operator saving somewhere inside
> the analysis/synthesis map, in addition to driving \(B,J\) toward their
> uniform incidence scales.

---

## 5. Hard-level localization itself is already budget-optimal at this level

The global budgets currently used are
\[
\sum_tA_t\le n^2,
\qquad
\sum_tB_t\ll M^{o(1)}n^3,
\qquad
\sum_tJ_t\ll M^{o(1)}n^2.
\tag{15}
\]

To compare them against the scalar failure
\[
\sum_tD_t\ge n^{3+\delta-o(1)},
\]
the common-denominator localization uses
\[
nA_t+B_t+nJ_t,
\]
whose global sum is \(M^{o(1)}n^3\).

It gives simultaneously
\[
D_t\gtrsim n^{1+\delta}A_t,
\qquad
D_t\gtrsim n^\delta B_t,
\qquad
D_t\gtrsim n^{1+\delta}J_t.
\tag{16}
\]

Without a new smaller global budget, multiplying \(A_t\) or \(J_t\) by a
larger power of \(n\) would make the denominator's total exceed \(n^3\).
Thus a purely formal reweighting of the same budgets cannot improve (16).

Any stronger \(B,J\) inverse must use new arithmetic/structural information,
not another pigeonhole.

---

## 6. Updated strategic split

The current quantitative route should be organized as follows.

### Concentrated branch

If
\[
B_t\gg D_t/n
\quad\text{or}\quad
J_t\gg D_t/n^2
\]
by a fixed power, exploit the corresponding concentration:

- large \(B_t\): physical-root/shared-boundary concentration;
- large \(J_t\): small-row / record-weight concentration.

These are structural branches, not desirable inputs to the generic collision
upper.

### Near-uniform branch

If
\[
B_t\lesssim M^{o(1)}D_t/n,
\qquad
J_t\lesssim M^{o(1)}D_t/n^2,
\]
then the generic collision upper is already at
\[
D_t^8/n^{14+o(1)}.
\]

Exactly one further \(p^{-1}=n^{-2+o(1)}\) operator saving would match the
collision lower scale \(D_t^8/n^{16}\).

So the highest-value successor is a **concentration dichotomy plus genuine
voltage-Fourier operator saving**, not further local fibre reduction.
