# A05 — rich root reuse forces a two-center induced book

**Status.** This strengthens the rich-sunflower branch of
`a05-star-or-matching-dichotomy.md`.  A large collection of reused physical
centers cannot remain as unrelated stars: two centers must share many leaf
roots, producing a genuine two-center book whose off-diagonal cross pairs are
eight-root-distinct.

Keep the canonical same-((p,t)) cell
[
mathcal E=mathcal R_{p_0,t_0},
qquad
m=|mathcal E|=n^{1+gamma+o(1)},
qquad
gamma>0.
]

Fix a parameter
[
0<sigma<min(gamma,1/2),
qquad
D=n^{1-sigma}.
]

Assume the rich-star branch of the previous dichotomy: records touching
vertices of degree (>D) carry a fixed positive fraction of (mathcal E).

## 1. Many high centers, each with a large simple sunflower

Every physical root has degree
[
O(M^eta n).
]
Hence there are at least
[
oxed{
Hge n^{gamma-o(1)}
} 	ag{1}
]
distinct high centers.

For each such center (x), choose one record role carrying a fixed fraction
of its degree.  The two-root codegree bound
[
d(x,y)ll M^eta
]
lets one greedily extract a sunflower
[
mathcal S_x
]
of records containing (x) in that fixed role, whose three outside roots are
pairwise disjoint between petals, with
[
oxed{
|mathcal S_x|
ge d:=n^{1-sigma-o(1)}.
} 	ag{2}
]

As in the previous note, fixed rooted fibres in
[
h, A, B, R, Omega
]
are divisor-sized, so the sunflower may simultaneously be made rainbow in
these labels.  With the actual first-prime row (g), fixing (x) and (g)
also fixes the chord partner modulo (p), hence has only (M^{o(1)})
completions; thus (g) can be included in the rooted rainbow list as well.

Trim each sunflower to exactly (d) petals.

## 2. Center--leaf incidence is superlinear

Build a bipartite incidence graph between the (H) chosen centers and all
physical roots (yin A).  Join (x) to (y) when (y) is one of the
three outside roots of a petal in (mathcal S_x).

Because the petals of one sunflower have disjoint outside triples, every
center has degree exactly
[
3d.
]
Thus the total center--leaf incidence is
[
E=3Hd.
	ag{3}
]

Since (sigma<gamma),
[
E/n
ge
n^{gamma-sigma-o(1)}
	oinfty.
	ag{4}
]

Let (r_y) be the number of centers incident to leaf (y).  Cauchy gives
[
sum_y r_y^2ge E^2/n.
]
Hence
[
sum_yinom{r_y}{2}
ge
rac{E^2}{3n}
	ag{5}
]
for large (n).

Averaging over the at most (H^2/2) unordered center pairs yields two
distinct centers (x,x') with at least
[
oxed{
K_0gg rac{d^2}{n}
=
n^{1-2sigma-o(1)}
} 	ag{6}
]
common physical leaf roots.

A common leaf is automatically distinct from both centers: it is an outside
root in both corresponding petals.

## 3. Upgrade common leaves to an induced petal matching

Delete the at most one petal of (mathcal S_x) containing (x') and the at
most one petal of (mathcal S_{x'}) containing (x).

Form a bipartite graph (G_{x,x'}) whose left vertices are petals of
(mathcal S_x), right vertices are petals of (mathcal S_{x'}), and join
two petals when their outside triples share a physical root.

Each petal has only three outside roots, and within the opposite sunflower
each physical root occurs in at most one petal.  Therefore
[
Delta(G_{x,x'})le3.
	ag{7}
]
A pair of petals can share at most three leaves, so the (K_0) common-leaf
incidences give at least (K_0/3) graph edges.

A graph of maximum degree (3) has an induced matching containing a fixed
positive fraction of its edges: greedily choose an edge and delete all edges
incident to either endpoint or to a neighbor of either endpoint; only
(O(1)) edges disappear at each step.

Therefore there are
[
oxed{
Kge n^{1-2sigma-o(1)}
} 	ag{8}
]
paired petals
[
(r_i,r'_i),qquad 1le ile K,
]
such that:

* every (r_i) contains center (x);
* every (r'_i) contains center (x');
* (r_i) and (r'_i) share at least one genuine leaf root;
* for (i
e j), (r_i) and (r'_j) share **no** physical root;
* the (r_i)'s share only (x) among themselves;
* the (r'_i)'s share only (x') among themselves.

Thus for every (i
e j),
[
(r_i,r'_j)
]
is an eight-root-distinct pair of records on the same exact level and the
same actual first prime.

The (K(K-1)) off-diagonal cross pairs form a genuine complete
two-center collision book.

## 4. Quantitative dichotomy

Combining with the low-degree branch gives:

> For every
> [
> 0<sigma<min(gamma,1/2),
> ]
> a canonical cell of size (n^{1+gamma+o(1)}) contains either
>
> [
> oxed{
> n^{gamma+sigma-o(1)}
> }
> ]
> pairwise endpoint-disjoint records, or a two-center induced book of size
> [
> oxed{
> K=n^{1-2sigma-o(1)}.
> }
> ]

For (0<gamma<1/2), take
[
sigma=gamma-arepsilon.
]
Then either

* there is an endpoint-disjoint matching of size
  [
  n^{2gamma-arepsilon-o(1)},
  ]
  essentially doubling the baseline exponent (gamma); or
* there is a two-center book with
  [
  K=n^{1-2gamma+2arepsilon-o(1)}
  ]
  petals on each side and (K(K-1)) eight-root-distinct off-diagonal
  collisions.

At the minimal high-branch value
[
gamma=delta/2,
]
this reads, up to arbitrarily small margins:

* matching size (n^{delta-o(1)}), or
* a two-center book with (n^{1-delta-o(1)}) petals per side.

## 5. Why this is a useful signed interface

A large endpoint-disjoint matching is spectrally mild by itself; a
two-center book retains the physical root reuse that a signed argument can
exploit.

The exact complex monomials on the left book all contain the same root
coefficient (u_x), while the right book all contain (u_{x'}).  At the
same time every off-diagonal cross pair is a genuine eight-distinct
same-((p,t)) collision to which A01/A02/A03's cleaned arithmetic applies.

So the rich-star branch has been converted into a **rank-two physical
root-reuse geometry plus a large clean cross rectangle**, rather than a
collection of unrelated stars.

The next arithmetic question is whether A01's shared-weight switching
factorization gains on this two-center book.  If it does, only the amplified
matching branch remains; if it does not, the book itself is a concrete
countermodel shape for the signed operator.
