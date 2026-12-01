# A05 — the endpoint-disjoint active-row graph forces a bounded row cycle

**Status.** This is an elementary but exact structural consequence of the
superlinear active-row graph.  The unrestricted scalar eighth remains open.

Keep the canonical exact cell ((p_0,t_0)) from
`a05-superlinear-active-row-dense-graph.md`.  Its active-row graph
(Gamma) has

[
R:=|V(Gamma)|le p_0le n^{2+o(1)}
]
and
[
e(Gamma)ge n^{2+delta-o(1)}.
]
Every graph edge (gsim h) is backed by at least one pair of
same-(t_0) records, one from row (g) and one from row (h), whose eight
physical endpoints are distinct.

## 1. Minimum-degree core

Repeatedly delete vertices of degree below
[
d_0:=rac{e(Gamma)}{2R}.
]
Since deleting every vertex would remove fewer than (e(Gamma)) edges,
a nonempty subgraph (Gamma_0) remains with
[
delta_{min}(Gamma_0)ge d_0.
]
Using the bounds above,
[
oxed{
delta_{min}(Gamma_0)
ge n^{delta-o(1)}.
}
	ag{1}
]

## 2. Moore-growth argument

Fix any (arepsilonin(0,delta)).  For sufficiently large (n),
[
d:=delta_{min}(Gamma_0)ge n^{delta-arepsilon}.
]
Suppose (Gamma_0) had girth larger than (2k).  Breadth-first search
from any vertex would be a tree through depth (k), so
[
R
ge
1+dsum_{j=0}^{k-1}(d-1)^j
gg
(d-1)^k.
]
But (Rle n^{2+o(1)}).  Hence, once
[
k(delta-arepsilon)>2,
]
this is impossible for large (n).

Therefore for every fixed
[
k>rac{2}{delta-arepsilon}
]
the graph contains a simple cycle of length at most (2k).  Letting
(arepsilon) be a fixed small fraction of (delta), one obtains the
clean form
[
oxed{
operatorname{girth}(Gamma_0)=O_delta(1).
}
	ag{2}
]

For example, (k=lceil 4/deltaceil) is more than sufficient after
absorbing the (o(1))-loss.

## 3. The resulting arithmetic object

Thus a fixed-power counterexample forces distinct nonzero score rows
[
g_0,g_1,ldots,g_{ell-1},
qquad
3leell=O_delta(1),
qquad
g_ell=g_0,
]
such that for every (i) there are four-distinct records
[
r_iinmathcal R_{p_0,t_0,g_i},
qquad
s_iinmathcal R_{p_0,t_0,g_{i+1}},
]
with
[
V(r_i)cap V(s_i)=arnothing.
]

Every edge therefore supplies two physical chord transitions with the same
exact integer carry (t_0), and all edges share the same genuine first
prime (p_0).

The witnesses belonging to **different** cycle edges are not asserted to
be globally endpoint-disjoint.  This is intentional: if cross-edge root
reuse occurs, it is precisely the signed/root-provenance information that
A01 can exploit; if not, the cycle is already a bounded endpoint-disjoint
multi-row configuration.

## 4. Why this is stronger than row cardinality

A08's local sharpness examples show that many generic rows can coexist.
They do not by themselves force a closed chain of row-pair interactions
inside one exact ((p,t)) cell.

The cycle obligation says that the residual cannot be modeled as an acyclic
collection of mutually generic row pairs.  There is a bounded closed word
in distinct row kernels.

Main's mutual-Sidon theorem gives, for every consecutive pair,
[
sum_d r_{g_i,g_{i+1}}(d)^2
ll N_{g_i}N_{g_{i+1}}.
]
Thus no one edge is exceptional.  Any remaining excess must arise from
coherent composition around the bounded cycle.

## 5. Next exact target

For the cycle above, form the row-to-row derivative-potential kernels
[
K_{g_i,g_{i+1}}.
]
The next useful theorem is a trace/composition estimate of the schematic
form
[
operatorname{Tr}
igl(
K_{g_0,g_1}K_{g_1,g_2}cdots K_{g_{ell-1},g_0}
igr)
]
with the genuine reciprocal row normalizations retained.

The known pairwise mutual-Sidon bounds control each factor separately.
What is still missing is a saving for the **closed composition**, using
that the row curves are mutually nontranslate and all witnesses arise from
one physical cubic root set at the critical height.
