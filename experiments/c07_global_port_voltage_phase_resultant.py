#!/usr/bin/env python3
"""
C07 CP09 symbolic regression.

Normalize the fixed source gap to 1:
    source = (X, X-1), P(u)=u^3+K*u.

For target (A, A-q), prescribed voltage z and quotient phase T, form the
two exact polynomial equations and eliminate A.

Expected:
    Res_A(V, Phi) = 9*(q-1)^2*H(q)
    deg_q H = 16
    LC_q(H) = -(K + 3*X**2 - 3*X + 1)**2.

The leading coefficient is minus the square of the normalized nonzero
source score, so the resultant cannot vanish identically on the live chart.
"""

import sympy as sp

A, q, X, K, z, T = sp.symbols("A q X K z T")

def P(u):
    return u**3 + K*u

def Q(u, w):
    return u**2 + u*w + w**2 + K

Y = X - 1
g0 = sp.expand(P(X) - P(Y))
v = A - q

V = sp.expand(
    q * (g0 - (P(A) - P(v)))
    - z * (1 - q)
)

theta_num = sp.expand(
    (P(A) - P(X))
    * (Q(A, v) - g0*q)
)
theta_den = sp.expand(
    g0 * (
        (A-X)*Q(v, Y)
        - (v-Y)*Q(A, X)
    )
)
Phi = sp.expand(theta_num - T*theta_den)

R = sp.factor(sp.resultant(V, Phi, A))
Qout, rem = sp.div(R, 9*(q-1)**2, domain="QQ[X,K,z,T]")
assert rem == 0

H = sp.Poly(sp.expand(Qout), q)
assert H.degree() == 16

expected = -sp.expand(g0**2)
assert sp.factor(H.LC() - expected) == 0

print("PASS")
print("g0 =", sp.factor(g0))
print("deg H =", H.degree())
print("LC(H) =", sp.factor(H.LC()))
