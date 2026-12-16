# Genuine balanced factorizations: small rational planes and a high-height cap

2026-12-16 UTC. These are real partial incidence bounds for the balanced
factorization. They do not bound the nonsupporting mixed rows, nor do
they assert that a genuine high-energy stock has a rank-two fibre.

Use actual balanced factors \(U,V\) in signed four-coordinate dyads
of size \(N=T^{1/2+o(1)}\), with \(U\cdot V=0\).
Greedy smooth prefixes change the heights by only subpower factors.
First remove the actual common divisor of the four physical products
and choose the balanced factors at the reduced height. Thus \(U,V\)
are primitive: their contents each divide all four products.
A global fixed-power bound on a normalized sector lifts by the
genuine smooth common-divisor sum at exponent \(>1/3\);
tiny reduced heights are paid by the cubic cardinality bound.
A coordinate may be signed, which does not change its smooth count.

## 1. Actual rational-plane census

For a rational two-plane \(W\subset\mathbb R^4\), let \(B\) denote
the maximum absolute primitive Plücker coordinate. Its saturated
integer lattice has Euclidean covolume \(\asymp B\); the complementary
primitive plane \(W^\perp\) has the same Plücker height.
Project to the two coordinates attaining the maximum. This projection
is injective on the plane and maps its actual lattice to an index-\(B\)
lattice in \(\mathbb Z^2\). For \(B\le N\) each translated affine
coset lying in a height-\(N\) box has at most
\(N^{2/3+o(1)} B^{-1/3}\) smooth points: the triangular Hermite
lattice fixes one coordinate progression, then the other, and the
two steps multiply to \(B\) with each \(\le N\). This is the actual
AP cap, not a Lebesgue estimate.

There are \(O(B_0^4\log(2B_0))\) rational planes with \(B\le B_0\).
Indeed choose a shortest nonzero lattice vector of size
\(H\ll\sqrt{B_0}\); it is primitive in its saturated rank-two lattice.
A completing basis vector, translated by a multiple of the first,
has parallel width \(O(H)\) and perpendicular norm \(O(B_0/H)\).
There are \(O(H^4)\) choices for the first and
\(O(H(B_0/H)^3)\) integer vectors in this translated tube.
For the latter bound, enclose unit cubes around the lattice points
in the correspondingly enlarged cylinder; both lengths are at
least constant at the relevant scales. Sum dyads in \(H\).
Thus all complementary exact-plane blocks with
\(B\le N^{1/20-\epsilon}\) cost
\(N^{3/2-(10/3)\epsilon+o(1)}\) actual edges.

A more general low-height sector does not require even two actual
opposite witnesses. If some rational \(W\subset U^\perp\) has
\(B\le N^{1/26-\epsilon}\), then there are at most
\(N^{2/3+o(1)}B^{-1/3}\) possible true \(U\)'s for this \(W\).
For primitive \(U\), the full lattice
\(\Lambda=U^\perp\cap\mathbb Z^4\) has covolume \(\|U\|\):
a vector of scalar product 1 with \(U\) completes a basis and has
normal height \(1/\|U\|\).
The saturated lattice \(W\cap\mathbb Z^4\) extends to a basis
of \(\Lambda\). Its quotient pitch in \(U^\perp\) is
\(\asymp N/B\). Hence \(O(BN^{o(1)})\) of its affine cosets,
including the saturated boundary cap \(O(1+NB/\|U\|)\), can
meet the actual box. Each has the same uniform affine AP bound.
The total per candidate plane is \(N^{4/3+o(1)}B^{1/3}\),
and the census gives \(N^{3/2-(13/3)\epsilon+o(1)}\).
For example, two independent integer kernel vectors of
size \(\ll N^{1/52-\epsilon}\) supply such a plane, even if
neither is smooth. No existence of these small vectors is asserted.

## 2. A uniform true cap through the origin, even at \(B>N\)

Suppose the actual primitive projected pairs \((x,y)\) lie in
an arbitrary index-\(B\) lattice \(L\subset\mathbb Z^2\),
\(0<|x|,|y|\ll N\); the proof also permits a subpower actual
pair gcd. Then their count is
\[
                    N^{2/3+o(1)} B^{-1/3}                    \tag{1}
\]
for any \(1\le B\ll N^2\), uniformly in the lattice.
The point is not an affine AP count at a skew Hermite step.

For coprime pairs first freeze their two full \(B\)-supported
parts \(s,t\), at subpower cost. For fixed \(B=N^{O(1)}\),
polynomial-height integers supported on its prime set have
subpower cardinality: split primes at \(\sqrt{\log N}\);
there are \(o(\log N/\log\log N)\) small primes, with
\(O(\log N)\) possible exponents each. For larger primes the
number of available primes and the sum of the exponents are
both \(O(\log N/\log\log N)\). The first assertion follows by
bounding their product by \(B\), and the second by height.
Stars and bars bound this part by \(\exp(O(\log N/\log\log N))\).

The residual pair has genuine heights \(X'=O(N/s)\),
\(Y'=O(N/t)\) and coordinates coprime to \(B\).
The preimage of \(L\) under the coordinate dilate \((s,t)\)
has index \(B'\mid B\), with \(B'\ge B/(st)\); this is the
image size in \(\mathbb Z^2/L\), whose quotient has order
at most \(st\). Hence \(X'Y'/B'\ll N^2/B\).
If \(B'\le4\), direct smooth counting suffices. Otherwise
choose \(D_i\ge1\), \(D_1\le X',D_2\le Y'\), with
\(D_1D_2=\max(1,4X'Y'/B')\), adjusting bounded height factors.
Split the two genuine smooth coordinates at these thresholds,
with short mark sizes \(\le yD_i\); a coordinate shorter
than its threshold is itself its mark. The residual box has
area \(\le B'/4\). For fixed two marks, both are units at
\(B\), so their preimage lattice still has index \(B'\).
The determinant of any two residual points is divisible by
\(B'\), yet has absolute size \(< B'\), even allowing fixed
coordinate signs. Thus all such points are proportional,
and primitivity leaves at most one in the chosen signs.
The genuine mark choices cost
\(N^{o(1)}(D_1D_2)^{1/3}\), which proves (1).
For a subpower pair gcd, divide it and use the analogous
preimage index lower bound \(B/g^2\). The two new heights
\(N/g\) cancel this worst loss, and the \(g\) menu is subpower.
No part of this argument applies to arbitrary *translated*
cosets at high \(B\).

In particular, rows whose entire true opposite fibre spans a
two-plane of \(B\ge N^{3/2+\epsilon}\) contribute at most
\(N^{3/2-\epsilon/3+o(1)}\) edges: there are at most
\(N^{4/3+o(1)}\) true \(U\)'s and (1) applies on each row
under the genuine private projection gcd guard. Thus a
degree-\(N^{1/6-o(1)}\) rank-two row requires \(B\le N^{3/2+o(1)}\).
Intermediate rank-two heights remain: paying small and very large
planes does not pay the middle.

## 3. One other purely real paid sector

Normalize the signs of the \(V\)-box once and project every true
positive \(V\) to the affine chart \(V/\sum_i V_i\) in three
dimensions. A primitive \(U\) whose equality fibre is a
supporting facet of the common opposite convex hull is uniquely
determined by that facet, up to the fixed orientation.
The sum of actual point-facet incidences on all supporting
facets is \(O(|V|)\): points in a facet interior count once,
points interior to edges at most twice, extreme vertices
through the planar polyhedral incidence bound. If the hull
has dimension two, a facet of ambient rank three can only
contain the entire affine hull and gives one such primitive
normal; if hull dimension is smaller there is no rank-three
equality fibre. Hence the truly supporting rank-three sector is
\(N^{4/3+o(1)}\). More generally, if a tested normal has
\(\le k\) opposite points strictly on one side and the true
equality fibre has \(\ge k\) points outside each of its lines,
with \(\gg k\) total points, sample the common opposite stock
at probability \(c/k\) (for \(k\ge1\)). Each query edge
survives with probability \(\gg1/k\) as part of a true
supporting rank-three facet: keep its endpoint, choose one
further sampled point in the face, and then at least one
of the reservoir outside their line; the unwanted open
halfspace is empty with constant probability. For the two
new points one may use two independent thinnings of the
same probability and their union. Compare the expected
supporting incidences with \(O(|V|/k)\).
This pays the actual shallow well-spanning normals without
assuming all balanced signed words are supporting or shallow.


On the private chart one can strengthen the small-kernel bound
without needing the quotient census. If a fixed true \(U\) has
a coefficient pair gcd \(N^{o(1)}\), fix the other two \(V\)
coordinates. The remaining two obey one exact linear equation
with primitive AP step \(\asymp N^{1-o(1)}\) on either coordinate,
so there are only subpower completions. Thus the full opposite
fibre is \(\ll N^{2/3+o(1)}\). Combining this with the cap on
\(U\in W^\perp\), the small-plane total now is
\(N^{4/3+o(1)}B_0^{11/3}\), below \(N^{3/2}\) for
\(B_0\le N^{1/22-\epsilon}\). Two independent kernel vectors
of size \(N^{1/44-\epsilon}\) suffice in this private case.

There is also a high-plane obstruction to manufacturing a
repeated longer divisor frame by re-factorization. For any two
distinct primitive projected neighbours \((x,y),(x',y')\),
their nonzero determinant is divisible by \(B\). If a genuine
factor \(d\) prime to \(B\) is moved out of both \(x,x'\), the
same determinant is divisible by \(Bd\); hence \(d\ll N^2/B\).
At \(B\asymp N^{3/2}\), moving a common private factor beyond
\(N^{1/2+\epsilon}\) into a balanced marker can enlarge it
beyond \(T^{3/4}\), but it destroys the repeat on that coordinate.
This is an obstruction to this particular frame supply, not
an estimate for unknown different-frame comparisons.
