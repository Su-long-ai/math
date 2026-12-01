# A03 checkpoint 36 — two affine pinned stars cannot nontrivially track carry and resultant together

## CLAIM

PROVED.

For a fixed-anchor affine partner motion

(z,w)=(z_0+a r,w_0+b r),

the cubic coefficient of the exact carry is proportional to

a^3-b^3,

while the cubic coefficient of the normalized pinned resultant is

-ab(b-a).

If two nondegenerate fixed-anchor affine stars have carry polynomials
differing by a constant AND normalized pinned-resultant polynomials differing
by a constant, their slope pairs satisfy

\[
a^3-b^3=c^3-d^3,
\qquad
ab(b-a)=cd(d-c).
\]

These two invariants force

\[
\boxed{
(c,d)=(a,b)
\quad\text{or}\quad
(c,d)=(-b,-a).
}
\]

The second case is only partner-slot swap plus parameter reversal.

## IMPACT

The most natural affine model for cross-carry reuse after checkpoints
34--35 is impossible in genuinely different directions.

If A05's high-reuse branch creates a second fixed star, any surviving
tracking obstruction must be nonlinear, asynchronous/multi-parameter, or
lower-degree degenerate.

## FILES

- notes/a03-affine-pinned-tracking-rigidity.md
- experiments/a03_affine_pinned_tracking_rigidity.py

## NEXT

Classify the lower-degree degenerate motion sectors and then test whether a
nonlinear pinned-star family can preserve both one carry relation and one
normalized-resultant comparison across polynomially many carries.
