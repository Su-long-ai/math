# C03 checkpoint 71 — J-rich full-series dispersion is unconditional on the live unit chart

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED upgrade of checkpoint 70 using C01 projective branch spectrum. Scalar eighth remains OPEN only at selected-branch/global placement.

Checkpoint 70 proved that a \(K\)-leaf synchronized B09/B04 book is
quadratically broad in exact two-edge full-correspondence colors on the
finite, nonzero, simple three-branch chart, leaving three explicit one-edge
spectrum-degeneracy curves.

C01 now removes those restrictions completely.

On the live unit-branch chart
\[
B=\alpha-1\ne0,
\qquad
\alpha\ne0,
\]
the two nonunit multipliers are treated as a degree-two divisor on
\[
\mathbf P^1.
\]
They may

- collide;
- contain \(0\);
- contain \(\infty\);

and still the projective nonunit spectrum determines the physical edge shape
\[
(\alpha,L)
\]
with absolute multiplicity at most three.

For a prescribed exact two-edge composition, the second factor's projective
spectrum is visible inside the composite branch divisor by composing with
the first factor's canonical unit branch.  Once the second factor is known,
the composite unit branch recovers the first factor.

Therefore C01 proves, on the entire live unit chart,
\[
\boxed{
\text{one prescribed full exact two-edge B04 correspondence}
\Longrightarrow
M^{o(1)}
\text{ physical length-two paths globally}.
}
\tag{1}
\]

Consequently checkpoint 70 upgrades to:

> For every rooted synchronized book with \(K\) distinct live leaves, the
> ordered distinct leaf pairs occupy at least
> \[
> \boxed{M^{-o(1)}K(K-1)}
> \]
> exact full-series two-edge B04 correspondence colors.

There is no remaining local spectrum-degenerate lane.

## 1. Projective spectrum covers the former exceptions

Checkpoint 70 separated
\[
A_2=0,
\qquad
A_2-3A_1+3B=0,
\qquad
3A_1^2-4A_2B=0.
\]

These respectively encode:

- an infinite nonunit multiplier;
- a zero nonunit multiplier;
- a repeated nonunit multiplier.

C01's projective-spectrum theorem handles all three within the same
degree-two divisor of the nonunit branch polynomial on \(\mathbf P^1\).

Thus none of these equations defines a positive-dimensional factorization
fibre for the full exact correspondence.

## 2. Uniform full-correspondence fibre

Let
\[
\mathscr C_{ij}
\]
be checkpoint 70's exact two-edge correspondence for the path
\[
d_i\to c\to d_j.
\]

For every prescribed live correspondence \(C\), including all projective
spectrum degeneracies,
\[
\boxed{
\#\{(i,j):\mathscr C_{ij}=C\}
\le M^{o(1)}.
}
\tag{2}
\]

This is global over graph endpoints, hence automatically valid inside one
fixed rooted book.

## 3. Unconditional quadratic support

There are \(K(K-1)\) ordered distinct leaf pairs.  Partitioning by
\(\mathscr C_{ij}\) and using (2),
\[
\boxed{
\#\{\mathscr C_{ij}:i\ne j\}
\ge
M^{-o(1)}K(K-1).
}
\tag{3}
\]

No post-selection deletion is required.

If the rooted book comes from checkpoint 69 with
\[
K\ge n^{\kappa-o(1)},
\]
then
\[
\boxed{
\#\{\mathscr C_{ij}\}
\ge
n^{2\kappa-o(1)}.
}
\tag{4}
\]

## 4. Weighted collision remains diagonal scale

For leaf weights \(w_i\ge0\), let
\[
\nu(C)
=
\sum_{\substack{i\ne j\\\mathscr C_{ij}=C}}
w_iw_j.
\]

By (2),
\[
\boxed{
\sum_C\nu(C)^2
\le
M^{o(1)}
\sum_{i\ne j}w_i^2w_j^2
\le
M^{o(1)}
\left(\sum_iw_i^2\right)^2.
}
\tag{5}
\]

This now holds on the full live chart.

No Fourier normalization is attached to \(C\); (5) is a deterministic
collision theorem.

## 5. What remains is no longer factorization

The local factorization problem is closed.

The remaining issue is subtler:

two **different** full exact correspondences may still share one selected
branch germ, especially the canonical all-unity/unit branch used by the
physical return construction.

Thus
\[
\mathscr C_{ij}\ne\mathscr C_{k\ell}
\]
does not yet imply
\[
F^{\rm unit}_{ij}\ne F^{\rm unit}_{k\ell}.
\]

The exact live question is the common-branch locus:

> How many distinct full two-edge correspondences can share one prescribed
> canonical unit composite germ?

A subpower bound would immediately transfer the full-correspondence
collision theorem (5) to the actual all-unity return germ.

## 6. Relation to the fixed-finite-jet warning

This successor is still full-series.

It does not ask whether finitely many coefficients distinguish the
correspondences.  It asks equality of an exact branch germ as a formal
algebraic object.

Therefore checkpoint 45's fixed-order jet no-go does not apply.

## 7. Verdict

**CLOSED:** local full-correspondence factorization, including all projective
nonunit spectrum degeneracies.

**LIVE:** common canonical-branch locus of distinct full correspondences.

**NEXT:** prove finite/subpower multiplicity of the canonical unit composite
germ inside the full-correspondence rainbow family, or classify its exact
positive-dimensional common-branch obstruction.
