#!/usr/bin/env python3
"""Exact symbolic regression for C04 checkpoint 90.

Checks universal nonvanishing of the six-coordinate fixed-target pair Jacobian
using two algebraic specializations. SymPy is already used by the repository's
symbolic C04 regressions.
"""

import sympy as sp

k = sp.symbols("k")
X, j1, j2 = sp.symbols("X j1 j2")


def P(u):
    return u**3 + k*u


def Q(a, b):
    return a*a + a*b + b*b + k


def zeta(X0, j, z, w):
    y = X0 - j
    r = z - w
    G = P(X0) - P(y)
    D = P(z) - P(w)
    return sp.cancel((G-D)*r/(j-r))


def theta(X0, j, z, w):
    y = X0 - j
    r = z - w
    lam = Q(z, w)/Q(X0, y) - r/j
    mu = Q(w, y)/Q(z, X0) - (w-y)/(z-X0)
    return sp.cancel(lam/mu)


def score(X0, a, b):
    return sp.expand(P(X0-a) + P(X0-b))


C = score(X, j1, j2)
z1 = zeta(X, j1, 11, 7)
q1 = theta(X, j1, 11, 7)
z2 = zeta(X, j2, 13, 9)
q2 = theta(X, j2, 13, 9)

vars3 = [X, j1, j2]
raw = [C, z1, q1, z2, q2]
derivs = [[sp.diff(f, v) for v in vars3] for f in raw]


def local_rows(vals):
    subs = {X: vals[0], j1: vals[1], j2: vals[2]}
    out = []
    out.append([sp.factor(d.subs(subs)) for d in derivs[0]])
    out.append([sp.factor(d.subs(subs)) for d in derivs[1]])

    q1v = sp.factor(q1.subs(subs))
    out.append([sp.factor(d.subs(subs)/q1v) for d in derivs[2]])

    out.append([sp.factor(d.subs(subs)) for d in derivs[3]])

    q2v = sp.factor(q2.subs(subs))
    out.append([sp.factor(d.subs(subs)/q2v) for d in derivs[4]])
    return out


def pair_det(left, right):
    L = local_rows(left)
    R = local_rows(right)

    M = sp.zeros(6, 6)

    # C(left), C(right)
    for c in range(3):
        M[0, c] = L[0][c]
        M[1, 3+c] = R[0][c]

        # additive relative labels
        M[2, c] = L[1][c]
        M[2, 3+c] = -R[1][c]
        M[4, c] = L[3][c]
        M[4, 3+c] = -R[3][c]

        # logarithmic differentials of quotient labels
        M[3, c] = -L[2][c]
        M[3, 3+c] = R[2][c]
        M[5, c] = -L[4][c]
        M[5, 3+c] = R[4][c]

    det = sp.cancel(M.det())
    num, den = sp.fraction(det)
    return sp.Poly(sp.factor(num), k), sp.Poly(sp.factor(den), k)


NA, DA = pair_det((5, 2, 3), (4, 1, 2))
NB, DB = pair_det((8, 3, 5), (2, 1, 3))

assert NA.degree() == 18
assert NB.degree() == 17

assert sp.gcd(NA, NB).degree() == 0
assert sp.gcd(NA, DB).degree() == 0
assert sp.gcd(NB, DA).degree() == 0
assert sp.gcd(DA, DB).degree() == 0

print("PASS: fixed-target absolute-score pair Jacobian is universally nonzero")
