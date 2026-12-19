# Rank-three smooth box caps and shared rough content of four true rows

19 December 2026 UTC. **A uniform integer box bound and a conditional
four-row payment.** The theorem below does not assert that wide rough
three-row contents overlap on the original third moment.

Use \(N^{o(1)}\) for bounds valid with \(N^\epsilon\) for every fixed
\(\epsilon>0\), and freeze \(y\le C(\log N)^{3/2}\). The steps, offsets
and heights of all boxes considered below are of fixed polynomial
height in \(N\). We use the genuine
[AP occupancy bound](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
at exponent \(1/3\) and the
[proper rank-two integer box bound](polylog-friable-energy-integer-rank-two-mixed-sum.md)
at exponent \(7/17\). Both apply with real truncation of the physical
smooth values.

## 1. A proper rank-three scalar box

Let
\[
 P=\{c+a_1 i_1+a_2 i_2+a_3 i_3:0\le i_j<L_j\},
 \qquad J=L_1L_2L_3 .
\]
Here the map is injective on the full integer box. The number of
actual positive smooth values in this box, subject to a polynomial
physical height bound, is
\[
                              \ll N^{o(1)}J^{137/271}.           \tag{1}
\]
A degenerate coefficient dimension is covered by the earlier
rank-two or AP bound.

Here is the geometric convention used in the proof. In coordinates
scaled by the corresponding \(L_i\), take a reduced basis of the
lattice of differences in the actual affine span of an integer
fibre. Write \(r_i\) for its successive minima in these scaled
Euclidean coordinates. If the intersection spans its affine
dimension, its \(r_i\)'s are \(O(1)\), witnessed by independent
differences of points of the original box. A reduced basis gives
coefficient lengths \(O(1+r_i^{-1})\) for the intersection.
These facts follow from the fixed-dimensional successive-minimum
basis bound: select a shortest primitive vector, project off it,
reduce the projected basis inductively and lift each vector with
parallel component at most half the shortest length. The projected
minima are comparable to the remaining minima, and inverting
these triangular coordinates gives the stated coefficient lengths.
The determinant in the scaled span is comparable to \(\prod r_i\).

A coefficient cover from that procedure can extend outside the
original box. Split each of its axes into a bounded number of
integer intervals so that every physical coordinate difference in
each subbox is strictly less than its original \(L_i\) in absolute
value. This is possible since the normalized physical diameter of
the cover is \(O(1)\); a step of normalized size bounded below
only has boundedly many coefficients and can be cut into
singletons. On the **whole** subbox the scalar map is proper:
any nonzero integer displacement with \(|\Delta_i|<L_i\)
could also occur between two points of the original index box,
where the scalar map was injective. We will use this also for
affine lower-dimensional lattice fibres. Steps used below as
divisor addresses are separately checked to be physically
nonzero, even when not taken from a proper subbox.

Divide the offset and all three steps by their true common gcd.
If there is a smooth value, this common divisor is smooth;
division preserves the required condition. In the divided
problem any divisor of an actual value is coprime to the
common gcd of the three steps. Set
\[
                         Q=J^{201/271}.
\]
Values below \(Q\) cost \(N^{o(1)}Q^{1/3}\). For each larger smooth
value select an actual smooth prefix \(q\in[Q,yQ]\) dividing the
value. The complete integer coefficient fibre modulo \(q\)
is an affine coset of an index-\(q\) lattice, by the aggregate
coprimality just proved. Count each such actual fibre, before
imposing the physical smoothness of its points where needed.
There are at most \(N^{o(1)}Q^{1/3}\) choices of \(q\).

* **Full rank, singleton, or empty.** If the integer intersection
  has affine rank three, the scaled determinant is \(q/J\).
  The reduced basis count above, with all three minima \(O(1)\),
  gives \(O(J/q)\) points. The aggregate is
  \(N^{o(1)}JQ^{-2/3}\). Singleton fibres cost at most the
  actual modulus menu; empty ones cost nothing.
* **Rank one.** The points lie on a true lattice progression
  with scaled step \(r\), so their smooth count is
  \(N^{o(1)}(1+r^{-1})^{1/3}\). If \(r\) is bounded below,
  the modulus menu alone suffices. For non-axial short steps
  there are \(O(Jr^2)\) possible vectors on the same dyad:
  at least two coordinates are nonzero, and on a nonzero
  coordinate the integer count is \(O(L_i r)\). The scalar
  increment is nonzero by properness for \(r<1/2\); its
  actual divisors recover \(q\) subpower-many times per step.
  Maximizing \(\min(Q^{1/3},Jr^2)r^{-1/3}\) gives at most
  \(J^{1/6}Q^{5/18}\). If the direction is axis \(i\), the
  true period in that coordinate is \(q/g\), with
  \(g=(q,a_i)\mid a_i\). Freeze \(g\) from this fixed nonzero
  step. The actual smooth quotient \(q/g\) is of size
  \(L_i r\), up to a fixed norm constant. Its menu, followed
  by the smooth AP cap, costs \(N^{o(1)}L_i^{1/3}\).
* **Rank two in a coordinate plane.** For active axes \(i,j\),
  freeze \(g=(q,a_i,a_j)\) by the divisors of the fixed
  step gcd, and let \(q'=q/g\). The remaining two-coordinate
  congruence has index \(q'\). A rank-two intersection gives
  a subdivided proper cover of size \(O(L_iL_j/q')\), using
  the geometric convention above. Thus its actual smooth
  occupancy is at most
  \(N^{o(1)}(1+L_iL_j/q')^{7/17}\).
  For a nonempty rank-two branch, \(q'\ll L_iL_j\).
  The true \(q'\) menu at size \(Q/g\), with the harmless
  factor \(y\) and lower cap \(1\), costs only its \(1/3\)
  power. Since \(1/3<7/17\), the resulting cost is at most
  \(N^{o(1)}(L_iL_j)^{7/17}\). The fixed third coordinate
  of a rank-two fibre is not a separate menu per \(q\).
* **Rank two outside the coordinate planes.** Work on common
  dyads for scaled minima \(r_1\le r_2\), and put
  \(W=(r_1r_2)^{-1}\). The proper subbox cover gives
  \(N^{o(1)}(1+W)^{7/17}\) smooth points per fibre.
  We have \(W\ll J\), as a nonzero two-coordinate determinant
  of two independent short steps has integer absolute value
  at least one and size \(O(L_iL_j r_1 r_2)\).
  If \(r_1\) is bounded below, use the true modulus menu
  alone. Otherwise let \(\Delta_1\) be a shortest nonzero
  step and \(\Delta_2\) an independent step of scaled length
  \(O(r_2)\).
  
  If \(\Delta_1\) has at least two nonzero coordinates, it
  gives \(O(Jr_1^2)\) possible steps, with nonzero scalar
  increment by properness. There is also a full-support
  physically nonzero step of length \(O(r_2)\): among
  \(\Delta_2+j\Delta_1\) for five distinct fixed integers
  \(j\), each of the three coordinate zeros excludes at most
  one choice unless the corresponding coordinate is
  identically zero on the plane, which was excluded.
  The scalar increment is zero for at most one choice since
  that of \(\Delta_1\) is nonzero. This second menu costs
  \(O(Jr_2^3)\). Each nonzero scalar step recovers \(q\)
  by a genuine polynomial-height divisor count. The minimum
  of the two menus is at most \(J W^{-6/5}\), taking the
  weighted product with weights \(3/5,2/5\). Combined with
  the true \(Q^{1/3}\) menu, the maximum of
  \[
               \min(Q^{1/3},J W^{-6/5})\,W^{7/17}
  \]
  is \(\ll J^{35/102}Q^{67/306}\).

  If \(\Delta_1\) is along axis \(i\), its true period is
  \(q/g\) for \(g=(q,a_i)\) dividing the fixed step. This
  gives menu \(N^{o(1)} L_i^{1/3}r_1^{1/3}\).
  Reduce the \(i\)-coordinate of \(\Delta_2\) modulo this
  axis step to size \(O(L_i r_1)\). Its two other
  coordinates are nonzero because the plane is not
  coordinate. If its scalar increment is zero, add one
  axis step; this preserves the sizes and makes it
  physically nonzero. Its menu is \(O(Jr_1r_2^2)\).
  At the same \(r_1,r_2\) dyad the minimum is at most
  \[
       (J^{1/3}r_1^{1/3})^{3/4}
       (J W^{-2}/r_1)^{1/4}=J^{1/2}W^{-1/2}.
  \]
  Multiplying by the true fibre cap costs at most
  \(N^{o(1)}J^{1/2}\).

There are only subpower-many genuine dyads in these polynomial-height
steps (their nonzero integer coordinates have absolute value at least
one). At the displayed choice of \(Q\), the full-rank exponent and the
nonaxis rank-two exponent are both \(137/271\); the axis, coordinate,
rank-one and small-value bounds are smaller. This proves (1).

## 2. Three physical coordinates

Let \(L\subset\mathbb Z^3\) have index \(T\) and contain three
independent \(O(N)\) vectors. In any affine coset, the number
of actual points in \([1,N]^3\) with all three coordinates
\(y\)-smooth is
\[
                          \ll N^{o(1)}(1+N^3/T)^{137/271}.        \tag{2}
\]
For completeness take \(K=L\cap\{x_1=0\}\), with fixed threshold
constants \(C_1>1\) and \(C_2>\sqrt{1+C_1^2/4}\).
If \(\lambda_2(K)\le C_2 N\), the first coordinates are in
one actual AP of step \(m\ll N\). For each fixed one, the
two remaining coordinates are an affine slice of the
index-\(T/m\) two-dimensional lattice, with two short seeds.
The [affine rank-two bound](polylog-friable-energy-affine-plucker-content-slices.md)
gives (2), even with \(7/17\), after multiplying by the true
first-coordinate AP cap. Both geometric factors
\(N/m\) and \(N^2/(T/m)\) are bounded below by fixed positive
constants from the short seeds.

If \(\lambda_2(K)>C_2N\) but \(K\) has a shortest vector
\(e\) with \(\|e\|\le C_1N\), it is primitive in \(L\).
Project off \(e\), giving a rank-two lattice of determinant
\(T/\|e\|\) with two independent \(O(N)\) projected seeds.
Its reduced coefficient boxes have size
\(O(1+N^2\|e\|/T)\). Cut into a bounded number of subboxes
of projected physical diameter at most \(N\). The first
coordinate is proper on each entire subbox: a nonzero
projected difference with first coordinate zero would lift,
after reduction along \(e\), to a second independent vector
of \(K\) of length at most
\(\sqrt{N^2+\|e\|^2/4}< C_2N\).
The first coordinate is an integer even on the quotient,
since \(e_1=0\). Thus the rank-two scalar cap controls its
actual smooth choices. Each lift is on a line in direction
\(e\); a largest nonzero physical coordinate gives the
true AP extra factor \(N^{o(1)}(1+N/\|e\|)^{1/3}\).
This also gives exponent \(7/17\), since the two geometric
ratios multiply to \(N^3/T\) and are bounded below by constants.

Finally if \(\lambda_1(K)>C_1N\), cut the reduced rank-three
cover of size \(O(1+N^3/T)\) into boundedly many subboxes
of physical diameter at most \(N\). Equal first coordinates
would violate the lower bound on \(\lambda_1(K)\).
Use (1) on this proper scalar projection. No Hermite step
is assumed small, and the true coset intersections themselves
need not have rank three.

## 3. Four true cofactor rows at the same label

Keep the same balanced cross-coprime chart as
[the shared Smith estimate](polylog-friable-energy-shared-smith-quotient-slices.md).
The fixed actual signed primitive normal is
\(c=(a_1,-a_2,-a_3,a_4)\) with \(N\le a_i\le yN\); the
primitive cofactor rows lie in
\(\Lambda=c^\perp\cap\mathbb Z^4\), inside \([1,N]^4\).
Take four distinct actual rows \(u_1,\dots,u_4\) at this exact label.
Fix an orientation and an integral basis of the saturated
\(\Lambda\); let \(D_i\) be the signed determinant of the
three rows omitting \(u_i\), with the alternating sign.
When nonzero, \(|D_i|\) is exactly the gcd of the physical
three-by-three minors of those rows. Let \(J_4=\gcd_i |D_i|\),
taking at least one nonzero determinant. Then
\[
         \sum_i D_i u_i=0,\qquad
         \gcd(|D_i|,|D_j|)\mid J_4 b_{kl}
         \quad (\{k,l\}=\{1,2,3,4\}\setminus\{i,j\}),              \tag{3}
\]
where the displayed divisibility is used for a positive left side
and \(b_{kl}\) is the physical two-minor content of the
complementary pair. Indeed if \(q\mid D_i,D_j\), wedge the
true linear relation with each complementary row. It follows
that \(q\) divides both \(D_k b_{kl}\) and \(D_l b_{kl}\),
so \(q/(q,b_{kl})\) divides all four signed volumes. In
particular if \((q,b_{kl})=1\), the same \(q\) divides \(J_4\).
This is a true consequence of overlap, not a conclusion
from separately large \(|D_i|\)'s.

Fix three independent true anchors \(u_1,u_2,u_3\) and
\(L_0=\sum_{i=1}^3\mathbb Z u_i\subseteq\Lambda\), of index
\(\Delta=|D_4|>0\). If \(q\mid J_4\), Cramer's rule puts
\(u_4\) in the lattice
\[
       \Gamma(q)=\{w\in\Lambda:(\Delta/q)w\in L_0\}.
\]
In fact these are exactly the integral rows whose four signed
volumes are divisible by \(q\). If \(d_1\mid d_2\mid d_3\)
are the anchor Smith factors, its index is
\[
          I(q)=[\Lambda:\Gamma(q)]
                =\prod_{j=1}^3\frac{d_j}{(d_j,\Delta/q)} .        \tag{4}
\]
Here \(d_1=1\) by the primitive rows, \(d_2\) is the gcd
of the three pair contents, and \(d_1d_2d_3=\Delta\).
In particular \(I(q)=q\) when \((q,d_2)=1\); without that
guard the index need not even be at least \(q\).

Projection deleting coordinate \(j\) is injective on
\(\Lambda\) and has projected index \(a_j I(q)\) on
\(\Gamma(q)\). Indeed the remaining coordinates are subject
to one surjective congruence modulo \(a_j\), since \(c\)
is primitive; the map on the kernel is an isomorphism
onto its projected lattice. The same three true independent
anchors belong to \(\Gamma(q)\) and project to three
independent \(O(N)\) seeds. Applying (2), and retaining only
the three projected smooth coordinates for the upper bound,
gives
\[
                  \#\{u_4\}\ll N^{o(1)}
                              (1+N^2/I(q))^{137/271}.             \tag{5}
\]

For example, ask for \(D_3\ne0\) to share an actual rough
divisor \(q\ge N^\kappa\) with the fixed nonzero \(D_4\),
and require \((q,b_{12})=1\). Equation (3) forces \(q\mid
J_4\), and \(d_2\mid b_{12}\), so (5) uses the exact index
\(q\). Enumerate only actual divisors \(q\mid D_4\), a
subpower menu even though \(q\) may depend on \(u_4\).
For \(1<\kappa<2\), the number of fourth extensions of each
true seed is at most \(N^{(2-\kappa)137/271+o(1)}\).
On labels of degree \(R_A\ge N^\theta\), this is a fixed
relative saving compared with the unrestricted fourth
menu when \((2-\kappa)137/271<\theta\).
For \(\kappa=1.69,\ \theta=1/6-.005\), the exponent is
\(.1567158\ldots<\theta\); the bare integer volume would
give \(.31\). The same logic can use (4) directly when the
Smith middle factor is not coprime to the requested divisor.
This is a bound for a conditional fourth-row extension sum.
Reducing the original third moment would require a genuine
lower bound on qualified fourth extensions per charged seed.
Neither that lower bound nor overlapping rough factors in
variable three-row contents is proved here.

At \(H=3600,N=60,y=23\), one can check both arithmetic
possibilities with the same true ascending greedy label
\(A=(64,64,147,81)\). The cofactor rows
\[
 (44,32,19,25),\ (55,40,17,19),\
 (46,25,13,7),\ (26,2,11,1)
\]
give signed volumes \((-31,62,-62,31)\) up to an overall
sign and \(b_{12}=1\). The rough \(q=31\) is genuinely
shared. On the other hand the rows
\[
 (46,34,19,25),\ (23,8,17,19),\
 (38,17,13,7),\ (25,1,11,1)
\]
give \((-41,31,71,-61)\) up to an overall sign: all four
volumes are nonzero rough primes with no overlap.
Both sets have actual strict cross-coprime words with
physical gaps \(768,960,1344,1536\). These are finite
checks of the geometry, not asymptotic coverage or a
counterexample to S01.
