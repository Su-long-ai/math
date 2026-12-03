# C01 checkpoint — fixing the original center row makes the joint walk label generically finite in the center

**Status: PROVED ambient generic algebraic theorem. Scalar eighth remains OPEN.**

The latest joint \((H,\nu)\) pair-state work removes the free outer companion
root at **fixed full center records**, but the global collision upper still
contains the repeated-center load.  A two-label reverse theorem without any
extra center datum is impossible: the fixed-\(t\) center-record variety is
three-dimensional, while the physical walk half-label \((Z,Q)\) is
two-dimensional.

The original A01 score row is already retained by the center Hilbert state.
Fixing that row removes exactly one dimension and changes the algebraic
picture.

Work after depression:
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix the two physical target chords of one two-port walk,
\[
d_1=(A,A-q),\qquad d_2=(B,B-r),
\]
with all live nonzero-gap/phase denominators nonzero.

Write the center source ports as
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2).
\]

Put
\[
G_1=P_\kappa(X)-P_\kappa(X-j_1),
\]
and let
\[
Z=-\mathcal W_{c_1,A}(q)+\mathcal W_{c_2,B}(r),
\]
\[
Q_{\rm walk}
=
\Theta_{c_2,B}(r)\Theta_{c_1,A}(q)^{-1},
\]
where \(\mathcal W\) is the genuine multilevel voltage and
\(\Theta=\lambda/\mu\) is the physical B09 quotient phase.

Then the rational map
\[
\boxed{
\Phi:
(X,j_1,j_2)
\longmapsto
(G_1,Z,Q_{\rm walk})
}
\tag{1}
\]
is generically finite for **every fixed rational \(\kappa\)**.

Equivalently, after fixing an original center row
\[
G_1=g,
\]
a fixed target pair and a prescribed joint half-label
\[
(Z,Q_{\rm walk})=(Z_0,Q_0)
\]
have a zero-dimensional center fibre away from one explicit bounded-degree
Jacobian exceptional locus.

The exact center level \(t\) then recovers the fourth center root with only
constant residue multiplicity, so the generic physical center provenance is
\(M^{o(1)}\).

This is the minimal center-sensitive refinement: no new Fourier coordinate
is introduced.  The row \(g\) is already a physical endpoint/Hilbert label.

---

## 1. Exact functions

For a chord \(c=(x,y)\), target boundary root \(z\), and target gap \(u\),
write
\[
d=(z,z-u).
\]

The voltage is
\[
\boxed{
\mathcal W_{c,z}(u)
=
\left(
G(c)-G(z,z-u)
\right)\frac{u}{(x-y)-u}.
}
\tag{2}
\]

For
\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa,
\]
the two physical B09 phases are
\[
\lambda
=
\frac{Q_\kappa(z,z-u)}{Q_\kappa(x,y)}
-\frac{u}{x-y},
\tag{3}
\]
\[
\mu
=
\frac{Q_\kappa(z-u,y)}{Q_\kappa(z,x)}
-\frac{z-u-y}{z-x},
\tag{4}
\]
and
\[
\boxed{
\Theta_{c,z}(u)=\lambda/\mu.
}
\tag{5}
\]

The live chart deletes only the zero denominators in (2)--(5).

With
\[
y_1=X-j_1,\qquad y_2=X-j_2,
\]
equation (1) is therefore a bounded-degree rational map in three variables.

---

## 2. The Jacobian is not identically zero for any fixed cubic

Let
\[
\Xi_\kappa
=
\det
\frac{\partial(G_1,Z,Q_{\rm walk})}
{\partial(X,j_1,j_2)}.
\tag{6}
\]

After clearing the live denominators, \(\Xi_\kappa\) is a bounded-degree
polynomial in the physical source/target coordinates and \(\kappa\).

To prove that it is not the zero polynomial for **any** fixed rational
\(\kappa\), it is enough to use two exact specializations.

### Specialization I

Take
\[
(X,j_1,j_2,A,q,B,r)=(5,2,3,11,4,13,5).
\tag{7}
\]

Then
\[
\Xi_\kappa
=
\frac{N_1(\kappa)}
{27(\kappa-441)^2(\kappa-149)^2(\kappa+39)^2(\kappa+201)^2},
\tag{8}
\]
where
\[
\begin{aligned}
N_1(T)={}&
1438T^9-1572168T^8+8358252T^7
+215818828348T^6\\
&-52860303569208T^5
-504007766443332T^4\\
&+2107121396426178228T^3
+69942554300914051572T^2\\
&-4241322866030406040710T
-142809343299219781632420.
\end{aligned}
\tag{9}
\]

For example, at \(\kappa=1\),
\[
\boxed{
\Xi_1
=
-\frac{1603013242229}{81526392}
\ne0.
}
\tag{10}
\]

### Specialization II

Take
\[
(X,j_1,j_2,A,q,B,r)=(4,1,2,9,3,12,4).
\tag{11}
\]

Then
\[
\Xi_\kappa
=
\frac{N_2(\kappa)}
{25(\kappa-288)^2(\kappa-30)^2(\kappa+28)^2(\kappa+133)^2},
\tag{12}
\]
where
\[
\begin{aligned}
N_2(T)={}&
1299T^9-628260T^8-178974669T^7
+43994155470T^6\\
&-226206643236T^5
-358988708903160T^4\\
&+54004667040202656T^3
+5054342810243258880T^2\\
&+114529362312215015424T
+583314274664559083520.
\end{aligned}
\tag{13}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[T]}(N_1,N_2)=1.
}
\tag{14}
\]

Suppose for contradiction that for some fixed rational
\[
\kappa=\kappa_0
\]
the cleared Jacobian polynomial vanished identically in all source/target
variables.  Then every specialization of its numerator would vanish at
\(\kappa_0\), in particular
\[
N_1(\kappa_0)=N_2(\kappa_0)=0,
\]
contradicting (14).

Therefore
\[
\boxed{
\Xi_{\kappa}\not\equiv0
\quad\text{for every fixed rational }\kappa.
}
\tag{15}
\]

The denominator zeros in (8) or (12) are irrelevant to this identity
argument: if the global cleared numerator were identically zero at one
\(\kappa_0\), every numerator specialization would still vanish there.

---

## 3. Generic fixed-row center fibre

On the open set
\[
\Xi_\kappa\ne0,
\]
the map (1) has full rank three.  Hence it is generically finite.

Fix a row value
\[
g
\]
and prescribed joint half-label
\[
(Z_0,Q_0).
\]

The three equations
\[
G_1=g,\qquad
Z=Z_0,\qquad
Q_{\rm walk}=Q_0
\tag{16}
\]
therefore have a zero-dimensional algebraic fibre outside the Jacobian
exceptional set.

After denominators are cleared, all equations have absolute bounded degree,
so Bézout gives
\[
\boxed{
\#\{(X,j_1,j_2)\text{ in one generic residue fibre of (16)}\}
=O_P(1).
}
\tag{17}
\]

The exact constant is unimportant; it depends only on the fixed cubic and
the finite role conventions.

---

## 4. Recover the full center record

Once
\[
(X,j_1,j_2)
\]
is fixed,
\[
Y_1=X-j_1,\qquad
Y_2=X-j_2
\]
are fixed.

The center record is
\[
r=(X,X_2;Y_1,Y_2)
\]
at the original fixed exact nonzero level \(t\), so
\[
\boxed{
P_\kappa(X_2)
=
t-P_\kappa(X)+P_\kappa(Y_1)+P_\kappa(Y_2).
}
\tag{18}
\]

This is a cubic equation for \(X_2\), hence has at most three residue
solutions.

At the physical integer scale, the usual residue/exact-lift bookkeeping
costs only \(M^{o(1)}\).  Therefore on the full-rank locus,
\[
\boxed{
\text{target pair},\ g,\ Z,\ Q
\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical center records}.
}
\tag{19}
\]

All endpoint-disjoint, exact-code, first-prime and role restrictions only
delete candidates.

---

## 5. Why this is different from the two-label no-go

Without the row coordinate,
\[
(X,j_1,j_2)\mapsto(Z,Q)
\]
maps a three-dimensional center source space to a two-dimensional target.
Generic fibres are at least one-dimensional.

The row function
\[
G_1=P_\kappa(X)-P_\kappa(X-j_1)
\]
is exactly the missing third physical coordinate.

Crucially, it is **not** an auxiliary projector introduced by this
checkpoint.  It is the original A01 score row of the first source port and
is already retained in the center state and in the reciprocal row weight
\(1/N_g\).

Thus (19) does not spend another \(p\)-sized Fourier normalization.

---

## 6. Exceptional locus

This checkpoint does **not** claim that every fixed row/label fibre is
uniformly bounded.

Every positive-dimensional fibre of (16) lies in the bounded-degree critical
locus
\[
\boxed{
\Xi_\kappa=0.
}
\tag{20}
\]

For a fixed target pair, the restriction of (1) to a fixed row surface is a
generically finite surface-to-surface map for all but a bounded algebraic
exceptional set of row parameters.  On a good row, any positive-dimensional
fibre must be a contracted component of the critical curve (20).

Thus the next task is no longer another ambient dimension count.  It is the
specific arithmetic question:

> can the actual root-set center mass concentrate on the contracted
> components of \(\Xi_\kappa=0\) strongly enough to recreate the missing
> \(J_t^2\) center load?

This is a bounded-degree exceptional geometry problem, not a generic
center-fibre problem.

---

## 7. Operator interface

For one fixed center row \(g\), regard a target outer pair \(x=(s,u)\) as a
right state carrying its two physical target chords and ordered graph
boundary.

For a prescribed half-label \(\ell=(Z,Q)\), connect a center record
\[
r\in\mathcal R_g(t)
\]
to \(x\) when the genuine two-port walk has label \(\ell\).

Two-sided local degree is now available on the generic locus:

- fixed center + fixed boundary + \((Z,Q)\) has \(M^{o(1)}\) outer-pair
  fibre by the current C02 joint half-invariant theorem;
- fixed target pair + fixed row \(g\) + \((Z,Q)\) has \(M^{o(1)}\) center
  fibre by (19).

Therefore each generic fixed-\((g,\ell)\) walk incidence graph has Schur norm
\[
M^{o(1)}.
\tag{21}
\]

With true weights
\[
a_r=m_r^2=\frac1{N_g^2},
\qquad
b_{s,u}=m_sm_u,
\]
its weighted mass is bounded by
\[
M^{o(1)}
\left(
\frac{\sqrt{C_g(t)}}{N_g^2}
\right)
J_t.
\tag{22}
\]

Summing the row factor uses
\[
\sum_g\frac{\sqrt{C_g(t)}}{N_g^2}
\le
\left(\sum_g\frac{C_g(t)}{N_g^2}\right)^{1/2}
\left(\sum_{g:C_g(t)>0}\frac1{N_g^2}\right)^{1/2}.
\]
Since \(C_g(t)\ge1\) on active rows,
\[
\sum_{g:C_g(t)>0}\frac1{N_g^2}
\le
J_t.
\]
Hence
\[
\boxed{
\sum_g\frac{\sqrt{C_g(t)}}{N_g^2}
\le J_t.
}
\tag{23}
\]

So, after the exceptional critical locus is removed, one prescribed physical
walk half-label has total weighted mass
\[
\boxed{
\ll M^{o(1)}J_t^2.
}
\tag{24}
\]

Equation (24) is a genuine center-sensitive improvement at the one-walk
level.  The remaining work is to insert it into the **same-frequency**
two-walk collision without copying the outer-pair state across row labels,
and to pay the critical-locus contribution (20).

No global STATUS.md or HANDOFF.md edit is made.
