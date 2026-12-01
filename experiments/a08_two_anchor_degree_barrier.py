#!/usr/bin/env python3
"""Finite degree-ledger regression for the A08 two-anchor monomial ansatz.

Ansatz:
  X1=A-r^a*m, X2=B+r^a*m, X3=m+C*r^b, X4=-C*r^b.
For a nonzero polynomial root m(r) of degree d, the quadratic factor has
term degrees 2d, 2a+d, b+d, a, 2b.  A unique top degree cannot cancel.
"""

def candidates(a, max_d, max_b=20):
    out=[]
    for b in range(max_b+1):
        for d in range(1,max_d+1):
            degs=(2*d,2*a+d,b+d,a,2*b)
            top=max(degs)
            if sum(x==top for x in degs)>=2:
                out.append((b,d,degs))
    return out

# If all four coordinate polynomials had degree <=5, then d<=5-a.
assert candidates(2,3)==[(3,2,(4,6,5,2,6))]
assert candidates(3,2)==[(4,2,(4,8,6,3,8))]
assert candidates(4,1)==[]

# a=2,b=3,d=2:
# m=u r^2+v r+w.  Top coefficients force
# u=-C^2/S, v=C^3/S^2, while the constant term forces w=0.
# The r^3 coefficient is then 2uv=-2 C^5/S^3 !=0.
S,C=5,2
u=-C*C/S
v=C**3/S**2
w=0
assert 2*u*v+3*C*w != 0

# a=3,b=4,d=2:
# top coefficients force u=-C^2/S, v=0, w=C^3/S^2.
# The r^4 coefficient is u^2+3Cw=4C^4/S^2 !=0.
u=-C*C/S
v=0
w=C**3/S**2
assert u*u+3*C*w != 0

print("PASS")
print("low-degree candidate ledger closed")
