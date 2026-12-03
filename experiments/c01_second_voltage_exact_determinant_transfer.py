#!/usr/bin/env python3
"""Regression for the exact-determinant / second-voltage bridge fixture."""

def qdiv(x,y,kappa=1):
    return x*x + x*y + y*y + kappa

source=(0,1)
targets=[(2,13),(34,45)]

A,B=source
j=A-B
q=qdiv(A,B)

vals=[]
for C,D in targets:
    r=C-D
    qp=qdiv(C,D)
    Omega=j*qp-r*q
    S=C+D
    # Rational normalized second voltage; retain numerator/denominator exactly.
    num=j*r*((A+B)-S)
    den=(j-r)**3
    vals.append((r,qp,Omega,S,num,den))

assert vals[0][0] == vals[1][0] == -11
assert vals[0][1] == 200
assert vals[1][1] == 4712
assert vals[0][2] == -178
assert vals[1][2] == -4690
assert vals[0][2] != vals[1][2]
assert (vals[0][2]-vals[1][2]) % 47 == 0

# Exact determinant recovers q' and hence target sum up to the quadratic branch.
for r,qp,Omega,S,num,den in vals:
    qp_rec=(Omega+r*q)//j
    assert qp_rec == qp
    # For P=x^3+x, 4q' = 3S^2+r^2+4.
    assert 4*qp == 3*S*S + r*r + 4
    # second voltage numerator is affine in S
    assert num == j*r*((A+B)-S)

print("PASS: exact Type-II determinant separates the m=5 reflection sheets")
