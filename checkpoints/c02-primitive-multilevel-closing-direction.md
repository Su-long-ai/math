> **SUPERSEDED as a frontier by checkpoint 31.**  The p-adic reduction below is still a valid modular corollary on the p-unit chart, but the apparent \(p\mid h\) residual is not a real zero-voltage freedom.  Checkpoint 31 works directly with the exact rational voltage and proves a unique closing **exact projective direction** with no p-unit hypothesis whenever the selected B04 edges have nonzero integer \(L,r,h\).  Use checkpoint 31 for existence/uniqueness; use this file only when a residue direction modulo \(p\) is specifically needed for B01/A01 phase analysis.

# C02 checkpoint 30 — zero-tau cleanup and primitive p-adic unique-closing direction for mixed B04 voltage

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED on the B04 p-unit denominator chart; p-divisible selected-defect branch remains separate. Scalar eighth remains open.

Checkpoint 29 eliminates integer zero-defect record vertices and shows that
every remaining packed record cycle has a generic mixed-selector B04 lift.

Two further cleanups are useful before using the voltage arithmetically.

1. All exact-\(\tau=0\) transition edges may be deleted at negligible cost.
2. On the B04 p-unit denominator chart, a zero multilevel voltage determines
   any edge direction whose level has minimal p-adic valuation from all the
   other edge directions.

The second statement is an all-height, multi-level version of the earlier
unique-closing-slope theorem.  It handles arbitrary common p-adic content
among the exact switching frequencies and the vertical level \(t_0\).

It does **not** cover a selected B04 edge with
\[
p\mid h(e).
\]
That congruence-degenerate branch is kept explicit.

## 1. Delete exact tau=0 edges

On the fixed-level physical record graph, checkpoint 24 defines
\[
A(q)=T(U(q)).
\]

For a record transition
\[
q\leftrightarrow q',
\]
\[
\tau=A(q')-A(q).
\]

Thus
\[
\tau=0
\]
means that both endpoint records lie in the same exact potential fibre
\[
A(q)=C.
\]

Checkpoint 24 proves
\[
\boxed{
m_C:=\#\{q:A(q)=C\}\le M^{o(1)}.
}
\tag{1}
\]

The total number of record vertices is
\[
\sum_Cm_C\le n^{2+o(1)}.
\]

Because the record graph is simple, the total number of zero-frequency edges
is bounded by
\[
\sum_C\binom{m_C}{2}
\le
\frac12
\left(\max_Cm_C\right)
\sum_Cm_C.
\]

Hence
\[
\boxed{
\#\{e:\tau(e)=0\}
\le n^{2+o(1)}.
}
\tag{2}
\]

Deleting all such edges from a maximal bad record graph with
\[
n^{2+\delta-o(1)}
\]
edges is negligible.

Therefore the cycle packing of checkpoints 24--29 may be rerun with
\[
\boxed{\tau_i\ne0}
\tag{3}
\]
on every horizontal record-transition edge.

## 2. Mixed B04 path notation

Take one generic mixed-selector B04 lift from checkpoint 28.

For every B04 edge \(e\), let

- \(L_e\) be its exact level:
  \[
  L_e=
  \begin{cases}
  \tau_i,&e\text{ horizontal},\\
  t_0,&e\text{ vertical};
  \end{cases}
  \]
- \(\varepsilon_e\in\{\pm1\}\) be its traversal sign;
- \(r_e,j_e,h_e=j_e-r_e\) be its B04 gap invariants.

The exact all-unity voltage is
\[
\boxed{
V
=
\sum_e
\varepsilon_e
L_e\frac{r_e}{h_e}.
}
\tag{4}
\]

On the p-unit denominator chart assume
\[
\boxed{
p\nmid r_ej_eh_e
\quad\text{for every selected edge }e.
}
\tag{5}
\]

This is precisely the unit regime in which the modular B04 line direction is
well-defined.

Define
\[
\boxed{
\alpha_e
\equiv
j_er_e^{-1}
\pmod p.
}
\tag{6}
\]

Since
\[
h_e=j_e-r_e,
\]
condition (5) gives
\[
\alpha_e\ne1
\]
and
\[
\boxed{
\frac{r_e}{h_e}
\equiv
\frac1{\alpha_e-1}
\pmod p.
}
\tag{7}
\]

## 3. Remove the common p-adic content of the edge levels

All levels in the mixed path are nonzero:
\[
t_0\ne0,
\qquad
\tau_i\ne0.
\]

Let
\[
\boxed{
\nu
=
\min_e v_p(L_e).
}
\tag{8}
\]

Write
\[
L_e=p^\nu \ell_e.
\]

Then every \(\ell_e\) is an integer and at least one is a p-unit:
\[
\boxed{
\exists e_0:\quad
p\nmid\ell_{e_0}.
}
\tag{9}
\]

If the exact B04 voltage vanishes,
\[
V=0,
\]
divide (4) by \(p^\nu\):
\[
\sum_e
\varepsilon_e
\ell_e
\frac{r_e}{h_e}
=0.
\tag{10}
\]

Reduce modulo \(p\).  Using (7),
\[
\boxed{
\sum_e
\varepsilon_e
\frac{\ell_e}{\alpha_e-1}
\equiv0
\pmod p.
}
\tag{11}
\]

This is the primitive modular shadow of the exact multilevel voltage.

## 4. Unique closing direction at a minimal-valuation edge

Choose one edge
\[
e_0
\]
for which
\[
v_p(L_{e_0})=\nu.
\]

Then
\[
\ell_{e_0}\not\equiv0\pmod p.
\]

Fix all data in (11) except \(\alpha_{e_0}\).  Put
\[
R
=
-
\sum_{e\ne e_0}
\varepsilon_e
\frac{\ell_e}{\alpha_e-1}.
\tag{12}
\]

Equation (11) requires
\[
\varepsilon_{e_0}
\frac{\ell_{e_0}}{\alpha_{e_0}-1}
=
R.
\tag{13}
\]

If
\[
R=0,
\]
there is no solution, because the numerator is a p-unit and
\(\alpha_{e_0}\ne1\).

If
\[
R\ne0,
\]
then
\[
\boxed{
\alpha_{e_0}
=
1+
\varepsilon_{e_0}\ell_{e_0}R^{-1}
\pmod p.
}
\tag{14}
\]

Therefore:

> **Primitive p-adic unique-closing-direction theorem.**  
> On the p-unit B04 chart, after the exact edge levels and all but one
> selected edge direction are fixed, any edge whose exact level has minimal
> p-adic valuation has at most one modular direction compatible with zero
> multilevel voltage.

No projective-height bound is used.

## 5. Why this covers the all-tau-divisible branch

Suppose every horizontal frequency satisfies
\[
p\mid\tau_i.
\]

This does not make (11) vacuous.

If
\[
v_p(t_0)
<
\min_i v_p(\tau_i),
\]
then a vertical edge realizes the minimal valuation and its direction is
uniquely forced.

If the horizontal and vertical levels share a larger common p-power, (8)
simply removes it first.

If one or more horizontal \(\tau_i\)'s realize the minimal valuation, one of
their directions is uniquely forced instead.

Thus the theorem does not require a p-unit switching frequency.

## 6. Constant-selector special case

If the record cycle admits an all-outer or all-inner selector, there are no
vertical edges.

For example, in the all-outer case
\[
V
=
\sum_i
\varepsilon_i
\tau_i
\frac{r_i^U}{u_i}.
\]

Let
\[
\nu=\min_i v_p(\tau_i).
\]

Then zero voltage implies
\[
\boxed{
\sum_i
\varepsilon_i
\frac{\tau_i/p^\nu}{\alpha_i^U-1}
\equiv0\pmod p,
}
\tag{15}
\]
and any minimal-valuation horizontal slope is uniquely determined by the
others.

This recovers the earlier fixed-level canonical closing-slope phenomenon as
a special case, but now the exact levels may all be different.

## 7. The remaining congruence-degenerate branch

The argument above requires
\[
p\nmid h_e
\]
for every selected B04 edge.

Checkpoint 29 only removes the integer equality
\[
h_e=0.
\]

It does **not** prove that a nonzero selected defect is automatically a
p-unit.

Therefore a cycle for which every admissible mixed selector necessarily uses
some
\[
p\mid h_e
\]
belongs to a distinct congruence-degenerate branch.

No statement in this checkpoint charges or discards that branch.

The next local target is to show that, after the cleaned first-prime root
selection and row normalization, edges with
\[
p\mid h^U
\quad\text{and}\quad
p\mid h^V
\]
have small total load, or else yield a rigid equal-pair-sum residue class.

## 8. Updated monodromy frontier

On the p-unit mixed-selector branch, every zero-voltage packed cycle now has
a **unique closing modular direction** at any edge of minimal level
valuation.

Thus a supercritical zero-voltage family through the shared physical anchor
must spread in at least one of:

- the exact level-valuation pattern;
- the remaining edge directions;
- the selector word;
- or the congruence-degenerate \(p\mid h\) branch.

The first three are legitimate inputs to the existing B01/A01
direction-height and phase machinery.

The only new arithmetic branch introduced by this checkpoint is the last
one, where the selected pair-sum displacement is nonzero as an integer but
zero modulo the first prime.

No scalar-eighth closure is claimed.
