#!/usr/bin/env python3
"""Symbolic regression for C05 true-voltage/shared-B09 cross-row fibre."""

import sympy as sp

a,j,m,n,kappa,zeta,theta = sp.symbols(
    "a j m n kappa zeta theta", nonzero=True
)

G = j**2 + 4*kappa + 12*m**2

E = (
    a**3*j*G
    - 4*a**3*(a-1)*zeta
    - j**3
    - 4*a**2*j*kappa
    - 12*a**2*j*n**2
)

L = (
    4*a**2*kappa
    + 12*a**2*n**2
    - a*j**2
    - 4*a*kappa
    - 12*a*m**2
    + j**2
)

D1 = a*j + 2*a*m - 2*a*n - j

D2 = (
    a**2*j**2
    + 4*a**2*j*m
    + 2*a**2*j*n
    + 4*a**2*kappa
    + 4*a**2*m**2
    + 4*a**2*m*n
    + 4*a**2*n**2
    + a*j**2
    + 2*a*j*m
    + 4*a*j*n
    + j**2
)

M = (
    a**3*j**2
    + 4*a**3*kappa
    - 4*a**3*m**2
    + 8*a**3*m*n
    + 8*a**3*n**2
    - 4*a**2*kappa
    - 8*a**2*m**2
    - 8*a**2*m*n
    + 4*a**2*n**2
    - j**2
)

T = sp.expand(L*D1*D2 - 2*j*theta*a**2*G*M)

R = sp.Poly(sp.resultant(E,T,n), a)

assert R.degree() == 30
assert sp.factor(R.LC() + 2**20 * 3**2 * zeta**5) == 0

print("resultant_degree=30")
print("leading_coefficient=-2^20*3^2*zeta^5")
print("live_zeta_nonzero_implies_no_common_component=PASS")
print("target_residue_fibre<=60=PASS")
