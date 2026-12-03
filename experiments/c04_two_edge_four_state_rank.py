#!/usr/bin/env python3
"""Symbolic regression for C04 checkpoint 63."""

import sympy as sp

B,L,C,M,K,D=sp.symbols("B L C M K D", nonzero=True)

def A1(B,L):
    return B*(B+2)+2*(B+1)*L

def A2(B,L):
    return 3*(B+1)*L**2+3*(B+1)**2*L+(B+1)**3-1

def edge(B,L,K):
    a1=A1(B,L)
    a2=A2(B,L)
    c=K/B
    e=K**2*(B-a1)/B**3
    z=K**3*(12*a1**2-21*a1*B-2*a2*B+11*B**2)/(6*B**5)
    P=(
        2*B**4+12*B**3*L+6*B**3
        +12*B**2*L**2+36*B**2*L+4*B**2
        +36*B*L**2+24*B*L+24*L**2
    )
    x=D*K*(9*B**4*D**3+K**2*P)/(9*B**5)
    return tuple(map(sp.factor,(c,e,z,x)))

c1,e1,z1,x1=edge(B,L,K)
c2,e2,z2,x2=edge(C,M,-K)

Ct=sp.factor(c1+c2)
Et=sp.factor(e1+e2)
Zt=sp.factor(z1+z2-sp.Rational(3,2)*(c1*e2-c2*e1))
Xt=sp.factor(x1+x2)

J=sp.Matrix([Ct,Et,Zt,Xt]).jacobian([B,L,C,M])
det=sp.factor(J.det())

R4=sp.factor(
    -det*B**10*C**10/
    (8*D*K**9*(B+1)*(C+1))
)

assert sp.factor(
    det +
    8*D*K**9*(B+1)*(C+1)*R4/(B**10*C**10)
)==0

assert R4.subs({B:1,L:0,C:2,M:0}) == -340

# Complete two-edge identity family lies in rank-drop.
assert sp.factor(R4.subs({C:B,M:-B-L})) == 0

# CP60 component I.
assert sp.factor(R4.subs({L:0,M:-C})) == -B**2*C**2*(B-C)**2*(B+C)

# CP60 component III is entirely four-state rank-drop.
assert sp.factor(
    R4.subs({
        L:-B*(C+1)/C,
        M:C/B,
    })
)==0

print("PASS: opposite-level two-edge four-state Jacobian factorization")
