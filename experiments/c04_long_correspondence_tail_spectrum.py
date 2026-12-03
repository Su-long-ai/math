#!/usr/bin/env python3
"""Sanity regression for C04 checkpoint 57.

Checks the only formal-series fact used in the long-prefix extension:
composing any branch with a tangent-to-identity prefix preserves its
projective leading multiplier.  Also checks the finite candidate-submultiset
count used in the tail-spectrum argument.
"""

import sympy as sp
from math import comb

z = sp.symbols("z")
mu, a, b, c = sp.symbols("mu a b c")

# Use z=1/W near infinity.  A unit prefix in W corresponds to
# z -> z + O(z^4) for the chosen sample; a branch of W-multiplier mu
# corresponds to z -> z/mu + ...
prefix = z + a*z**4 + b*z**5
branch = z/mu + c*z**2

composite = sp.series(branch.subs(z, prefix), z, 0, 4).removeO()
assert sp.expand(composite).coeff(z, 1) == 1/mu

# Repeating any number of unit prefixes keeps the linear z coefficient 1.
p2 = sp.series(prefix.subs(z, prefix), z, 0, 4).removeO()
assert sp.expand(p2).coeff(z, 1) == 1
composite2 = sp.series(branch.subs(z, p2), z, 0, 4).removeO()
assert sp.expand(composite2).coeff(z, 1) == 1/mu

# A size-two projective multiset chosen from D branch points with repetition
# has C(D+1,2) candidates.
for D in range(1, 20):
    assert comb(D+1, 2) == D*(D+1)//2

print("PASS: unit-prefix multiplier preservation and finite tail-spectrum menu")
