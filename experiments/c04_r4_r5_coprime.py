#!/usr/bin/env python3
"""Exact polynomial-gcd regression for C04 checkpoint 65."""

import sympy as sp

B,L,C,M=sp.symbols("B L C M")

def A1(B,L):
    return B*(B+2)+2*(B+1)*L

def A2(B,L):
    return 3*(B+1)*L**2+3*(B+1)**2*L+(B+1)**3-1

def edge(B,L,s,q):
    # K normalized to 1. q = D_c^3/K^2.
    a1=A1(B,L)
    a2=A2(B,L)

    c=s/B
    e=(B-a1)/B**3
    z=s*(12*a1**2-21*a1*B-2*a2*B+11*B**2)/(6*B**5)

    P10=(
        2*B**4+12*B**3*L+6*B**3
        +12*B**2*L**2+36*B**2*L+4*B**2
        +36*B*L**2+24*B*L+24*L**2
    )
    x=s*(9*B**4*q+P10)/(9*B**5)

    Q11=(
        12*B**4*q
        -4*B**4
        -18*B**3*L-9*B**3
        -18*B**2*L**2-42*B**2*L-3*B**2
        -42*B*L**2-24*B*L-24*L**2
    )
    y=5*(B+1)*(B+2*L)*Q11/(6*B**7)

    return c,e,z,x,y

def pair_states(q):
    c1,e1,z1,x1,y1=edge(B,L,1,q)
    c2,e2,z2,x2,y2=edge(C,M,-1,q)

    Ct=c1+c2
    Et=e1+e2
    Zt=z1+z2-sp.Rational(3,2)*(c1*e2-c2*e1)
    Xt=x1+x2
    Yt=(
        y1+y2
        +3*c2*z1-3*c1*z2
        -sp.Rational(9,2)*c1*c2*(e1+e2)
    )
    return [sp.cancel(v) for v in (Ct,Et,Zt,Xt,Yt)]

def det_num(rows,q):
    states=pair_states(q)
    vars=[B,L,C,M]
    mat=sp.Matrix([
        [sp.diff(states[i],v) for v in vars]
        for i in rows
    ])
    d=sp.cancel(mat.det(method="domain-ge"))
    return sp.Poly(
        sp.together(d).as_numer_denom()[0],
        B,L,C,M
    )

# Four-state minor C,E,Z,X.
N4=det_num([0,1,2,3],1)
# Five-state minor C,E,Z,Y.
N5_q0=det_num([0,1,2,4],0)
N5_q1=det_num([0,1,2,4],1)

# Y determinant is independent of q = D_c^3/K^2.
assert N5_q0 == N5_q1

# Remove the two live factors.
R4=sp.Poly(
    sp.cancel(N4.as_expr()/((B+1)*(C+1))),
    B,L,C,M
)
R5=sp.Poly(
    sp.cancel(N5_q0.as_expr()/((B+1)*(C+1))),
    B,L,C,M
)

assert R4.total_degree()==9
assert len(R4.terms())==51
assert R5.total_degree()==16
assert len(R5.terms())==154

g=sp.gcd(R4,R5)
assert g.total_degree()==0

print("PASS: R4 and R5 are coprime; no divisorial five-state rankdrop survives")
