#!/usr/bin/env python3
"""Exact conic/cubic identities behind the pure-residual menu."""
from sympy import Matrix, expand, factor, symbols

s,t,z,r = symbols("s t z r", nonzero=True)
Q=z*z-r*s*z-r*r*t*t
F4=s**3+3*s*t*t+4*z**3
# Identity modulo the conic and the cubic constant r^3 = -1/4.
assert expand(F4-(s-z/r)**3+3*s*Q/r**2-z**3*(4+1/r**3)) == 0
assert expand(Q.subs(z,r*s))==-r*r*t*t
mat=Matrix([[0,0,-r/2],[0,-r*r,0],[-r/2,0,1]])
assert factor(mat.det())==r**4/4
assert 9+9*10//2+(6**2-3**2)+1==82
print("exact sextactic norm, tangent and menu arithmetic checked")
