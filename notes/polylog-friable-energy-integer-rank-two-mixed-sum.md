# A uniform rank-two smooth box cap and the strict mixed exterior sum

18 December 2026 UTC. **An unconditional integer box bound
and a conditional payment in the genuine repeated-anchor
receiver. There is no inverse theorem forcing the true
exterior layer into such a box.**

## 1. Smooth points in a proper integer box

Freeze \(y\le C(\log H)^{3/2}\) and let \(A\) be any subset
of the positive \(y\)-smooth integers through \(H\).
Take an arbitrary proper integer box
\[
 P=\{c+a_1 i+a_2 j:0\le i<L_1,\ 0\le j<L_2\},\qquad J=L_1L_2 .
\]
Proper means the coordinate map is injective on the
displayed rectangle of integer indices. The integer
coefficients and side lengths are of fixed polynomial
height in \(H\). There is no requirement that the box
be short in its physical diameter, or have balanced
sides. Uniformly,
\[
                       |A\cap P|\ll H^{o(1)}J^{7/17}.            \tag{1}
\]
The genuine [one-dimensional progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
already gives (1) when a side has length one.

For a nonempty intersection, divide the offset and both
steps by their true common gcd, and divide the physical
roots by the same integer. This divisor is smooth and
the divided roots remain smooth at the frozen cutoff;
every such root is now coprime to the gcd of the two
divided steps. Continue to denote the normalized
coefficients by \(c,a_1,a_2\). Put \(Q=J^{15/17}\).
The actual divided roots below \(Q\) cost
\(H^{o(1)}Q^{1/3}\) by Rankin, so assume the divided
root is at least \(Q\). Choose a genuine smooth divisor
\(q\in[Q,yQ]\) by the first prefix reaching \(Q\).
It is coprime to \(\gcd(a_1,a_2)\), without needing
either step separately to be a unit. Hence the fiber
\(c+a_1 i+a_2 j\equiv0\pmod q\) inside the rectangle
is in an affine lattice of index \(q\) in \(\mathbb Z^2\).
We count the complete integer fiber, and then impose
smoothness on its physical points where needed.

* **Noncollinear fiber.** Its convex hull has area at
  most \(J\) and at least \(q/2\), from one nondegenerate
  lattice triangle. Pick's formula in the affine
  lattice (or triangulation including all its points)
  gives \(O(J/q)\) points. The true modulus menu is
  \(H^{o(1)}Q^{1/3}\), so these fibers cost
  \(H^{o(1)}JQ^{-2/3}=H^{o(1)}J^{7/17}\).
  A singleton fiber costs at most \(H^{o(1)}Q^{1/3}\)
  on this menu; empty fibers do not count.
* **Non-axis collinear fiber.** Bin the actual point
  count in a dyad \(L\le \#\mathrm{fiber}<2L\), \(L\ge2\).
  Consecutive points inside the rectangle are spaced by
  a single lattice step \(\Delta\), and both its
  coordinates are nonzero and of size
  \(O(L_i/L)\). The physical \(a_1\Delta_1+a_2\Delta_2\)
  is nonzero by properness, has polynomial height, and
  is divisible by \(q\). There are \(O(J/L^2)\) possible
  steps with both coordinates nonzero, with at most
  \(H^{o(1)}\) actual \(q\)'s per nonzero physical step.
  The physical points on a single such fiber form a
  genuine progression with \(O(L)\) points. Counting
  only its smooth members and using both bounds on the
  \(q\) menu costs
  \[
          H^{o(1)}L^{1/3}\min(Q^{1/3},J/L^2).
  \]
  The maximum is at \(L=J^{6/17}\) and is \(J^{7/17}\).
  The genuine dyads give only a subpower factor.
* **Axis-parallel collinear fiber.** If at least two
  points lie along axis \(i\), freeze \(g=\gcd(q,a_i)\)
  by the actual divisor menu of the nonzero step
  \(a_i\). With \(q'=q/g\), the coordinate progression
  has step \(q'\) and at most \(O(1+L_i/q')\) points;
  in this case \(q'\le L_i\). The \(q'\) menu is at most
  \(H^{o(1)}\max(1,Q/g)^{1/3}\). Since
  \(q'\in[Q/g,yQ/g]\) and \(q'\ge1\), the actual smooth
  AP cap cancels this menu, leaving
  \(H^{o(1)}L_i^{1/3}\) per \(g\), and the number of
  \(g\)'s is subpower. A fiber's fixed other coordinate
  is determined by its line; it is not a new axis menu.

The counts permit arbitrary translates and truncation
by \(1\le n\le H\); the affine congruence fiber was
counted in the entire index rectangle before truncation.
This is an integer box estimate, not the different
[proper modular chart at modulus \(p^2\)](polylog-friable-energy-proper-modular-box.md).

## 2. The true repeated anchor and its strict mixed bound

Use precisely the existing [same-height exterior layer](polylog-friable-energy-single-height-marked-exterior.md)
at genuine modulus \(m=pq=H^{s+o(1)}\), with real
angle set \(\Omega\), coefficient dyad \(a_h\),
\(D\subseteq m\mathbb Z\setminus\{0\}\),
\(K=|D|\), \(r_A(h)\asymp R=H^b\) on \(D\),
\(E_D\asymp KR^2\), and \(B_0=\sum_{h\in D}|a_h|^2\).
Write \(N=|A|\), \(r_{\max}=\sup_{k\ne0}r_A(k)\)
and \(r_D(k)=\#\{(h,h')\in D^2:h'-h=k\}\).
Set
\[
 M_D=\sum_{k\ne0:m\mid k} r_A(k)^2r_D(k).
\]
The output degree is \(\nu_x=\#\{h\in D:x-h\in A\}\).
For each actual \(z\in A\) put
\[
 d_{x,z}=\#\{h\in D:x-h\in A,\ z-h\in A\}.
\]
For the same output \(x\), each incidence \(h\) has
exactly \(r_A(h)\) possible hidden \(z\)'s, so
\(\sum_z d_{x,z}\asymp R\nu_x\).
Cauchy over that genuine \(A\) gives
\[
 R^2\sum_x\nu_x^2\ll N \sum_{x,z} d_{x,z}^2
                       \le N\big(M_D+O(NKR)\big).              \tag{2}
\]
Here the actual diagonal \(h=h'\) contributes at most
\(N\sum_{h\in D}r_A(h)\ll NKR\).
For \(h\ne h'\), put \(n=x-h,n'=x-h',v=z-h,v'=z-h'\).
All four are in the same genuine \(A\), with
\(n-n'=v-v'=k=h'-h\ne0\). Holding these four roots
and one of the \(r_D(k)\) real ordered gap pairs
recovers \(x,z\). Dropping the additional condition
that this \(z\) is smooth proves the strict upper
in (2). There is no zero-frequency divisor count.

Since \(|a_h|^2\ll B_0/K\) on this actual dyad, the
positive incidence expansion of the original Gram is
at most \(O(B_0/K)\sum_x\nu_x^2\). Multiplying (2)
by the native exterior conversion factor therefore
bounds the angular cost relative to \(E_D\) by
\[
 H^{s-t-2u+o(1)}\frac{N}{KR^2}\big(M_D+NKR\big),               \tag{3}
\]
where \(u\) is the genuine amplitude enhancement.
This repeats a covered anchor in a positive upper
bound; it does not change \(\Omega\) or make a signed
physical replacement. The diagonal term of (3) is
separate even when \(M_D\) uses a cut support.

Suppose the **same true** \(D\) is contained in one
proper box \(P\) of size \(J\) as in (1). Then \(D-D\)
is contained in four translates of a box of the
original side lengths, since each difference interval
has length \(2L_i-1\). Each translate is proper.
We do not need the whole doubled box to be proper.
For each real base root \(n'\in A\), use (1) on the
four translated boxes for \(n\). This proves
\[
 \sum_{k\in D-D\setminus\{0\}}r_A(k)\ll H^{o(1)}N J^{7/17},
 \qquad
 M_D\ll H^{o(1)}K N r_{\max}J^{7/17}.                          \tag{4}
\]
More generally a cover by proper boxes \(P_i\) of
just a selected strict support for \(k\) costs
\[
 H^{o(1)}N r_{\max}
       \sum_i |P_i|^{7/17}\max_{k\in P_i\ \mathrm{in\ support}}r_D(k)
\]
for that portion of \(M_D\). Uncovered differences
must still be counted. No Fourier support is replaced
or presumed to admit such a cover.

For example \(t=.44,\ b=.31,\ s=.005,\ u=0\)
give \(2b+t-s+2u=1.055\). Using only
\(N,r_{\max}\le H^{1/3+o(1)}\), (3)–(4)
pay the mixed term at strict fixed slack for
\(J\le H^{j}\) with \(j<(17/7)\cdot .055
=.1335714\ldots\); \(j=.1334\) suffices.
The separate repeated-anchor diagonal costs exponent
\(s-t-2u+2/3-b=-.078333\ldots\).
At the corresponding light bound
\(E_m^\circ\le H^{.7496+o(1)}\), the latter choice
of \(j\) improves the numerical upper
\(K H^{.7496+o(1)}\) for the strict mixed term by
more than \(H^{.028}\), without assuming a lower
bound on any actual \(E_m^\circ\).
The same-height bound on this real size is
\(K\le H^{.1296+o(1)}\), so the proposed box is
slightly larger than the layer's permitted size.
No argument here establishes the box from that size
bound or from the original angle data.

## 3. A limitation of an unweighted energy-only inverse step

One cannot obtain the box solely from the lower
additive-energy comparison on \(D\). For example, in
an interval of positive multiples of an actual
\(m=H^{.005+o(1)}\), normalize by \(m\).
Place \(H^{.102+o(1)}\) independent random integer
centers in an interval of size \(H^{.995+o(1)}\)
inside the physical cutoff, and take blocks of
length \(H^{.028+o(1)}\) at these centers. With
probability tending to one the blocks are disjoint.
Take also their negatives, if a symmetric set is
desired. The resulting \(|D|\asymp H^{.13+o(1)}\)
and the common short internal block differences alone
give \(E^\circ(D)=\sum_{k\ne0}r_D(k)^2\gg H^{.288+o(1)}\).

On the other hand, for any fixed prospective box of
size at most \(H^{.1334}\), the probability that a
random block hits that box is at most
\(H^{.1334+.028-.995+o(1)}\), by a union bound
over box points and real block positions (apply the
same to the reflected box for symmetry). There are
only polynomially many boxes of fixed polynomial
coefficient and side height. Taking a sufficiently
large fixed hitting-block count and applying a union
bound over those choices shows that every such box hits
only \(O(1)\) blocks for some realization. None then
captures a fixed positive fraction of this \(D\).
This construction is **not** a smooth stock, does not
supply the real \(r_A(k)^2\) weights or an angular
source, and is not a counterexample to S01. It only
excludes forcing (4)'s box from the indicated size
and unweighted additive-energy information.
