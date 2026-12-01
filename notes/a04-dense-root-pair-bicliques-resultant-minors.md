# A04: dense marked root-pair bicliques and vanishing resultant minors

Status: **PROVED.**

The sharp label-only obstruction does not apply to the graph on the actual
root pairs.  That graph is subpolynomially dense, so fixed complete
bipartite grids are forced in enormous quantity.  Combining this with the
rank-four resultant kernel gives an exact determinant identity on a fully
marked grid.

## 1. The actual marked graph

Let (mathcal R) be the retained marked four-distinct family from the
fixed-ratio heavy branch, with
[
|mathcal R|=n^{4-o(1)}.
]
Map
[
(x,y,z,w)longmapsto (U,V),qquad
U=(x,w),quad V=(y,z).
]
This gives a simple bipartite graph (G=(mathcal U,mathcal V,E)) with
[
|mathcal U|,|mathcal V|le n^2,
qquad
|E|=n^{4-o(1)}.
]

Every edge is an actual marked record, hence lies in the retained heavy
family.  This is different from the cross edges supplied by the switching
lemma, which are actual records but need not be marked.

## 2. Fixed bicliques are supersaturated

Fix an integer (kge2).  For
(u_1,dots,u_kinmathcal U), let
[
c(u_1,dots,u_k)
=
|N(u_1)capcdotscap N(u_k)|.
]
Then
[
operatorname{hom}(K_{k,k},G)
=
sum_{u_1,dots,u_k}c(u_1,dots,u_k)^k.
]
Two convexity applications give
[
sum_{u_1,dots,u_k}c(u_1,dots,u_k)
=
sum_{vinmathcal V}d(v)^k
ge
rac{|E|^k}{|mathcal V|^{k-1}},
]
and therefore
[
oxed{
operatorname{hom}(K_{k,k},G)
ge
rac{|E|^{k^2}}
{|mathcal U|^{k(k-1)}|mathcal V|^{k(k-1)}}.
}
	ag{1}
]
With the present sizes,
[
operatorname{hom}(K_{k,k},G)
ge n^{4k-o(1)}.
	ag{2}
]

Homomorphisms with a repeated pair vertex cost (O_k(n^{4k-2})).
A configuration with any equality among the (4k) underlying root slots
costs (O_k(n^{4k-1})).  Both are negligible relative to (2).  Hence:

[
oxed{
	ext{for every fixed }k,	ext{ there are }n^{4k-o(1)}
	ext{ marked }K_{k,k}	ext{ grids with all }4k	ext{ roots distinct.}
}
	ag{3}
]

In particular there are (n^{24-o(1)}) genuine marked (K_{6,6})'s.

## 3. Every marked (K_{6,6}) has a vanishing centered resultant minor

Take one such grid with outer pair vertices
[
U_0,U_1,dots,U_5
]
and inner pair vertices
[
V_0,V_1,dots,V_5.
]
Write
[
R_{ij}=R(U_i,V_j).
]

From the exact rank-four kernel
[
R(U,V)=p(U)^2+v(V)^2+A(U)cdot B(V),
]
define the centered (5	imes5) matrix
[
C_{ij}
=
R_{ij}-R_{i0}-R_{0j}+R_{00},
qquad 1le i,jle5.
]
Then
[
C_{ij}
=
igl(A(U_i)-A(U_0)igr)cdot
igl(B(V_j)-B(V_0)igr).
]
Thus
[
operatorname{rank} Cle4,
]
and consequently
[
oxed{
detigl(
R_{ij}-R_{i0}-R_{0j}+R_{00}
igr)_{1le i,jle5}=0.
}
	ag{4}
]

This determinant identity holds on a grid whose **all 36 edges are retained
marked heavy records**.

Equivalently, the full (6	imes6) resultant matrix has rank at most six:
two rank-one row/column pure terms plus the rank-four kernel.  The centered
form (4) is sharper because it removes those pure terms exactly.

## 4. Simultaneous label structure on the same grid

For each edge, the scalar, ordinary and square labels are pair-potential
differences:
[
t_{ij}=T(U_i)-T(V_j),
]
[
h_{ij}=H(U_i)-H(V_j),
]
[
q_{ij}=Q(U_i)-Q(V_j).
]
Therefore every (2	imes2) subrectangle of the same marked (K_{6,6})
satisfies
[
Delta_square t
=
Delta_square h
=
Delta_square q
=
0.
	ag{5}
]

So the grid carries, simultaneously:

- 36 retained heavy records;
- a rank-one-difference structure for each of (t,h,q);
- the exact rank-four resultant kernel;
- the vanishing five-by-five centered resultant determinant (4);
- the original prime mark attached to every edge by the heavy inverse.

This is a genuinely structured subgraph forced by the actual root
provenance, not by the compressed label support counts.

## 5. Impact

This produces the first A04 object that directly matches the Issue #5 goal:
a forced structured subgraph on which arithmetic cuts can be tested.

The next interfaces are now concrete.

1. **A02 incidence.**  Determine whether the vanishing centered resultant
   minor, together with the quartic fixed-level surface on each edge, forces
   one of A02's low-degree exceptional sections on a positive proportion of
   grids.
2. **A03 resultant energy.**  The 36 resultants on every grid are not
   independent: after centering they lie in a rank-four matrix.  Test whether
   the already-enforced additive/gcd separation of same-level resultants is
   compatible with (n^{24-o(1)}) such grids.
3. **A01/A09 signed modulus interface.**  Each edge retains its heavy-prime
   mark.  A finite grid allows pigeonholing of repeated prime/level patterns
   without inventing cross records outside the marked family.

No contradiction is claimed yet.  The theorem supplies the forced
root-level graph inverse that the abstract ((t,h,q,R)) graph was unable to
provide.
