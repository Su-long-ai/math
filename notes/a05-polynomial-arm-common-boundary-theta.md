# A05 — polynomial-arm common-boundary theta inside the maximal-band exact-selector cell

**Status: PROVED structural extraction. The scalar eighth remains OPEN.**

The maximal-band A05 graph contains substantially more than edge-disjoint even cycles. Combining its superlinear edge count and subpower conflict palette with the quantitative theta form already proved in `notes/polynomial-native-theta-and-fourth-books.md` gives a polynomial number of pairwise compatible paths with the **same two physical graph endpoints**.

After the B08 power-high deletion, the same argument gives such a theta entirely inside the two-switch power-high subgraph.

## 1. Input graph

Use the maximal-band exact-selector subcell from
`notes/a05-maximal-band-primitive-determinant-and-cycle-packing.md`.
Write
[
gamma=delta_*/4>0.
]
After retaining one record per active score row, and after the common primitive determinant / borrow selection, there is a simple bipartite graph (G) on at most (n) physical graph vertices with
[
oxed{e(G)ge n^{1+gamma-o(1)}.}
	ag{1}
]
Every edge is one genuine four-distinct physical record with the same exact
[
(p,t,T,eta),
]
and different edges have different score-row colours.

The existing A05 rooted bounds give a symmetric vertex/edge conflict palette of local size
[
s=n^{o(1)}
	ag{2}
]
for:
- repeated companion roots;
- repeated (h,A,B,C,R,Omega,N);
- repeated exact same-sign side score;
- any other already-integrated rooted colour with subpower local fibre.

The main integrator also allows the cross-transition row (ho) and B04 tangent-refined colour ((Omega/g,ell)) to be added with subpower local cost. Equality of exact transition sum (Sigma) has the same property. We may include all of these in the palette.

## 2. Quantitative theta extraction

The quantitative form proved in
`notes/polynomial-native-theta-and-fourth-books.md`, §1, states:

> for fixed (kge2), an (N)-vertex graph with (e) edges and local conflict parameter (s) contains a conflict-free (	heta_{k,L}) whenever
> [
> egg_k sL^2N^{1+1/k}.
> 	ag{3}
> ]

Choose a fixed (k) with
[
rac1k<gamma,
]
and choose any fixed
[
oxed{0<chi<rac{gamma-1/k}{2}.}
	ag{4}
]
Set
[
L=lfloor n^chifloor.
]
Since (Nle n), (1)--(4) give
[
sL^2N^{1+1/k}
le
n^{1+1/k+2chi+o(1)}
=o!left(n^{1+gamma-o(1)}ight).
]
Therefore (G) contains a conflict-free
[
oxed{	heta_{k,L}}
]
with (L=n^{chi+o(1)}) length-(k) paths joining the same two actual graph roots.

Because (k) may be chosen as any sufficiently large fixed integer, the exponent can approach
[
oxed{chi<gamma/2}
	ag{5}
]
with an arbitrarily small fixed margin.

## 3. Exact physical content of the theta

Call the common graph endpoints (x_*,y_*), and the arms
[
mathcal P_1,ldots,mathcal P_L.
]
The conflict-free conclusion gives simultaneously:

1. every arm is a simple physical path;
2. different arms have no internal graph root in common;
3. all companion roots on all theta edges are distinct and avoid every non-intended graph root;
4. every theta edge still lies in the same exact ((p,t,T,eta)) cell;
5. score rows are globally distinct across the theta;
6. every included A05 arithmetic colour is globally rainbow across the theta edges;
7. after including the current integrator colours, (ho), exact (Sigma), and ((Omega/g,ell)) can also be taken globally rainbow.

Thus any two arms concatenate to a genuine simple physical (C_{2k}) with all non-endpoint roots private and with the complete exact-selector provenance. The two common graph roots are the **only intended cross-arm physical overlap**.

This is stronger than the previous statement that many edge-disjoint cycles merely pass through one common anchor: here every arm has the same **two** boundary roots.

## 4. Power-high version

Main's B08 checkpoint 09 proves that, after deleting every row containing an (alpha)-low or (eta)-low record at
[
H=n^{gamma/3-	heta},
qquad 0<	heta<gamma/3,
]
the same maximal-band cell retains
[
n^{1+gamma-o(1)}
]
score rows, and every surviving record is high in both switch ratios.

Run the theta extraction above on that retained graph. Therefore:

[
oxed{
	ext{there is a polynomial-arm common-boundary theta in which every edge is power-high in both switches.}
}
	ag{6}
]

All paths still use the same exact ((p,t,T,eta)), and the full A05 conflict palette survives.

## 5. Exact interface with B03/B04

This supplies the common-boundary carrier that the current main handoff asks for.

- B03's four-coordinate turn code applies to every root-private three-edge segment of an arm.
- B04's exact switch correspondence can be composed along every arm using the correct alternating native/inverse orientation.
- For any two arms, their path maps have the same physical source and target boundary coordinates, so the return map of the concatenated cycle is literally
  [
  H_i^{-1}circ H_j.
  ]
- Checkpoint 10 on B04's branch gives an exact all-unity path voltage
  [
  mathcal V(mathcal P)
  =sum_{einmathcal P}arepsilon_e,rac{r_e}{h_e}.
  ]
  Hence the all-unity branch on the cycle from arms (i,j) has first exact-lift coefficient proportional to
  [
  mathcal V(mathcal P_i)-mathcal V(mathcal P_j).
  ]

So distinct arm voltages immediately kill the all-unity identity branch pairwise. The nontrivial multiplier branches still require a separate bounded-degree exceptional-locus argument.

## 6. What this does and does not close

Closed here:
- existence of a growing common-boundary path family in the **same** A05 maximal-band exact-selector cell;
- full physical privacy outside the two intended endpoints;
- simultaneous A05 rainbow selectors;
- optional (ho,Sigma,(Omega/g,ell)) rainbow refinement;
- a power-high version after B08's deletion.

Still open:
- prove polynomially many distinct arm voltages or another nonconstant path invariant;
- express a useful return/commutator invariant as a bounded-degree function of a B03 path code on a common-boundary subfamily;
- bound the nontrivial exact multiplier-resonance locus;
- convert the theta structure into the row-normalized covariance saving.

The immediate successor is no longer “find a theta.” It is:

> on the theta above, prove that one exact path invariant (start with the B04 all-unity voltage) has subpower fibre, or use B03 hypersurface avoidance to force polynomially many values. Then compare two arms with the same outer boundary.

No scalar-eighth closure is claimed.
