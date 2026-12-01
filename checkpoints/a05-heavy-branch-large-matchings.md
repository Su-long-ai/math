# A05 checkpoint — the heavy branch necessarily has polynomial same-level matchings

**PROVED.**

For any marked four-distinct scalar-level family with level multiplicities (m_t) and physical matching numbers (
u_t),
[
oxed{sum_t m_t^2/
u_tll M^eta n^5.}
]

Reason: a maximal level matching gives a vertex cover of size at most (4
u_t); assigning every edge to one cover vertex and applying Cauchy produces at least (m_t^2/(4
u_t)) shared-endpoint record pairs.  A05 already proved that all shared-endpoint same-level pairs cost (O(M^eta n^5)).

## FIXED-RATIO CONSEQUENCE

The retained marked heavy branch has mass (n^{4-o(1)}) on levels with
[
m_tge n^{1+delta/2-o(1)}.
]
Therefore after deleting (n^{4-arepsilon+o(1)}) mass, every surviving level has
[
oxed{
u_tge n^{delta/2-arepsilon}.}
]

So a genuine high branch necessarily contains polynomially many **pairwise endpoint-disjoint records on one exact scalar level**.

## SAME-FIRST-PRIME CONSEQUENCE

Using A01/A02's current
[
sum_{p,t}m_{p,t}^2=n^{5+delta/2-o(1)},
]
the collision energy on color/level classes with
[

u_{p,t}<n^{delta/2-arepsilon}
]
is only
[
n^{5+delta/2-arepsilon+o(1)}.
]
Thus the super-fifth same-prime same-level reservoir may also be restricted to classes with polynomial endpoint-disjoint matching number.

## IMPACT

A05's previous NEXT is resolved: matching scarcity is impossible on the live residual.

The new exact obstruction is a **monochromatic, endpoint-disjoint, broad-defect matching** surviving all local cuts.  This is the right A05/A08 object to prove impossible or explicitly construct.
