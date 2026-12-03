# C03 checkpoint 70 — a \(J\)-rich synchronized book is quadratically broad in full two-edge B04 correspondences

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED on the finite, nonzero, simple three-branch B04 chart. Scalar eighth remains OPEN at global placement / spectrum-degenerate one-edge lanes.

Checkpoint 69 gives, at every locally line-rich center \(q\), polynomial rooted
support in the exact pair
\[
(J,\tau).
\]

For the \(J\)-rich branch, C04's synchronized-book switch is the correct
physical carrier.  Fix the center record and one of its two rooted physical
center chords \(c\).  Distinct bad neighbors produce distinct book leaves
\[
d_1,\dots,d_K
\]
up to only \(M^{o(1)}\) provenance multiplicity, with their exact crossed
levels retained.

For every ordered pair of distinct leaves \((d_i,d_j)\), the three physical
chords
\[
d_i,\quad c,\quad d_j
\]
contain the genuine length-two B04 path
\[
\boxed{
d_i\longrightarrow c\longrightarrow d_j
}
\tag{1}
\]
with its two exact nonzero edge levels and all physical role data.

C01's newest full-branch-spectrum theorem proves on the live finite,
nonzero, simple three-branch chart:
\[
\boxed{
\text{one prescribed full exact two-edge B04 correspondence}
\Longrightarrow
M^{o(1)}
\text{ physical length-two paths globally}.
}
\tag{2}
\]

Therefore the ordered leaf-pairs of one rooted synchronized book occupy at
least
\[
\boxed{
M^{-o(1)}K(K-1)
}
\tag{3}
\]
distinct **full-series two-edge correspondence colors** on the generic
chart.

In particular, if checkpoint 65/69 gives
\[
K\ge n^\kappa
\]
after subpower losses, then the generic synchronized book has
\[
\boxed{
n^{2\kappa-o(1)}
}
\tag{4}
\]
distinct exact full-return colors.

This is the correct long-theta/full-series replacement for any fixed finite
return-jet pigeonhole on the \(J\)-rich small-row lane.

## 1. From bad covariance neighbors to synchronized book leaves

Fix one covariance center record
\[
r=(c,c')
\]
on the hard exact level \(t\).

C04 checkpoint 13 gives a bijective role switch from each physical bad
neighbor
\[
s=(d_s,d'_s)
\]
to synchronized crossed transitions
\[
(c,d_s),
\qquad
(c',d'_s),
\]
preserving:

- the original exact hard level \(t\);
- original row weights;
- exact crossed levels;
- C02 edge code and all later deterministic refinements.

Fix one of the two rooted books, say the \(c\)-book.

A fixed selected physical leaf chord \(d\), together with the fixed center
record and the retained exact level/provenance, has only \(M^{o(1)}\)
preimages among covariance neighbors by the existing fixed-chord/fixed-level
binary cubic fibre theorems.

Hence a neighbor family of size \(K_0\) produces
\[
\boxed{
K\ge M^{-o(1)}K_0
}
\tag{5}
\]
distinct physical leaves in at least one synchronized book.

No new row population is introduced.

## 2. Two leaves form a genuine multilevel B04 path

Take distinct leaves
\[
d_i,\qquad d_j.
\]

The physical role-switch construction gives B04 edges between any two
successive chords in the triangle
\[
d_i,\ c,\ d_j.
\]

Choose the oriented two-edge path
\[
d_i\to c\to d_j.
\]

Its two edge levels are the exact crossed levels inherited from the two
covariance transitions, with orientation signs fixed by the B04 convention.

They need not coincide.

C01's full exact correspondence theorem is formulated for a prescribed
two-edge exact composition and its physical edge shapes; its fixed-shape
divisor step is edgewise.  Thus differing nonzero exact levels are retained
as part of the prescribed composite data rather than identified.

The third triangle edge
\[
d_j\to d_i
\]
is not needed for the two-edge factorization theorem, though checkpoint 25
retains its exact level
\[
m_i-m_j
\]
when the full triangle is used.

## 3. Define the full-series color

For an ordered leaf pair \((i,j)\), let
\[
\mathscr C_{ij}
\]
be the complete exact B04 correspondence obtained by composing the two
physical edge correspondences
\[
E(c\to d_j)\circ E(d_i\to c)
\]
with the chosen physical branches/roles retained.

This is an exact algebraic correspondence, not a finite jet.

The color includes the exact edge levels and all branch data needed to
identify the physical composition.

## 4. Fixed full color has subpower physical multiplicity

C01's full-branch-spectrum theorem proves that on the chart where each edge
has:

- finite nonunit multiplier polynomial;
- nonzero nonunit multipliers;
- distinct nonunit multipliers;

the unordered nonunit multiplier pair of an edge determines its physical
shape up to \(O(1)\) choices.

Moreover the factor spectra occur inside the branch spectrum of the full
two-edge composition because each factor has a unit branch.

Thus one prescribed full composite correspondence leaves only \(O(1)\)
ordered shape pairs.

For each fixed shape and fixed nonzero exact edge level, the physical edge
fibre is \(M^{o(1)}\).

Consequently
\[
\boxed{
\#\{
(i,j):
\mathscr C_{ij}=\mathscr C_*
\}
\le M^{o(1)}
}
\tag{6}
\]
even globally over all graph endpoints, hence certainly inside one rooted
book.

## 5. Quadratic full-series support

There are
\[
K(K-1)
\]
ordered distinct leaf pairs.

Partition them by the exact full-series color \(\mathscr C_{ij}\).

By (6), every color cell has size \(M^{o(1)}\). Therefore
\[
\boxed{
\#\{\mathscr C_{ij}:i\ne j\}
\ge
M^{-o(1)}K(K-1).
}
\tag{7}
\]

This proves (3).

The same statement holds with unordered leaf pairs up to the harmless factor
two.

## 6. Why this avoids the fixed-finite-jet no-go

C03 checkpoint 45 warns that for arbitrarily small scalar excess, the
required theta/path length may exceed any fixed jet order.  Therefore a
finite list such as
\[
(c_2,c_5,c_8,\ldots,c_m)
\]
cannot be assumed to distinguish all long physical returns.

Checkpoint 70 uses instead the **entire exact two-edge correspondence**
\[
\mathscr C_{ij}.
\]

Its fibre theorem is full-series and does not deteriorate with a chosen jet
order.

The old universal unit-jet Jacobian divisor is also not a true
positive-dimensional obstruction: C01 shows it is only a ramification locus
of the selected jet coordinates and is resolved by the full branch spectrum.

## 7. Spectrum-degenerate one-edge lanes

The full-spectrum theorem leaves three explicit one-edge degeneracy curves:
\[
A_2=0,
\]
\[
A_2-3A_1+3B=0,
\]
\[
3A_1^2-4A_2B=0.
\tag{8}
\]

Checkpoint 70 makes no claim that a \(J\)-rich book has negligible mass on
these lanes.

Thus the rooted book splits into:

### Generic full-spectrum leaves
Pairs of generic leaves satisfy the quadratic support theorem (7).

### Spectrum-degenerate leaves
At least one of the two B04 edges lies on one of the three explicit
one-edge curves (8).

These are now the only local algebraic exceptions to the full-series color
argument.

C04's multiplier-trace augmented-rank theorem independently proves that the
old two-edge Jacobian divisor is not an additional exception.

## 8. Weighted interpretation

Let the leaf weights be
\[
w_i\ge0.
\]

For a full-series color \(C\), put
\[
\nu(C)
=
\sum_{\substack{i\ne j\\\mathscr C_{ij}=C}}
w_iw_j.
\]

Because each color has only \(M^{o(1)}\) ordered pairs,
\[
\boxed{
\sum_C \nu(C)^2
\le
M^{o(1)}
\sum_{i\ne j} w_i^2w_j^2
\le
M^{o(1)}
\left(\sum_iw_i^2\right)^2.
}
\tag{9}
\]

Thus on the generic spectrum chart the exact full-series color is already at
Sidon/diagonal collision scale.

This is a deterministic physical collision bound.  No Fourier projector is
introduced.

## 9. Exact successor

The \(J\)-rich small-row lane is now reduced to two questions.

1. **Spectrum-degenerate one-edge lanes.**  
   Charge or classify the three curves in (8) on the actual hard-level
   synchronized book.

2. **Global placement of the generic full-series color.**  
   The exact color has excellent collision energy (9), but it is not by
   itself an already-present scalar Fourier coordinate.  Use it as:
   - a deterministic conflict color in theta/Janzer extraction; or
   - a bounded-fibre refinement carried until an existing physical
     voltage/character projector is applied.

Do not assign a new \(p^{-1}\) normalization to the full-series color.

## 10. Verdict

**PROVED:** a \(K\)-leaf generic synchronized book has
\[
K^{2-o(1)}
\]
distinct exact two-edge full-series B04 correspondence colors.

**PROVED:** the weighted collision of those colors is diagonal/subpower.

**OPEN:** the three explicit one-edge spectrum-degeneracy curves and the
global signed placement of the generic full-series color.
