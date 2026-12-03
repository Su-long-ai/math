#!/usr/bin/env python3
"""Symbolic symmetry regression for C04 checkpoint 67.

Checks:
  * native split product is symmetric under source/target swap;
  * literal graph voltage is antisymmetric on one crossed edge;
  * the two-leg signed graph voltage is antisymmetric under record swap.
"""

import sympy as sp

x, y, a, v, z, w, c, d, kappa = sp.symbols(
    "x y a v z w c d kappa"
)

P = lambda t: t**3 + kappa*t

def W(x1, y1, x2, y2):
    j = x1-y1
    q = x2-y2
    G = P(x1)-P(y1)
    D = P(x2)-P(y2)
    return sp.cancel((x2-x1)*(G-D)/(j-q))

assert sp.simplify(W(a,v,x,y) + W(x,y,a,v)) == 0

H_qd = sp.cancel(W(x,y,a,v) - W(z,w,c,d))
H_dq = sp.cancel(W(a,v,x,y) - W(c,d,z,w))
assert sp.simplify(H_qd + H_dq) == 0

Aq, Bq, Ad, Bd = sp.symbols("Aq Bq Ad Bd")
wp = sp.expand((Ad-Aq)*(Bd-Bq))
wr = sp.expand((Aq-Ad)*(Bq-Bd))
assert sp.expand(wp-wr) == 0

print("PASS: product symmetry and graph-voltage antisymmetry")
