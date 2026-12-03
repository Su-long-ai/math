#!/usr/bin/env python3
"""Symbolic sanity checks for C04 checkpoint 76.

Checks the pole-set translation obstruction for the non-pure j-map.
This does not compute classical modular polynomials.
"""

import sympy as sp

S,T,k=sp.symbols("S T k", nonzero=True)
j = -4096*k**6 / (S**2*(16*k**3+27*S**2))

den=sp.factor(sp.denom(j))
assert den == S**2*(16*k**3+27*S**2)

# A nonzero finite translation cannot preserve the three formal pole values.
# Algebraically, preservation of the pole polynomial up to scalar would force
# its S^5 coefficient after translation to vanish, hence T=0.
pole_poly=sp.expand(S*(16*k**3+27*S**2))
shift_poly=sp.expand((S+T)*(16*k**3+27*(S+T)**2))

# Both are monic up to 27. If their zero sets agree, cubics are proportional;
# equal leading coefficient makes them equal. Compare S^2 coefficient.
diff=sp.Poly(sp.expand(shift_poly-pole_poly),S)
assert sp.factor(diff.coeff_monomial(S**2)) == 81*T

print("PASS: nonzero translation cannot preserve the non-pure j pole set")
