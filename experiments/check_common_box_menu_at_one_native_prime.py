#!/usr/bin/env python3
"""Common-level ambiguity with two fixed upper chords at one honest prime."""
from itertools import combinations
from sympy import Poly, symbols, gcd, primerange

v=symbols("v")
s1,s2=(v-1)**2,(v+1)**2
y1,y2=v**2+4*v-1,v**2-4*v-1
d0=3*v**6+75*v**4-15*v**2+1
assert all(Poly(y**3+2*s**3-d0,v).is_zero for y,s in [(y1,s1),(y2,s2)])
known=[49*s1,47*s1,24*s1,y1,y2,s1,s2]
gates=known+[a**3+sgn*b**3 for a,b in combinations(known[:5],2) for sgn in [-1,1]]
assert len(gates)==27
assert all(gcd(Poly(d0,v),Poly(g,v)).degree()==0 for g in gates)
p=next(p for p in primerange(5000,8000) if any((3*r**6+75*r**4-15*r**2+1)%p==0 for r in range(p)))
v0=next(10*p+r for r in range(p) if (3*r**6+75*r**4-15*r**2+1)%p==0)
scale1,scale2=(v0-1)**2,(v0+1)**2
a1,b1,c1,Y1,Y2=[int(g.subs(v,v0)) for g in known[:5]]
G1,G2=a1**3-b1**3,c1**3-Y1**3
delta=G1-G2
assert delta!=0 and delta%p==0
assert delta==Y1**3+2*scale1**3==Y2**3+2*scale2**3
first=[a1,b1,c1,Y1,Y2]
used={sgn*x**3%p for x in first for sgn in [-1,1]}
assert len(used)==10 and 0 not in used
cases=[]
for u in range(10*p,11*p):
    a,b,c=(6*u**3+1)*scale2,(6*u**3-1)*scale2,(6*u*u)*scale2
    E=(a1,b1,a,b)
    F=(c1,Y1,c,Y2)
    assert len(set(E+F))==8 and min(E+F)>0
    new={sgn*x**3%p for x in (a,b,c) for sgn in [-1,1]}
    if 0 in new or len(new)!=6 or new&used:
        continue
    C=G1-a**3+b**3
    if C%p==0 or any(g%p==0 for g in [G1,G2,a**3-b**3,c**3-Y2**3]):
        continue
    assert C==G2-c**3+Y2**3 and C!=0
    j,r,k,s=a1-b1,a-b,c1-Y1,c-Y2
    I=C*(j-r)*k*s*(k-s)*(j*k-r*s)
    Cp=a1**3-a**3-c1**3+c**3
    d1=a1-c1-a+c
    d2=b1-Y1-b+Y2
    N=(a1-c1)*(b1-Y1)-(a-c)*(b-Y2)
    if (I*Cp*d1*d2*N)%p==0:
        continue
    used|=new
    cases.append((u,C,Cp*N*pow(d1*d2,-1,p)%p,I%p))
    if len(cases)>=24:
        break
assert len(cases)==24 and len(set(c[1] for c in cases))==24
assert len(used)==2*(5+3*24)
print("fixed_gcds",len(gates),"prime",p,"native_tag",G1%p,"true_levels",len(cases),
      "raw_atoms",5+3*len(cases),"first",cases[0])
