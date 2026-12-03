# C02 checkpoint 24 — lift the bad row graph to a record graph: exact tau is a true coboundary

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED record-level cycle theorem. Scalar eighth remains open.

Checkpoint 23 extracted an exact-\(\tau\)-rainbow cycle in the active row graph.
There the two incident row edges at a row vertex need not use the same
physical signed record, so \(\tau\) cannot automatically telescope.

The correct repair is to lift the active graph to the **physical signed
records themselves**.

In one fixed genuine bad cell \((p_0,t_0)\), define for every signed record

\[
q=(x,y,x',y')
\]

the alternate outer score

\[
\boxed{
A(q)=P(x)+P(y').
}
\tag{1}
\]

For a covariance atom joining two records \(q_0,q_1\), the exact alternate
switching frequency is literally

\[
\boxed{
\tau(q_0,q_1)=A(q_1)-A(q_0).
}
\tag{2}
\]

Thus \(\tau\) is a genuine vertex-potential coboundary on the record graph.

The bad row graph has \(n^{2+\delta-o(1)}\) edges.  Choosing one physical
witness pair for every row edge lifts it injectively to a simple graph on
physical records with the **same** edge count.  Fixed \(A\)-fibres at fixed
\(t_0\) are only \(M^{o(1)}\), so one exact \(\tau\)-color has local degree
\(M^{o(1)}\).

After a subpower properization and Janzer, the record graph contains a
bounded simple cycle with pairwise distinct exact switching frequencies.
Because of (2), that same cycle satisfies the exact signed zero-sum law

\[
\boxed{
\sum_i\varepsilon_i\tau_i=0.
}
\tag{3}
\]

This is the first C02 cycle on which the multi-frequency label is both
rainbow and an exact physical coboundary.

## 1. Fixed-level physical record graph

Work in the maximal-band bad cell

\[
(p_0,t_0),
\qquad
t_0\ne0.
\]

Let
\[
\mathcal R_{t_0}
\]
be the set of physical signed four-root records

\[
q=(x,y,x',y')
\]

satisfying

\[
P(x)-P(y)-P(x')+P(y')=t_0.
\tag{4}
\]

The original score row of \(q\) is

\[
g(q)\equiv P(x)-P(y)
       \equiv P(x')-P(y')
       \pmod {p_0}.
\tag{5}
\]

A05 gives a simple active row graph \(G_{\rm row}\) with

\[
\boxed{
|E(G_{\rm row})|
\ge
n^{2+\delta-o(1)}.
}
\tag{6}
\]

Every row edge \(g-h\) has at least one endpoint-disjoint physical covariance
witness

\[
(q_g,q_h),
\qquad
q_g,q_h\in\mathcal R_{t_0},
\qquad
g(q_g)=g,\quad g(q_h)=h.
\]

Choose one such witness for each row edge.

## 2. The lift from row edges to record edges is injective

Build the graph

\[
G_{\rm rec}
\]

whose vertices are the physical records that occur in the chosen witnesses,
and whose edges are the chosen pairs

\[
q_gq_h.
\]

If two different row edges produced the same unordered physical record pair,
then the two endpoint row labels would be

\[
\{g(q_g),g(q_h)\}
\]

for both edges, so the row edges would coincide.

Hence the lift is injective on edges:

\[
\boxed{
|E(G_{\rm rec})|
=
|E(G_{\rm row})|
\ge
n^{2+\delta-o(1)}.
}
\tag{7}
\]

The graph is simple.

The total number of fixed-\(t_0\) records is at most

\[
M^{o(1)}n^2.
\tag{8}
\]

Indeed choose the first ordered chord \((x,y)\in A^2\) freely; the second
chord must realize one prescribed nonzero cubic difference
\[
P(x')-P(y')=P(x)-P(y)-t_0,
\]
which has \(M^{o(1)}\) physical solutions, apart from the already-separated
finite split/zero-difference lane.

Thus

\[
\boxed{
|V(G_{\rm rec})|
\le
n^{2+o(1)}.
}
\tag{9}
\]

## 3. Exact alternate outer potential

For one record \(q=(x,y,x',y')\), use the B09 alternate pairing

\[
U(q)=(x,y'),
\qquad
V(q)=(y,x').
\]

Then

\[
T(U(q))-T(V(q))=t_0.
\tag{10}
\]

Define

\[
A(q)=T(U(q))=P(x)+P(y').
\]

Automatically

\[
T(V(q))=A(q)-t_0.
\tag{11}
\]

For two records \(q_0,q_1\), the C02 exact alternate switching frequency is

\[
\begin{aligned}
\tau(q_0,q_1)
&=
T(U(q_1))-T(U(q_0))\\
&=
A(q_1)-A(q_0).
\end{aligned}
\]

By (11) the same difference occurs on the inner pairs.

This proves (2).

## 4. One fixed A-fibre is subpower

Fix an exact integer

\[
A(q)=C.
\]

Then the alternate outer pair \(U(q)\) must satisfy

\[
T(U(q))=C,
\]

while the alternate inner pair must satisfy

\[
T(V(q))=C-t_0.
\]

Each prescribed positive binary cubic two-sum level has only \(M^{o(1)}\)
ordered physical pair lifts on the present positive-root problem.

Therefore

\[
\boxed{
\#\{q\in\mathcal R_{t_0}:A(q)=C\}
\le
M^{o(1)}.
}
\tag{12}
\]

The fixed affine reflection exception corresponds to one fixed physical
pair-sum and contributes only \(O_P(1)\) positive pairs; it is absorbed in
the same bound.

## 5. Local degree of one exact tau color

Fix a record vertex \(q_0\) and one exact integer \(\tau_0\).

Every neighbor \(q_1\) with color \(\tau_0\) must lie in the exact
potential fibre

\[
A(q_1)=A(q_0)+\tau_0.
\]

By (12),

\[
\boxed{
\deg_{\tau_0}(q_0)
\le
M^{o(1)}.
}
\tag{13}
\]

Thus the exact-\(\tau\) edge-coloring of \(G_{\rm rec}\) is locally
subpower.

## 6. Properize with only subpower loss

For every exact \(\tau\), the color subgraph has maximum degree \(M^{o(1)}\).
Greedy edge-color it into \(M^{o(1)}\) matchings and retain one largest
matching.

Taking the union over all \(\tau\) produces a subgraph

\[
G'_{\rm rec}\subseteq G_{\rm rec}
\]

with

\[
\boxed{
|E(G'_{\rm rec})|
\ge
n^{2+\delta-o(1)}
}
\tag{14}
\]

on the same

\[
n^{2+o(1)}
\]

record vertices, and the **original exact \(\tau\)** is now a proper
edge-coloring.

Any pre-existing A05/B03 physical-conflict thinning costs only another
\(M^{o(1)}\) factor and may be performed first.

## 7. Tau-rainbow simple record cycle

Choose a fixed

\[
k>\frac{2}{\delta}.
\tag{15}
\]

Then

\[
|V(G'_{\rm rec})|^{1+1/k}
\le
n^{2+2/k+o(1)}
=
o\!\left(n^{2+\delta-o(1)}\right).
\]

Janzer's proper-color rainbow even-cycle theorem therefore gives a simple
rainbow cycle

\[
q_1q_2\cdots q_{2k}q_1
\]

of bounded length \(2k=O_\delta(1)\).

Its exact edge frequencies

\[
\tau_i
=
A(q_{i+1})-A(q_i)
\]

are pairwise distinct.

## 8. Exact telescoping law

Orient the cycle cyclically.  Then

\[
\sum_{i=1}^{2k}\tau_i
=
\sum_i
\big(A(q_{i+1})-A(q_i)\big)
=
0.
\]

More generally, under any fixed native edge orientation,

\[
\boxed{
\sum_i\varepsilon_i\tau_i=0.
}
\tag{16}
\]

This identity is an equality of integers, not merely a congruence modulo
\(p_0\).

The crucial difference from the row-level cycle is that adjacent edges now
share the **same physical record vertex**, so there is no representative
mismatch.

## 9. Physical cleanup

Each record-graph edge came from an endpoint-disjoint covariance witness, so
the two records on every edge are disjoint.

Nonadjacent cycle records can still share roots.  Apply the same bounded or
subpower root/full-label conflict thinning used by A05 before the Janzer
step.  Since the graph retains \(n^{2+\delta-o(1)}\) edges, the density
survives.

Thus one may insist, at the usual subpower cost, that the final bounded
record cycle is also fully physical-clean in the sense required by the
downstream B03/A05 code.

## 10. Live successor

The cycle now carries two exact structures simultaneously:

1. pairwise distinct integer switching frequencies
   \[
   \tau_1,\ldots,\tau_{2k};
   \]
2. the exact zero-sum relation
   \[
   \sum_i\varepsilon_i\tau_i=0.
   \]

Every edge also retains its C02 potential difference \(J_i\), canonical
B03 labels, A02 centered switching invariant, and the genuine first-prime
row weights inherited from the bad cell.

The next arithmetic target is therefore a bounded-fibre theorem for a
clean record-cycle word with

\[
\sum_i\varepsilon_i\tau_i=0
\]

and pairwise distinct \(\tau_i\), after fixing the B03/A02 edge labels.
Unlike the earlier support-spread statements, this is now a genuine exact
multi-edge Diophantine relation on one common physical cycle.

No scalar-eighth closure is claimed.
