# A08 checkpoint: local first-prime rows do not force cross-prime alignment

**Status: PROVED obstruction / replacement theorem.**

For every sufficiently large prime (pequiv2pmod3), the score-(1) chord
class contains a current-main generic first-prime secant.  If
[
B=(x,y,z,w)
]
is such a template, translate all four roots by (c=Lp).  Then
[
h_c=h,qquad R_c=R,qquadDelta_c=Delta,
]
while
[
q_c=q+2ch,qquad
t_c=t+3cq+3c^2h.
]
Modulo (p), the complete generic first-prime mark is unchanged.

Hence any finite list of generic prime rows can be placed in one integer input
with independent prime-multiple translations.  By choosing the translation
parameters successively, one can avoid any finite set of nonidentity
cross-row polynomial coincidences.

So rowwise genericity alone cannot force the shifted-label / secant /
root-position alignment needed by a colored proof.

**Strongest surviving replacement:** any cross-prime gain must use
quantitative shared-root provenance / common-neighbor rectangles or preserve
the signed conditional weights before absolute values.

Proof:
[notes/a08-independent-first-prime-row-gluing.md](../notes/a08-independent-first-prime-row-gluing.md)

Regression:
[experiments/a08_independent_prime_row_gluing.py](../experiments/a08_independent_prime_row_gluing.py)

**NEXT:** impose an actual shared-root/common-neighbor rectangle and search for
pointwise two-color countermodels.  Private-row gluing is now exhausted.
