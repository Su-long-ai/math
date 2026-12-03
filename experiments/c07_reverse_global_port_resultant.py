#!/usr/bin/env python3
"""
C07 CP10 reverse-fibre symbolic regression.

Normalize the fixed target gap to 1:
    target=(A,A-1), P(u)=u^3+K*u.

Let the source be (x,x-j).  Prescribe voltage z and quotient phase T.
Eliminate x.

Expected:
    Res_x(Vrev, Phirev) = -9*j^2*(j-1)^2*H(j)
    deg H = 11
    LC(H) = -(h0^2 + 3*T^2*z^2)
where
    h0 = K + 3*A^2 - 3*A + 1
is the normalized nonzero target score.
"""

import sympy as sp

x, j, A, K, z, T = sp.symbols("x j A K z T")

def P(u):
    return u**3 + K*u

def Q(u, w):
    return u**2 + u*w + w**2 + K

v = A - 1
y = x - j
h0 = sp.expand(P(A) - P(v))
G = sp.expand(P(x) - P(y))

Vrev = sp.expand(G - h0 - z*(j-1))

theta_num = sp.expand(
    (P(A)-P(x))
    * (j**2*Q(A,v)-G)
)
theta_den = sp.expand(
    G*j*(
        (A-x)*Q(v,y)
        - (v-y)*Q(A,x)
    )
)
Phirev = sp.expand(theta_num - T*theta_den)

R = sp.factor(sp.resultant(Vrev, Phirev, x))
Qout, rem = sp.div(R, -9*j**2*(j-1)**2, domain="QQ[A,K,z,T]")
assert rem == 0

H = sp.Poly(sp.expand(Qout), j)
assert H.degree() == 11

expected = -sp.expand(h0**2 + 3*T**2*z**2)
assert sp.factor(H.LC() - expected) == 0

print("PASS")
print("h0 =", sp.factor(h0))
print("deg H =", H.degree())
print("LC(H) =", sp.factor(H.LC()))
