# C02 checkpoint — singular pair-score rows cost only the cubic baseline in the canonical CRT source

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED positive cleanup on the canonical dual-prime zero-curl lower. Scalar eighth remains OPEN.

Continue
\`checkpoints/c02-pair-score-row-elliptic-classification.md\`.

For one good first prime \(p\), after depression there are at most three
singular pair-score rows:
\[
\Lambda=0
\]
or
\[
27\Lambda^2+16\kappa^3=0.
\]

The canonical single-pair CRT matrix has the physical matching property in
every p-row and every q-column.

Therefore, for one fixed eligible pair
\[
p,q\asymp n,
\]
the entire zero-curl rectangle mass involving **at least one singular
p-score row** is only
\[
\boxed{
O(pq^2)=n^{3+o(1)}.
}
\tag{1}
\]

The canonical excess on a hypothetical scalar counterexample is
\[
R_{p,q}\ge n^{3+\delta-o(1)}.
\tag{2}
\]

Hence the singular-row sector is power-negligible.

Consequently every heavy strip carrying a fixed-power portion of the live
canonical lower may be assumed to use two **smooth genus-one** p-score rows.

This removes the only rational/singular pair-score carrier from the live
strictness problem at no exponent cost.

---

## 1. One fixed row pair has at most q common columns

Fix two p-score rows
\[
i,i'.
\]

Because the CRT array has at most one selected physical pair in each cell,
for each q-column \(j\) there is at most one vertical record
\[
R_j=(U_{ij},U_{i'j}).
\]

Thus
\[
m_{i,i'}:=\#\{j:\text{both cells occupied}\}
\le q.
\tag{3}
\]

Every zero-curl rectangle supported on this row pair is an ordered pair of
common columns with the same exact vertical level.  Ignoring the level
condition only enlarges the count, so
\[
\boxed{
R(i,i')
\le m_{i,i'}^2
\le q^2.
}
\tag{4}
\]

No arithmetic estimate is used.

---

## 2. Only O(p) row pairs meet the singular menu

Let
\[
\mathcal S_p
\]
be the singular pair-score row set.

By the preceding classification,
\[
|\mathcal S_p|\le3.
\tag{5}
\]

The number of ordered row pairs
\[
(i,i')
\]
with
\[
i\in\mathcal S_p
\quad\text{or}\quad
i'\in\mathcal S_p
\]
is at most
\[
6p+O(1).
\tag{6}
\]

Using (4),
\[
\sum_{\substack{i,i'\\
i\in\mathcal S_p\ \text{or}\ i'\in\mathcal S_p}}
R(i,i')
\ll
p q^2.
\tag{7}
\]

Since
\[
p,q\asymp n,
\]
this is
\[
\boxed{
n^{3+o(1)}.
}
\tag{8}
\]

The same bound includes diagonal/zero-level overcount; positivity makes the
upper safe.

---

## 3. Comparison with the canonical lower

Main's dual-prime source gives, for almost every eligible root-scale
\((p,q)\),
\[
R_{p,q}
\ge
n^{3+\delta-o(1)}
\]
on the live zero-curl sector.

Subtracting (8) leaves
\[
\boxed{
R_{p,q}^{\rm smooth}
\ge
n^{3+\delta-o(1)}.
}
\tag{9}
\]

Thus the full fixed-power excess survives after requiring both p-score rows
to be smooth elliptic pair-score curves.

Applying the heavy-strip inverse after this deletion yields synchronized
root-private strips
\[
(i,i',h)
\]
with
\[
i,i'\notin\mathcal S_p.
\]

So both row curves are smooth genus one.

---

## 4. Why this matters

The rational-parametric exceptional geometry is now completely separated:

- singular zero row / nodal-cuspidal rows: paid by (8);
- smooth rows: genus one, no rational parametrization.

Therefore any remaining Young-critical exact-lift realization must operate
between two smooth elliptic p-score rows.

This is a stronger live hypothesis than merely “nonexceptional affine
line” and is available at no power loss.

The remaining strictness problem may now freely use:

1. the elliptic group law on both row curves;
2. exact integer translation by the common nonzero q-level \(h\);
3. the distinct q-column matching;
4. simultaneous-reduction / nonisogeny information if a carrier inverse
   produces a fixed bounded-degree correspondence.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
