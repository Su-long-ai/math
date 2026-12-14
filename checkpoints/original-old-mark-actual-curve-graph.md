# Old prime, actual source-dependent correspondences and a calibrated crossing bound

**Proved on the original marked inventory, not a second free prime
saving.** The polynomial tests in the first theorem are on
**actual characteristic-zero readings**, and can be selected after
the original mark and the four actual source roots. The regression
and §5 distinguish this from arbitrary congruences at that same
prime.

## 1. Stock and claims

Use the [physical marking convention](original-marked-crossing-walsh.md#1-a-single-positive-weight-that-keeps-the-physical-winner).
For fixed integral cubic \(f\), \(A\subset[1,M]\), \(n=|A|\),
assume \(M\le n^{C_0}\), and put
\[
       T=T_8(A),\qquad K=T/n^5\ge1,\qquad L=n^{o(1)} .
\]
An owner \(P\) is an ordered four-tuple, \(z(P)=\sum f(P_j)\).
For each prime \(n\le p\le2n\) group owners into
\(i=(z,t\bmod p)\) where \(t=f(P_1)+f(P_2)\). Write \(r_z\)
and \(m_i\) for the sizes before and after marking. Two owners
\(P,Y\) in one cell are the original integer-balanced octet.
A fixed permutation can place the mark on any two positions.

For each \(p,i,P\) choose a nonzero polynomial test of degree
at most \(d\) on either:

* the two true polar coordinates of **one** matching, as in
  [the plane jet bound](../notes/original-source-plane-curve-jets.md);
* the two true projective third parameters in **adjacent**
  matchings, bidegree at most \((d,d)\), as in
  [the adjacent jet bound](../notes/original-full-source-adjacent-curves.md).

The choice is completely independent per source, including
the matching. Coefficients may be complex and arbitrarily large.
Allow additionally a target label with \(J\) values shared in the
cell: partition the true targets in each \(i\) arbitrarily into
\(J\) classes, and even allow the test to depend on that label.
The partition may depend on \(p,i\), not on \(P\). Let \(V_p\)
count hits over the actual marked pairs, including undefined
readings. Then for \(d,J\ge1\),
\[
       \boxed{\quad \sum_{p} V_p
          \le L T\,\min(1,d^{2/3}\sqrt J\, K^{-1/6}).\quad}                 \tag{1}
\]
For \(T\ge n^{5+\delta}\) and a subpower total degree and label
count, a typical such prime therefore admits at most
\(n^{-\delta/6+o(1)}T/p\) hits. This is not merely a power loss
against the much larger *unmarked* \(T\).

Maximization of the tests and shared partitions can precede the
prime average. Hence at a typical prime the same estimate in
absolute value applies with **any** bounded complex weights on the
hits, simultaneously for all actual real displacements. In
particular the original weight
\[
 \lambda_i e\big(d_0(s(P)-s(Y))\big),\qquad
 \lambda_i=\frac{r_z}{r_z+p m_i},
\]
where \(s\) is any binary sum of owner positions, has full signed
mass at least \(H(d_0)/(2p)\) by the physical marking argument.
If \(H(d_0)\ge T/n^{o(1)}\) and there is a fixed excess,
negligible signed mass is lost on deleting all hits of a
subpower menu. This uses a lower bound on the **same**
displacement, not \(H(d_0)\sim T\).

## 2. Strengthening the geometric inventory

For two fixed, distinct raw slots let \(b_i\) be the maximum
number of owners in cell \(i\) whose plotted pair belongs to one
nonzero plane polynomial of total degree at most \(D\).
The degree may grow. We claim
\[
              \boxed{\quad\sum_{p,i} m_i b_i
                \le L T\min(1,D^{2/3} K^{-1/3}).\quad}                     \tag{2}
\]
All constants in (2) are uniform in \(D\ge1\).
Indeed \(\sum_{p,i}m_i^2\le L T\): if the two marks agree as
integers, the cost over all primes is at most \(n T_4^2\le L n^5\).
Otherwise each nonzero true difference charges only \(L\) primes.
This suffices for \(D\ge K^{1/2}\).

Remove the bounded exceptional roots to work on the positive
increasing tail of the depressed cubic. This changes marked pair
counts by at most
\(L(n^2\sqrt T+n^5)\le L T K^{-1/3}\): use
\(\int |F|^7\le\sqrt{T_6 T}\), \(T_6\le n^2T_4\le L n^4\)
and the same mark-divisor split. Here \(F\) is the original
exponential sum. In particular this removal is valid in (2)
by taking the maximizing tests before restricting. A true binary
sum on this tail has divisor-many representations.

Here are details of the crossing estimate with **all factors
retained together**. Fix a true score \(z\). As in the
[marked crossing lemma, §§2–3](original-marked-crossing-walsh.md#2-crossings-with-repeated-physical-curves-the-mark-need-not-be-on-the-projected-roots),
color its owners into \(L\) matchings between the plotted pair
and the integer mark. Both degrees are at most \(L\) by binary
completion. In one color the \(B\) plotted vertices and their
integer marks are both injective.

Suppose \(C\) cell labels in that color each have exactly \(k\)
selected vertices on their chosen degree-\(D\) polynomial,
\(k\ge C_1 D^2\) for a sufficiently large absolute \(C_1\).
Each plotted vertex belongs to at most one such cell per prime,
and any pair sharing a cell has a nonzero mark difference divisible
by that prime. We show
\[
                  C k^2\le L(D^2 B^2/k+D B n).                    \tag{3}
\]
Assign each selected vertex to just one irreducible factor of
its cell polynomial, writing \(e\) for the degree of that factor. Discard factor groups of size less than
\(e k/(4D)\), losing at most \(k/4\) vertices in each cell. On
each remaining factor of degree \(e\), use the real arc drawing
of the marked crossing lemma: a nonreal factor not proportional
to its conjugate has at most \(e^2\) real points. We record two degree refinements of the linked drawing argument.

**Only \(O(e^2)\) arcs and dropped vertices per factor.**
Use generic linear coordinates to make the polynomial monic in
the vertical variable after scaling, and give all plotted
vertices different horizontal coordinates. Cut at the actual
points of \(E=E_y=0\), not every other point on the same vertical
line. At \(x=x_0\) let \(m_u\) be the vertical root multiplicity
of a critical point \(u\). The Sylvester matrix of \(E,E_y\)
drops rank there by \(\sum_{u:x=x_0}(m_u-1)\), the degree of their
univariate gcd. Its determinant thus vanishes to at least this order
by multilinearity after constant row operations. The resultant is
nonzero and of degree \(O(e^2)\) since the factor is irreducible
in characteristic zero and monic. Hence \(\sum_u m_u=O(e^2)\).
Every connected smooth piece with \(E_y\ne0\) is an open graph
arc with strictly monotone horizontal coordinate. At a critical
point \(u\) at most \(m_u\) such ends can approach from each side:
intersect a sufficiently close vertical line and use continuity
of the multiset of roots of a monic polynomial. This argument
bounds every finite collection of ends and hence all of them.
There is no escape over a finite horizontal coordinate by
monicity, and at most \(e\) arcs extend to either horizontal
infinity. This proves the asserted count, including singular
points. Straight lines fit directly. Therefore the total
omission and singleton cost is \(O(D^2)\) per cell. Connect
consecutive assigned vertices on each arc. This gives
\(\gg C k\) edges of multiplicity at most \(L\).

**Only a constant detour cost per marked local branch.**
As in the cited argument keep only the finitely many compact
arcs between retained end vertices. Enclose each graph vertex
in a sufficiently small disk disjoint from all original compact
arcs not through it. A smooth graph branch through the vertex
has a real analytic expression \(y=h(x)\). Shrink the disk so
\(h''\) has no zero to either side of its center within the
horizontal interval, or vanishes identically on the branch.
One can do so simultaneously for all retained branches there.
Give copies sufficiently small generic vertical translations.
Use radial segments from the vertex to replace incident short
pieces; a nonincident translated arc is unchanged. A radial
line meets such a translated graph in \(O(1)\) points since
\(h''\) is unchanged and each side is strictly convex or
strictly concave, or a straight line not through the vertex.
This also controls interactions with other radial pieces;
take generic translations and small local perturbations to
separate coincident crossings, as in the linked drawing.
Only one smooth branch of a given copy at the original vertex
can be present, since critical points were removed. Thus two
distinct physical factors of degrees \(e,e'\) contribute
\(O(ee')\) per pair of labels, both for translated intersections
by Bézout and for detours at their at most \(ee'\) common
original vertices. Ordinary translated intersections between
copies of one factor satisfy the same estimate. Summing costs
\(O(D^2 C^2)\).

For a fixed physical factor \(E\) of degree \(e\), let \(a_E\)
be its number of surviving copies, with assigned group sizes
\(k_\ell\ge e k/(4D)\) **before** the arc cuts. There are at most
\(en\) plotted vertices on \(E\), so
\[
     \sum_{\ell\text{ on }E} k_\ell^2\le L e^2 n^2,\qquad
     \sum_{\ell\text{ on }E} k_\ell\le L D e n^2/k .
\]
The first inequality counts pairs sharing the mark, not geometric
intersections of coincident curves. On copies of the same factor
the remaining detour cost is
\[
   O\left(\sum_E a_E\sum_{\ell\text{ on }E} k_\ell\right)
     \le (L D n^2/k)\sum_E e a_E
     \le L D^2 n^2 C/k .
\]
Here we used \(\sum_E e a_E\le DC\), not a bound on the
number of different polynomials through two arbitrary points.
Deleting parallel edges loses at most \(L\). The simple-graph
crossing lemma now gives either \(Ck\le LB\) or
\[
                  (Ck)^3\le L B^2(D^2 C^2+D^2 n^2 C/k).
\]
Each alternative implies (3), using \(k\le Dn\) for the
linear alternative.

Set \(b_0=L_0 D^{2/3} K^{2/3}\), where \(L_0=n^{o(1)}\) absorbs a
sufficiently large constant and the matching-color loss.
For \(b_i\le b_0\), the total in (2) is at most
\(2n^5 b_0\) by the first moment over primes. For a dyadic
range \(b\le b_i<2b\) above this threshold, choose **one color**
per cell and truncate to \(k\asymp b/L_1\) hits where \(L_1\)
is a common subpower upper bound for the color count. Since
\(D\le K^{1/2}\), the threshold guarantees \(k\ge C_1D^2\).
Apply (3) and sum over colors, dyads and true scores:
\[
          \sum_{b_i>b_0} b_i^2
               \le L\left(D^2 T/b_0+D n^5\right)
               \le L D^{4/3} T K^{-2/3}.
\]
Indeed the color sizes at true \(z\) sum to at most \(r_z\).
Cauchy with \(\sum m_i^2\le L T\) proves (2).

## 3. From a cell-wide physical curve to a test chosen per full source

Exclude exceptional sources and exceptional coordinates from the
two jet arguments, and the repeated-root and equal-reading
branches paid there. All such **structural** exceptions are
independent of the chosen tests; their unmarked costs are
\(\le L n^5\) by the binary, fourth- and sixth-moment estimates,
the bounded-degree grid count and the true adjacent coincidence
bound. They cost \(\le L n^5\) over the primes by the same
nonzero mark divisor argument and \(nT_4^2\). In particular one
must not charge a *test-dependent* deletion the same way:
the \(l_P=0\) gate, endpoint conditions and other single-reading
tests can instead be included as separate plane-curve tests in
the following argument. Split into the boundedly many matching
and test types, so the orientation is fixed within each graph.

For a fixed remaining cell \(i\), put \(m=m_i\), and take \(b_i\)
as in §2 with \(D=C_2 d^2\), using just the first two raw slots.
A bounded-degree algebraic curve in four-space projects to a
plane algebraic set of dimension at most one and degree no larger
than the curve degree. For example for nonconstant projection,
intersect with the pullback of a generic line; constant images
cost one linear factor each. The same applies to a union,
including isolated points by using one line per point.
The affine depression of the alphabet does not change degrees.

For one shared target label in this cell, the graph has a
characteristic-zero test per source. The two jet arguments give
the following statements uniformly in these choices:

* For each good source \(P\), all possible second sources \(Z\)
  sharing a real-defined irreducible surface with its test lie
  on a union of curves and points of **bounded total degree**
  in \(F(Z)=F(P)\). The two conjugate directions and the type
  of jet run over bounded lists independent of the test degree.
  Their physical projection therefore contributes at most \(b_i\)
  choices, after increasing \(C_2\).
* For any other \(P,Z\), the common real targets in the actual
  chart lie on curves and points of total degree \(O(d^2)\).
  In fact each test cuts a union of surfaces of degree \(O(d)\)
  on the true cubic threefold. Intersect distinct components by
  Bézout, and intersect a nonreal common surface with its
  conjugate for its real points. Sum the products of component
  degrees. Thus there are at most \(b_i\) common targets.

This is a statement over the actual roots. It does not require
good modular reduction of a newly chosen surface. If the current
label has \(m_a\) targets, Cauchy on their graph degrees gives
\[
       V_{i,a}^2
       \le m_a\sum_{P,Z}|N_a(P)\cap N_a(Z)|
       \le 2m_a m^2 b_i .
\]
Sum over labels using \(\sum_a\sqrt{m_a}\le\sqrt{Jm}\),
then over primes and cells:
\[
       \sum_{p,i}V_i
       \ll\sqrt J\left(\sum_{p,i}m_i^2\right)^{1/2}
                  \left(\sum_{p,i}m_i b_i\right)^{1/2}.
\]
Equation (2) with \(D=C_2d^2\) proves (1). The structural
exception \(L n^5\) is absorbed as \(K\ge1\).

## 4. What this prices before applying a second modulus

A list of bounded-degree tests of total degree \(d\) is covered
by taking their product. A congruence can be tested this way if
the **integer values** of its left side on the credited stock
lie on a supplied short list of lifts, each defining a nonzero
curve. The possible lifts are not bounded merely from the
congruence. In particular the argument has **not** reduced an
arbitrary curve over \(\mathbb F_p\) to one characteristic-zero
curve. The sign weights and the power saving in (1) use the same
old \(p\), with no re-averaging of a mark already known to divide
a particular integer.

## 5. Almost two output dimensions on an independent small field

There is a separate application to arbitrary *sets* of readings.
Take \(Q\le K^{1/4}\) growing at least as a fixed power of \(n\),
average independently over primes \(q\in[Q,2Q]\), and fix
\(0<\eta<2\). After \(p,i,P,q\) choose **any** set of
\(\le Q^{2-\eta}\) pairs in
\(\mathbb P^1(\mathbb F_q)^2\) for the adjacent readings.
For defined true readings reduce primitive integral coordinate
pairs so the image is always defined. The mean over \(q\) of
the sum over \(p\) of the total accepted stock is
\[
                       \le L T Q^{-\eta/4}.                         \tag{8}
\]
The same holds for one orientation's integer polar vector
modulo \(q\). In particular this excludes subquadratic tables,
not just low-degree curves, for a typical old and then a
typical independent small prime. It does **not** assert smoothness
at \(q=p\).

Indeed fix \(p,i,P\), with the uniform probability on the actual
\(m_i\) target words, treating undefined true charts separately
by (1). Take \(R=\lceil Q^{2-3\eta/4}\rceil\) samples with
replacement. A residue pair of conditional mass at least \(1/R\)
is seen with probability at least \(1-e^{-1}\). The mass of the
chosen set outside these heavy pairs is at most \(Q^{-\eta/4}\).
Thus some sample independent of \(q\) catches a fixed fraction
of the mean heavy mass by congruences. Undefined sample entries
may be ignored, with masses always normalized by the original
\(m_i\).

There is a nonzero integer polynomial of bidegree \((h,h)\)
in the two projective coordinates, \(h=O(\sqrt R)\), vanishing
on the defined sample, with logarithmic height \(O(h\log(2M))\).
Use between \(2R\) and \(O(R)\) monomials and the elementary
coefficient-box pigeonhole from the
[weighted inverse sieve](original-marked-crossing-walsh.md#4-smooth-two-dimensional-density-at-a-second-prime):
all sample evaluations are integers of size at most the coefficient
box size times \((2M)^{O(h)}\). A box of size \((2M)^{C h}\)
with \(C\) sufficiently large therefore gives two vectors with
the same evaluations. For affine polar readings use monomials
of total degree \(O(\sqrt R)\) instead. For any defined target
not on this true curve, coincidence modulo \(q\) with a sampled
pair forces \(q\) to divide a nonzero evaluation. This costs
at most \(L h/Q\) in the prime average, including projective
rescaling because the two coordinates are separately homogeneous.
The hits on the true curve cost \(L h^{2/3} T K^{-1/6}\) in total
by (1). Both terms are at most \(L T Q^{-\eta/4}\), proving (8).

More generally, with \(Q\) of polynomial size growing as a
fixed power and \(1\le R\le Q^2\), a set of at most \(B\) pairs
costs
\[
              L T\left(B/R+\sqrt R/Q+R^{1/3}\,K^{-1/6}\right)
\]
in this same average. A table of \(O(Q)\) entries therefore gives
a power saving even up to \(Q\le K^{1/2}n^{-\epsilon}\) if
\(Q\) itself has a fixed power lower bound: take \(R=Q n^\gamma\)
for a sufficiently small fixed \(\gamma>0\).

The missing implication is still one of **supply or global
pricing**. Even this lower bound on reading diversity does not
force an unperturbed central signed winner to spread to a new
frequency. The unrestricted eighth moment remains open.
