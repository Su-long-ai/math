# A03 checkpoint 37 — affine tracking is real algebraically but impossible at scale inside one score row

## CLAIM

PROVED.

A05's pinned fan lies in one nonzero smooth score cubic

\[
C_g:P(z)-P(w)=g\pmod p.
\]

Any nonconstant affine chord lane intersects C_g in at most three points,
because C_g is a smooth irreducible plane cubic and has no line component.

Therefore EVERY affine pinned-tracking model from checkpoint 36 — including
fixed endpoint, fixed gap, same direction, and swap/reversal sectors — can
contribute only O(1) partner chords to the genuine fixed-row fan.

The label-only caveat is genuine: for P(X)=X^3,

\[
C_1=(-3,5),\quad c_1(r)=(r,7+2r),
\]
\[
C_2=(1,3),\quad c_2(r)=(8+r,9+2r)
\]

have identical carry

\[
7r^3+84r^2+294r+191
\]

and identical normalized pinned resultant

\[
-2(r+1)(r+3)(r+7),
\]

with raw resultants in the constant ratio 4.  Shifting roots by 100 and
using the fixed cubic P(X)=(X-100)^3 makes the fixture positive and
eight-distinct.

So score-row provenance is essential, and it removes the affine tracker
because each lane contains at most three row points.

## IMPACT

A polynomial-size A05 pinned fan is necessarily genuinely nonlinear in the
partner-chord plane; finitely many affine stars cannot explain cross-carry
reuse.

## FILES

- notes/a03-affine-tracking-score-row-rigidity.md
- experiments/a03_affine_tracking_score_row_rigidity.py

## NEXT

Attack bounded-degree nonlinear tracking curves on one score cubic, or prove
that extensive cross-carry root reuse forces one such curve. Do not spend
another round on affine tracking coefficients.
