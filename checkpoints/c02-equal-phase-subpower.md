> **SUPERSEDED by checkpoint 16.**  The phase fibre calculation below is
> algebraically correct, but the claimed local frontier is no longer the right
> one.  After repairing the (U=0) multiplicity issue, checkpoint 16 proves a
> stronger fixed-((p,t,g)) **all-slope/all-phase** row-normalized operator
> bound.  The live obstruction is coherent aggregation across different rows
> and across exact edge levels (t), not phase-off-diagonal inside one row.
>
# C02 checkpoint 15 — equal cofactor phase is also subpower; the live lane is phase-off-diagonal

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED row-resolved phase-diagonal cut on the live large-first-prime chart. Scalar eighth remains open.

Checkpoint 13 proves that, after retaining the genuine A01 score row, the
canonical full-label incidence operator for one fixed generic slope
\[
a\in\mathbf F_p^\times,\qquad a\ne1,
\]
has \(M^{o(1)}\) \(\ell^2\)-operator norm.

The C01/B01 cofactor phase is
\[
\phi(a)=a-a^{-1}\pmod p.
\]
This map is at most two-to-one.  Therefore grouping the at-most-two slope
blocks with one common phase costs only an absolute constant.

Consequently the entire **equal-phase** cross-label sector is also
Hilbert-scale/subpower.  Any generic fixed-power residual must be genuinely
off-diagonal in the cofactor phase.

## 1. Exact fibre of the phase map

Let
\[
\lambda=\phi(a)=a-a^{-1}.
\]
Multiplying by \(a\),
\[
a^2-\lambda a-1=0.
\tag{1}
\]

Hence one \(\lambda\in\mathbf F_p\) has at most two nonzero slope preimages.

More explicitly, if
\[
\phi(a)=\phi(b),
\]
then
\[
a-a^{-1}=b-b^{-1}.
\]
Multiplying by \(ab\),
\[
(a-b)(ab+1)=0.
\]
Thus
\[
\boxed{
\phi(a)=\phi(b)
\Longrightarrow
a=b
\quad\text{or}\quad
ab=-1.
}
\tag{2}
\]

So the only distinct-slope collision inside one cofactor-phase cell is the
involution
\[
\boxed{
b=-a^{-1}.
}
\tag{3}
\]

No projective-height assumption is involved.

## 2. One slope block

Fix
\[
(p,t,g,a)
\]
on the generic cleaned branch.

Let
\[
K_a
\]
denote the row-resolved canonical full-label-to-projected-defect incidence
operator from checkpoint 13.  That theorem gives
\[
\boxed{
\|K_a\|_{2\to2}\le M^{o(1)}
}
\tag{4}
\]
on the live chart
\[
M/p=M^{o(1)}.
\]

The statement already retains the original score row \(g\), the exact level
\(t\), and all physical multiplicities.  Support deletion, endpoint
disjointness, A02/B03/B09 labels, and the genuine row amplitude may be added
without increasing the norm.

## 3. One phase block

For one cofactor phase \(\lambda\), let
\[
\mathcal A_\lambda
=
\{a:\phi(a)=\lambda\}.
\]
By (1),
\[
|\mathcal A_\lambda|\le2.
\]

Define the phase-block operator
\[
K_\lambda
=
\sum_{a\in\mathcal A_\lambda}K_a.
\tag{5}
\]

By the triangle inequality and (4),
\[
\boxed{
\|K_\lambda\|_{2\to2}
\le
\sum_{a\in\mathcal A_\lambda}\|K_a\|
\le
2M^{o(1)}
=
M^{o(1)}.
}
\tag{6}
\]

Equivalently, even the cross term between the two possible slopes
\[
a,\ -a^{-1}
\]
inside one phase cell is controlled by Cauchy:
\[
|\langle K_a f,K_{-a^{-1}}g\rangle|
\le
M^{o(1)}\|f\|_2\|g\|_2.
\tag{7}
\]

Thus the two-to-one phase ambiguity does not create a polynomial
coarsening loss.

## 4. Row-normalized covariance

For original A01 rows \(g_1,g_2\), attach the genuine amplitudes
\[
N_{g_1}^{-1/2},
\qquad
N_{g_2}^{-1/2}.
\]
Applying (6) on the two row factors preserves their product, and after the
covariance square one recovers exactly
\[
\boxed{
\frac1{N_{g_1}N_{g_2}}.
}
\tag{8}
\]

No crossed-row population is introduced.

Therefore the equal-phase part of the generic colored C02 covariance is
bounded at the same Hilbert/subpower scale as the fixed-slope part.

## 5. Exact remaining phase lane

After checkpoints 10, 13, and the present cut, a generic cross-label
fixed-power residual may be assumed to satisfy
\[
\boxed{
\phi(a)\ne\phi(a')
}
\tag{9}
\]
for every surviving interacting state pair.

This is stronger than merely
\[
a\ne a'.
\]

C01's direction-height theorem also pays the low-projective-height sector.
Hence the live generic branch is simultaneously:

1. high projective height;
2. different canonical slopes;
3. different cofactor phases;
4. equal-full-label and equal-phase sectors removed at Hilbert scale;
5. original row normalization still present.

This is the exact setting in which a signed cofactor-phase/chirp estimate is
allowed to seek cancellation: no positive equal-phase mass remains to
pollute the off-diagonal.

## 6. Interaction with the cycle voltage

Checkpoint 14 proves that on a genuine A05 closed physical cycle
\[
\sum_i\varepsilon_i
\frac{pU_i-h_i}{1-a_i}=0
\]
and the final slope is uniquely determined after the other slopes and the
exact \((U_i,h_i)\) labels are fixed.

The present result says that a power survivor is also phase-off-diagonal.
Thus a future cycle/trace estimate can work entirely with distinct phase
blocks and use the unique-closing-slope theorem only on the genuinely
off-diagonal terms.

No phase-cardinality saving is claimed here.  The remaining theorem must
still use the phase before absolute values.

No scalar-eighth closure is claimed.
