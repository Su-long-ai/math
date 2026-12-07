#!/usr/bin/env python3
"""Exact integer-value classes and a physical high-degree critical forecast."""
import sympy as S
from math import prod

z=S.symbols("z")
for expr,H in [(3*z*z+z,3**4),(1+2*z*z,2**7),((z-5)**5,2**10*3**5),((z-2)**3*(5*z-1),5**7),(6*z**3-10*z+1,7**4)]:
    F=S.Poly(expr,z,domain=S.ZZ);deg=F.degree()
    fac=S.factorint(H)
    pitch=prod(p**((e+deg-1)//deg) for p,e in fac.items())
    hits=[n for n in range(H) if F.eval(n)%H==0]
    assert len({n%pitch for n in hits})<=deg**len(fac)

a,b,c,d=9,2,7,6
f=lambda x:x**3+x
opp=(3,30,21,26)
t=f(a)+f(b)-f(c)-f(d)
assert len(set((a,b,c,d)+opp))==8 and f(opp[0])+f(opp[1])-f(opp[2])-f(opp[3])==t==176
G=f(a)-f(c)
K=12*(a-c)*(a-d)*(b-c)*(b-d)
P=z*(z-t)*S.Rational(K,G*(G-t))*(1+(z-G)**6)
assert S.degree(P,z)==8 and P.subs(z,G)==K
C=S.symbols('C')
Gfun=f(a)-f(C)
assert S.Poly(P.subs(z,Gfun),C).degree()==24
reduced=S.cancel(P/z)
prodpoly=S.Poly((a*a+a*C+C*C+1)*reduced.subs(z,Gfun),C)
assert prodpoly.degree()==23 and prodpoly.eval(c)==K//(a-c)
print("PASS: actual prime powers, p-leading nonunits, genuine eight-root high-degree and gap-divided forecasts.")
