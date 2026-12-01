# A09 — finite Gabor erasure theorems do not implement the score-row restricted Moyal step

Status: **REJECTED external candidate with exact mismatch.**

After checkpoint 23, the live analytic interface is a Moyal/Bessel estimate
after A01's score-row projection.  This note audits the most relevant finite
Gabor erasure results.

## 1. What the live projection actually does

For one first prime \(p\), A01's row projection is
\[
(\Pi_pf)(c)
=
\frac1{N_{g(c)}}\sum_{c'\in\mathcal R_{g(c)}}f(c').
\]
It acts on the physical chord/operator entries **before** the ambiguity/Gabor
orthogonality is used.

The normalized carry generator is quadratic in that projection:
\[
R_p(\theta)
=
n^{-2}\|\Pi_pz_\theta\|_2^2,
\]
and the target is the Fourier \(L^2\)-energy of \(R_p(\theta)\), equivalently
a fourth-order covariance of row averages.

Thus the operation is not deletion of already-computed Gabor
measurements.

## 2. Salanevich--Strachan 2025

Their finite-dimensional Gabor erasure theory studies a fixed window
\(g\) and a subset
\[
\Lambda\subset\mathbb Z_M^2
\]
of time-frequency shifts.  Frame bounds are controlled after choosing or
erasing measurement atoms.

The strongest uniform results in the paper are for special/random windows
and structured frames (random windows, mutually unbiased bases, Alltop-type
constructions).

This does not match the A09 endpoint:

- our physical window/amplitude vector is not a fixed random or designed
  Gabor window;
- the mask is not a subset of time-frequency shifts;
- the reciprocal factor \(1/N_g\) is data-dependent row averaging, not
  \(0/1\) erasure;
- the desired quantity is a fourth-order variance of projection energy, not
  a linear frame upper/lower bound.

Deleting atoms from a tight Gabor frame cannot increase the ordinary upper
frame bound anyway.  The current difficulty begins one level later, after
the quadratic row projection is squared in the exact carry energy.

Therefore the erasure estimates do not reduce the residual.

## 3. Dongwei Li 2026

Li constructs explicit full-spark, phase-retrievable Gabor windows and proves
quantitative ambiguity gaps.  The paper also proves erasure stability for a
fixed fraction of arbitrary measurement erasures.

The scope statement is decisive for the present problem: the erasure result
is uniform **on each fixed two-atom Gabor subspace**, and the paper explicitly
states that it does not compare signals supported on different atom pairs.

A09 needs simultaneous control across
\[
n^{1+\delta/2-o(1)}
\]
different tiny physical score rows / pair configurations.  The missing
cross-pair comparison is therefore exactly what the theorem does not supply.

Moreover Li's quantitative lower ambiguity margin is a property of a
specially constructed window.  The physical A01 vector is arbitrary apart
from its root provenance and row normalization.

Hence this result also does not attach.

## 4. Structural reason the whole erasure family misses the endpoint

Finite Gabor erasure theorems typically study
\[
\{\pi(\lambda)g:\lambda\in\Lambda\}
\]
after deleting some \(\lambda\)'s.

The score-row projection instead acts on the matrix/chord coordinates
\[
(x,y)
\]
and then asks about the exact cubic-phase orbit of the projected vector.

Although the full ambiguity transform is unitary at the Moyal level, a
coordinate mask in the chord matrix is not the same operation as an erasure
mask in the ambiguity plane.  The reciprocal row averaging also makes it a
projection to row-constant vectors rather than a coordinate deletion.

So no ordinary NERF/full-spark/measurement-erasure theorem can be substituted
for the restricted-Moyal estimate.

## 5. External-theorem consequence

The following candidate class is now rejected:

- finite Gabor NERF / measurement-erasure stability;
- full-spark robustness under erasures;
- fixed-window ambiguity-gap theorems;
- Li's fixed-two-atom local erasure stability.

A useful time-frequency theorem would need to control a **pre-analysis
operator-space projection** or a fourth-order projected ambiguity energy,
uniformly for an arbitrary physical vector.

That is closer to operator-valued Moyal/quantum harmonic analysis than to
ordinary frame erasure robustness.

## NEXT

Search operator-valued Moyal / Schatten-class orthogonality and
time-frequency estimates for projections or Schur multipliers applied before
the ambiguity transform.  Reject results which only delete measurement
coordinates after analysis.
