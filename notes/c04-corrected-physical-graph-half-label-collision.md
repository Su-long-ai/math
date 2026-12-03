# C04 checkpoint 48 — correction: the native signed two-port half-label uses graph-voltage difference and phase PRODUCT

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED correction/supersession of checkpoint 46's multiplicative orientation, with the same collision bound now attached to the actual scalar phase. Scalar eighth remains OPEN at global concentrated synthesis.

Checkpoint 46 proved a bounded-degree matching-cover collision theorem on the
actual retained two-port walk graph, but wrote the multiplicative relative
label as a quotient
\[
\nu_R/\nu_L.
\]

That is **not** the physical scalar sign convention.

C06's exact sign audit and C04 checkpoint 28 show that the two switching
factors use the **same** physical character with the same exponent. After
reorienting the negative crossed leg, reversal only contributes a fixed
row-diagonal gauge; it does not invert the quotient phase.

Checkpoint 47 also proves that the literal graph voltage reverses sign
exactly.

Therefore the genuine native two-port half-label is

\[
\boxed{
\ell_{\rm phys}(W)
=
\left(
H_{\rm gr}(W),
Q_{\rm phys}(W)
\right)
=
\left(
W_L-W_R,
\theta_L\theta_R
\right),
}
\tag{1}
\]

up to the fixed row gauge multiplying \(Q_{\rm phys}\).

The checkpoint-46 **bound survives unchanged** with this corrected label,
because fixing one endpoint edge and (1) still fixes the other edge's full
single-port graph label.

This note supersedes only the quotient typing in checkpoint 46, not its
matching-cover argument or its weighted conclusion.

---

## 1. Actual signed record phase

For exact-\(t\) records
\[
q=(c,c')\in\mathcal E_g(t),
\qquad
r=(d,d')\in\mathcal E_h(t),
\]
the crossed transitions are
\[
R_+=(c,d),
\qquad
R_-=(d',c').
\]

Reorient the second physical edge as
\[
(c',d').
\]

Checkpoint 47 gives
\[
W_{\rm gr}(d',c')
=
-W_{\rm gr}(c',d'),
\]
so the actual oriented graph voltage is
\[
\boxed{
H_{\rm gr}
=
W_{\rm gr}(c,d)
-
W_{\rm gr}(c',d').
}
\tag{2}
\]

Checkpoint 28 gives
\[
\theta(d',c')
=
-\frac hg\theta(c',d').
\]
Thus the actual one-character phase is
\[
\boxed{
\chi(\theta(c,d))
\chi(\theta(d',c'))
=
\chi(-h/g)\,
\chi\!\left(
\theta(c,d)\theta(c',d')
\right).
}
\tag{3}
\]

The row factor
\[
\chi(-h/g)
\]
is unitary and fixed on one original row block.

Hence the true multiplicative half-label is the **product**
\[
\boxed{
Q_{\rm phys}
=
\theta_L\theta_R,
}
\tag{4}
\]
not the quotient.

---

## 2. Fixed physical half-label still gives subpower graph degree

Work at one fixed physical center record \(q_0\), with left and right
covariance neighbors in the actual deterministic port split.

For a left covariance edge \(e_L\), let
\[
(W_L,\theta_L)
\]
be its literal graph-voltage / physical quotient-phase label relative to the
fixed left source port.

For a right covariance edge \(e_R\), use the same-oriented label
\[
(W_R,\theta_R)
\]
relative to the fixed right source port.

A retained two-port walk
\[
W=(e_L,e_R)
\]
has physical half-label
\[
\ell_{\rm phys}(W)
=
(H,Q)
=
(W_L-W_R,\theta_L\theta_R).
\tag{5}
\]

Fix \(e_L\) and \((H,Q)\). Then
\[
\boxed{
W_R=W_L-H,
\qquad
\theta_R=Q/\theta_L.
}
\tag{6}
\]

So the complete right-port single-edge graph label is prescribed.

The verified graph-voltage replacement theorem f5ffde11 proves:
\[
\boxed{
\text{fixed source chord}
+
\text{fixed nonzero }W_{\rm gr}
+
\text{fixed nonzero }\theta
\Longrightarrow
\le20
\text{ target chord residues across all boundaries}.
}
\tag{7}
\]

Restoring fixed-\(t\) record provenance costs only \(M^{o(1)}\).
Therefore
\[
\deg(e_L;\ell_{\rm phys})\le M^{o(1)}.
\tag{8}
\]

The reverse degree is identical: fixing \(e_R,(H,Q)\) gives
\[
W_L=H+W_R,
\qquad
\theta_L=Q/\theta_R,
\]
and the same all-boundary theorem applies.

Thus every physical half-label class on the actual retained walk graph has
bipartite maximum degree
\[
\boxed{
\Delta_\ell\le M^{o(1)}.
}
\tag{9}
\]

---

## 3. Weighted matching cover on the actual path support

Let the outer covariance-edge weights be
\[
m_v=\frac1{N_{g(v)}}.
\]

For one fixed center \(q_0\), define
\[
p_{q_0}
=
\sum_{(s,u)\in E_{q_0}}m_sm_u,
\tag{10}
\]
and
\[
j_{q_0}
=
\sum_{s\in L_{q_0}}m_s^2
+
\sum_{u\in R_{q_0}}m_u^2.
\tag{11}
\]

For one physical label \(\ell=(H,Q)\), put
\[
\rho_{q_0}(\ell)
=
\sum_{\substack{(s,u)\in E_{q_0}\\
\ell_{\rm phys}(s,u)=\ell}}
m_sm_u.
\tag{12}
\]

By (9) and König edge-colouring, the \(\ell\)-subgraph is the union of
\(M^{o(1)}\) matchings.

One matching has mass
\[
\sum_{(s,u)\in\mathcal M}m_sm_u
\le
\frac12
\sum_{(s,u)\in\mathcal M}(m_s^2+m_u^2)
\le
j_{q_0}.
\]

Hence
\[
\boxed{
\rho_{q_0}(\ell)
\le
M^{o(1)}j_{q_0}.
}
\tag{13}
\]

Since the physical label classes partition the actual retained walk support,
\[
\sum_\ell\rho_{q_0}(\ell)=p_{q_0}.
\]
Therefore
\[
\boxed{
\sum_\ell\rho_{q_0}(\ell)^2
\le
M^{o(1)}j_{q_0}p_{q_0}.
}
\tag{14}
\]

This is the corrected physical version of checkpoint 46.

---

## 4. Critical-center consequence

C08's critical inverse selects a real center \(q_*\) with
\[
\frac{p_{q_*}}{j_{q_*}}
\ge
n^{2-\varepsilon-o(1)}.
\]
Thus
\[
j_{q_*}
\le
n^{-2+\varepsilon+o(1)}p_{q_*}.
\]

Insert into (14):
\[
\boxed{
\sum_\ell\rho_{q_*}(\ell)^2
\le
n^{-2+\varepsilon+o(1)}
p_{q_*}^2.
}
\tag{15}
\]

Since
\[
p=n^{2+o(1)},
\]
the actual signed graph-voltage × physical-character path label is dispersed
at the full first-prime scale.

No synthetic rectangle, inverse character, or chord-recut voltage occurs.

---

## 5. Global edge-uniform version

The same correction also matches the already-verified graph replacement of
C04 checkpoint 40.

For a physical covariance edge \(e_L\) and prescribed graph half-label
\((H,Q)\), equation (6) fixes the other port label.  Thus the global
half-label walk graph has subpower degree and
\[
\bar\mu_{\rm gr}(H,Q)
\ll
M^{o(1)}K_t,
\]
\[
\sum_{H,Q}\bar\mu_{\rm gr}(H,Q)^2
\ll
M^{o(1)}K_t\mathcal P_t.
\]

So the f5ffde11 graph-voltage replacement and the corrected scalar
multiplicative orientation are exactly compatible.

---

## 6. Native Fourier/Mellin interpretation

Checkpoint 47 places the two legs as
\[
M_{+\xi,\chi}
\otimes
L_{-\xi,\chi}.
\]

Their phase product on a walk is
\[
e_p(\xi(W_L-W_R))
\chi(\theta_L\theta_R).
\]

Therefore additive × multiplicative orthogonality acts on **exactly**
\[
(H_{\rm gr},Q_{\rm phys})
\]
from (1).

Equation (14) is consequently the collision energy of the actual native
signed two-port transform, not merely a deterministic combinatorial label.

This is the crucial repair to checkpoint 46.

---

## 7. Scope correction to checkpoint 46

Replace every occurrence in checkpoint 46 of
\[
(\Delta\zeta,\Delta\nu)
\quad\text{with}\quad
(H_{\rm gr},Q_{\rm phys})
=
(W_L-W_R,\theta_L\theta_R)
\]
when interpreting the estimate as a scalar signed path label.

The abstract matching-cover proof remains valid because either product or
quotient uniquely recovers the other endpoint label once the first endpoint
is fixed.  The physical scalar interpretation, however, requires the
product convention (4).

Thus the durable theorem is (14)--(15).

No global STATUS.md or HANDOFF.md edit is made.
