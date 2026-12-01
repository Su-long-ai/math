# A08 checkpoint: affine compression iff square-product taxicab direction

**Status: PROVED exact conditional reduction.**

Let
[
F(x,y,z,w)=x^3-y^3-z^3+w^3
]
and take a nontrivial positive taxicab direction
[
v=(a,b,c,d),qquad a^3+d^3=b^3+c^3.
]

A nonradial rational affine line
[
A+t v
]
lies on one constant cubic level iff the two polar conditions vanish.
After quotienting the radial solution, those conditions reduce to a binary
quadratic whose discriminant is exactly
[
oxed{4(abcd)^3}.
]

Hence:
[
oxed{	ext{a nonradial rational fixed-level line exists}
iff abcd	ext{ is a square}.}
]

For a nontrivial taxicab direction the resulting level is nonzero and
(a-b-c+d
e0), so the ordinary defect varies linearly.

This matters sharply: one generic square-product taxicab direction could be
scaled by a large first prime (p), then restricted to
(Kasympsqrt p) parameters, producing
[
M=O(p)asymp n^2
]
with broad exact (h_-) and linear active-row count.

Exact enumeration through base (700) checks (949) taxicab
representation-pairs and finds no square-product direction.  This is only
finite evidence.

Proof:
[notes/a08-affine-taxicab-square-product-reduction.md](../notes/a08-affine-taxicab-square-product-reduction.md)

Regression:
[experiments/a08_affine_taxicab_square_product.py](../experiments/a08_affine_taxicab_square_product.py)

**NEXT:** attack the square-product taxicab Diophantine condition itself and,
in parallel, continue genuinely different degree (2)--(5) curve
architectures.
