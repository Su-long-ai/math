# C03 checkpoint 112 — generic \(B_h\) thinning cannot precede the carry-rainbow Janzer cycle at the available exponent

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exponent no-go for a tempting zero-holonomy shortcut. Scalar eighth remains OPEN.

C08 now strengthens the fixed-label multicarry reduction to a bounded **carry-rainbow** boundary cycle. If its exact carry holonomy is zero, one obtains a genuine off-diagonal relation
\[
D_1+D_3+\cdots+D_{2k-1}
=
D_2+D_4+\cdots+D_{2k}
\tag{1}
\]
among \(2k\) pairwise distinct literal carries.

C01's weighted \(B_h\) partition theorem suggests a tempting shortcut:

> first thin the carry colours to a \(B_h\)-set, then run Janzer, so every bounded cycle automatically has nonzero carry holonomy.

At the current broad-carry exponents this does **not** work in general.

The loss in the universal \(B_h\) extraction is larger than the density margin needed to force the later cycle.

More precisely, suppose the original colour family has
\[
R=K^{\rho-o(1)}
\]
distinct carries, each colour class contributing
\[
K^{1-o(1)}
\]
boundary edges on \(O(K)\) vertices.

The broad-carry construction has
\[
\rho=\eta/2>0,
\]
and in fact \(\rho\le 1/2+o(1)\), but the no-go below already holds for every \(\rho\le1\).

A generic \(B_h\) extraction retains only
\[
R^{1/(2h-1)}
=
K^{\rho/(2h-1)-o(1)}
\]
colours. Hence the thinned graph has only
\[
K^{1+\rho/(2h-1)-o(1)}
\]
edges.

To force a \(C_{2k}\) on \(O(K)\) vertices by the same Janzer/Moore threshold one needs
\[
\frac{\rho}{2h-1}>\frac1k.
\tag{2}
\]

But to ensure that the \(B_h\) property forbids the zero-holonomy relation of a \(2k\)-cycle, one must have
\[
h\ge k.
\tag{3}
\]

Combining (2)–(3) would require
\[
\rho>\frac{2h-1}{k}
\ge
\frac{2k-1}{k}
=
2-\frac1k
>1
\qquad(k\ge2),
\]
which is impossible in the present regime.

Therefore:

\[
\boxed{
\text{universal }B_h\text{ thinning}
\;\to\;
\text{Janzer}
\text{ cannot be the generic proof of nonzero carry holonomy.}
}
\tag{4}
\]

The correct proof order is the one C08 has already reached:

\[
\boxed{
\text{keep the full broad carry family}
\to
\text{extract a carry-rainbow cycle}
\to
\text{classify its }m=0\text{ or }m\ne0\text{ arithmetic.}
}
\tag{5}
\]

The \(B_h\) machinery may still become useful **after** an additional structural theorem produces a much denser carry subfamily, or as a weighted return-colour tool on the separate higher-return theta. It is not a free pre-cycle reduction for the current CRT carry graph.

---

## 1. Current carry-coloured boundary graph

From C01/C02/C08, after the fixed physical word label
\[
(\tau_*,H_*,\nu_*)
\]
is selected, there are
\[
R\ge K^{\rho-o(1)}
\tag{6}
\]
pairwise distinct literal exact carries.

For every carry \(D\), C02 extracts an outer matching
\[
\mathcal M_D
\]
of size
\[
|\mathcal M_D|=K^{1-o(1)}.
\tag{7}
\]

After root-role splitting the boundary graph has
\[
N=O(K)
\tag{8}
\]
vertices and
\[
E
=
\sum_D|\mathcal M_D|
\ge
K^{1+\rho-o(1)}
\tag{9}
\]
edges.

Each carry colour is a matching, so the colouring is locally proper.

C08 applies the rainbow-cycle theorem directly at this density and chooses fixed
\[
k>1/\rho
\]
to obtain a carry-rainbow \(C_{2k}\).

That direct step is valid.

---

## 2. What universal \(B_h\) extraction leaves

C01 proves that every \(R\)-element subset of \(\mathbf F_p\) contains a \(B_h\) subset of cardinality
\[
\gg_h R^{1/(2h-1)}.
\tag{10}
\]

The same greedy exponent is the support guarantee behind the weighted partition.

Apply it to the exact carry colours (or to any injective residue/return encoding of them on which the \(B_h\) theorem is valid).

The retained colour count is only
\[
R_h
\gg
K^{\rho/(2h-1)-o(1)}.
\tag{11}
\]

Even granting that every selected colour keeps its full matching of size \(K^{1-o(1)}\), the thinned boundary graph has
\[
E_h
\gg
K^{1+\rho/(2h-1)-o(1)}.
\tag{12}
\]

No weight argument can increase this **support** exponent.

---

## 3. Cycle threshold after thinning

For a fixed \(2k\)-cycle, the same extremal/Janzer scale is
\[
E_h\gg N^{1+1/k}.
\tag{13}
\]

Since \(N=O(K)\), equations (12)–(13) require
\[
1+\frac{\rho}{2h-1}
>
1+\frac1k,
\]
that is
\[
\boxed{
\frac{\rho}{2h-1}>\frac1k.
}
\tag{14}
\]

This is the density requirement.

---

## 4. \(B_h\) order needed to forbid the cycle relation

A carry-rainbow \(2k\)-cycle with zero exact holonomy gives
\[
D_1+D_3+\cdots+D_{2k-1}
=
D_2+D_4+\cdots+D_{2k}.
\tag{15}
\]

There are \(k\) terms on each side.

A \(B_h\)-set forbids (15) as a nontrivial relation only when
\[
\boxed{h\ge k.}
\tag{16}
\]

If \(h<k\), the \(B_h\) property says nothing about a \(k\)-term equality.

---

## 5. The inequalities are incompatible

Assume \(h\ge k\ge2\).

Then
\[
2h-1\ge2k-1.
\]
So (14) implies
\[
\rho
>
\frac{2h-1}{k}
\ge
\frac{2k-1}{k}
=
2-\frac1k.
\tag{17}
\]

But
\[
2-\frac1k>1
\qquad(k\ge2).
\]

The multicarry family certainly has
\[
R\le K^{1+o(1)},
\]
so
\[
\rho\le1+o(1).
\tag{18}
\]

In the actual C01 root-private packing one even has
\[
\rho=\eta/2\le1/2+o(1).
\tag{19}
\]

Thus (17) is impossible.

This proves (4).

---

## 6. Weighted \(B_h\) partition does not repair the support threshold

C01's weighted theorem partitions an \(R\)-colour set into
\[
O_h\!\left(R^{1-1/(2h-1)}\right)
\]
\(B_h\) blocks and guarantees one block carrying a corresponding fraction of any nonnegative mass.

That is valuable for a **moment estimate on an already existing theta**.

Here, however, the next step is a graph-cycle existence theorem. It needs enough **distinct coloured edges** on \(O(K)\) boundary vertices.

A heavy \(B_h\) block is not guaranteed to have a larger colour support than (11). Even if every colour has comparable \(K^{1-o(1)}\) matching size, the best universal edge exponent remains (12).

Therefore the weighted theorem does not change the contradiction in Section 5.

---

## 7. Why post-cycle \(B_h\) is also not a contradiction by itself

Once C08 has already extracted one carry-rainbow \(C_{2k}\), applying a \(B_h\) extraction to the **global** colour set afterwards does not retroactively force that particular cycle to lie inside the selected \(B_h\) block.

So the \(m=0\) cycle cannot be dismissed by saying that “some large \(B_h\) subset exists”.

One needs either:

1. many cycles, enough to prove that one lies inside a structured selected block;
2. an additive-energy consequence from repeated \(m=0\) rainbow cycles;
3. or a direct characteristic-zero classification of one bounded off-diagonal carry relation.

---

## 8. Correct successor for the rainbow branch

The carry-rainbow theorem has already used the density optimally.

The remaining split should be kept literal.

### Nonzero holonomy
\[
\Omega_D=pq\,m,\qquad m\ne0.
\]

Use the exact integer lift curvature / characteristic-zero carrier / resultant machinery.

### Zero holonomy
\[
\Omega_D=0.
\]

This is a genuine bounded off-diagonal relation among pairwise distinct exact carries.

Do **not** prethin by a generic \(B_h\) theorem.

Instead ask whether exponent-scale criticality forces **many** such zero-holonomy rainbow cycles. If yes, convert them into a lower bound for bounded-order additive energy of the exact carry set and feed that to the exact-score / CRT-lift BSG branch.

This preserves the full graph density until the cycle information is actually obtained.

---

## 9. Relation to the separate higher-return theta

This no-go does not weaken C01's \(B_h\) return-colour results.

On the higher-return theta, the theta already exists before \(B_h\) thinning. There the theorem is used to diagonalize a fixed even moment, and the weighted mass guarantee is exactly the right interface.

The present carry graph is different: the \(B_h\) thinning would occur **before** the combinatorial object whose existence requires the lost density.

Thus the two uses must not be conflated.

---

## 10. Verdict

**REFUTED as a generic route:**  
“thin the exact carries to \(B_h\), then run Janzer and force nonzero carry holonomy.”

**PROVED:** the universal extraction exponent and the cycle-density exponent are incompatible for every fixed \(h\ge k\ge2\) in the current broad-carry regime.

**NEXT:** keep C08's carry-rainbow cycle on the full colour family and attack the literal \(m=0\) / \(m\ne0\) arithmetic split.
