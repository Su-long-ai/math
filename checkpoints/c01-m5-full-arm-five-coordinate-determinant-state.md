# C01 checkpoint — (V1,V2,Omega1,Omega2,Omega3) is a generic finite coordinate on the full three-edge arm for every depressed cubic

**Status: PROVED five-coordinate local path theorem for the m=5 branch. Scalar eighth remains OPEN at determinant-state operator placement.**

The previous m=5 checkpoints established two facts:

1. on a fixed graph skeleton, the two path voltages \((V_1,V_2)\) leave one companion dimension;
2. one designated exact determinant cuts that companion-only fibre generically.

A real common-boundary three-edge arm has more freedom: its two internal graph roots also vary.  With common endpoints fixed and exact edge level fixed, the local arm space has dimension five:
- two internal graph vertices;
- three companion-curve parameters.

This checkpoint proves that the already-retained physical state
\[
\boxed{
(V_1,V_2,\Omega_1,\Omega_2,\Omega_3)
}
\]
has generic rank five on that full arm space for **every fixed rational depressed cubic**
\[
P_\kappa(X)=X^3+\kappa X.
\]

Two explicit integer path skeletons suffice to cover all rational \(\kappa\).  Their exact 5-by-5 Jacobian determinants factor into rational functions whose numerator quadratics have no rational roots, while their smoothness/zero-level exceptional sets are disjoint.

Consequently:

> for every fixed rational cubic, on a nonempty Zariski-open subset of the clean three-edge common-boundary path space,
> \[
> \text{fixed }(V_1,V_2,\Omega_1,\Omega_2,\Omega_3)
> \Longrightarrow O_P(1)
> \]
> algebraic arms.

After the standard finite decoder/provenance lifting this is the usual \(M^{o(1)}\) physical path fibre.

Thus the m=5 branch no longer has a local path-dimension obstruction once the **existing determinant tuple** is retained.  The remaining issue is purely operator order: whether the scalar/path trace retains that tuple, or how much it costs to forget it.

---

## 1. Five-dimensional full arm space

Fix common graph endpoints
\[
X_0,\ X_3.
\]

Let the two internal graph vertices
\[
X_1,\ X_2
\]
vary.

The three graph edges are
\[
(D_i,C_i)
=
(X_{i-1},X_i),
\qquad i=1,2,3.
\]

For each edge choose a companion chord
\[
(A_i,B_i)
\]
on the common exact level
\[
P_\kappa(A_i)-P_\kappa(B_i)
-
P_\kappa(C_i)+P_\kappa(D_i)
=
t.
\tag{1}
\]

At a smooth point, use local parameters
\[
X_1,\ X_2,\ A_1,\ A_2,\ A_3.
\]

The implicit derivatives are
\[
dB_i
=
\frac{
P_\kappa'(A_i)dA_i
-
P_\kappa'(C_i)dC_i
+
P_\kappa'(D_i)dD_i
}{
P_\kappa'(B_i)
}.
\tag{2}
\]

Thus the local arm dimension is
\[
\boxed{5.}
\tag{3}
\]

---

## 2. Five already-physical coordinates

Write
\[
j_i=A_i-B_i,
\qquad
r_i=C_i-D_i,
\qquad
h_i=j_i-r_i.
\]

Strip the fixed nonzero common powers of \(t\) from the two additive B04 coordinates and use the normalized forms
\[
V_1
=
\sum_{i=1}^3
\frac{r_i}{h_i},
\tag{4}
\]
\[
V_2
=
\sum_{i=1}^3
\frac{
j_ir_i(A_i+B_i-C_i-D_i)
}{
h_i^3
}.
\tag{5}
\]

For each edge retain the exact Type-II determinant
\[
\Omega_i
=
j_iq_i'-r_iq_i,
\tag{6}
\]
where
\[
q_i=P_\kappa[A_i,B_i],
\qquad
q_i'=P_\kappa[C_i,D_i].
\]

Multiplying (4)--(5) by their common nonzero \(t,t^2\) scalars does not change rank on a nonzero-level component.

The candidate state is therefore
\[
\Phi
=
(V_1,V_2,\Omega_1,\Omega_2,\Omega_3):
\mathcal X\to\mathbb A^5.
\tag{7}
\]

---

## 3. Witness B — common level t=3(kappa+129)

Take graph skeleton
\[
-12\to-10\to-4\to-8
\]
and companion chords
\[
(-6,-11),\qquad
(11,2),\qquad
(4,5).
\]

Every edge has
\[
h_i=3
\]
and common exact level
\[
\boxed{
t_B=387+3\kappa=3(\kappa+129).
}
\tag{8}
\]

Differentiate the five coordinates (7) using (2).

The exact determinant of the 5-by-5 Jacobian factors as
\[
\boxed{
\det d\Phi_B
=
\frac{
4\left(
9363807679\kappa^2
+
3109640895600\kappa
+
93925838802240
\right)
}{
(\kappa+12)(\kappa+75)(\kappa+363)
}.
}
\tag{9}
\]

The numerator quadratic has discriminant
\[
6151852537056245801756160.
\tag{10}
\]

Modulo \(11\), this discriminant is
\[
10,
\]
a quadratic nonresidue.  Hence the numerator has **no rational root**.

So witness B is full rank for every rational \(\kappa\) except:
- the tangent-chart singular values
  \[
  -12,-75,-363;
  \]
- the zero-level value
  \[
  -129.
  \]

Put
\[
\mathcal E_B
=
\{-12,-75,-363,-129\}.
\tag{11}
\]

---

## 4. Witness C — common level t=14(kappa+52)

Take graph skeleton
\[
6\to-12\to-11\to-8
\]
and companions
\[
(8,12),\qquad
(5,-10),\qquad
(11,-6).
\]

Every edge has
\[
h_i=14
\]
and common exact level
\[
\boxed{
t_C=728+14\kappa=14(\kappa+52).
}
\tag{12}
\]

The exact 5-by-5 Jacobian determinant is
\[
\boxed{
\det d\Phi_C
=
\frac{
48600\left(
19909327\kappa^2
+
16938142335\kappa
+
3464142906672
\right)
}{
2401(\kappa+108)(\kappa+300)(\kappa+432)
}.
}
\tag{13}
\]

Its numerator discriminant is
\[
11025650146065933249.
\tag{14}
\]

Modulo \(29\), this is
\[
14,
\]
a quadratic nonresidue.  Therefore this numerator also has no rational root.

Witness C fails only at
\[
\mathcal E_C
=
\{-108,-300,-432,-52\}.
\tag{15}
\]

---

## 5. The exceptional parameter sets are disjoint

Directly,
\[
\boxed{
\mathcal E_B\cap\mathcal E_C
=
\varnothing.
}
\tag{16}
\]

Therefore for every rational \(\kappa\), at least one of witnesses B or C has simultaneously:
- nonzero common exact level;
- smooth companion tangent chart;
- nonzero 5-by-5 Jacobian.

Hence for every fixed rational depressed cubic,
\[
\boxed{
\operatorname{rank}
d(V_1,V_2,\Omega_1,\Omega_2,\Omega_3)
=
5
}
\tag{17}
\]
at some point of the universal three-edge common-boundary path family.

Thus the rank-five locus is a nonempty Zariski-open subset.

---

## 6. Generic finite fibre

The domain and target of \(\Phi\) both have dimension five.

On the rank-five open set, \(\Phi\) is locally quasi-finite.

Therefore
\[
\boxed{
\text{fixed common boundary, exact level, }
(V_1,V_2,\Omega_1,\Omega_2,\Omega_3)
\Longrightarrow
O_P(1)
\text{ algebraic arms}
}
\tag{18}
\]
outside a proper bounded-degree critical locus.

All standard clean conditions are themselves Zariski-open or finite-deletion conditions.  Thus on every live irreducible component meeting the rank-open set, the same local finite conclusion holds.

After the finite B03/C06 decoder sheets and physical lifting, (18) has the expected \(M^{o(1)}\) physical form.

---

## 7. A simpler edgewise explanation for the determinant strength

For one fixed graph chord \((C,D)\), put
\[
r=C-D,
\qquad
q'=P[C,D].
\]

On a fixed exact level \(t\), the companion score is
\[
jq=t+rq'.
\]

Hence
\[
q=\frac{t+rq'}j.
\]

The exact determinant satisfies
\[
\Omega
=
jq'-rq
=
jq'
-
r\frac{t+rq'}j.
\]

Therefore \(j\) solves
\[
\boxed{
q'j^2-\Omega j-r(t+rq')=0.
}
\tag{19}
\]

So fixed graph chord + fixed exact \(t\) + fixed exact \(\Omega\) leave at most two possible companion gaps \(j\).

For each gap, the cubic score equation
\[
P(B+j)-P(B)=t+P(C)-P(D)
\]
is a genuine quadratic in \(B\), hence has at most two solutions.

Thus one edge already has the absolute fibre
\[
\boxed{
\text{fixed graph chord, }t,\Omega
\Longrightarrow
\le4
\text{ companion chords}.
}
\tag{20}
\]

Equation (20) explains why the determinant triple is strong enough to complete the path once the graph geometry is also controlled.

---

## 8. m=5 consequence

The order-five branch has:
- common \(V_1\);
- varying \(V_2\);
- exact determinant colours already present in the hard-theta palette.

The current theorem proves that the missing path dimension can be filled entirely by **existing exact determinant data**, with no appeal to the m=8 Heisenberg coordinate on the generic m=5 component.

So the local geometric frontier is now:

\[
\boxed{
\text{m=5 local arm reconstruction is solved by }
(V_1,V_2,\Omega_1,\Omega_2,\Omega_3).
}
\]

The remaining difficulty is analytic/operator-theoretic:
the scalar trace does not automatically treat the determinant tuple as an orthogonal spectral coordinate.

---

## 9. Exact successor

The next task is no longer another path-fibre theorem.

It is to audit one selected scalar/return trace and answer:

> are the three designated edge determinants already retained as ordinary physical/Hilbert labels up to the point where the m=5 \(V_2\) collision is formed?

If yes, (18)--(20) give a bounded-charge realignment of the m=5 path state.

If the trace has already summed over one or more \(\Omega_i\), compute that synthesis norm explicitly.  That is the exact remaining m=5 placement loss.

No global STATUS.md or HANDOFF.md edit is made.
