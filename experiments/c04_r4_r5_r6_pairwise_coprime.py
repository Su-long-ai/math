#!/usr/bin/env python3
"""Exact pairwise-gcd regression for C04 checkpoint 66."""

import sympy as sp

B,L,C,M=sp.symbols("B L C M")

def A1(B,L):
    return B*(B+2)+2*(B+1)*L

def A2(B,L):
    return 3*(B+1)*L**2+3*(B+1)**2*L+(B+1)**3-1

def edge(B,L,s):
    # Normalize K=D_c=1 after the row operations explained in the note.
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
    x=s*(9*B**4+P10)/(9*B**5)

    Q11=(
        12*B**4
        -4*B**4
        -18*B**3*L-9*B**3
        -18*B**2*L**2-42*B**2*L-3*B**2
        -42*B*L**2-24*B*L-24*L**2
    )
    y=5*(B+1)*(B+2*L)*Q11/(6*B**7)

    R13=(
        1695*B**4
        -25*B**4
        -180*B**3*L-90*B**3
        -180*B**2*L**2-600*B**2*L-66*B**2
        -600*B*L**2-420*B*L-420*L**2
    )
    t=(B+1)*(B+2*L)*R13/(27*B**7)

    return c,e,z,x,y,t

c1,e1,z1,x1,y1,t1=edge(B,L,1)
c2,e2,z2,x2,y2,t2=edge(C,M,-1)

Ct=c1+c2
Et=e1+e2
Zt=z1+z2-sp.Rational(3,2)*(c1*e2-c2*e1)
Xt=x1+x2
Yt=(
    y1+y2
    +3*c2*z1-3*c1*z2
    -sp.Rational(9,2)*c1*c2*(e1+e2)
)
Tt=t1+t2+4*(c2*x1-c1*x2)

vars=[B,L,C,M]

def det_core(states):
    mat=sp.Matrix([
        [sp.diff(s,v) for v in vars]
        for s in states
    ])
    d=sp.cancel(mat.det(method="domain-ge"))
    num=sp.together(d).as_numer_denom()[0]
    core=sp.cancel(num/((B+1)*(C+1)))
    return sp.Poly(core,B,L,C,M)

R4=det_core([Ct,Et,Zt,Xt])
R5=det_core([Ct,Et,Zt,Yt])
R6=det_core([Ct,Et,Zt,Tt])

assert (R4.total_degree(),len(R4.terms()))==(9,51)
assert (R5.total_degree(),len(R5.terms()))==(16,154)
assert (R6.total_degree(),len(R6.terms()))==(16,155)

assert sp.gcd(R4,R5).total_degree()==0
assert sp.gcd(R4,R6).total_degree()==0
assert sp.gcd(R5,R6).total_degree()==0

print("PASS: R4,R5,R6 are pairwise coprime; no common divisorial pair-rankdrop")
