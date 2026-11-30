#!/usr/bin/env python3
"""Exact rational-to-integer Pell marks in the moving-slope parabola."""
from fractions import Fraction as F
from math import isqrt
for r,s,L,t in [(5,6,17,88),(2,3,11,28),(11,20,3,45)]:
    K,u=L*L,L*t
    c=F(u*u,K)
    g,h=r*u,s*u
    pairs=((g+c-F(g*g,c),g-c+F(g*g,c)),
           (h+F(h*h,c)-c,h-F(h*h,c)+c))
    assert sum(x**3-y**3 for x,y in pairs)==2*K**3*(s**6-r**6)
    for x,y in pairs:
        assert x.denominator==y.denominator==1
        x,y=int(x),int(y)
        Z=(x-y)**2+4*(x+y)**2
        z=isqrt(Z)
        assert z*z==Z and (5*y+3*x)**2-5*z*z==-16*x*x
        # Negating one signed slot gives the other homogeneous mark.
        y=-y
        assert (x+y)**2+4*(x-y)**2==z*z
        assert (5*y-3*x)**2-5*z*z==-16*x*x
print("Exact moving-slope Pell marks and both signed norm identities verified.")
