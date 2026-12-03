#!/usr/bin/env python3
"""Exact SymPy certificate for the C02 two-edge five-coefficient rank cover.

This is an optional symbolic audit (not a finite scan).  It recomputes:
  * unit-branch coefficients through d14,
  * two-edge c2,c5,c8,c11,c14,
  * the two 4x4 Jacobian minors in the pure-cube slice,
  * their exact multivariate gcd,
  * the general-Dc triangular identities for c2,c5,c8,c11.

Requires SymPy.
"""
import sympy as sp

B1,L1,B2,L2,D=sp.symbols("B1 L1 B2 L2 D")
VARS=(B1,L1,B2,L2)

def shape(B,L):
    a=B+1
    A1=2*a*L+a*a-1
    A2=3*a*L*L+3*a*a*L+a**3-1
    return sp.expand(A1),sp.expand(A2)

def edge(B,L,Dc):
    A1,A2=shape(B,L)
    return {
        2:1/B,
        4:-Dc/B,
        5:-A1/B**3,
        6:Dc**2/B,
        7:3*A1*Dc/B**3,
        8:(6*A1**2-A2*B-3*B**4*Dc**3)/(3*B**5),
        9:-6*A1*Dc**2/B**3,
        10:-Dc*(30*A1**2-4*A2*B-3*B**4*Dc**3)/(3*B**5),
        11:-5*A1*(3*A1**2-A2*B-6*B**4*Dc**3)/(3*B**7),
        12:Dc**2*(90*A1**2-10*A2*B-3*B**4*Dc**3)/(3*B**5),
        13:5*A1*Dc*(7*A1**2-2*A2*B-3*B**4*Dc**3)/B**7,
        14:(42*A1**4-21*A1**2*A2*B-210*A1**2*B**4*Dc**3
            +A2**2*B**2+20*A2*B**5*Dc**3+3*B**8*Dc**6)/(3*B**9),
    }

def composite(Dc):
    a=edge(B1,L1,Dc); b=edge(B2,L2,Dc)
    c2=a[2]+b[2]
    c5=-2*a[2]*b[2]+a[5]+b[5]
    c8=3*a[2]**2*b[2]-5*a[2]*b[5]-2*a[5]*b[2]+a[8]+b[8]
    c11=(a[11]-4*a[2]**3*b[2]+15*a[2]**2*b[5]+6*a[2]*a[5]*b[2]
         -8*a[2]*b[8]-6*a[4]*b[6]-5*a[5]*b[5]-4*a[6]*b[4]
         -2*a[8]*b[2]+b[11])
    c14=(-2*a[11]*b[2]+a[14]+5*a[2]**4*b[2]-35*a[2]**3*b[5]
         -12*a[2]**2*a[5]*b[2]+36*a[2]**2*b[8]+42*a[2]*a[4]*b[6]
         +30*a[2]*a[5]*b[5]+20*a[2]*a[6]*b[4]+6*a[2]*a[8]*b[2]
         -11*a[2]*b[11]+10*a[4]**2*b[4]+6*a[4]*a[6]*b[2]-9*a[4]*b[9]
         +3*a[5]**2*b[2]-8*a[5]*b[8]-7*a[6]*b[7]-6*a[7]*b[6]
         -5*a[8]*b[5]-4*a[9]*b[4]+b[14])
    return tuple(map(sp.cancel,(c2,c5,c8,c11,c14)))

def det_num(vec):
    J=sp.Matrix([[sp.diff(f,v) for v in VARS] for f in vec])
    det=sp.cancel(J.det(method="domain-ge"))
    num,_=sp.fraction(det)
    return sp.Poly(num,*VARS).primitive()[1]

# General-cubic triangular row identities.
cg=composite(D)
c0=composite(sp.Integer(0))
assert sp.cancel(cg[0]-c0[0])==0
assert sp.cancel(cg[1]-c0[1])==0
assert sp.cancel(cg[2]-c0[2]+D**3*c0[0])==0
assert sp.cancel(cg[3]-c0[3]+10*D**3*c0[1])==0

# Exact pure-cube gcd of two Jacobian minors.
p11=det_num(c0[:4])
p14=det_num((c0[0],c0[1],c0[2],c0[4]))
g=sp.gcd(p11,p14)
assert sp.factor(g.as_expr())==(B1+1)*(B2+1)

print("two_edge_five_coefficient_rank_cover=PASS")
print("deg Delta11 numerator:",p11.total_degree())
print("deg Delta14 numerator:",p14.total_degree())
print("gcd:",sp.factor(g.as_expr()))
