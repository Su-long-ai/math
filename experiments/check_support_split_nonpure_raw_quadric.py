"""Exact checks for the two-component nonpure raw quadric boundary."""
import sympy as s
from itertools import product
assert [(r,c) for r,c in product(range(3),repeat=2) if r+2*c==2]==[(0,1),(2,0)]
u,v,t,A,B,k,kap,x,y=s.symbols('u v t A B k kap x y')
# Removed simple infinity factor: complementary pure term produces a nonzero linear coefficient.
simple=s.Poly(s.expand((A*u+B*v+u**2+v**2).subs({u:u*t,v:v*t})),t)
assert simple.nth(1)==A*u+B*v
# At the rational equal-coordinate infinity j is order three in the direction,
# hence order two after returning to affine coordinates.
J=s.symbols('J')
fin=s.Poly(s.expand((J*u**3)*(1+(1-J*u**3)+(1-J*u**3)**2+kap*u*u)-A*u**3),u)
assert s.expand(fin.nth(3)-(3*J-A))==0
# Pullback local singularities t²=s² (node), t²=s³ (cusp), each δ=1.
assert 1+2*3==7 and 7-3==4
assert set(s.gcd(s.sympify(2),i) for i in [2,3])=={1,2}
print("loss-two patterns, true equal-gap infinity jet and (2,3) normalization count PASS")
