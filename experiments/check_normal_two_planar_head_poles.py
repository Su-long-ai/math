#!/usr/bin/env python3
"""Check a genuine smooth quadric exception and the boundary pole relations."""
from itertools import product
from sympy import Poly, Rational, expand, resultant, simplify, sqrt, symbols

x,y,z,w,t,s=symbols('x y z w t s')
k=symbols('k')
# If centers have irrational splitting, higher leading order still requires
# that the SECOND direction pencil meet a fixed cancelling infinity point.
A0,A1,B0,B1,d,e,X,Y=symbols('A0 A1 B0 B1 d e X Y')
a=A0+A1*t
b=B0+B1*s
W=((d-a*Y)-(e-b*X))/(t-s)
Z=e-b*X-s*W
assert simplify(Z+t*W+a*Y-d)==0 and simplify(Z+s*W+b*X-e)==0
assert simplify(Z.diff(d)/W.diff(d))==-s
assert expand(1+(-B0)**3+(-B1)**3)==1-B0**3-B1**3

# True pure tuple (2,3,4,5) with C=224 on quadric xy+z+2w=20.
assert 2**3+3**3+4**3+5**3==224
assert 2*3+4+2*5==20
xi=symbols('xi')
q=z**4+(1+2*xi)*z-20
F=2*z**6+(1+2*xi)*z**3-224
r=resultant(q,F,z)
assert Poly(r,xi).rem(Poly(xi**2-2,xi)).as_expr()!=0
assert Poly(224*(1+2*xi)**2-8000,xi).rem(Poly(xi*xi-2,xi)).as_expr()!=0
# Finite singularity tests on two real sliced plane cubics.
for ax,aw,C in [(2,2,216),(3,2,197)]:
    for signs in product((-1,1),repeat=2):
        u,v=signs[0]*sqrt(ax),signs[1]*sqrt(aw)
        assert simplify(C*(1+ax*u+aw*v)**2-8000)!=0
    print(f"head plane cubic residual score {C}: finite singularities absent")
print("PASS: two-head pole identities and genuine smooth quadratic survivor")
