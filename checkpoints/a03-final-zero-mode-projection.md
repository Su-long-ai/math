# A03 checkpoint 31 — the final n-loss is one exact zero-mode coordinate

## CLAIM

PROVED audit.

For a same-row chord pair re-paired as
[
U=(x,w),qquad V=(y,z),
]
put
[
T=P(x)+P(w),quad
A=phi(x)+phi(w),quad
B=phi(y)+phi(z).
]

At fixed exact carry (t):

- fixed ((t,T,A,B)) has fibre at most (36);
- after forgetting (T), fixed ((t,A,B)) has fibre at most (12n);
- equivalently, retaining the ordinary defect
  (h=(x+w)-(y+z)) gives the earlier A03 bound
  ((t,A,B,h)) fibre (le8).

Therefore checkpoint 30's n-scale Schur constant is exactly the cost of
projecting one genuine physical coordinate.  In Fourier language this is
the same auxiliary zero-frequency (eta=0) obstruction independently
isolated by A02.

A09's new colored Lai--Wu theorem shows the retained heavy cells are broad
in this (h)-coordinate by
[
n^{1/23750+delta/2-o(1)},
]
but positive broadness alone does not control the zero mode.

## IMPACT

All A03 local/family subproblems before the zero-mode projection are now
closed.  The surviving target is a signed theorem coupling that one
(h)/(T) coordinate to the superlinearly many tiny first-prime score
rows.

## FILE

- notes/a03-final-zero-mode-projection.md

## NEXT

Attack the zero (h)-frequency on A01's bad-cell normal form; do not add
another local resultant, row-sheaf, or positive support theorem.
