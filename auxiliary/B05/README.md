# B05 — Local eighth moment and large-value frequency cover

**Issue:** #15  
**Owned branch:** research/aux-b05-local-fourier-cover  
**Write scope:** auxiliary/B05/ only  
**Status:** local single-comb estimate inherited and independently organized; charged-cover theorem proved from it; a many-conductor obstruction to bounded-comb covering proved. The unrestricted scalar eighth remains open.

## Mathematical target

For the actual weighted cubic sum
\[
F_u(\alpha)=\sum_{x\in A}u_x e(\alpha P(x)),\qquad
A\subset[1,M]\cap\mathbb Z,\quad |A|=n,\quad |u_x|\le1,
\]
understand the high-value sets
\[
E_V=\{\alpha:|F_u(\alpha)|\ge V\}
\]
by complete translated rational combs, while paying both the number of combs and their nominal measure/overlap.

## Main local input

The repository's all-denominator translated-comb theorem gives, for every fixed cubic P, every q>=1, every translate beta, and every circular interval I of length ell,
\[
\int_{\cup_{a\bmod q}(\beta+a/q+I)}|F_u|^p
\ll_{P,p,\eta}M^\eta(n^{p-3}+qn^{p-1}\ell),\qquad p\ge4.
\]
Its weak-level consequence is
\[
|E_V\cap U(q,\beta,I)|
\ll_{P,\eta}M^\eta(V^{-3}+nq\ell V^{-2}),\qquad 1\le V\le n.
\]
The center and bounded complex weights are unrestricted. The estimate is for one complete comb; summing over a family requires an explicit cover charge.

## New B05 outputs

1. A level-by-level charged-cover inequality, including a separate trivial-measure branch and a multiplicity improvement:
\[
\int_{E\cap\{V\le|F_u|<2V\}}|F_u|^8
\ll M^\eta\min\{\Lambda V^8,\;NV^5+n\Lambda V^6\},
\]
for E covered by N complete combs of total nominal charge Lambda.
2. Exact budgets for a whole-circle dyadic decomposition, and the free range V<=n^(2/3).
3. A polynomial-size family of pairwise-coprime prime-cube conductors for which the high-value set genuinely requires Omega(J) complete combs at the natural total charge. The same construction gives a geometrically lacunary variant.
4. An exact residue-collision regression and sampled Fourier check.

## Current frontier

The cover cost is explicit, including the true-chord repeat budget and aggregate dyadic form. Pairwise gcd meets/lcm joins give exact overlap rules; the naive phase-graph cover is too expensive. A new beta-thickening lemma reduces every fixed cubic to a line slice of a 2D cubic Weyl sum, with loss nM/V. If Maldague's unpublished arbitrary-coefficient high-amplitude estimate meets H_8(V)<=M^epsilon n^2V at M~n^2, it could close the high-amplitude bands directly. Otherwise the remaining task is an affordable conductor forest and an uncovered-mass bound. No unrestricted eighth-moment claim is made.

## External theorem lead

The November 9, 2026 Princeton seminar by Dominique Maldague announces an arbitrary-coefficient sharp (ell-infinity,L9) estimate and high-amplitude eighth-moment bounds; the work is still in preparation and no exact theorem has been imported. The published Jeong–Oh/Maldague–Oh 3D moment-curve estimates are relevant but do not directly bound the one-dimensional slice x1=x2=0.


## New 2D-to-1D transfer

A proved beta-thickening lemma reduces every fixed cubic sparse sum to a line slice of a two-dimensional cubic Weyl sum. A dyadic line eighth moment is bounded by (nN/V) times the corresponding 2D high-amplitude eighth mass. At M~n², the external 2D theorem would need high-amplitude mass O(M^epsilon n²V) per scale to close the n^5 target. The theorem announced at Princeton is still unpublished, so this is a conditional route, not an imported result.


Regression: auxiliary/B05/experiments/cubic_line_slice_transfer_regression.py checks the exact fixed-cubic normalization and beta-thickening inequality (200 deterministic random cases).


## Main-proof integration boundary

The 2026-12-02 main integrator's primary residual is now a fixed-T cofactor-chirp/cycle-trace or signed cross-code estimate on rainbow cycles. B05's one-chord L² tool is not yet a bound for that two-transition object. The 2D line-slice route is a parallel analytic possibility, not an integrated main-proof claim.


The q=1 local theorem already pays every amplitude band V<=n^(2/3). The remaining full scalar eighth is reduced to the explicit 2D high-amplitude criterion (3) in the line-slice checkpoint; this is the single external theorem gate now prioritized.


The source local theorem has now been audited in a B05 checkpoint: exact row positivity, short real chord bound, full cubic/weight/modulus quantifiers, and the charged-family limitation are explicit.

