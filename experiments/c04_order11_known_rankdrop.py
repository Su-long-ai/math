#!/usr/bin/env python3
"""Regression for C04 checkpoint 64.

Checks that the order-11 normalized state restores rank four at generic
sample points of the two known nonidentity R4-rankdrop redundancy branches.
"""

import sympy as sp

B,L,C,M=sp.symbols("B L C M")
K=sp.Integer(1)
D=sp.Integer(1)

def A1(B,L):
    return B*(B+2)+2*(B+1)*L

def A2(B,L):
    return 3*(B+1)*L**2+3*(B+1)**2*L+(B+1)**3-1

def edge(B,L,Ks):
    a1=A1(B,L)
    a2=A2(B,L)

    c=Ks/B
    e=Ks**2*(B-a1)/B**3
    z=Ks**3*(12*a1**2-21*a1*B-2*a2*B+11*B**2)/(6*B**5)

    P10=(
        2*B**4+12*B**3*L+6*B**3
        +12*B**2*L**2+36*B**2*L+4*B**2
        +36*B*L**2+24*B*L+24*L**2
    )
    x=D*Ks*(9*B**4*D**3+Ks**2*P10)/(9*B**5)

    Q11=(
        12*B**4*D**3
        -4*B**4*Ks**2
        -18*B**3*Ks**2*L
        -9*B**3*Ks**2
        -18*B**2*Ks**2*L**2
        -42*B**2*Ks**2*L
        -3*B**2*Ks**2
        -42*B*Ks**2*L**2
        -24*B*Ks**2*L
        -24*Ks**2*L**2
    )
    y=5*Ks**2*(B+1)*(B+2*L)*Q11/(6*B**7)

    return c,e,z,x,y

c1,e1,z1,x1,y1=edge(B,L,1)
c2,e2,z2,x2,y2=edge(C,M,-1)

Ct=c1+c2
Et=e1+e2
Zt=z1+z2-sp.Rational(3,2)*(c1*e2-c2*e1)
Xt=x1+x2
Yt=(
    y1+y2
    +3*c2*z1-3*c1*z2
    -sp.Rational(9,2)*c1*c2*(e1+e2)
)

states=[Ct,Et,Zt,Xt,Yt]
vars=[B,L,C,M]

def jac_at(point):
    return sp.Matrix([
        [sp.diff(s,v).subs(point) for v in vars]
        for s in states
    ])

# Component III: L=-B(C+1)/C, M=C/B.
p3={B:1,L:-sp.Rational(3,2),C:2,M:2}
J3=jac_at(p3)
assert J3.rank()==4
assert sp.factor(J3[[0,1,2,4],:].det())==sp.Rational(45,64)

# Component I residual rankdrop: L=0,M=-C,C=-B.
p1={B:2,L:0,C:-2,M:2}
J1=jac_at(p1)
assert J1.rank()==4
assert sp.factor(J1[[0,1,2,4],:].det())==-sp.Rational(15,1024)

print("PASS: order-11 state repairs known nonidentity R4 branches")
