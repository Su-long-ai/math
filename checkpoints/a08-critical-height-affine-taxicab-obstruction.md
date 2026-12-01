# A08 checkpoint: critical-height broad-defect active-row sharpness

**Status: PROVED.**

The affine-height obstruction isolated in A08.15 actually exists.

A nontrivial square-product taxicab direction is
\[
(289,78,2809,2808),
\]
because
\[
289^3+2808^3=78^3+2809^3
\]
and
\[
289\cdot78\cdot2809\cdot2808=421668^2.
\]

With the explicit integer base
\[
A_0=(5661696,10893168,54336,2808),
\]
the whole affine line has fixed nonzero pure-cubic level
\[
C_0=-1111111014653925143040.
\]

The direction passes the current generic first-prime interface:
\[
j=211, j'=1, h=210, q=71820, R=1451595600,
\]
\[
\Delta=1107750,quad \Omega=4992784440,
\]
and its secant slope is (-25), not exceptional.

For every sufficiently large good prime (p\equiv2\pmod3), a bounded-degree
conflict graph extracts (K\gg\sqrt p) parameters from
(1\le r\le\sqrt p) such that the records
\[
pA_0+r(289,78,2809,2808)
\]
have globally distinct physical cube-score residues and distinct active rows.
They all lie on the exact level (p^3C_0), while their exact ordinary defects
and gap pairs vary injectively.

Thus, with (n=4K),
\[
\boxed{M\asymp p\asymp n^2},
\qquad
\boxed{R_p(p^3C_0)\ge K=n/4}.
\]

So **sublinear active-row forcing is false even at critical height**, after
generic first-prime cleaning, exact gap-pair injectivity and broad ordinary
defect.

The surviving linear theorem (R_p(t)\ll n^{1+o(1)}) is therefore sharp.
Any further gain must use the genuine row-normalized signed/cross-carry
coupling.

Proof:
[notes/a08-critical-height-affine-taxicab-obstruction.md](../notes/a08-critical-height-affine-taxicab-obstruction.md)

Regression:
[experiments/a08_critical_height_affine_taxicab.py](../experiments/a08_critical_height_affine_taxicab.py)
