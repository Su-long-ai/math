#!/usr/bin/env python3
"""Exact symbolic factor audit for one fixed-outer center Jacobian.

Requires sympy.  This is an exploratory verifier, not part of the fast CI.
Expected result for kappa=1, d1=(11,7), d2=(13,9):
    total degree = 28
    terms = 2619
    factorization = constant -4 times one irreducible degree-28 factor.
"""

import sympy as sp

X, j1, j2 = sp.symbols("X j1 j2")
kappa = sp.Integer(1)
A, V, B, W = map(sp.Integer, (11, 7, 13, 9))


def P(x):
    return x**3 + kappa*x


def Qk(a, b):
    return a*a + a*b + b*b + kappa


def G(x, y):
    return P(x) - P(y)


def zeta(x, y, z, w):
    gap = x-y
    r = z-w
    return sp.cancel((G(x, y)-G(z, w))*r/(gap-r))


def theta(x, y, z, w):
    gap = x-y
    r = z-w
    lam = Qk(z, w)/Qk(x, y) - r/gap
    mu = Qk(w, y)/Qk(z, x) - (w-y)/(z-x)
    return sp.cancel(lam/mu)


x1, y1 = X, X-j1
x2, y2 = X, X-j2

C = sp.expand(P(y1)+P(y2))
Z = sp.cancel(-zeta(x1, y1, A, V) + zeta(x2, y2, B, W))
Q = sp.cancel(theta(x2, y2, B, W) / theta(x1, y1, A, V))

Zn, Zd = map(sp.expand, sp.fraction(Z))
Qn, Qd = map(sp.expand, sp.fraction(Q))
variables = (X, j1, j2)

row_C = [sp.diff(C, v) for v in variables]
row_Z = [
    sp.expand(sp.diff(Zn, v)*Zd - Zn*sp.diff(Zd, v))
    for v in variables
]
row_Q = [
    sp.expand(sp.diff(Qn, v)*Qd - Qn*sp.diff(Qd, v))
    for v in variables
]

F = sp.expand(
    row_C[0]*(row_Z[1]*row_Q[2] - row_Z[2]*row_Q[1])
    - row_C[1]*(row_Z[0]*row_Q[2] - row_Z[2]*row_Q[0])
    + row_C[2]*(row_Z[0]*row_Q[1] - row_Z[1]*row_Q[0])
)

poly = sp.Poly(F, *variables, domain=sp.QQ)
constant, factors = sp.factor_list(poly.as_expr())

print("degree", poly.total_degree())
print("terms", len(poly.terms()))
print("constant", constant)
print(
    "factors",
    [
        (sp.Poly(f, *variables, domain=sp.QQ).total_degree(), exponent,
         len(sp.Poly(f, *variables, domain=sp.QQ).terms()))
        for f, exponent in factors
    ],
)

assert poly.total_degree() == 28
assert len(poly.terms()) == 2619
assert constant == -4
assert len(factors) == 1
factor, exponent = factors[0]
assert exponent == 1
assert sp.Poly(factor, *variables, domain=sp.QQ).total_degree() == 28
assert len(sp.Poly(factor, *variables, domain=sp.QQ).terms()) == 2619
print("fixed-outer-rank-drop-factorization: PASS")
