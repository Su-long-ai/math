# C02 checkpoint 23 — maximal bad cell contains an exact-\(\tau\)-rainbow physical cycle

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED quantitative cycle refinement in the genuine A05 bad cell. Scalar eighth remains open.

Work inside the genuine maximal-band bad cell
\[
(p_0,t_0)
\]
already extracted by A01/A05.

A05 gives an endpoint-disjoint active-row graph with

\[
\boxed{
E(G)\ge n^{2+\delta-o(1)}
}
\tag{1}
\]

and after pruning minimum degree

\[
n^{\delta-o(1)}.
\]

The same maximal-band bootstrap gives the uniform score-row cap

\[
\boxed{
L_{p_0}:=\max_{r\ne0}N_r
\le n^{\delta/4+o(1)}.
}
\tag{2}
\]

This checkpoint proves that one may further choose a bounded even physical
cycle whose **exact alternate switching frequencies**
\[
\tau_e
\]
are pairwise distinct.

The key point is to avoid invoking any rainbow theorem with a growing
local-color parameter.  Instead, decompose every \(\tau\)-color class into
matchings, keep one largest matching from each color, and only then apply the
standard proper-color Janzer theorem.

## 1. Local degree of one exact tau color

Fix one active original row vertex
\[
g.
\]

The number of physical signed records in row \(g\) at the exact level
\(t_0\) is
\[
C_g(t_0).
\]

A01's fixed-row bound gives
\[
\boxed{
C_g(t_0)\le M^{o(1)}N_g
\le M^{o(1)}L_{p_0}.
}
\tag{3}
\]

Now fix one exact alternate switching frequency
\[
\tau_0.
\]

For one base record
\[
q_0=(U_0,V_0)
\]
at level \(t_0\), a target record
\[
q_1=(U_1,V_1)
\]
with the same exact level and switching frequency \(\tau_0\) must satisfy
\[
T(U_1)=T(U_0)+\tau_0,
\tag{4}
\]
\[
T(V_1)=T(V_0)+\tau_0.
\tag{5}
\]

The positive binary cubic two-sum theorem gives only \(M^{o(1)}\) physical
pairs for each prescribed exact score.  Hence one fixed \(q_0\) has only
\[
M^{o(1)}
\]
possible target records \(q_1\).

Therefore the number of physical witnesses of exact color \(\tau_0\)
incident to the row vertex \(g\) is
\[
\boxed{
M^{o(1)}L_{p_0}.
}
\tag{6}
\]

In the simple active-row graph, the number of neighboring row vertices
joined to \(g\) by a chosen witness of color \(\tau_0\) is no larger.

Thus every exact-\(\tau\) color subgraph has maximum degree
\[
\boxed{
s_\tau\le M^{o(1)}L_{p_0}
\le n^{\delta/4+o(1)}.
}
\tag{7}
\]

Endpoint-disjointness and all existing A05/B03 clean restrictions only lower
this degree.

## 2. Convert the growing-local-bound coloring to a proper coloring

For each exact value \(\tau\), let
\[
G_\tau
\]
be the subgraph of active row edges carrying the chosen physical witness
color \(\tau\).

By (7),
\[
\Delta(G_\tau)\le s_\tau.
\]

A simple greedy edge-coloring decomposes \(G_\tau\) into at most
\[
2s_\tau-1
\]
matchings.  Choose one largest matching
\[
M_\tau\subseteq G_\tau.
\]

Then
\[
|M_\tau|
\ge
\frac{|E(G_\tau)|}{2s_\tau}.
\]

Let
\[
G'=\bigcup_\tau M_\tau.
\]

Since each original exact \(\tau\) now appears on a matching,
the original \(\tau\)-coloring of \(G'\) is a **proper edge-coloring**.

Moreover
\[
\begin{aligned}
|E(G')|
&\ge
\frac{|E(G)|}{2\max_\tau s_\tau}\\
&\ge
n^{2+\delta-o(1)}
n^{-\delta/4-o(1)}.
\end{aligned}
\]

Hence
\[
\boxed{
|E(G')|
\ge
n^{2+3\delta/4-o(1)}.
}
\tag{8}
\]

This step uses no unknown dependence of a rainbow theorem on a growing
local-bound parameter.

## 3. Standard proper-color rainbow cycle theorem

The row graph has at most
\[
N\le n^{2+o(1)}
\]
vertices.

For every fixed integer \(k\ge2\), Janzer's proper-color rainbow even-cycle
theorem gives
\[
\operatorname{ex}^*(N,C_{2k})
\ll_k
N^{1+1/k}.
\tag{9}
\]

Choose
\[
\boxed{
k>\frac{8}{3\delta}.
}
\tag{10}
\]

Then
\[
\frac{2}{k}<\frac{3\delta}{4},
\]
so
\[
N^{1+1/k}
\le
n^{2+2/k+o(1)}
=
o\!\left(
n^{2+3\delta/4-o(1)}
\right).
\]

By (8)--(9), \(G'\) contains a rainbow
\[
C_{2k}.
\]

Because the edge-coloring used in (9) is the **original exact \(\tau\)**,
we obtain

\[
\boxed{
\tau_{e_1},\ldots,\tau_{e_{2k}}
\text{ are pairwise distinct.}
}
\tag{11}
\]

The cycle length
\[
2k=O_\delta(1)
\]
is bounded independently of \(n\).

## 4. Restore the physical conflict palette

A05 already thins the bad row graph by only \(M^{o(1)}\) losses to remove
the following local conflicts:

- shared physical roots;
- repeated ordinary-defect colors;
- repeated primitive modular line colors;
- repeated B03 full-lift labels;
- any other fixed finite family of bounded/subpower physical conflict
  labels.

Perform that standard thinning **before** the matching selection above.

It changes (1) only by \(n^{o(1)}\), and it can only decrease the
fixed-\(\tau\) local degree (7).  Therefore the same argument yields a cycle
which is simultaneously

1. a simple physical row cycle;
2. endpoint-disjoint / fully root-rainbow in the A05 sense;
3. clean for the retained B03/A02 labels;
4. exact-\(\tau\)-rainbow.

Thus the final cycle consists of genuine eight-root atoms whose exact
switching frequencies are all different.

## 5. Row-difference color

If the row graph is represented bipartitely with left row \(g\) and right
row \(h\), the signed row difference
\[
\Delta=g-h
\]
is itself a proper edge-coloring: at a fixed left or right vertex, one
\(\Delta\) determines the opposite endpoint.

This observation is free, but a cycle rainbow in \(\tau\) need not
automatically be rainbow in \(\Delta\) on nonadjacent edges.  The present
checkpoint therefore claims exact-\(\tau\) rainbowness only.

Checkpoint 22 remains the correct quantitative tool for the joint
\((\Delta,\tau)\) multiplicity.

## 6. Why this is stronger than support broadness

Earlier fixed-\(\tau\) estimates only implied that a supercritical family
must use many exact switching frequencies somewhere.

The present theorem puts **pairwise distinct exact \(\tau\)'s on one bounded
closed physical word in one genuine \((p_0,t_0)\) cell**.

Therefore all of the following exact identities may now be used
simultaneously around that same word:

- C02 checkpoint 14 canonical cycle voltage
  \[
  \sum_i\varepsilon_i\frac{pU_i-h_i}{1-a_i}=0;
  \]
- A05 determinant/cross-ratio cycle products;
- B03 long-path exact turn vectors;
- C02 natural \(J,\Delta\Sigma,\Delta\Tau\) turn codes;
- the exact switching-centered identities at the distinct frequencies
  \(\tau_i\).

This is a genuine multi-frequency closed-word carrier, not a union of
unrelated frequency slices.

## 7. Live successor

The next arithmetic question is now sharply local:

> On a clean bounded physical cycle at one exact \((p_0,t_0)\), with
> pairwise distinct exact switching frequencies \(\tau_i\), how many choices
> of the canonical lifts/slopes can satisfy both the B03/A05 cycle voltage
> and the C02/A02 switching-centered identities?

A bounded-fibre theorem for that cycle word would convert the row-graph
cycle packing into the missing signed/weighted saving.

No scalar-eighth closure is claimed.
