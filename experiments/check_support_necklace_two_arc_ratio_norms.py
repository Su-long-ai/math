#!/usr/bin/env python3
from fractions import Fraction
from itertools import combinations
from math import gcd
import sympy as sy

# A genuine all-12-private pure cube rectangle, both longitudinal arcs
# have zero norm at ratio 4/9; the transverse norm is nonzero.
A=(1,11,21,3,22,14,70,62,53,35,24,48)
X0,X1,Y0,Y1=1,11,24,48
t=-4589
pairs=[(21,3),(22,14),(70,62),(53,35)]
anchors=[(X0,Y0),(X1,Y0),(X1,Y1),(X0,Y1)]
marks=[u**3-v**3 for (u,v) in pairs]
assert marks == [9234,7904,104672,106002]
assert all(x**3 + d - y**3 == t for (x,y),d in zip(anchors,marks))
sigma=X1**3-X0**3
g=Y1**3-Y0**3
assert marks[0]-marks[1]==marks[3]-marks[2]==sigma
assert marks[3]-marks[0]==g
W=[{u for u in A for v in A if abs(u**3-v**3)==d} for d in marks]
assert all(W0.isdisjoint(W1) for W0,W1 in combinations(W,2))
assert not set.union(*W).intersection({X0,X1,Y0,Y1})
assert len(set.union(*W))==8
def gap_sum(pair):
    u,v=pair
    return u-v,u+v
x,s=gap_sum(pairs[0]); y,ss=gap_sum(pairs[1])
xp,sp=gap_sum(pairs[3]); yp,ssp=gap_sum(pairs[2])
assert Fraction(y,x)==Fraction(yp,xp)==Fraction(4,9)
assert x*s*s==y*ss*ss and xp*sp*sp==yp*ssp*ssp
assert x**3-y**3==xp**3-yp**3==4*sigma
assert (4*g-(xp**3-x**3))==3*(xp*sp**2-x*s**2)!=0
assert 4*g % gcd(x,xp)==0

# Commensurate-line reduction with an arbitrary depressed coefficient.
r,R,s0,s1,k,a,b,T=sy.symbols("r R s0 s1 k a b T")
left= (1-a**3)*r**3 + 4*k*(1-a)*r-4*T
right=(1-b**3)*R**3 + 4*k*(1-b)*R-4*T
c,d=sy.symbols("c d")
translated=sy.Poly(right.subs(R,c*r+d),r)
assert sy.factor(translated.coeff_monomial(r**2))== -3*c**2*d*(b-1)*(b*b+b+1)
assert sy.Poly(left,r).coeff_monomial(r**2)==0
assert sy.expand((r**3-R**3+4*k*(r-R)).subs({r:x,R:y,k:0}))==4*sigma
print('12-private true double-zero rectangle and symbolic line coefficient passed')
