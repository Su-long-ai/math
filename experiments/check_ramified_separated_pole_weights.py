#!/usr/bin/env python3
"""Check all weighted regimes for ramified separated pole crossings."""
from fractions import Fraction
from itertools import product
from sympy import Poly, expand, symbols

counts=[0,0,0]
for a,b,m,n,l in product(range(1,8),repeat=5):
    q=max(Fraction(m,a),Fraction(n,b))
    if l<q:
        wu,wv=n,m
        assert m*wu==n*wv>l*min(a*wu,b*wv)
        counts[0]+=1
    elif l>q:
        wu,wv=1,Fraction(m,b*l)
        assert b*wv<a*wu and m*wu==l*b*wv>n*wv
        counts[1]+=1
    else:
        wu,wv=b,a
        assert a*wu==b*wv and max(m*wu,n*wv)==l*a*b
        assert m*wu==l*a*b or n*wv==l*a*b
        counts[2]+=1
assert all(counts)
u,v=symbols("u v")
for l in range(1,8):
    # At a tied nonmonomial third pole, the two-term numerator has
    # many non-coordinate simple roots, even if V itself is one.
    P=Poly(expand((u+v)**(3*l)-u**(3*l)),u,v)
    assert P.total_degree()==3*l
    assert P.gcd(P.diff(u)).gcd(P.diff(v)).degree()==0
    assert P.eval(v,0)==0 and P.eval(u,0)!=0
print(f"PASS: {counts} ramified weight cases and two-pole off-axis factors")
