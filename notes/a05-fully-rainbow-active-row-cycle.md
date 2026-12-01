# A05 — a fully rainbow physical cycle inside one superlinear active-row cell

**Status.** This imports the repository's endpoint-disjoint labelled-cycle
machinery into A05's new superlinear active-row cell.  The unrestricted scalar
eighth remains open.

Keep the exact first-prime / exact-level cell
[
(p_0,t_0)
]
from `a05-superlinear-active-row-dense-graph.md`, with
[
R_{p_0}(t_0)ge n^{1+delta/2-o(1)}
	ag{1}
]
different active score rows.

Delete the already-paid one-record sectors:

* exceptional same-sign pair-score target;
* (N=0) curved-norm sector;
* the finitely many A07 one-product resonances.

Their total fixed-level size is (M^eta n=o(R)) after assigning the
harmless exponent below the fixed (delta).

For every surviving active row (g), choose one four-distinct record
[
r_g=(x_g,y_g,z_g,w_g)
]
with
[
P(x_g)-P(y_g)-P(z_g)+P(w_g)=t_0
]
and first-prime row
[
P(x_g)-P(y_g)equiv P(z_g)-P(w_g)equiv gpmod{p_0}.
]

## 1. A simple physical edge graph with one edge per score row

Randomly split the physical roots into four role classes and retain a
constant fraction of the chosen records with one root in each prescribed
role.  Some deterministic split keeps
[
n^{1+delta/2-o(1)}
]
records.

Use ((x_g,y_g)) as the graph edge and ((z_g,w_g)) as its two-component
physical label.

Two different retained score rows cannot give the same directed graph edge,
because its exact cubic score fixes its residue (g).  The same unordered
edge can occur only in the two opposite orientations (g,-g).  Delete one
orientation when necessary.  We still have a simple bipartite graph (G)
on at most (n) physical vertices with
[
oxed{
e(G)ge n^{1+delta/2-o(1)}.
}
	ag{2}
]
Every graph edge has a globally unique score-row color (g).

## 2. Simultaneous properness of the physical and arithmetic labels

At one graph vertex, a prescribed companion root (z) or (w) occurs on
only (M^{o(1)}) incident selected edges: fixing the graph root and that
companion root leaves a nonzero binary cubic difference equation for the
last two physical slots.

The same local subpower bound holds for equality of any one of
[
h,quad A,quad B,quad C,quad R,quadOmega,quad N.
	ag{3}
]

Indeed:

* A07 gives rooted (h,A,B) fibres (M^{o(1)});
* fixed (C,R,N
e0) have (M^{o(1)}) full-record fibres on (t_0);
* A01 gives fixed ((t_0,Omega)) fibre (M^{o(1)});
* restricting to one graph vertex only decreases these full fibres.

The exact same-sign side score may also be included: after deletion of its
single exceptional target, a fixed value has a binary cubic-sum divisor
bound.

Thus, on the edge set of (G), declare two incident edges conflicting when

1. their companion labels share a physical root; or
2. they agree in any one of the finitely many arithmetic labels (3), or in
   the exact same-sign side score.

The local conflict parameter is
[
s=M^{o(1)}.
	ag{4}
]

After a harmless (M^{-o(1)}) thinning, or directly using the conflict
version of Janzer's rainbow-cycle theorem as in
`notes/heavy-fiber-rainbow-cycles.md`, all these labels can be treated as
proper edge colors.

## 3. A bounded fully rainbow cycle

Fix an integer (k) with
[
rac1k<rac{delta}{2}.
	ag{5}
]
Choose the divisor exponent sufficiently small compared with
(delta/2-1/k).

Janzer's rainbow even-cycle theorem applies to (2), since its threshold is
[
C_{k,s}n^{1+1/k}
]
and the local conflict parameter is subpower.  Therefore there is a simple
cycle of exactly (2k) selected records
[
r_1,ldots,r_{2k}
]
such that:

* the (2k) graph roots are distinct;
* the (4k) companion roots are also distinct and avoid the graph roots;
* hence all (6k) physical roots are pairwise distinct;
* the score rows
  [
  g(r_i)
  ]
  are pairwise distinct;
* separately, every one of
  [
  h, A, B, C, R, Omega, N
  ]
  takes (2k) pairwise distinct values on the cycle;
* every record has the same genuine first prime (p_0) and same exact
  nonzero scalar level (t_0).

Thus:
[
oxed{
	ext{a fixed-power residual forces an }O_delta(1)
	ext{-length, fully physical, fully rainbow same-}(p,t)	ext{ cycle.}
}
	ag{6}
]

## 4. Exact telescoping relations

Write the graph vertices cyclically as
[
x_1,ldots,x_{2k},qquad x_{2k+1}=x_1,
]
and the companion pair on edge (i) as ((c_i,d_i)).  Then
[
P(x_i)-P(x_{i+1})-P(c_i)+P(d_i)=t_0
]
after the fixed role orientation (or the equivalent sign-normalized form).

Subtracting adjacent edge equations gives the exact parity propagation
relations of the repository's heavy-fibre cycle theorem.  In particular,
the physical graph-edge scores telescope around the cycle:
[
oxed{
sum_{i=1}^{2k}
igl(P(x_i)-P(x_{i+1})igr)=0.
}
	ag{7}
]

Equivalently the companion score differences satisfy the corresponding
signed (2k)-term balance after the common (t_0) contribution cancels.

The significance here is not the bare telescoping identity, which is
automatic for any physical cycle.  It is that the entire closed word is
simultaneously:

* score-row rainbow;
* ordinary-defect rainbow;
* product/resultant/determinant/curved-norm rainbow;
* first-prime monochromatic;
* exact-level monochromatic;
* (6k)-root distinct.

The explicit rainbow (C_4) obstructions in the repository do not carry
this complete package at polynomial abundance.

## 5. Next trace object

Attach to edge (i) the derivative-potential row kernel for (g_i).  Main's
mutual-Sidon theorem controls each consecutive row pair separately, while
the cycle supplies a closed composition with all row parameters distinct.

The next analytic target is a trace bound for this bounded word, retaining
the genuine (1/N_{g_i}) normalization and the exact physical coefficients.
A gain on every such fully rainbow word would feed back through the active-row
density to the normalized colored-energy upper.
