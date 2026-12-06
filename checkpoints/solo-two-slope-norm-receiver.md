# Solo successor: two-slope quadratic norm receiver

**Branch:** `research/solo-two-slope-norm-receiver-20261206`

**Base:** `research/main-native-fixed-mixed-unbin` at `88d759f3f3def17ed4497349aa4df36dcb1811af`.

## Durable result

Added [the two-slope norm receiver](../notes/original-two-slope-norm-receiver.md). It treats the degree-four family
[
F_t(J,K,G)=C,G(G-t)+A,JK+B,J^2K^2,
quad BC
e0,
]
which contains both distinguished boundary lines and, when (ABC
e0), has two Newton slopes at each boundary. Every physical nonzero-gap row on this carrier yields
[
(2Bjk+A)^2+BC(2g-t)^2=A^2+BCt^2.
]
Quadratic norm representation counts, including the real-quadratic unit case, show that the number of such rows at a fixed nonzero level is (M^{o(1)}), uniformly for level-dependent coefficients of polynomial height. The zero-norm square exception factors into two components, each missing one of the distinguished boundary lines, so it returns to the existing missing-boundary receiver.

The exact identity is
[
(2Bjk+A)^2+BC(2g-t)^2-(A^2+BCt^2)=4B F_t(j,k,g).
]
The companion regression is `experiments/original-two-slope-norm-receiver.py`. Exact Python checks passed for 18 coefficient/cubic configurations and a (7^3)-point grid of both exceptional factorizations. These are regression checks, not the asymptotic proof.

## Scope

This pays a concrete two-slope/two-boundary family. It does **not** pay a general carrier whose coefficients are nonconstant polynomials in (J,G), nor higher-width Newton faces. The unrestricted scalar eighth moment remains OPEN.

## Next successor

Generalize the discriminant collapse from scalar coefficients to the first genuinely variable-coefficient face
[
C_z(J,K)=a_z(J)h_z(J)+b_z(J)K+c_z(J)K^2,
qquad h_z(J)=G_z(J)-t,
]
where (a_z,b_z,c_z) are the specialized coefficients of one global carrier. Seek a two-head resultant/norm that removes the (J)-dependence or a uniform integral-point bound that is strong enough on the original root set. Keep the true (j,k,g,t), coefficient heights, and the original row measure; do not assume the discriminant is a square polynomial or replace the physical roots by independent samples.
