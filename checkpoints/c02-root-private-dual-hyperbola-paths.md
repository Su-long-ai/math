# C02 checkpoint — fixed four-state labels on a root-private transversal form physical dual-hyperbola paths

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED structural classification of high fixed-\((\tau,c)\) multiplicity on the cross-plane root-private transversal. Scalar eighth remains OPEN.

Use the root-private transversal from
\`c02-cross-plane-root-private-transversal.md\`.

Thus we have actual fixed-\(t\) records
\[
q_C
\]
indexed by pairwise distinct alternate score planes \(C\), with pairwise
disjoint physical root sets.

Write the genuine A02/A01 three-code of the selected record as
\[
\boxed{
z_C=(C,A_C,B_C),
}
\tag{1}
\]
where
\[
A_C=\phi(x)+\phi(w),
\qquad
B_C=\phi(y)+\phi(z)
\]
for its two alternate pairs.

Fix one live nonzero four-state label
\[
\boxed{
\tau\ne0,\qquad c\ne0.
}
\tag{2}
\]

Connect \(C\) to \(C+\tau\) whenever both selected records exist and
\[
\boxed{
(A_{C+\tau}-A_C)(B_{C+\tau}-B_C)=c.
}
\tag{3}
\]

Then this fixed-label graph is a disjoint union of **physical paths**.

It has no cycle as long as the transversal contains fewer than \(p\) score
planes; in the present critical regime this is automatic because
\[
|\mathcal T|\le n^{1+o(1)}<p=n^{2+o(1)}.
\]

Along every path
\[
C_0,C_1,\ldots,C_\ell
\]
one has exactly
\[
\boxed{
C_i=C_0+i\tau
}
\tag{4}
\]
and, writing
\[
a_i=A_{i+1}-A_i,
\]
\[
\boxed{
a_i\ne0,
\qquad
B_{i+1}-B_i=c/a_i.
}
\tag{5}
\]

Thus a high-multiplicity physical four-state label is forced into an actual
root-private **dual-hyperbola walk** in the three-code, not an arbitrary
point--curve collision cloud.

For every threshold \(L\ge1\), if the label occurs on \(E_{\tau,c}\) ordered
transversal pairs, then either

1. at least \(E_{\tau,c}/2\) label edges lie on paths of length at least
   \(L\); or
2. there are at least
   \[
   \boxed{
   E_{\tau,c}/(2L)
   }
   \tag{6}
   \]
   pairwise disjoint short label paths.

This is the exact outer analogue of the internal carry-path dichotomy.

---

## 1. Plane translation gives degree at most one

The transversal contains at most one selected physical record in each score
plane \(C\).

For fixed \(\tau\), a source plane \(C\) has only one possible target plane:
\[
D=C+\tau.
\]

Therefore each vertex has outdegree at most one.

Likewise one target plane \(D\) has only one possible predecessor
\[
C=D-\tau,
\]
so indegree is at most one.

The additional product condition (3) only deletes edges.

Hence every connected component is a directed path or directed cycle.

---

## 2. A nonzero additive shift has no short cycles

Suppose a component had a directed cycle of length \(m\).

Repeatedly applying
\[
C\mapsto C+\tau
\]
gives
\[
C=C+m\tau
\]
in \(\mathbf F_p\).

Since
\[
\tau\ne0
\]
and \(p\) is prime,
\[
p\mid m.
\]

Thus every cycle has length at least \(p\), in fact exactly a multiple of
\(p\).

But the whole transversal has
\[
|\mathcal T|<p.
\]

Therefore
\[
\boxed{
\text{no fixed-}\tau\text{ component can be a cycle.}
}
\tag{7}
\]

All components are paths.

---

## 3. Exact hyperbola increments

Take one path edge
\[
C_i\to C_{i+1}=C_i+\tau.
\]

Put
\[
a_i=A_{i+1}-A_i,
\qquad
b_i=B_{i+1}-B_i.
\]

The fixed product label is exactly
\[
a_i b_i=c.
\]

Because
\[
c\ne0,
\]
both increments are nonzero and
\[
b_i=c/a_i.
\]

This proves (5).

No Cartesian envelope is used: \(A_i,B_i\) are the actual physical
potential coordinates of the selected records.

---

## 4. Physical root privacy along the walk

The transversal was constructed so that
\[
V(q_{C_i})\cap V(q_{C_j})=\varnothing
\qquad(i\ne j).
\tag{8}
\]

Hence every path in Sections 1--3 is a path through genuinely disjoint
four-root physical records.

In particular the hyperbola increments cannot be explained by repeatedly
reusing one common physical endpoint.

This makes the path suitable for later B03/B04 or signed-phase tracking.

---

## 5. Long-path / many-short-path dichotomy

Let the component edge lengths be
\[
\ell_1,\ldots,\ell_m,
\qquad
\sum_j\ell_j=E_{\tau,c}.
\]

Fix \(L\ge1\).

If
\[
\sum_{\ell_j\ge L}\ell_j\ge E_{\tau,c}/2,
\]
we are in the long-path branch.

Otherwise more than half of the label edges lie in components with
\[
\ell_j<L.
\]
Each such component contains fewer than \(L\) edges, so their number is at
least
\[
E_{\tau,c}/(2L).
\]

This proves (6).

---

## 6. Weighted label-energy corollary on one transversal

Let nonnegative physical weights \(w_C\) be attached to the selected
records.

Define
\[
N_{\tau,c}
=
\sum_{\substack{C\to C+\tau\\
(A_{C+\tau}-A_C)(B_{C+\tau}-B_C)=c}}
w_Cw_{C+\tau}.
\]

For fixed \((\tau,c)\), the edge set is a partial matching. Therefore
\[
\boxed{
N_{\tau,c}
\le
\left(\sum_Cw_C^2\right).
}
\tag{9}
\]

Every ordered pair of distinct planes contributes to at most one
\((\tau,c)\), so
\[
\sum_{\tau\ne0,c\ne0}N_{\tau,c}
\le
\left(\sum_Cw_C\right)^2.
\tag{10}
\]

Combining (9)--(10),
\[
\boxed{
\sum_{\tau\ne0,c\ne0}
N_{\tau,c}^2
\le
\left(\sum_Cw_C^2\right)
\left(\sum_Cw_C\right)^2.
}
\tag{11}
\]

For comparable weights on an \(R\)-record transversal, this is
\[
\boxed{
R^{-1}
}
\]
times the fully coherent \(R^4\) scale.

Thus the fixed-label path classification also gives an exact weighted
one-transversal energy saving.

It is not yet a bound for the entire original broad-plane family; coherent
interference between different transversal layers remains a separate
positive problem.

---

## 7. Relation to the internal carry paths

Every vertex \(q_C\) itself lies on an internal exact-score carry edge
\[
k\leftrightarrow k-K,
\qquad
t=pK.
\]

Hence a long outer fixed-\((\tau,c)\) path simultaneously carries:

- an arithmetic progression of residue score planes
  \[
  C_i=C_0+i\tau;
  \]
- one genuine exact-\(t\) carry edge inside each plane;
- actual potential increments constrained to the dual hyperbola
  \[
  \Delta A_i\Delta B_i=c;
  \]
- pairwise disjoint physical root sets.

This is a two-level path object that did not appear in the original
Cartesian four-state majorant.

---

## 8. Successor

If the nontypical fixed-level energy concentrates on one large
\((\tau,c)\), use the theorem above.

The next target is:

> on a long root-private dual-hyperbola path with the simultaneous internal
> exact-\(t\) carry edges retained, prove that either the potential increment
> sequence \(a_i\) occupies polynomially many values, or a bounded increment
> menu forces one of the already-known canonical phase/lift or affine
> matching structures.

If instead no \((\tau,c)\) is large, then the label energy is already spread
over many values and the owner-routed concentration inverse has reached its
desired diffuse branch.

No new Fourier projector is introduced.

No global STATUS.md or HANDOFF.md edit is made.
