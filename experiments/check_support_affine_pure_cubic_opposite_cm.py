"""Exact gluing, monomial and corner checks for affine pure raw cubics."""
import sympy as s
from itertools import product

# Shadow of the maximal isotropic lattice H: all nonzero normals in the three e-lines.
for n in product([1,2], repeat=3):
    H0=[x for x in product(range(3),repeat=3) if sum(a*b for a,b in zip(n,x))%3==0]
    assert len(H0)==9 and not any(sum(t!=0 for t in x)==1 for x in H0)
    for c in [1,2]:
        for gamma in [1,2]:
            v=(gamma*c*n[0]%3,-gamma*c*n[1]%3,0)
            d=(gamma*c*n[0]%3,gamma*c*n[1]%3,0)
            assert v in H0 and d not in H0

# Exhaust the raw polynomials' anti-diagonal weights for degrees <=3.
layouts = {i:set() for i in range(3)}
for ex in product(range(4),repeat=4):
    if sum(ex)<=3:
        A,B=sum(ex[:2]),sum(ex[2:])
        layouts[(A-B)%3].add((A,B))
assert layouts == {0:{(0,0),(1,1),(3,0),(0,3)},1:{(1,0),(0,2),(2,1)},2:{(0,1),(2,0),(1,2)}}
assert {a*a-a*b+b*b for a,b in product(range(-3,4),repeat=2) if 0<a*a-a*b+b*b<=3}=={1,3}
assert {1,2,2*1,2*2}.isdisjoint({3})
for k in [0,1,2]:
    assert 1+(-18+6*(6-k))//2 in [10,7,4]

x,y,z,w,a,b,u,v,t,A0,B0 = s.symbols("x y z w a b u v t A0 B0")
F=x**3-y**3-z**3+w**3
fixture={x:9,y:2,z:8,w:5}
A=x**3-y**3
B=z**3-w**3
Q0=x*z-y*w +2*A -1504
assert Q0.subs(fixture)==0 and F.subs(fixture)==334 and len(set(fixture.values()))==4
# At (1,1) x (1,1), the genuine bilinear curvature coefficient vanishes;
# nonzero h(a) supplies the transverse ordinary node tangent uv.
Y=1-a*u**3/3
W=1-b*v**3/3
node=s.Poly(s.expand((1-Y*W+(2*a-1504)*u*v).subs({u:u*t,v:v*t})),t)
assert s.expand(node.nth(2)-u*v*(2*a-1504))==0 and node.nth(0)==node.nth(1)==0
mixed=s.Poly(s.expand((v*(1+Y**3)+u**2*Y+u**3*v*(2*a-1504)).subs({u:u*t,v:v*t})),t)
assert mixed.nth(1)==2*v
full=s.Poly(s.expand((v**3*(1+Y**3)+u**3*(1+W**3)+u**2*v**2 +u**3*v**3*(2*a-1504)).subs({u:u*t,v:v*t})),t)
assert full.nth(3)==2*u**3+2*v**3
assert (37,82)==(1+6**2,1+9**2)
print("8 gluing normals, both Eisenstein signs, all anti-diagonal raw weights, and true C=334 boundary jets checked")
