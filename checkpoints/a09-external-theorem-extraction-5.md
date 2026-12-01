# A09 checkpoint 5 — shifted A03 fibre; resonance is negligible

## CLAIM

**PROVED integration lemma.**

For two four-root records with fixed label shift
\[
(t',h',q')=(t+\tau,h+\alpha,q+\beta)
\]
and fixed resultant difference
\[
R'-R=D,
\]
put
\[
\xi=3a\beta+2b\alpha.
\]

If
\[
\xi\ne0
\]
and the base \((t,h)\) is fixed, then the pair fibre is
\[
\boxed{M^{o(1)}}.
\]

For actual marked two-paths sharing the same inner pair, the resonance
\[
\xi=0
\]
occurs for only
\[
\boxed{M^{o(1)}n^2}
\]
ordered outer pair-pairs.

Consequently essentially all
\(n^{4-o(1)}\) popular colored pair-pairs from checkpoint 4 lie in the
nonresonant shifted-A03 regime.

The unrestricted scalar eighth remains OPEN.

## MECHANISM

A03 gives
\[
36a^2R=X^2+C_t(h),
\qquad
X=3aq+2bh.
\]
Under the fixed shift,
\[
X'=X+\xi.
\]
Thus
\[
36a^2D
=
2\xi X+\xi^2+
C_{t+\tau}(h+\alpha)-C_t(h).
\]
For fixed
\[
t,h,\tau,\alpha,\beta,D
\]
and \(\xi\ne0\), this determines \(X\), hence \(q\), then \(R\), and then
the shifted cell.  Fixed compressed cells have subpower actual
multiplicity.

For an actual outer pair \(U=(x,w)\),
\[
\xi
=
\Xi(U_0)-\Xi(U_1),
\qquad
\Xi(U)=Q(x)+Q(w),
\]
where
\[
Q(u)=3au^2+2bu.
\]
The resonance is therefore
\[
Q(x_0)+Q(w_0)=Q(x_1)+Q(w_1).
\]
Since
\[
3aQ(u)=(3au+b)^2-b^2,
\]
this is an equality of two sums of two integer squares.  Fixing the first
pair leaves only \(M^{o(1)}\) second pairs by the divisor bound for
\(r_2(N)\).  Summing the first pair gives \(M^{o(1)}n^2\).

## IMPACT

Checkpoint 4 provided, for \(n^{4-o(1)}\) outer pair-pairs:
- \(n^{2-o(1)}\) actual marked common neighbors;
- fixed \((\Delta t,\Delta h,\Delta q)\);
- \(n^{3/2-o(1)}\) exact resultant-difference support.

Checkpoint 5 shows that almost none of these families sits in the only
shifted-square resonance.  Their remaining obstruction is purely the
projection over the varying base \((t,h)\) cells.

Equivalently, after the fixed shift and \(D\) are chosen, the label equation
is an affine relation in \(t\) and \(q\) with a cubic polynomial in \(h\).
There is no remaining hidden quadratic resonance.

## FILES

- notes/a09-shifted-square-normal-form.md
- notes/a09-proximity-colored-two-path-expansion.md
- checkpoints/a09-external-theorem-extraction-4.md
- this checkpoint

## NEXT

Attack the projection problem exposed above.

For fixed nonresonant shift \((\tau,\alpha,\beta)\) and fixed \(D\), the
condition is
\[
Aq+Bt+H(h)=0
\]
with \(H\) cubic and \(A,B\ne0\) on the popular unequal-sum branch.

First compare this exact surface with the repository's existing
two-phase/cubic-aperture moment theorems.  Reuse an existing weighted bound
if it controls arbitrary occupied \((t,h,q)\) cells.

Only if no existing theorem matches should A09 search an external weighted
Cartesian-product / semialgebraic incidence estimate for this precise
surface.  Do not broaden back to generic polynomial incidence.
