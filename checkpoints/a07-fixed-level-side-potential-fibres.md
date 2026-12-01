# Checkpoint: bad fixed levels are separated in side score and both square potentials

**A07 status: PROVED branch-local strengthening; full generic fixed-level target remains OPEN.**

After the integral depressed-coordinate change, write
[
	au=f(u_1)-f(u_2)-f(u_3)+f(u_4)
e0,
qquad f(u)=u^3+kappa u,
]
and define
[
S_+=f(u_1)+f(u_4),qquad
Q_+=u_1^2+u_4^2,qquad
Q_-=u_2^2+u_3^2.
]

On the eventual one-sign tail of the transformed physical roots,
[
f(u)+f(v)
=(u+v)(u^2-uv+v^2+kappa)
]
has divisor-sized fibres, and fixed (u^2+v^2) has the usual
two-squares divisor bound.  Therefore, on every prescribed nonzero level,
[
max_S m_{	au,S_+=S},
quad
max_Q m_{	au,Q_+=Q},
quad
max_Q m_{	au,Q_-=Q}
ll M^eta.
]

If a bad level has (mge n^{1+delta}) records, then for every fixed
(ho>0), after an (o(m^2)) pair deletion one may require
[
|Delta S_+|,
|Delta Q_+|,
|Delta Q_-|
>
m^{1-ho}.
]

A03's centered two-potential label in this normalization is
[
W_square=-9,Delta Q_+,Delta Q_-,
]
so the same generic pair reservoir automatically satisfies
[
|W_square|>9m^{2-2ho}.
]

More generally every exact centered value has only
[
N_{	au,W}(W)ll M^eta m
]
ordered record pairs on this one fixed level, including (W=0).  Hence
[
sum_W N_{	au,W}(W)^2ll M^eta m^3,
qquad
|operatorname{supp}W_square|gg M^{-eta}m.
]

This is an integer all-level statement and therefore also applies to
(	au=pm1), where first-prime divisibility is unavailable.

Proof:
`notes/a07-fixed-level-side-potential-fibres.md`.

Finite regression:
`experiments/a07_fixed_level_side_potential_checks.py`.

**NEXT:** combine the enlarged A07 pair reservoir
[
(A,B,C,R,U,V,Delta S_+,Delta Q_+,Delta Q_-,W_square)
]
with A03/A09's assigned-prime modular-correlation interface.  The remaining
question is no longer whether the centered factors can be zero or short:
they are polynomially large on almost every pair of a bad fixed level.
