# C02 checkpoint 18 — fixed joint \((J,\tau)\) slices are third-scale

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED joint-frequency fibre theorem. Scalar eighth remains open.

Earlier C02 checkpoints show separately:

- one prescribed nonzero potential difference \(J\) costs
  \(M^{o(1)}n^4\) raw physical pairs;
- one prescribed exact same-sign pair-score shift \(\tau\) also costs
  \(M^{o(1)}n^4\).

Fixing both exact integers simultaneously is one full power stronger:

\[
\boxed{
\#\{(q_0,q_1):
D(q_0)=D(q_1),\
J(q_0,q_1)=J_0\ne0,\
\tau(q_0,q_1)=\tau_0
\}
\ll_{P,\varepsilon}
M^\varepsilon n^3.
}
\tag{1}
\]

Endpoint-disjointness, projected off-diagonality, row colors, first-prime
labels, A02/B03 codes and every other positive restriction only decrease
this count.

Thus a raw \(n^{5+\eta}\) projected-fibre excess must occupy at least

\[
\boxed{n^{2+\eta-o(1)}}
\tag{2}
\]

distinct **joint** \((J,\tau)\)-cells after the already-paid \(J=0\) sector
is removed.

This is stronger than treating the two frequency supports independently.

## 1. Pair-transition coordinates

Work after the fixed affine normalization

\[
P_\kappa(x)=x^3+\kappa x.
\]

For an ordered physical pair \(U=(u_1,u_2)\), write

\[
s(U)=u_1+u_2,
\qquad
T(U)=P_\kappa(u_1)+P_\kappa(u_2).
\]

Write one signed four-root block as

\[
q=(U,V)
\]

with

\[
D(q)=T(U)-T(V),
\qquad
h(q)=s(U)-s(V).
\]

Take two same-level blocks

\[
q_0=(U_0,V_0),
\qquad
q_1=(U_1,V_1),
\]

so

\[
D(q_0)=D(q_1).
\]

Define the exact same-sign pair-score shift

\[
\boxed{
\tau
=
T(U_1)-T(U_0)
=
T(V_1)-T(V_0).
}
\tag{3}
\]

Let

\[
S_0=s(U_0),
\qquad
S_1=s(U_1),
\qquad
b=S_1-S_0.
\tag{4}
\]

For the ordinary defects put

\[
h=h(q_0),
\qquad
h'=h(q_1),
\qquad
\delta=h-h'.
\tag{5}
\]

If

\[
R_0=s(V_0),
\qquad
R_1=s(V_1),
\]

then

\[
h=S_0-R_0,
\qquad
h'=S_1-R_1,
\]

and therefore

\[
\boxed{
R_1-R_0=b+\delta.
}
\tag{6}
\]

So after the outer transition and \(\delta\) are fixed, the inner transition
has the exact two-dimensional pair-state displacement

\[
\boxed{
(\Delta s,\Delta T)=(b+\delta,\tau).
}
\tag{7}
\]

## 2. The \(J\)-identity gives divisor-many defect displacements

For same-level blocks, checkpoint 01 gives

\[
3J
=
(h-h')
\Big(
(h+h')(h^2+h'^2)
+
4\kappa(h+h')
-
4D
\Big).
\tag{8}
\]

Fix

\[
J=J_0\ne0.
\]

Then

\[
\boxed{
\delta=h-h'\mid 3J_0.
}
\tag{9}
\]

Since every actual invariant has polynomial height, there are only

\[
\boxed{M^{o(1)}}
\tag{10}
\]

possible signed nonzero values of \(\delta\).

## 3. Fix the outer transition

Fix one physical outer transition

\[
U_0\longrightarrow U_1
\]

with exact score shift

\[
T(U_1)-T(U_0)=\tau_0.
\]

Write

\[
S_0=s(U_0),
\qquad
C_0=T(U_0).
\]

Now fix one divisor choice \(\delta\mid3J_0\).

Let the initial inner pair be

\[
V_0=(c,d).
\]

Then

\[
h=S_0-c-d,
\qquad
h'=h-\delta,
\tag{11}
\]

and

\[
D=C_0-P_\kappa(c)-P_\kappa(d).
\tag{12}
\]

Substitute (11)--(12) into the exact \(J\)-identity (8).  The physical pair
\((c,d)\) must satisfy

\[
\boxed{
F_{S_0,C_0,J_0,\delta}(c,d)=0,
}
\tag{13}
\]

where

\[
\begin{aligned}
F(c,d)
={}&
\delta\Big[
(2h-\delta)
\big(h^2+(h-\delta)^2+4\kappa\big)\\
&\hspace{25mm}
-4\big(C_0-P_\kappa(c)-P_\kappa(d)\big)
\Big]
-3J_0,
\\
&\hspace{35mm}
h=S_0-c-d.
\end{aligned}
\tag{14}
\]

This is a polynomial in \(c,d\) of total degree at most three.

## 4. The cubic cannot vanish identically

Expanding only its top-degree part is enough.

The pure \(c^3\) and \(d^3\) terms cancel, but the mixed cubic part is

\[
\boxed{
F_3(c,d)
=
-12\delta\,cd(c+d).
}
\tag{15}
\]

Because

\[
\delta\ne0,
\]

this homogeneous cubic is nonzero.  Therefore

\[
\boxed{
F_{S_0,C_0,J_0,\delta}
\text{ is a genuine nonzero polynomial of degree }3.
}
\tag{16}
\]

This is the essential extra rigidity supplied by fixing \(J\) in addition
to \(\tau\).  No genericity hypothesis on the outer transition is needed.

## 5. A nonzero bounded-degree polynomial has only \(O(n)\) points on \(A^2\)

We use the elementary Cartesian lemma:

> If \(F(X,Y)\in\mathbb Q[X,Y]\) is nonzero of degree at most \(d_0\), then
> for any finite \(A\subset\mathbb Z\),
> \[
> \#\{(x,y)\in A^2:F(x,y)=0\}
> \le O_{d_0}(|A|).
> \tag{17}
> \]

Indeed, after clearing denominators, view \(F\) as a polynomial in \(Y\).
There are only \(O_{d_0}(1)\) values of \(x\) for which all coefficients in
\(Y\) vanish; these are the vertical-line components and contribute
\(O_{d_0}(n)\) points total.  For every other \(x\), the univariate
polynomial \(F(x,Y)\) has at most \(d_0\) roots.

Applying this to (13),

\[
\boxed{
\#\{V_0=(c,d)\in A^2:F(c,d)=0\}
\ll n.
}
\tag{18}
\]

The estimate is uniform in all polynomial-height outer data.

## 6. The target inner pair has only bounded multiplicity

Once \(V_0=(c,d)\) is fixed, (6)--(7) prescribe the target pair state:

\[
s(V_1)
=
c+d+b+\delta,
\tag{19}
\]

\[
T(V_1)
=
P_\kappa(c)+P_\kappa(d)+\tau_0.
\tag{20}
\]

A physical pair is determined up to \(O_P(1)\) ordered lifts by its exact
pair state \((s,T)\).

For the depressed cubic this is immediate from

\[
T
=
s^3-3rs+\kappa s,
\qquad
r=v_1v_2.
\tag{21}
\]

When \(s\ne0\), (21) fixes \(r\), hence the unordered pair as the roots of

\[
z^2-sz+r=0.
\]

The fixed affine exceptional pair-sum in the original cubic contributes
only \(O_P(1)\) positive physical pairs and is absorbed in the same constant.

Hence each \(V_0\) in (18) has only \(O_P(1)\) possible physical targets
\(V_1\).

Therefore, for one fixed outer transition and one fixed \(\delta\),

\[
\boxed{
\#\{(V_0,V_1):J=J_0,\ \tau=\tau_0\}
\ll_P n.
}
\tag{22}
\]

Summing the divisor-many \(\delta\)'s gives

\[
\boxed{
\#\{(V_0,V_1)\text{ compatible with one outer transition}\}
\le M^{o(1)}n.
}
\tag{23}
\]

## 7. Number of outer transitions at fixed \(\tau\)

Choose the initial ordered pair

\[
U_0\in A^2.
\]

There are \(n^2\) choices.

The target pair must have exact score

\[
T(U_1)=T(U_0)+\tau_0.
\tag{24}
\]

The uniform positive binary cubic two-sum theorem gives

\[
M^{o(1)}
\]

ordered physical pairs \(U_1\) with that prescribed exact score.

Thus

\[
\boxed{
\#\{U_0\to U_1:
T(U_1)-T(U_0)=\tau_0\}
\le M^{o(1)}n^2.
}
\tag{25}
\]

Combining (23) and (25) proves

\[
\boxed{
\mathcal E(J_0,\tau_0)
\le
M^{o(1)}n^3.
}
\tag{26}
\]

This is (1).

## 8. Quantitative joint-frequency inverse

Let a raw endpoint-disjoint projected-fibre family have size

\[
E\ge n^{5+\eta}.
\]

Checkpoint 01 pays the \(J=0\) sector at

\[
n^{5+o(1)}.
\]

On the surviving \(J\ne0\) part, partition by the exact ordered pair

\[
(J,\tau).
\]

Every cell has size at most \(n^{3+o(1)}\) by (26).  Therefore

\[
\boxed{
\#\operatorname{supp}(J,\tau)
\ge
n^{2+\eta-o(1)}.
}
\tag{27}
\]

So a fixed-power counterexample is forced to be genuinely
**two-frequency broad**, not merely broad in \(J\) and broad in \(\tau\)
in unrelated decompositions.

This is a capacity statement, not yet an orthogonality theorem.

## 9. Relation to the weighted small-row frontier

Parallel C02 checkpoints already prove, in a dyadic original-row block
\((G,H)\),

- fixed \(J\) weighted slices are fourth-scale with the genuine
  \(1/(GH)\) factor;
- fixed exact \(\tau\) slices have the analogous fourth-scale
  amplification.

The joint theorem (26) shows that the two labels are not redundant at the
physical level: fixing both removes one additional Cartesian degree of
freedom.

The next high-value step is to transport the Cartesian polynomial cut
(13)--(18) through the legitimate B09/A01 row-normalized pairing.  If the
same \(O(n)\) inner-pair bound survives with one genuine row anchor fixed,
the unresolved small-row box may gain the missing factor that neither
single-frequency estimate can provide.

No weighted joint-\((J,\tau)\) theorem is claimed here.

No scalar-eighth closure is claimed.
