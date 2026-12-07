#!/usr/bin/env python3
import sympy as s
from itertools import product
u,v,w,R,h,k,C=s.symbols('u v w R h k C')
B= s.expand(u**3+v**3+1+(R-1)**3+k*w*w*(u+v+R)-C*w**3)
assert B.diff(R).subs({u:0,v:0,w:0,R:0})==3
assert s.expand(B.subs({u:0,w:0}))==v**3+3*R-3*R**2+R**3
for max_degree in [2,3]:
    mons=[(i,j,a,b) for i,j,a,b in product(range(max_degree+1),repeat=4)
          if i+j+a+b<=max_degree]
    if max_degree==3:
        assert sorted(j+3*b for i,j,a,b in mons if i==a==0 and (j,b)!=(0,1))==[0,1,2,3,4,5,6,7,9]
for d in range(1,30):
    for b in range(1,d):
        if d<=3*b:continue
        assert 3*b<d and 4*b<d+b
        assert 6*b<3*b+d<2*d
        if d+b==6*b:assert d%5==0 and d!=6
x,y,z,t,alpha,beta,gamma=s.symbols('x y z t alpha beta gamma')
F=x**3+y**3+z**3+t**3
A=(x+y+z)**3+gamma*x*y*z
for head,pair in [(x,y+z),(y,x+z),(z,x+y)]:
    assert s.expand(A.subs(head,0)-pair**3)==0
B=(z+t)**3-3*x*y*(x+y)+gamma*x*y*z
assert s.expand(B.subs(x,0)-(z+t)**3)==0
assert s.expand(B.subs(y,0)-(z+t)**3)==0
assert s.expand(B.subs(z,0)+(x+y)**3-F.subs(z,0))==0
Alo,Us,V=s.symbols('Alo Us V')
f=lambda x:x**3+k*x
assert s.expand(4*(f(Alo)+f((Us+V)/2)+f((Us-V)/2))-
                (4*f(Alo)+Us**3+3*Us*V**2+4*k*Us))==0
assert s.Poly(4*x**3+Us**3,x,Us).is_irreducible
print("flex local equation and 2/3-degree weights, two compatible triple-head boundary forms, literal cubic sum and irreducible constant-U leading form passed")
