# C01 checkpoint — two independent physical walk states make the moving center generically finite without fixing its row

**Status: PROVED generic aggregate-center codegree theorem. Scalar eighth remains OPEN only on the bounded-degree critical locus and subsequent weighted aggregation.**

C08 checkpoint 30 isolates the correct center-replication target.

Fix two independent outer/code states
\[
\mathfrak a,\mathfrak b
\]
with their full physical target pairs and ordered role/boundary data.  Let
one moving center record \(r\) be compatible with both states, and prescribe
the two genuine physical walk half-labels
\[
(Z_1,Q_1),\qquad (Z_2,Q_2).
\]

Without fixing the original A01 center row, the center source has three
continuous residue parameters.  A single walk label \((Z,Q)\) has only two
coordinates and therefore leaves a generic one-dimensional center fibre.
The second independent physical walk state removes exactly that dimension.

After depression
\[
P_\kappa(X)=X^3+\kappa X,
\]
write the two source ports of the center as
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2).
\]

For the first outer state fix target chords
\[
d_1=(A,A-q),\qquad d_2=(B,B-r),
\]
and define
\[
Z_1
=
-\mathcal W_{c_1,A}(q)
+\mathcal W_{c_2,B}(r),
\]
\[
Q_1
=
\Theta_{c_2,B}(r)\Theta_{c_1,A}(q)^{-1}.
\]

For the second independent outer state fix
\[
e_1=(C,C-s),\qquad e_2=(D,D-u),
\]
and define
\[
Z_2
=
-\mathcal W_{c_1,C}(s)
+\mathcal W_{c_2,D}(u),
\]
\[
Q_2
=
\Theta_{c_2,D}(u)\Theta_{c_1,C}(s)^{-1}.
\]

Then the bounded-degree rational map
\[
\boxed{
\Psi:
(X,j_1,j_2)
\longmapsto
(Z_1,Q_1,Z_2,Q_2)
}
\tag{1}
\]
has generic rank three for **every fixed rational \(\kappa\)**.

In fact the three-coordinate submap
\[
\boxed{
\Psi_3:
(X,j_1,j_2)
\longmapsto
(Z_1,Q_1,Z_2)
}
\tag{2}
\]
already has generic rank three for every fixed \(\kappa\).

Consequently, away from one explicit bounded-degree Jacobian critical
locus,
\[
\boxed{
\text{two full outer states}
+
(Z_1,Q_1,Z_2,Q_2)
\text{ fixed}
\Longrightarrow
O_P(1)
\text{ center residue states}.
}
\tag{3}
\]

The fourth root of the full center record is then recovered from the
original exact level \(t\) by one cubic equation, so the physical integer
fibre is \(M^{o(1)}\).

This proves the generic part of C08 checkpoint 30's desired aggregate
center codegree theorem.

---

## 1. Physical edge functions

For a source chord
\[
c=(x,y),
\qquad
j=x-y,
\]
and a target chord
\[
d=(z,z-v),
\]
use the genuine multilevel voltage
\[
\boxed{
\mathcal W_{c,z}(v)
=
\bigl(
P_\kappa(x)-P_\kappa(y)
-
P_\kappa(z)+P_\kappa(z-v)
\bigr)
\frac{v}{j-v}.
}
\tag{4}
\]

Let
\[
Q_\kappa(a,b)=a^2+ab+b^2+\kappa.
\]

The physical B09 quotient phase is
\[
\Theta_{c,z}(v)=\lambda/\mu,
\tag{5}
\]
where
\[
\lambda
=
\frac{Q_\kappa(z,z-v)}{Q_\kappa(x,y)}
-\frac{v}{j},
\tag{6}
\]
\[
\mu
=
\frac{Q_\kappa(z-v,y)}{Q_\kappa(z,x)}
-\frac{z-v-y}{z-x}.
\tag{7}
\]

All denominators in (4)--(7) are deleted on the live generic chart.

Thus every coordinate in (1) is an absolute bounded-degree rational
function of
\[
(X,j_1,j_2)
\]
and the fixed outer-state data.

---

## 2. The aggregate-center Jacobian

Define the \(3\times3\) minor
\[
\boxed{
\Xi^{(2)}_\kappa
=
\det
\frac{\partial(Z_1,Q_1,Z_2)}
{\partial(X,j_1,j_2)}.
}
\tag{8}
\]

After clearing the live denominators,
\[
\Xi^{(2)}_\kappa
\]
has a bounded-degree polynomial numerator in the center and outer physical
coordinates and in \(\kappa\).

It remains to prove that this numerator is not identically zero for any
fixed rational \(\kappa\).

As in the earlier fixed-row center theorem, two exact specializations are
enough.

---

## 3. Specialization I

Take the first target pair
\[
(A,q,B,r)=(11,4,13,5),
\]
the second target pair
\[
(C,s,D,u)=(17,6,19,7),
\]
and evaluate the center variables at
\[
(X,j_1,j_2)=(5,2,3).
\]

Then
\[
\Xi^{(2)}_\kappa
=
\frac{N_1(\kappa)}
{
108
(\kappa-441)^2
(\kappa-149)^2
(\kappa+39)^2
(\kappa+201)^2
},
\tag{9}
\]
with
\[
\boxed{
\begin{aligned}
N_1(T)={}&
-3910147T^8
+2366308887T^7
+717989126061T^6\\
&-416805658136689T^5
-10058605436496369T^4\\
&+7156677658687213869T^3
+126300806670127960791T^2\\
&-84813576706480868877267T\\
&+499389390132649549578864.
\end{aligned}}
\tag{10}
\]

---

## 4. Specialization II

Take
\[
(A,q,B,r)=(9,3,12,4),
\]
\[
(C,s,D,u)=(15,5,18,6),
\]
and
\[
(X,j_1,j_2)=(4,1,2).
\]

The numerator of the same Jacobian minor is, up to the nonzero constant
\(-3\),
\[
\boxed{
\begin{aligned}
N_2(T)={}&
461581T^8
-94491898T^7
-59999825367T^6\\
&+6160447804908T^5
+1270444563446044T^4\\
&+44792582057274000T^3
+35878671318641408T^2\\
&+138836829592597305344T\\
&+630313183954769903616.
\end{aligned}}
\tag{11}
\]

Exact Euclidean division gives
\[
\boxed{
\gcd_{\mathbf Q[T]}(N_1,N_2)=1.
}
\tag{12}
\]

---

## 5. Full-rank theorem for every fixed cubic

Suppose for contradiction that for one fixed rational
\[
\kappa=\kappa_0
\]
the cleared numerator of
\[
\Xi^{(2)}_\kappa
\]
vanished identically in all center and outer-state variables.

Then every exact specialization of that numerator would vanish at
\(\kappa_0\).

In particular
\[
N_1(\kappa_0)=N_2(\kappa_0)=0,
\]
contradicting (12).

Therefore
\[
\boxed{
\Xi^{(2)}_\kappa\not\equiv0
\quad
\text{for every fixed rational }\kappa.
}
\tag{13}
\]

So the map (2), and hence the full map (1), has generic rank three for
every fixed cubic.

This is stronger than the previous fixed-row theorem: no original center
row coordinate is needed once two independent physical walk states are
present.

---

## 6. Generic aggregate-center fibre

Fix

- the two full outer target pairs;
- all role/boundary conventions;
- prescribed values
  \[
  Z_1=Z_1^\circ,\quad Q_1=Q_1^\circ,
  \]
  \[
  Z_2=Z_2^\circ,\quad Q_2=Q_2^\circ.
  \]

On the open set
\[
\Xi^{(2)}_\kappa\ne0,
\]
already the first three equations
\[
Z_1=Z_1^\circ,\qquad
Q_1=Q_1^\circ,\qquad
Z_2=Z_2^\circ
\tag{14}
\]
have zero-dimensional fibres.

After clearing denominators, the defining equations have absolute bounded
degree.  Bézout therefore gives
\[
\boxed{
\#\{
(X,j_1,j_2):
\text{fixed outer states and fixed labels}
\}
=
O_P(1)
}
\tag{15}
\]
on the full-rank locus.

The fourth equation
\[
Q_2=Q_2^\circ
\]
only deletes candidates.

---

## 7. Recover the fourth center root

The three source variables determine
\[
Y_1=X-j_1,\qquad
Y_2=X-j_2.
\]

For the full center record
\[
r=(X,X_2;Y_1,Y_2)
\]
at the already-fixed exact nonzero level \(t\),
\[
\boxed{
P_\kappa(X_2)
=
t-P_\kappa(X)
+P_\kappa(Y_1)+P_\kappa(Y_2).
}
\tag{16}
\]

This is a cubic equation in \(X_2\), so there are at most three residue
completions.

The standard critical-height residue-to-integer lift costs only
\(M^{o(1)}\).  Therefore
\[
\boxed{
\text{generic physical center fibre}
\le
M^{o(1)}.
}
\tag{17}
\]

All first-prime, endpoint-disjoint, cross-code, row, lift and orientation
conditions only thin the fibre.

---

## 8. Exact critical locus

Every positive-dimensional aggregate-center fibre must lie in
\[
\boxed{
\Xi^{(2)}_\kappa=0.
}
\tag{18}
\]

This is one bounded-degree algebraic hypersurface in the combined
center/outer-state space.

Thus C08 checkpoint 30's center problem is reduced from a generic
one-dimensional replication to a specific exceptional geometry problem:

> can the actual weighted two-port mass concentrate polynomially on the
> contracted components of
> \[
> \Xi^{(2)}_\kappa=0
> \]
> after two independent outer/code states are fixed?

No generic center dimension remains.

---

## 9. Relation to the one-state fixed-row theorem

The previous C01 theorem proved generic finiteness of
\[
(X,j_1,j_2)
\mapsto
(G_1,Z_1,Q_1),
\]
where the original center row \(G_1\) supplied the third coordinate.

The new theorem replaces that row coordinate by the **second genuine walk
voltage**
\[
Z_2.
\]

So there are now two legitimate ways to kill the free center dimension:

1. one walk state + original row;
2. two independent physical walk states.

The second is exactly the aggregate configuration produced by the
same-frequency second-moment / HBL expansion, and therefore does not
introduce a new projector or auxiliary direct sum.

---

## 10. Operator consequence

On the generic locus, fix two independent outer/code states
\[
\mathfrak a,\mathfrak b
\]
appearing in the expanded second-frequency two-port moment.

The number of center records compatible with both is
\[
M^{o(1)}.
\]

Hence the center-incidence graph underlying the second-moment rectangle has
subpower common-neighbor multiplicity away from (18).

This is the generic version of C08 checkpoint 30 equation (5):
\[
\boxed{
\#\{r:
r\text{ compatible with both }\mathfrak a,\mathfrak b
\}
\le
M^{o(1)}.
}
\tag{19}
\]

The remaining weighted second-moment work is now confined to the critical
locus (18) and to the usual already-paid degenerate charts.

---

## 11. Successor

Do not seek another generic center-fibre theorem.

The next exact target is the critical locus
\[
\Xi^{(2)}_\kappa=0.
\]

Two acceptable outcomes:

1. prove that its rooted/row-weighted physical contribution is
   \(M^{o(1)}\)-small by a B03/A03 bounded-degree tracker or divisor
   argument; or
2. classify a positive-dimensional contracted component and test it against
   A08/B08 matching controls.

Only the critical-locus branch can still carry a power-size
cross-center replication after this checkpoint.

No global STATUS.md or HANDOFF.md edit is made.
