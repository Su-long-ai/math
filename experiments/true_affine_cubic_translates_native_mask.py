"""Actual varying-slope four-affine cubic translation and native-mask obstruction."""
from fractions import Fraction
from itertools import combinations
from math import lcm
import sympy as s

T=s.symbols("T")
a,b,c,d=243,1600,484,1587
w,w2=360,506
assert a*b==3*w*w and c*d==3*w2*w2
assert a**3+b**3==c**3+d**3==4110348907
B=lcm(w,w2)
A0=(B*b*b//w,-B*a*a//w)
B0=(B*d*d//w2,-B*c*c//w2)
pairs=[(a*T+A0[0], b*T+A0[1]), (c*T+B0[0],d*T+B0[1]),
       (c*T-B0[0],d*T-B0[1]), (a*T-A0[0], b*T-A0[1])]
scores=[s.expand(x**3+y**3) for x,y in pairs]
h=s.expand(scores[0]-scores[1])
U=s.expand(scores[2]-scores[0])
assert h==178595879927932803391100227
assert U==-364787217941681227936652227
assert s.expand(scores[2]-scores[3])==h and s.expand(scores[3]-scores[1])==U
assert len(set(scores))==4 and len(set(z for pair in pairs for z in pair))==8
roots=[int(z.subs(T,10**7)) for pair in pairs for z in pair]
assert min(roots)>0 and len(set(roots))==8

# These are actual transverse arithmetic divisors, but the physical
# signed score masks at them fail by individual cubic function collision.
p,q=433,241
assert U%p==0 and h%p!=0 and h%q==0 and U%q!=0
for prime,joins in ((p,((0,2),(1,3))),(q,((0,1),(2,3)))):
    norm=lambda expr:tuple(map(int,s.Poly(expr,T,modulus=prime).all_coeffs()))
    for i,j in joins:
        assert sorted(norm(z**3) for z in pairs[i])==sorted(norm(z**3) for z in pairs[j])
    assert len({pow(z,3,prime) for z in roots}) < 8
print("true varying-slope affine cubic score rectangle, but both native injective score masks fail")
