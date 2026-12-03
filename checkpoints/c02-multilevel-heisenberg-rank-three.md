# C02 checkpoint — Heisenberg rank three survives arbitrary fixed nonzero edge levels

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED multilevel bridge from C01's rank-three all-unity jet theorem to the C02 mixed B04 ladder. Scalar eighth remains OPEN.

C01 proves that three independently variable physical B04 companion edges at
one common exact nonzero level fill the three-dimensional all-unity
Heisenberg jet group
\[
\mathbb H=\{(C,E,Z)\}.
\]

C02's record-to-B04 ladder is genuinely multilevel:

- horizontal role-switched edges carry exact levels \(\tau_i\);
- vertical record edges carry the original exact level \(t_0\).

The fixed-level hypothesis is unnecessary for the **rank** theorem.

For one physical edge of exact level \(t_e\ne0\), C01's exact formulas have
the homogeneous level scaling
\[
\boxed{
C_e=t_e\,\mathsf C_e,\qquad
E_e=t_e^2\,\mathsf E_e,\qquad
Z_e=t_e^3\,\mathsf Z_e,
}
\tag{1}
\]
where \((\mathsf C_e,\mathsf E_e,\mathsf Z_e)\) depends only on the
dimensionless B04 shape and the fixed cubic.

The map
\[
\boxed{
\delta_s(C,E,Z)=(sC,s^2E,s^3Z),
\qquad s\ne0,
}
\tag{2}
\]
is an algebraic automorphism of the Heisenberg group.

Therefore changing the exact level of one edge from a fixed reference value
to any other nonzero value only applies one Heisenberg automorphism to its
edge-jet curve.  The property
\[
\text{“not contained in a coset of a proper positive-dimensional subgroup”}
\]
is invariant under \(\delta_s\).

Hence C01's stabilizer argument applies verbatim edge by edge:

> For any fixed nonzero level vector
> \[
> (t_1,t_2,t_3)\in(\mathbf Q^\times)^3,
> \]
> three independently variable clean physical companion edges have
> \[
> \boxed{
> \operatorname{trdeg}
> \mathbf k(\mathcal V_1,\mathcal V_2,\mathcal V_3)=3.
> }
> \tag{3}
> \]

The same conclusion holds with arbitrary fixed B04 maps inserted between
the three variable edges.

This is exactly the local rank theorem needed by the C02 mixed-selector
record ladder.

---

## 1. Exact level homogeneity of the first coordinate

Use C01's edge notation
\[
B_0=\alpha-1,
\qquad
C_0=27a^2t_e.
\]

The first all-unity coordinate is
\[
C_e
=
\frac{C_0}{3B_0}
=
9a^2t_e\frac1{\alpha-1}.
\tag{4}
\]

Thus
\[
\boxed{
C_e=t_e\,\mathsf C_e,
\qquad
\mathsf C_e=\frac{9a^2}{\alpha-1}.
}
\tag{5}
\]

---

## 2. Exact level homogeneity of the second coordinate

C01 defines
\[
E_e=f_e+C_e^2.
\]

Its explicit one-edge formula is
\[
E_e
=
-C_0^2
\frac{\alpha(\alpha-1+2L)}
{9(\alpha-1)^3}.
\tag{6}
\]

Since
\[
C_0^2=(27a^2)^2t_e^2,
\]
\[
\boxed{
E_e=t_e^2\,\mathsf E_e
}
\tag{7}
\]
for a bounded-degree rational shape function \(\mathsf E_e\).

---

## 3. Exact level homogeneity of the central coordinate

C01's normalized central coordinate is
\[
Z_e
=
\frac{C_0^3}
{162B_0^5}
\left(
12A_1^2
-21A_1B_0
-2A_2B_0
+11B_0^2
\right).
\tag{8}
\]

All quantities
\[
A_1,A_2,B_0
\]
depend only on the B04 shape, while
\[
C_0^3=(27a^2)^3t_e^3.
\]

Hence
\[
\boxed{
Z_e=t_e^3\,\mathsf Z_e.
}
\tag{9}
\]

The optional ambient-cubic linear gauge in C01's definition of \(Z\) has
already canceled inside the explicit formula (8); no inhomogeneous
level term remains.

This proves (1).

---

## 4. Heisenberg dilation is a group automorphism

C01's group law is
\[
(C,E,Z)\star(C',E',Z')
=
\left(
C+C',
E+E',
Z+Z'
-\frac32(CE'-C'E)
\right).
\tag{10}
\]

Apply (2):
\[
\begin{aligned}
\delta_s(g)\star\delta_s(g')
&=
\left(
s(C+C'),
s^2(E+E'),
\right.\\
&\qquad\left.
s^3(Z+Z')
-\frac32s^3(CE'-C'E)
\right)\\
&=
\delta_s(g\star g').
\end{aligned}
\]
Therefore
\[
\boxed{
\delta_s\in\operatorname{Aut}_{alg}(\mathbb H)
}
\tag{11}
\]
for every \(s\ne0\).

---

## 5. Each multilevel edge curve remains nondegenerate

Let
\[
\mathcal C
\subset\mathbb H
\]
be the edge-jet curve for one fixed graph edge and one fixed reference
nonzero exact level.

C01 proves
\[
\boxed{
\mathcal C
\text{ is not contained in any coset of a proper
positive-dimensional algebraic subgroup of }\mathbb H.
}
\tag{12}
\]

At exact level \(t_e\ne0\), the same shape curve is
\[
\mathcal C_{t_e}
=
\delta_{t_e/t_{\rm ref}}(\mathcal C).
\tag{13}
\]

Because \(\delta_s\) is a group automorphism, it maps algebraic subgroups to
algebraic subgroups and subgroup cosets to subgroup cosets.

Hence
\[
\boxed{
\mathcal C_{t_e}
\text{ also satisfies (12).}
}
\tag{14}
\]

So arbitrary nonzero level changes cannot create a hidden one- or
two-dimensional flat Heisenberg edge family.

---

## 6. Three independently variable multilevel edges fill \(\mathbb H\)

Let
\[
\mathcal C_1,\mathcal C_2,\mathcal C_3
\]
be three independently variable edge-jet curves at arbitrary fixed
nonzero exact levels
\[
t_1,t_2,t_3.
\]

Each satisfies (14).

C01's stabilizer lemma is level-free: if multiplication by one irreducible
curve fails to increase dimension, that curve is contained in a coset of a
positive-dimensional stabilizer subgroup.

Therefore

1. \(\dim\overline{\mathcal C_1\mathcal C_2}=2\);
2. \(\dim\overline{\mathcal C_1\mathcal C_2\mathcal C_3}=3\).

Since
\[
\dim\mathbb H=3,
\]
\[
\boxed{
\overline{\mathcal C_1\mathcal C_2\mathcal C_3}
=
\mathbb H.
}
\tag{15}
\]

Equivalently, the ordered path map has generic rank three:
\[
\boxed{
\operatorname{trdeg}
\mathbf k(
\mathcal V_1,\mathcal V_2,\mathcal V_3
)
=3.
}
\tag{16}
\]

---

## 7. Fixed maps and reversed traversals

A physical mixed path has fixed maps between variable edges:
\[
g_0\mathcal C_1g_1\mathcal C_2g_2\mathcal C_3g_3.
\]

Left/right translations and conjugations are algebraic automorphisms and do
not change dimension or subgroup-coset nondegeneracy.

A reversed traversal uses
\[
(C,E,Z)\mapsto(-C,-E,-Z),
\]
which is inversion in the Heisenberg group and again an algebraic
automorphism.

Thus (16) is unchanged by

- arbitrary fixed intervening physical edges;
- arbitrary edge orientations;
- arbitrary fixed nonzero level vector.

---

## 8. C02 mixed-ladder consequence

C02's record-to-B04 dictionary produces paths whose edge levels belong to
\[
\{\tau_1,\tau_2,\ldots,t_0\}.
\]

After the already-paid deletion of
\[
\tau_i=0
\]
and the original assumption
\[
t_0\ne0,
\]
every selected B04 edge has a nonzero exact level.

Therefore any clean mixed-selector path containing three independently
variable companion edges has
\[
\boxed{
(\mathcal V_1,\mathcal V_2,\mathcal V_3)
\text{ of generic rank three.}
}
\tag{17}
\]

No common-\(t\) reduction is required.

This removes one genuine interface gap between C01's higher return theory
and C02's multilevel record ladder.

---

## 9. Ultra-heavy edge-uniform branch

C02 has reduced the edge-uniform branch, after C01's small-row deletion, to
an ultra-heavy exact level
\[
D_t\ge n^{3-o(1)}
\]
whose record graph has average degree
\[
n^{1-o(1)}.
\]

The natural path-level successor on that branch is now valid without any
same-level B04 shortcut:

1. prune the ultra-heavy record graph to a high-degree core;
2. use C02's mixed-selector dictionary to obtain clean multilevel B04 short
   paths;
3. find a three-edge window with independent companion freedom;
4. apply (17);
5. use C01/C06's bounded-degree rank-drop hypersurface avoidance.

The remaining work is global path extraction / weighted collision energy,
not local multilevel jet algebra.

---

## 10. Scope

This checkpoint does **not** prove that an arbitrary dense record graph
automatically contains enough root-private three-edge mixed paths; shared
physical roots and selector conflicts remain genuine combinatorial issues.

It proves only the algebraic statement needed once such a clean path window
is present:

\[
\boxed{
\text{different nonzero exact edge levels do not reduce Heisenberg rank.}
}
\]

No scalar-eighth closure is claimed.
