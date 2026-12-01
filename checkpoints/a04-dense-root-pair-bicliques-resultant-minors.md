# A04 checkpoint: dense marked pair grids force resultant determinant identities

**PROVED.**

The retained (n^{4-o(1)}) marked four-root family is a subpolynomial-density
bipartite graph between ordered outer pairs ((x,w)) and inner pairs
((y,z)), each side of size at most (n^2).

For every fixed (k),
[
operatorname{hom}(K_{k,k})
ge
rac{|E|^{k^2}}
{|mathcal U|^{k(k-1)}|mathcal V|^{k(k-1)}}
=
n^{4k-o(1)}.
]
After deleting repeated pair vertices and all root coincidences there are
still (n^{4k-o(1)}) genuine marked (K_{k,k})'s with all (4k) roots
distinct.

For (k=6), write (R_{ij}) for the 36 actual resultants.  The exact
rank-four pair-resultant kernel gives
[
detleft(
R_{ij}-R_{i0}-R_{0j}+R_{00}
ight)_{1le i,jle5}
=0
]
on every one of the (n^{24-o(1)}) genuine marked grids.

All 36 edges simultaneously retain their heavy-family status, their actual
(t,h,q) difference labels, and their prime marks.

**Impact.**  This is the structured root-level subgraph missing from the
compressed label graph.  It gives A02/A03 a forced low-rank resultant grid
rather than an abstract support count.

Proof: [note](../notes/a04-dense-root-pair-bicliques-resultant-minors.md).
Exact regression:
[experiment](../experiments/a04_resultant_grid_minor.py).
