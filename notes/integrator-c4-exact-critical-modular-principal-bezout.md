# Main integrator — exact-critical curve plus modular principal Bézout gives a full-power short-C4 cut

**Status: PROVED generic mixed exact/modular cut.**  On the Jacobian-critical double-principal branch, once the exact characteristic-zero critical equation is first reduced to the unread transition's fixed-score raw plane, the *other* literal B09 principal congruence may be intersected with that exact curve over the native finite field.  If the two plane polynomials have no common component modulo \(p\), the unread transition has only \(O_P(1)\) physical completions on the bank-first root-injective carrier.  This single mixed cut saves more than the missing \(n^{-1}\) on a top high book.  The unrestricted scalar eighth remains OPEN only on the common-component / coefficient-degenerate residual.

This is the lawful replacement for the invalid “two characteristic-zero curves” argument in
\`successor-c4-critical-two-curve-high-book-reduction.md\`.

---

## 1. Expose a critical double-principal prefix

Work on the top private-\(C_4\) branch at the bank-first native prime
\[
p\asymp n,\qquad p\mid t_0,
\]
with global \(p\)-root injectivity.

Take the two root-disjoint B09 pairings
\[
(E_{02},E_{13}),
\qquad
(E_{03},E_{12}).
\]

Expose

- the complete first pair \(E_{02},E_{13}\);
- the source matching roots;
- the transition \(E_{03}\);
- every role/score/hollow prefix datum needed below.

Keep only
\[
S:=E_{12}
\]
unread.

Its exact nonzero physical transition increment is fixed.

On the surviving high-book top branch,
\[
\boxed{
B_{12}\ge n^{3/2-o(1)}.
}
\tag{1}
\]

We are on the simultaneous-principal critical branch:
\[
H_1=H_2=1\pmod p,
\qquad
\mathfrak J_{\rm hol}=0
\]
with \(\mathfrak J_{\rm hol}\) the characteristic-zero Jacobian numerator from the generic codimension-two theorem.

---

## 2. Finite fixed-score raw cover

For the unread four-root transition \(S\), use the genuine raw coordinates
\[
(A,B,D_S),
\]
where \(D_S\ne0\) is already fixed exactly.

Away from the already-paid repeated-root / moment-degenerate charts, the four physical roots of \(S\) form a bounded-degree algebraic cover of the raw plane
\[
\mathbf A^2_{A,B}.
\]

All degrees depend only on the fixed cubic.

Thus any bounded-degree polynomial condition in the four unread roots may be pushed to the raw plane by algebraic norm/resultant, with bounded degree.

---

## 3. Exact Jacobian curve on the raw plane

Apply that finite-cover norm to the exact integer polynomial
\[
\mathfrak J_{\rm hol}.
\]

Obtain
\[
\boxed{
G_{\rm crit}(A,B)\in\mathbf Z[A,B].
}
\tag{2}
\]

Every physical critical completion satisfies
\[
G_{\rm crit}(A,B)=0
\]
over the integers.

Split as usual.

### Exact coefficient-degenerate branch

If
\[
G_{\rm crit}\equiv0,
\tag{3}
\]
the exposed prefix lies on the stricter characteristic-zero coefficient carrier obtained by vanishing all coefficients of the norm.

This branch remains a residual below.

### Nonzero branch

Assume
\[
G_{\rm crit}\not\equiv0.
\tag{4}
\]

Divide by its integer content and fix the resulting primitive polynomial.
After excluding the fixed finite bad-prime set coming from the raw-cover discriminant/denominators, its reduction
\[
\overline G_{\rm crit}\in\mathbf F_p[A,B]
\]
is nonzero.

Factorization is not required; it has only \(O_P(1)\) irreducible components.

---

## 4. Keep the second principal equation genuinely modular

The unread transition \(S=E_{12}\) also satisfies the literal second B09 principal equation
\[
H_2(E_{03},E_{12})=1
\pmod p.
\tag{5}
\]

Clear only the already-live B09 denominators and take the algebraic norm over the same finite raw cover.

This produces a bounded-degree polynomial
\[
\boxed{
F_{\rm prin}(A,B)\in\mathbf F_p[A,B]
}
\tag{6}
\]
such that every live physical principal completion satisfies
\[
F_{\rm prin}(A,B)=0
\pmod p.
\tag{7}
\]

No lift of (7) to an integer equality is asserted.

If the norm is identically zero on the raw plane, route immediately to the modular principal-component residual below.

---

## 5. Coprime mixed branch: Bézout gives O(1) residues

Assume
\[
\boxed{
\gcd_{\overline{\mathbf F}_p}
(\overline G_{\rm crit},F_{\rm prin})=1.
}
\tag{8}
\]

Then the two plane curves have no common irreducible component.

By Bézout, the number of geometric intersections is
\[
O_P(1).
\tag{9}
\]

Hence there are only
\[
O_P(1)
\]
possible raw residue pairs
\[
(A,B)\pmod p.
\]

The fixed-score raw cover has bounded degree, so there are only
\[
O_P(1)
\]
possible four-root residue transitions \(S\).

Because the physical carrier is globally \(p\)-root-injective, every residue root has at most one physical lift.

Therefore
\[
\boxed{
\#\{E_{12}\text{ in the high book satisfying criticality + }H_2=1\}
=
O_P(1).
}
\tag{10}
\]

---

## 6. This single mixed cut already exceeds the missing power

Before the mixed cut, the unread transition comes from a rooted private book of size (1):
\[
B_{12}\ge n^{3/2-o(1)}.
\]

Equation (10) replaces that factor by \(O_P(1)\).

Thus the relative saving is
\[
\boxed{
B_{12}^{-1}M^{o(1)}
\le
n^{-3/2+o(1)}.
}
\tag{11}
\]

The top private-\(C_4\) principal ledger only lacks one power \(n^{-1}\).

Therefore the entire coprime mixed exact/modular critical sector is safely below target **without using**:

- a second native prime;
- the first-pair KST half-power;
- a fake characteristic-zero lift of \(H_2=1\);
- any marginal source-\(\mu\), repaired-\(\Psi\), or switched-level compression.

---

## 7. Exact remaining residual

The only unread-transition branches not covered by (10) are:

### A. Exact critical norm degeneracy
\[
G_{\rm crit}\equiv0.
\tag{12}
\]

This is a finite list of characteristic-zero coefficient equations in the exposed prefix.

### B. Modular principal norm degeneracy
\[
F_{\rm prin}\equiv0
\tag{13}
\]
on a raw-cover component.

### C. Common-component branch
\[
\boxed{
\gcd(\overline G_{\rm crit},F_{\rm prin})\ne1.
}
\tag{14}
\]

In case C, one irreducible component of the reduction of the **exact**
critical curve is contained in the literal modular principal locus.

This is a much stricter object than either condition alone.

---

## 8. Prefix-visible subresultant selector for the common-component branch

Because both plane degrees are \(O_P(1)\), common-component failure (14) is detected by a fixed finite collection of subresultant / Sylvester-minor conditions in their coefficients.

The coefficients of \(G_{\rm crit}\) are polynomial-height integers determined by the exposed physical prefix.

After clearing the fixed B09 denominators, the coefficients of the principal norm arise from polynomial-height integer expressions reduced modulo \(p\).

Therefore there is a fixed finite list of polynomial-height prefix integers
\[
\boxed{
\mathscr S_1(\text{prefix}),\ldots,\mathscr S_J(\text{prefix})
}
\tag{15}
\]
such that a common component implies
\[
\boxed{
p\mid \mathscr S_j(\text{prefix})
\quad
\text{for every }j.
}
\tag{16}
\]

If at least one \(\mathscr S_j\) is nonzero, the native prime is attached to one exact low-height prefix selector.

If all vanish exactly, the prefix lies on a stricter characteristic-zero common-factor carrier.

Thus the common-component residual naturally splits into

1. an attached-prime exact-selector branch;
2. an exact characteristic-zero component-containment branch.

No claim that either branch is already globally paid is made here.

---

## 9. Relation to the modular rank-one escape

If the first principal graph also lies on its dimension-two modular rank-one escape, nothing in Sections 3--6 changes.

The mixed cut uses only

- the exact Jacobian critical curve for the unread second-pair transition;
- the *second* literal principal congruence on that same unread transition.

Therefore even a rank-one escape on the first root-disjoint pairing is harmless unless the second principal equation contains a component of the exact critical curve modulo \(p\).

So the true difficult intersection is narrower than
\[
\text{“rank-one escape + Jacobian critical.”}
\]

It is
\[
\boxed{
\text{literal principal congruence contains an exact-critical raw component mod }p
}
\tag{17}
\]
(or the exact norm is coefficient-degenerate).

---

## 10. Updated short-C4 frontier

**Paid:**

- all generic double-principal components;
- all critical prefixes with nonzero \(G_{\rm crit}\) for which the second principal norm is coprime to \(\overline G_{\rm crit}\).

**Live:**

- exact coefficient-degenerate critical prefixes;
- modular principal-component containment (14), equivalently the attached subresultant selector (16) or its exact vanishing carrier.

This is the sharpest current short-\(C_4\) residual.

**Main scalar eighth remains OPEN.**
