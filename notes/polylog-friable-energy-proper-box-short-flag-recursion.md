# Smooth points in proper integer boxes by nested short lattice flags

19 December 2026 UTC. **A uniform box bound and a local four-root
payment.** This improves the earlier \(137/271\) rank-three exponent
for an arbitrary proper integer box. It does not force an extremal
smooth stock or its differences into such a box.

## 1. Statement and geometric convention

Fix a rank \(r\) and polynomial height bounds once and for all.
Freeze \(y\le C(\log V)^{3/2}\), and let \(V^{c_0}\le H\le V\)
for fixed \(c_0>0\). Let \(P\) be the proper integer box
\[
 P=\{c+a_1 i_1+\cdots+a_r i_r:0\le i_j<L_j\},\qquad
 J=\prod_j L_j .
\]
Proper means injective on the full integer index box. The offsets,
steps and side lengths have fixed polynomial height in \(H\).
No balance of side lengths and no bound on the physical diameter
beyond this are required. The number of positive \(y\)-smooth
values of \(P\) through \(H\) is
\[
                         \ll H^{o(1)} J^{\alpha_r},             \tag{1}
\]
where
\[
 \alpha_1=\frac13,\qquad
 b_r=(1-2^{-(r-1)})\alpha_{r-1},\qquad
 \alpha_r=\frac{1+b_r}{3-b_r}\quad(r\ge2).
\]
Thus \(\alpha_2=7/17\) is the [earlier rank-two bound](polylog-friable-energy-integer-rank-two-mixed-sum.md),
\(\alpha_3=89/183<137/271\) from the
[earlier rank-three bound](polylog-friable-energy-rank-three-rough-overlap.md#1-a-proper-rank-three-scalar-box),
and \(\alpha_4=2087/3769\). The error and constants are uniform
under the stated fixed parameters, not over growing rank.
Delete side lengths \(1\). Real truncation and arbitrary translates
are permitted. The base \(r=1\) is the
[true progression bound](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).

We use the following fixed-dimensional lattice facts in index
coordinates scaled by \(L_i\). A rational \(d\)-dimensional
lattice has a basis \(v_1,\ldots,v_d\) with scaled lengths
\(O(r_i)\) and successive orthogonal components of size
\(\asymp r_i\), where \(r_i\) are its Euclidean successive
minima in the scaled coordinates. Indeed, choose a shortest
primitive vector and project it off. The \(i\)-th projected
minimum is comparable to the original \((i+1)\)-st one:
lift projected independent vectors with parallel components
at most half the original first minimum and adjoin the first
vector. Induct in the quotient. The scaled determinant is
therefore comparable to \(\prod r_i\).

An affine fibre in the original box of true affine dimension
\(d\) has \(d\) short independent differences, so its difference
lattice in that affine span has \(r_i=O(1)\). Back-substitution in
a reduced basis covers the fibre by coefficient intervals of
length \(O(1+r_i^{-1})\). Cut these intervals into a fixed number
of pieces per axis so every displacement of a subbox has original
coordinate magnitudes strictly below the corresponding \(L_i\).
A bounded number of coordinates with large scaled basis step
may be split into singletons. The subboxes are **proper** under
the original scalar map even if extended outside the initial
fibre: each such nonzero displacement can occur as a difference
of two indices in the original proper box. Their sizes are
\(O(W)\), \(W=\prod_i r_i^{-1}\). Also the true homogeneous
lattice in the affine span has \(\gg W\) points in the
symmetric box \(|\Delta_i|<L_i\), by taking sufficiently
small bounded multiples, of size \(O(r_i^{-1})\), of the
reduced basis vectors independently.

## 2. Recover the same modulus from its short flag

Divide \(c,a_1,\ldots,a_r\) by their true common gcd, which is
smooth if the stock is nonempty. The new positive roots remain
smooth, and they are coprime to the common gcd of the new steps.
For a parameter \(1\le Q\le J\), pay the divided roots below
\(Q\) by \(H^{o(1)}Q^{1/3}\). From every other actual root take
a genuine smooth prefix \(q\in[Q,yQ]\) which divides it. Each
index congruence fibre is an affine coset of a lattice
\(\Lambda_q\) of index \(q\), since the joint step gcd is
coprime to \(q\). Its intersection with the original integer
box is what determines the actual affine span \(U\). The
lattice used in that span is \(\Lambda_q\cap U\), where \(U\)
denotes the linear span of differences. An empty fibre
contributes no point. Singletons cost just the actual smooth
\(q\)-menu \(H^{o(1)}Q^{1/3}\). A full-rank fibre costs
\(O(J/q)\) per \(q\): a triangulation using all its integer
points has full simplices of volume at least \(q/r!\).
This gives the aggregate \(H^{o(1)}JQ^{-2/3}\).

For a fibre of dimension \(1\le d<r\) use the true reduced
basis from Section 1, with nested subspaces
\(U_j=\operatorname{span}(v_1,\ldots,v_j)\).
By induction, its proper subboxes give at most
\(H^{o(1)}W^{\alpha_d}\) smooth roots per fibre. Work on
common dyads of its scaled minima. If \(r_1\) is bounded
below by a fixed constant, \(W=O(1)\) and the true modulus
menu suffices. Otherwise take \(v_1\) short enough to be in
the original symmetric difference box; its physical scalar
increment is nonzero by properness.

**A coordinate flag.** If some \(U_j\) is spanned by the
coordinate axes in \(I\), freeze the true
\(g=\gcd(q,\{a_i:i\in I\})\) and put \(q'=q/g\).
There are \(H^{o(1)}\) possibilities for \(g\), as it
divides the gcd of those fixed nonzero steps. In the active
coordinates each homogeneous-box slice is contained in a
coset of the actual index-\(q'\) lattice. This sublattice has
\(j\) independent short seeds \(v_1,\ldots,v_j\) in the
scaled coordinates, so the fixed-dimensional basis bound
gives \(O(J_I/q')\) points per slice, with \(J_I=\prod_{i\in I}L_i\).
Counting the other coordinates gives \(O(J/q')\) in the
whole homogeneous box, hence \(W\ll J/q'\). On a true
quotient dyad, the smooth \(q'\) menu costs only its \(1/3\)
power. Since \(\alpha_d\ge1/3\), this branch is bounded by
\(H^{o(1)}J^{\alpha_d}\). This counts the unique quotient of
the original \(q\) for each frozen \(g\), not a second label.

**No coordinate flag.** Write \(s_j\) for the number of
active coordinates of \(U_j\). Then \(s_j\ge j+1\).
In scaled coordinates, choose successive pivot rows
\(i_1,\ldots,i_d\) by taking a largest residual coordinate
after eliminating the previous pivot rows of \(v_j\).
The resulting linear reading \(\ell_j\) uses only rows
\(i_1,\ldots,i_j\); it has bounded coefficients, leading
coefficient \(1\) in row \(i_j\), annihilates \(U_{j-1}\),
and \(|\ell_j(v_j)|\asymp r_j\). For clarity, real elimination
uses echelon vectors of length \(O(r_j)\): the lower
pivot bound follows from the orthogonal component of \(v_j\)
outside \(U_{j-1}\), and the upper bound and bounded
elimination ratios follow inductively from choosing a largest
residual coordinate.

Now work with **integer lattice steps**, not the real
echelon vectors. Reduce each \(v_j\) in the order
\(j-1,\ldots,1\) by integer multiples of the previously
reduced steps. Round to make the corresponding \(\ell_i\)
value \(O(r_i)\); subtracting still earlier steps leaves
already reduced readings unchanged. The pivot values of
the reducing steps themselves are unchanged and
\(\asymp r_i\). The reduced step has length \(O(r_j)\);
indeed the integer multiplier used at level \(i\) is
\(O(1+r_j/r_i)\). Back-substitution shows that the first
\(j-1\) pivot coordinates have original magnitudes
\(O(L_{i}r_i)\), with the appropriate pivot index for \(r_i\).
By bounded integer additions of earlier reduced steps
we may ensure the physical increment and all active
nonpivot coordinates are nonzero. For each active coordinate,
either it is already fixed nonzero or its zero condition is
a proper affine hyperplane in the bounded adjustment indices.
The physical zero condition is proper because \(v_1\) has
a nonzero physical increment. A bounded integer grid avoids
these finitely many hyperplanes. These adjustments do not
change the asserted scale bounds, and the steps still belong
to the **same** \(\Lambda_q\).

A pivot coordinate is allowed to be zero: its factor
\(1+L_i r_i\) is \(O(L_i r_i)\), since its actual prefix
contains a nonzero integer entry there at that scale.
On active nonpivot coordinates we count nonzero integer
entries. Thus at level \(j\) the menu of these true steps
costs at most
\[
 O_r\!\left(J\prod_{i<j} r_i\;r_j^{s_j-j+1}\right)
 \ll_r J\prod_{i<j}r_i\;r_j^2 .
\]
Each step recovers at most divisor-many of the original
\(q\)'s from its nonzero polynomial-height scalar increment.
There are only subpower-many common minima dyads and
boundedly many pivot/support patterns. On each common
dyad, take the minimum of the \(d\) menus for the same
\(q\), then bound it by their weighted geometric mean with
weights \(2^{j-1}/(2^d-1)\). This gives the joint menu
\[
           H^{o(1)}\min(Q^{1/3},J W^{-u_d}),\qquad
                         u_d=(1-2^{-d})^{-1}.                   \tag{2}
\]
No independence of the \(d\) steps is asserted or needed.
Multiply (2) by the smooth fibre bound and optimize in \(W\):
the result is \(H^{o(1)}J^{b_d'}Q^{(1-b_d')/3}\) with
\(b_d'=\alpha_d(1-2^{-d})\).

The exponents \(\alpha_d\) are increasing by induction,
so \(b_d'\le b_r\) for \(d<r\). Since \(Q\le J\), the
largest lower-rank menu upper is \(J^{b_r}Q^{(1-b_r)/3}\).
Balance this with the full-rank bound by taking
\(Q=J^{3(1-b_r)/(3-b_r)}\).
The coordinate branches and low-root menu are no larger.
This proves (1), including arbitrarily unequal side lengths.

## 3. Two applications and the inverse-theorem boundary

For the true strict same-difference four-root word, restrict
one signed nonzero physical difference \(h\) to a single
proper box of size \(J\), specified independently of which
word is counted. For each actual first root, the other
root is in a translated box; its partner shore must still
have the **same** true \(h\). Thus, using the
[uniform nonzero gap cap](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
\(r(h)\ll H^{1/3-\epsilon_0}\) with fixed \(\epsilon_0>0\),
the count is
\[
                         \ll H^{2/3-\epsilon_0+o(1)}J^{\alpha_r}.
\]
In particular \(J\le H^\nu\) gives a strict power below
\(3/4\) if \(\alpha_r\nu\le 1/12+\epsilon_0-\eta\)
for a fixed \(\eta>0\). Already without \(\epsilon_0\),
rank four with \(J\le H^{3/20}\) has a positive fixed
margin: \(1/12-(3/20)(2087/3769)=31/113070\).
This applies to actual words meeting the box condition,
not to an unproved coverage of the main energy.

The physical three-coordinate lattice bound in
[the earlier result](polylog-friable-energy-rank-three-rough-overlap.md#2-three-physical-coordinates)
can use \(89/183\) in place of \(137/271\): its two
rank-two branches already use \(7/17\), and its remaining
branch uses only the proper scalar rank-three cap.

At the inverse-theorem scale \(E\asymp H^{3/4}\) and
\(|A|\asymp H^{1/3+o(1)}\), a subset of size
\(H^{1/3-o(1)}\) in a fixed rank-\(\le4\) proper box
of size \(H^{7/12+o(1)}\) would contradict (1), since
\((7/12)(2087/3769)=1/3-467/45228\).
The usual Balog–Szemerédi–Gowers conclusion at
\(K=|A|^3/E\asymp H^{1/4+o(1)}\) does **not**
supply this size, rank and volume. No such inverse
claim or proof of S01 is inferred here.
