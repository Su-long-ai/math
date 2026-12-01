# A03 checkpoint 29 — a nondegenerate two-point sparse shape belongs to at most 40 rows

## CLAIM

PROVED.

Write a derivative-potential point as
[
s=U+V,qquad d=U-V,
]
and (Y=G^2) for the score-row parameter.

For fixed (s_1,s_2,Delta
e0), there are at most (40) pairs ((G,d))
such that the two points
[
(s_1,d),qquad (s_2,d+Delta)
]
both lie on the genuine row curve (D_G).

The two row-membership equations are monic quadratics in (Y). Their
resultant in (Y) has degree at most (10) in (d). If it were identically
zero, its top coefficients would force successively
[
Delta^2+(s_1-s_2)^2=0,
]
[
8kappa+3(s_1+s_2)=0,
]
and then
[
[d^8]operatorname{Res}
=
rac3{256}(s_1-s_2)^4
e0,
]
a contradiction.

Thus there are at most ten (d)'s, at most two (G^2)'s per (d), and at
most two (G)'s per square.

## IMPACT

Checkpoint 27's abstract anti-diagonal-translate coherence cannot be
replicated across polynomially many genuine score rows even by selecting
only TWO points per row with one fixed nonzero internal shape.

Together with checkpoint 26, any surviving coherent family must use many
different two-point shapes across the quarter-power-small rows.

## FILES

- notes/a03-two-point-antidiagonal-row-fibre.md
- experiments/a03_two_point_antidiagonal_row_fibre.py

## NEXT

Use the constant row-codegree of a nonzero two-point shape in the normalized
Gram second moment.  If the resulting bound is still above the
(n^{-1+o(1)}) target, compute the exact deficit and move that codegree into
A01's row-distinct cycle eliminant.
