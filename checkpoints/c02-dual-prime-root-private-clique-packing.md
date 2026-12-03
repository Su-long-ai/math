# C02 checkpoint — the full dual-prime zero-curl excess packs into polynomial root-private same-level cliques

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED constant-fraction packing theorem on the canonical positive dual-prime source. Scalar eighth remains OPEN.

Continue
\`checkpoints/c02-dual-prime-root-private-same-level-clique.md\`.

At one eligible typical pair
\[
p,q\asymp n,
\]
the canonical frozen one-pair-per-CRT-cell matrix has
\[
R_{p,q}\ge n^{3+\delta-o(1)}
\tag{1}
\]
true zero-curl rectangles.

For each ordered pair of distinct p-rows \((i,i')\) and each nonzero exact
vertical level \(h\), let
\[
\mathcal V_{i,i',h}
=
\{V_j=(U_{ij},U_{i'j}):h_j=h\},
\qquad
m_{i,i'}(h)=|\mathcal V_{i,i',h}|.
\tag{2}
\]

Then, after the already-paid diagonal / \(h=0\) terms,
\[
R_{p,q}
\asymp
\sum_{i\ne i'}\sum_{h\ne0}m_{i,i'}(h)^2
\tag{3}
\]
up to absolute orientation constants.

The previous checkpoint proves that inside **every** cell (2), each physical
root occurs in at most two records.  Hence its record-conflict graph has
maximum degree at most four.

This yields a global strengthening:

> for every nonzero same-level cell choose one root-private colour class
> \[
> \mathcal F_{i,i',h}\subset\mathcal V_{i,i',h}.
> \]
> Then
> \[
> |\mathcal F_{i,i',h}|\ge \frac15m_{i,i'}(h)
> \tag{4}
> \]
> and therefore
> \[
> \boxed{
> \sum_{i\ne i'}\sum_{h\ne0}
> |\mathcal F_{i,i',h}|^2
> \ge
> \frac1{25}
> \sum_{i\ne i'}\sum_{h\ne0}m_{i,i'}(h)^2.
> }
> \tag{5}
> \]

Thus a constant fraction of the entire positive zero-curl rectangle mass
may be assumed to live inside **pairwise-root-disjoint same-level q-native
cliques**, cell by cell.

Moreover all cells of size
\[
m<n^{\delta/2}
\]
together contribute only
\[
n^{3+\delta/2+o(1)},
\]
which is power-negligible relative to (1).  Hence the fixed-power excess can
be restricted to cells for which
\[
\boxed{
|\mathcal F_{i,i',h}|
\ge n^{\delta/2-o(1)}.
}
\tag{6}
\]

So the canonical broad-code residual is not a diffuse collection of tiny
same-level fibres.  Up to constant/power-negligible loss it is a union of
polynomial-size, root-private, exact-q-level cliques.

---

## 1. Global same-level mass ledger

For one ordered p-row pair \((i,i')\), every common q-column belongs to
exactly one integer level \(h_j\).  Therefore
\[
\sum_hm_{i,i'}(h)
\le q.
\tag{7}
\]

There are at most \(p^2\) ordered row pairs.  Hence
\[
\boxed{
\sum_{i,i'}\sum_hm_{i,i'}(h)
\le p^2q
=
n^{3+o(1)}.
}
\tag{8}
\]

This is a literal count of vertical q-record occurrences in the frozen CRT
matrix.

The diagonal \(j=j'\) contributes at most the quantity in (8), and the
exact-zero vertical lane has already been separated in the canonical main
source.  Thus the fixed-power lower (1) implies
\[
\boxed{
\sum_{i\ne i'}\sum_{h\ne0}m_{i,i'}(h)^2
\ge n^{3+\delta-o(1)}.
}
\tag{9}
\]

---

## 2. Root conflict has degree at most four in every cell

Fix one cell
\[
\mathcal V=\mathcal V_{i,i',h}.
\]

By the row-matching property of the one-pair-per-cell matrix, one physical
root occurs in at most one cell of row \(i\) and at most one cell of row
\(i'\).  Therefore it occurs in at most two records of \(\mathcal V\).

Each record contains four distinct roots.  In the conflict graph joining
records which share a root, each of those four roots can create at most one
neighbor.  Hence
\[
\Delta_{\rm conf}\le4.
\tag{10}
\]

Greedy coloring gives at most five independent color classes.  Choosing a
largest one gives (4).

Every two records in the chosen class use eight distinct roots and have the
same exact nonzero q-native level \(h\), hence form one genuine zero-curl
rectangle.

---

## 3. Pair mass survives at constant scale

For one cell,
\[
|\mathcal F|^2
\ge \frac1{25}m^2.
\tag{11}
\]

Sum (11) over all cells.  The classes are selected independently, so no
compatibility across different \((i,i',h)\)'s is required for a positive
upper/lower restriction.  This proves (5).

Combining (5) and (9),
\[
\boxed{
\sum_{i\ne i'}\sum_{h\ne0}
|\mathcal F_{i,i',h}|^2
\ge n^{3+\delta-o(1)}.
}
\tag{12}
\]

Thus root-privacy costs no exponent and only an absolute factor.

---

## 4. Small same-level cells are negligible

Fix
\[
M_0=n^{\delta/2}.
\]

The square mass of all cells with
\[
m_{i,i'}(h)<M_0
\]
is bounded using (8):
\[
\sum_{m<M_0}m^2
\le
M_0\sum m
\le
n^{3+\delta/2+o(1)}.
\tag{13}
\]

This is
\[
o(n^{3+\delta-o(1)}).
\]

Therefore after deleting all small cells, (9) still holds at the original
fixed-power exponent:
\[
\boxed{
\sum_{\substack{i\ne i',\,h\ne0\\
m_{i,i'}(h)\ge n^{\delta/2}}}
m_{i,i'}(h)^2
\ge
n^{3+\delta-o(1)}.
}
\tag{14}
\]

For every retained cell, its chosen root-private class satisfies
\[
|\mathcal F|
\ge
m/5
\ge
n^{\delta/2-o(1)},
\]
which proves (6).

---

## 5. Weighted positive version

Let a fixed same-level cell carry arbitrary nonnegative record weights
\[
\omega_j\ge0.
\]
The same five-coloring gives one root-private color with
\[
\boxed{
\sum_{j\in\mathcal F}\omega_j
\ge
\frac15\sum_{j\in\mathcal V}\omega_j.
}
\tag{15}
\]

Consequently its positive ordered-pair mass obeys
\[
\boxed{
\left(\sum_{j\in\mathcal F}\omega_j\right)^2
\ge
\frac1{25}
\left(\sum_{j\in\mathcal V}\omega_j\right)^2.
}
\tag{16}
\]

So the constant-fraction packing survives insertion of the genuine
nonnegative physical cell weights.

For a coherent complex same-level sum, a fixed angular-sector refinement
before the five-coloring gives the analogous constant-loss phase-aligned
root-private subfamily, as recorded in the preceding checkpoint.

---

## 6. Interaction with the cross-prime curve payment

Main's
\`notes/support-cross-prime-rich-carrier-incidence.md\`
already pays the sector in which a same-\(h\) cell has a power-dominant
subset on bounded-degree characteristic-zero curves, once the curve
occupancy is above the square-root threshold.

The classes in (6) have polynomial size, and a positive fraction of one
such class lying on one fixed bounded-degree exact curve is automatically a
rich carrier whenever that fraction exceeds the main theorem's threshold.

Thus after removing the paid curved sector, the surviving lower (12) may be
viewed as a packing of polynomial root-private same-level cliques which are
simultaneously **curve-poor** in the precise sense of the main incidence
theorem.

No new curve is asserted to exist.

---

## 7. Updated canonical residual

The dual-prime projection-order gap can now be retyped as follows.

A scalar excess forces, at almost every typical \((p,q)\), a family of
cells
\[
(i,i',h),\qquad q\mid h\ne0,
\]
carrying total squared mass \(n^{3+\delta-o(1)}\), such that after constant
loss:

1. every active cell contains at least \(n^{\delta/2-o(1)}\) q-native
   records;
2. those records are pairwise physically root-disjoint;
3. every pair is a genuine eight-distinct zero-curl rectangle;
4. the original p-row pair and exact integer h are retained;
5. the unpaid branch is curve-poor under the existing cross-prime carrier
   theorem.

Therefore the remaining \(\ell^1_{\tau,z}\to\ell^2_{\tau,z}\) fault line is
not caused by tiny fibres, root reuse, or one rich bounded-degree exact
carrier.

The next theorem must exploit coupling **between** the many native-code
edges of these root-private curve-poor cliques (or between several such
cliques), using an already-physical signed/return coordinate.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
