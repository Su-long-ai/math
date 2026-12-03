# C03 checkpoint 72 — a fixed canonical unit composite germ has subpower leaf-pair degree inside a rooted synchronized book

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED selected-branch bounded-degree theorem on the live simple unit branch. Scalar eighth remains OPEN at global signed placement.

Checkpoint 71 proves that a \(J\)-rich synchronized book is quadratically broad
in exact **full** two-edge B04 correspondences.  The remaining local concern
was that many distinct full correspondences might share the same selected
canonical all-unity/unit composite germ.

They can, in principle, but not with high degree.

Fix one rooted synchronized book with center chord \(c\), and let
\[
d_i,\qquad i\in I
\]
be its physical leaves.

For an ordered pair \((i,j)\), let
\[
F_{ij}
\]
be the exact canonical unit-branch germ of the two-edge path
\[
d_i\longrightarrow c\longrightarrow d_j.
\]

Then for every prescribed exact target germ \(F_*\),
\[
\boxed{
\sup_i
\#\{j:F_{ij}=F_*\}
\le
M^{o(1)}.
}
\tag{1}
\]

The same reverse-degree bound holds:
\[
\boxed{
\sup_j
\#\{i:F_{ij}=F_*\}
\le
M^{o(1)}.
}
\tag{2}
\]

Hence the adjacency matrix
\[
A_{F_*}(i,j)=1_{\{F_{ij}=F_*\}}
\]
has
\[
\boxed{
\|A_{F_*}\|_{\ell^2(I)\to\ell^2(I)}
\le
M^{o(1)}
}
\tag{3}
\]
by Schur.

More generally arbitrary unit-modulus physical weights on those pairs obey
the same bound.

Thus equality of the selected canonical unit germ is a **subpower-degree
relation** on the leaf set.  The common-branch locus cannot create a
rank-one \(K\times K\) coherence block.

## 1. Exact two-edge unit germ factorization

For every live B04 edge, the canonical unit branch is tangent to the identity
at infinity:
\[
F_e(W)=W+O(W^{-2}).
\]

Its derivative/multiplier at infinity is \(1\), so it is compositionally
invertible as an exact formal/algebraic germ.

For the oriented path
\[
d_i\to c\to d_j,
\]
write the two edge unit germs as
\[
G_i,
\qquad
H_j,
\]
with the orientation convention absorbed into whether the native germ or its
inverse is used.

Then
\[
\boxed{
F_{ij}=H_j\circ G_i.
}
\tag{4}
\]

All exact edge levels and the fixed ambient cubic are part of the physical
edge germ.

## 2. Fix one first leaf and one target composite germ

Fix \(i\) and prescribe
\[
F_{ij}=F_*.
\]

Equation (4) forces the second edge germ exactly:
\[
\boxed{
H_j
=
F_*\circ G_i^{-1}.
}
\tag{5}
\]

There is no finite-jet truncation here.

The right side is one prescribed oriented simple unit B04 branch germ.

## 3. One prescribed simple unit germ has subpower physical edge fibre

C01's simple-branch rigidity theorem proves:

> For a fixed cubic and a fixed nonzero exact edge level, one prescribed
> finite nonzero simple oriented B04 branch germ determines the edge shape
> \((\alpha,L)\), and the physical edge fibre is \(M^{o(1)}\) globally over
> graph endpoints.

The unit branch is always simple on the live chart
\[
B=\alpha-1\ne0,
\]
because the nonunit branch polynomial satisfies
\[
Q(1)=3B\ne0.
\]

In the synchronized book, the second edge is additionally incident to the
already-fixed center chord \(c\), and it retains all exact covariance/book
provenance.  These restrictions only thin the global edge fibre.

Therefore the forced germ (5) is realized by at most
\[
M^{o(1)}
\]
physical leaves \(d_j\).

This proves (1).

## 4. Reverse degree

Fix \(j\) instead.

From
\[
F_*=H_j\circ G_i
\]
we obtain
\[
\boxed{
G_i
=
H_j^{-1}\circ F_*.
}
\tag{6}
\]

Again this is one prescribed simple unit branch germ.  C01's global
simple-branch fibre theorem gives only \(M^{o(1)}\) possible physical first
edges/leaves.

Thus (2) holds.

## 5. Schur/Bessel consequence

Let
\[
K_{F_*}(i,j)
\]
be any complex matrix supported on
\[
F_{ij}=F_*
\]
with
\[
|K_{F_*}(i,j)|\le1.
\]

By (1)--(2),
\[
\sup_i\sum_j|K_{F_*}(i,j)|
\le M^{o(1)},
\]
\[
\sup_j\sum_i|K_{F_*}(i,j)|
\le M^{o(1)}.
\]

Schur gives
\[
\boxed{
\|K_{F_*}\|_{2\to2}
\le M^{o(1)}.
}
\tag{7}
\]

Equivalently, for arbitrary leaf coefficients \(a_i,b_j\),
\[
\boxed{
\left|
\sum_{F_{ij}=F_*}
a_i\overline{b_j}
\omega_{ij}
\right|
\le
M^{o(1)}
\|a\|_2\|b\|_2
}
\tag{8}
\]
for arbitrary unit phases \(\omega_{ij}\).

This is the selected-branch analogue of the full-correspondence collision
theorem from checkpoint 71.

## 6. Weighted collision formulation

For nonnegative leaf weights \(w_i\), define
\[
\nu(F)
=
\sum_{i,j:F_{ij}=F}w_iw_j.
\]

The bounded-degree theorem implies, for each fixed \(F\),
\[
\nu(F)
\le
M^{o(1)}
\left(\sum_iw_i^2\right)^{1/2}
\left(\sum_jw_j^2\right)^{1/2}
=
M^{o(1)}
\sum_iw_i^2.
\tag{9}
\]

Hence no one selected unit germ can carry more than subpower times the
leaf-square mass.

This does **not** automatically give
\[
\sum_F\nu(F)^2
\]
at diagonal scale, because a leaf may participate in many different target
germs.  It does eliminate a fixed-germ rank-one concentration.

## 7. Relation to full-correspondence rainbow

Checkpoint 71 gives much stronger fibre control for the full correspondence:
one full color has only \(M^{o(1)}\) **pairs globally**.

Checkpoint 72 gives the exact replacement after projecting to one branch:
one unit-germ color has only \(M^{o(1)}\) **degree from either leaf**.

Thus the projection
\[
\text{full correspondence}
\longmapsto
\text{canonical unit germ}
\]
may merge many colors, but the merged relation remains a sparse
bounded-degree graph.

This is precisely the amount of information needed for Schur/Bessel
arguments on a rooted book.

## 8. No fixed-finite-jet issue

The proof uses exact composition/inversion of complete branch germs.

No finite list of Laurent coefficients is used to identify \(F_*\).

Therefore the fixed-order jet no-go from checkpoint 45 is irrelevant.

## 9. Exact successor

The \(J\)-rich lane is now locally reduced to a placement problem.

Inside every rooted synchronized book:

- full exact correspondences have subpower pair fibres;
- selected canonical unit germs have subpower forward/reverse degree.

The next global question is:

> Can the scalar/common-boundary lower be organized so that one exact
> canonical return germ is retained as a Hilbert/conflict coordinate before
> the rooted book is collapsed?

If yes, (7) supplies the required local operator norm with no new Fourier
projector.

If not, the first map that forgets the exact germ is the precise remaining
replication step.

No further local two-edge branch-fibre theorem is needed.
