# C01 checkpoint — a heavy matched cell forces a bounded cycle of actual physical conditional states

**Status: PROVED stronger native four-state inverse. Scalar eighth remains OPEN.**

This strengthens the preceding original-row cycle inverse.

Fix dyadic original-row populations
\[
N_g\asymp G,\qquad N_h\asymp H
\]
and one nondegenerate matched four-state cell
\[
(\tau,c),\qquad \tau c\ne0.
\]

Assume
\[
\boxed{
|\mathcal N_{\tau,c}^{G,H}|
\ge n^{-2+\sigma}
}
\tag{1}
\]
for fixed \(\sigma>0\).

Build the bipartite graph whose left vertices are the **actual physical
conditional states** lying in \(G\)-rows, whose right vertices are the
actual states lying in \(H\)-rows, and whose edges are exactly the actual
source-target pairs realizing this same \((\tau,c)\).

Then this graph has a nonempty subgraph with
\[
\boxed{
\delta_{\rm left}\ge n^{\sigma-o(1)}H,
\qquad
\delta_{\rm right}\ge n^{\sigma-o(1)}G.
}
\tag{2}
\]

In particular both minimum degrees are \(n^{\sigma-o(1)}\), and the graph
contains a bounded simple even cycle
\[
\boxed{C_{2k},\qquad k=O(1/\sigma).}
\tag{3}
\]

Unlike a cycle only in row colours, adjacent edges of this cycle share the
**same physical four-root conditional state**.  Therefore every
vertex-attached A01/C01/C05 phase or exact code may be transported around
the closed word without an extra state-selection or copy map.

## 1. Edge count

One left state in a \(G\)-row has absolute base mass at most
\[
M^{o(1)}(n^2G)^{-1},
\]
and one right state in an \(H\)-row has mass at most
\[
M^{o(1)}(n^2H)^{-1}.
\]

Hence one physical four-state correlation atom has magnitude at most
\[
M^{o(1)}(n^4GH)^{-1}.
\]

Thus (1) forces at least
\[
\boxed{
I\ge n^{2+\sigma-o(1)}GH
}
\tag{4}
\]
actual edges in the physical state graph.

## 2. Number of physical state vertices

A genuine original score row of size \(N_g\) contains at most \(N_g^2\)
ordered conditional states before any later deletion.

Therefore the total number of left states on the \(G\)-block is
\[
\sum_{g:N_g\asymp G}N_g^2
\le
2G\sum_gN_g
\le
n^{2+o(1)}G.
\tag{5}
\]

Similarly the number of right states is at most
\[
n^{2+o(1)}H.
\tag{6}
\]

Hence the average left degree is at least
\[
\frac{I}{n^{2+o(1)}G}
\ge
\boxed{n^{\sigma-o(1)}H},
\tag{7}
\]
and the average right degree is at least
\[
\frac{I}{n^{2+o(1)}H}
\ge
\boxed{n^{\sigma-o(1)}G}.
\tag{8}
\]

## 3. Two-sided core pruning

Delete left vertices below one quarter of the average left degree and
right vertices below one quarter of the average right degree, iterating.

As in the row-cycle checkpoint, all left deletions remove less than
\(I/4\) edges in total and all right deletions remove less than \(I/4\).

A nonempty subgraph remains and satisfies (2).

No row-conditioned 108-fibre theorem is needed for this stronger
state-level minimum-degree conclusion.

The 108 theorem remains useful for the separate statement that a heavy cell
must also spread through many **distinct original row colours**.

## 4. Bounded physical-state cycle

The total number of vertices is at most
\[
n^{2+o(1)}(G+H)\le n^{3+o(1)}
\]
under the trivial \(G,H\le n^{1+o(1)}\) row bound.

The minimum degree is at least
\[
n^{\sigma-o(1)}.
\]

Choose fixed
\[
k>\frac{3}{\sigma}.
\]
The standard even-cycle extremal theorem forces a simple \(C_{2k}\).

Thus there are distinct left physical states
\[
q_1,\ldots,q_k
\]
and distinct right physical states
\[
r_1,\ldots,r_k
\]
such that
\[
q_i\sim r_i,\qquad
q_{i+1}\sim r_i
\]
cyclically, and **every one of the \(2k\) edges has the same exact modular
difference code**
\[
(\tau,c).
\tag{9}
\]

## 5. Exact code geometry on one connected component

Because every edge has
\[
C(r)-C(q)=\tau,
\]
two left states sharing one right neighbour have the same score-plane
coordinate \(C\).

Therefore every left vertex in the connected cycle has one common
\[
\boxed{C=C_0,}
\tag{10}
\]
and every right vertex has
\[
\boxed{C=C_0+\tau.}
\tag{11}
\]

Likewise every edge obeys
\[
\boxed{
(A(r)-A(q))(B(r)-B(q))=c.
}
\tag{12}
\]

So the physical cycle is literally a closed word in the translated-hyperbola
incidence graph between **two fixed genuine score planes**.

This is stronger than a generic row-cycle statement: the code-plane
geometry is common around the whole physical closed word.

## 6. Why this is the correct signed carrier

The root coefficients are arbitrary, so support density alone is not
cancellation.

But on the cycle each state is a genuine repeated vertex.  Hence any
vertex-attached quantity
\[
\Xi(q)
\]
appears with opposite incidence signs on its two adjacent edges.

This is exactly the legal setting for testing:

- original-row cofactor phase / normalized-row coordinates;
- true A01 vertex potentials;
- a B09 paired phase once its A04 role-switch dictionary is written on the
  edge;
- or any non-coboundary higher invariant.

No auxiliary direct-sum copy of an edge label is needed to make the cycle.

The immediate successor is to compute the **actual physical phase holonomy**
of this translated-hyperbola state cycle.  If the phase is a pure vertex
coboundary it will telescope and is useless; if not, its unit-holonomy
locus becomes the next bounded-degree object to classify.

No global STATUS.md or HANDOFF.md edit is made.
