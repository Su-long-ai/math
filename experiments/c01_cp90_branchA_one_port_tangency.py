#!/usr/bin/env python3
"""Exact algebra regression for the CP90 Branch-A one-port tangency reduction."""

import sympy as sp

X,Y,r,z,A=sp.symbols("X Y r z A")

# Fixed-target voltage polynomial part:
# zeta_X(j)=r*j^2+r*(r-3X)*j+...+R_X/(j-r)
#
# Affine reparameterization preserving infinity and the finite pole r:
# phi(j)=A*j+r-A*r.

j=sp.symbols("j")
phi=A*j+r-A*r

# Leading two polynomial coefficients after substitution.
poly_Y = sp.expand(r*phi**2 + r*(r-3*Y)*phi)
c2 = sp.expand(poly_Y).coeff(j,2)
c1 = sp.expand(poly_Y).coeff(j,1)

assert sp.factor(c2-r) == r*(A-1)*(A+1)

# A=1 forces Y=X.
assert sp.factor((c1-r*(r-3*X)).subs(A,1)) == 3*r*(X-Y)

# A=-1 forces X+Y=2r.
assert sp.factor((c1-r*(r-3*X)).subs(A,-1)) == -3*r*(-X-Y+2*r)

# Pole residue condition on A=-1.
f=lambda T:(T-z)*(T+z-r)
expr=sp.factor((f(X)+f(2*r-X)))
assert expr == 2*((X-r)**2-z*(z-r))

print("PASS")
print("leading_scale_factor =",sp.factor(c2-r))
print("A=1_linear_factor =",sp.factor((c1-r*(r-3*X)).subs(A,1)))
print("A=-1_linear_factor =",sp.factor((c1-r*(r-3*X)).subs(A,-1)))
print("A=-1_residue_factor =",expr)
print("cp90_branchA_one_port_tangency=PASS")
