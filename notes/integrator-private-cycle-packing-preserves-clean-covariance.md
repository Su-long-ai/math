# Main integrator — the private-cycle packing preserves the selected clean covariance mass

**Status: PROVED clean-pair lower/provenance on the C08 jointly selected exact level.**  The edge-disjoint private-cycle packing need not preserve the multiplicative cycle-product moment for this purpose.  It is used only as an auxiliary witness attachment to the already-selected endpoint-disjoint covariance states.  Because C08 gives a power gap
\[
D_t\ge n^{1+\delta-o(1)}A_t,
\]
the \(O(n^{1+1/k+o(1)})\) unpacked record remainder can destroy only a power-small fraction of \(D_t\).  The unrestricted scalar eighth remains OPEN at the remaining signed/coherence lower.

---

## 1. The jointly selected clean exact level

Use C08 checkpoint 13.

There is one exact nonzero level \(t=t_*\) with
\[
A_t
=
\sum_g\frac{C_g(t)}{N_g}
\ge
n^{1+\delta-o(1)}
\tag{1}
\]
and endpoint-disjoint, different-row covariance mass
\[
\boxed{
D_t
\ge
n^{1+\delta-o(1)}A_t.
}
\tag{2}
\]

In particular
\[
D_t\ge n^{2+2\delta-o(1)}.
\]

Every fixed-\(t\) record \(R\) has its original positive weight
\[
\boxed{
w_R=\frac1{N_{g(R)}}\le1.
}
\tag{3}
\]

The mass \(D_t\) is a weighted sum of ordered record pairs
\[
(R,S)
\]
which already satisfy

- \(g(R)\ne g(S)\);
- the two four-root records are endpoint-disjoint.

No shared-root cleanup is needed below: it is already built into \(D_t\).

---

## 2. Run the private induced-cycle packing geometrically

Assume the paid-short-\(C_4\) branch on which the long private-necklace theorem applies.

Use the prepared fixed-\(t\) working graph with the same

- full-original ambient graph for hole tests;
- endpoint-private true witnesses;
- bank-first root-injective mark;
- finite role/rainbow/conflict refinements.

The greedy private-cycle theorem may be rerun after deleting selected working edges.

Choose
\[
k>1+\frac{32}{\delta},
\]
so in particular
\[
\frac1k<\delta.
\tag{4}
\]

Continue selecting genuine private induced \(2k\)-cycles and deleting only their working edges until the residual working graph has at most
\[
\boxed{
R_0
\le
M^{o(1)}n^{1+1/k}
}
\tag{5}
\]
record-edges.

Let
\[
E_{\rm pack}
\]
be the set of records covered by the selected edge-disjoint private necklaces and
\[
E_{\rm rem}
\]
the uncovered records.

Equation (5) is purely geometric; no row-weight dyad is required for the covariance estimate below.

---

## 3. Weighted mass of the uncovered records

By (3) and (5),
\[
\boxed{
W_{\rm rem}
:=
\sum_{R\in E_{\rm rem}}w_R
\le
M^{o(1)}n^{1+1/k}.
}
\tag{6}
\]

The total fixed-level record mass is \(A_t\).

For one removed record \(R\), the total positive weight of **all** possible same-\(t\) record partners is at most
\[
w_R A_t.
\]

Therefore the total covariance-pair mass with at least one endpoint in \(E_{\rm rem}\) is at most
\[
\boxed{
2W_{\rm rem}A_t.
}
\tag{7}
\]

This intentionally ignores the different-row and endpoint-disjoint restrictions, so it is a valid upper bound for the clean mass lost from \(D_t\).

---

## 4. The loss is power-small relative to D_t

Combine (2), (6), and (7):
\[
\frac{2W_{\rm rem}A_t}{D_t}
\le
M^{o(1)}
n^{-(\delta-1/k)}.
\tag{8}
\]

By (4), the exponent is strictly negative.

Hence
\[
\boxed{
D_t^{\rm pack}
:=
\sum_{\substack{
R,S\in E_{\rm pack}\\
g(R)\ne g(S)\\
R,S\text{ endpoint-disjoint}
}}
w_Rw_S
\ge
\left(
1-
n^{-(\delta-1/k)+o(1)}
\right)D_t.
}
\tag{9}
\]

So the edge-disjoint private-cycle packing retains a \(1-o(1)\) fraction of the **actual selected clean covariance mass**, even though it can lose a fixed-power fraction of the multiplicative cycle-product moment.

There is no contradiction with
\`integrator-edge-disjoint-packing-cycle-moment-normalization-correction.md\`:
the two statements concern different quantities.

---

## 5. Root each selected cycle at its physical record

Because the selected private necklaces are pairwise edge-disjoint, every
\[
R\in E_{\rm pack}
\]
lies in exactly one selected necklace.

Root and orient that necklace at \(R\).  Denote the resulting rooted private cycle by
\[
\mathcal C_R.
\]

Then
\[
\boxed{
R\longmapsto\mathcal C_R
}
\tag{10}
\]
is injective as a rooted-cycle map.

Every \(\mathcal C_R\) retains

- all true integer roots;
- all endpoint-private witnesses;
- both translated rosters;
- every full-original missing corner;
- the exact hard level \(t\);
- the bank-first root-injective first prime;
- all deterministic B09/A02/role data.

Thus a retained covariance state
\[
(R,S)
\]
from (9) maps injectively to a pair of rooted true private cycles
\[
(\mathcal C_R,\mathcal C_S)
\]
which is clean at the distinguished root position.

---

## 6. Exact clean pair-cycle lower at the distinguished covariance position

Give the rooted pair
\[
(\mathcal C_R,\mathcal C_S)
\]
the **distinguished covariance atom**
\[
w_Rw_S.
\]

No complementary cycle-edge product is inserted in this statement; the cycles are auxiliary physical witnesses.

Then (9) gives
\[
\boxed{
\sum_{\substack{
R,S\in E_{\rm pack}\\
\text{clean}
}}
w_Rw_S
=
D_t^{\rm pack}
=
(1-o(1))D_t.
}
\tag{11}
\]

Thus the clean pair-cycle sector at the distinguished covariance position has the same power-scale lower as the original C08 clean covariance source.

This is exactly the clean-sector provenance that was left open by the pair-cycle **upper/placement** theorem.

---

## 7. Why cycle-product preservation is not needed here

There are now two different lawful uses of private cycles.

### Cycle-moment use

If a proof needs the positive moment
\[
\sum_C\prod_{e\in C}w_e,
\]
then an edge-disjoint packing may lose a fixed power and one must use the complete overlapping weighted-cycle Hilbert/Schatten representation.

### Covariance-witness use

For the present clean-lower step, the positive source is already
\[
D_t
\]
on record pairs.

The private cycles are attached only to retain a genuine closed physical word / B09 provenance for each distinguished record.

Then the relevant mass is (11), and the edge-disjoint packing is ideal: it makes the rooted attachment injective while losing only the sparse remainder (5).

The two normalizations must not be mixed.

---

## 8. What is now closed in long P0-C

The following lower/provenance questions are now paid on the same exact level:

1. different-row mass: built into \(D_t\);
2. endpoint-disjointness: built into \(D_t\);
3. private induced closed-word provenance: supplied by (10);
4. bank-first root injectivity: retained by the working graph;
5. record-to-cycle replication: injective after rooting;
6. loss from uncovered records: power-small by (8).

So the clean pair-cycle **mass concentration** gate is closed.

---

## 9. What still remains

Equation (11) is a positive norm/mass lower.

It does **not** by itself imply that the particular centered literal-B09 /
all-\(\delta\) quadratic form has comparable absolute value.

The remaining long signed obstruction is therefore purely:

\[
\boxed{
\text{coherence / signed lower on the clean rooted pair-cycle family}.
}
\tag{12}
\]

Equivalently, one must connect the C08 positive covariance lower \(D_t^{\rm pack}\) to either

- a large nonprincipal character-retained two-port/Schatten form; or
- a principal physical subfamily which is itself target-scale-payable;

without taking absolute values before the shared character/projector is imposed.

No further root-privacy, copy-load, cycle-weight or clean-sector localization theorem is needed.

**Main scalar eighth remains OPEN.**
