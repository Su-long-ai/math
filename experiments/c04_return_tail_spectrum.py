#!/usr/bin/env python3
"""Sanity regression for C04 checkpoint 58.

Verifies that inversion/composition of tangent-to-identity prefix germs
preserves multiplier one, while a final nonunit branch multiplier mu != 1
survives the signed prefix.  This is the formal input to the return-word
tail-spectrum argument.
"""

import sympy as sp

z = sp.symbols("z")
a,b,c,d,mu = sp.symbols("a b c d mu")

# z=1/W coordinate near infinity.
f = z + a*z**4 + b*z**5

# Formal inverse to sufficient order via an ansatz.
u,v = sp.symbols("u v")
g = z + u*z**4 + v*z**5
fg = sp.series(f.subs(z,g), z, 0, 6).removeO()
sol = sp.solve([
    sp.expand(fg-z).coeff(z,4),
    sp.expand(fg-z).coeff(z,5),
], [u,v], dict=True)[0]
finv = sp.expand(g.subs(sol))
assert sp.expand(finv).coeff(z,1) == 1

# A signed prefix made from forward/inverse unit germs still has multiplier 1.
prefix = sp.series(f.subs(z,finv), z, 0, 6).removeO()
assert sp.expand(prefix).coeff(z,1) == 1

# Final nonunit branch in W multiplier mu has z multiplier 1/mu.
branch = z/mu + c*z**2 + d*z**3
comp = sp.series(branch.subs(z,prefix), z, 0, 4).removeO()
assert sp.expand(comp).coeff(z,1) == 1/mu

print("PASS: signed unit prefix preserves final nonunit projective multiplier")
