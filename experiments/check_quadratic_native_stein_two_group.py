#!/usr/bin/env python3
"""Native quadratic Stein branch arithmetic, including the genus-one map."""
import sympy as S
from sympy.polys.numberfields import galois_group

a,A,Y,X,z=S.symbols("a A Y X z")
x,y,u,v=9,1,6,5
a0,b0=x**3-y**3,u**3-v**3
C=a0-b0
assert (a0,b0,C)==(728,91,637)
base=a-a0
D6=(base**2-2)*(base**2-3)*(base**2+6)
D4=2*(base+1)*(base+2)*(base+4)*(base+9)
D3=(base+1)*(base+4)*(base+9)
for D,zh in ((D6,6),(D4,12),(D3,6)):
    assert S.discriminant(D,a)!=0
    assert D.subs(a,a0)==zh*zh
    # k=x*z/(9 zh), native geometric connectedness checked by its simple
    # lower square-root pole at generic x=0.
    kk=X*z/(9*zh)
    low=S.cancel((4*(a-C)-kk**3)/(3*kk))
    assert S.cancel(S.cancel(X*low).subs(X,0)-12*zh*(a-C)/z)==0
    assert kk.subs({X:x,z:zh})==u-v
    assert low.subs({X:x,z:zh,a:a0})==(u+v)**2

# Quartic map through a varying square root of leading coefficient.
p=S.Poly(D4,a)
s0=S.sqrt(p.LC())
b=p.nth(3)/(2*s0)
c0=(p.nth(2)-b*b)/(2*s0)
eta=s0*a*a+b*a+c0
M=S.Poly(S.expand(D4-eta**2),a)
assert M.degree()<=1
U=z+eta
V=a*U
ec=2*s0*V**2+2*b*U*V+M.nth(1)*V-U**3+2*c0*U**2+M.nth(0)*U
assert S.factor(S.expand(ec+U*(z*z-D4)))==0
assert U.subs({a:a0,z:12})!=0 and S.cancel(V/U).subs({a:a0,z:12})==a0

# A power-of-two factor degree by itself is NOT the splitting-group assumption.
G,_=galois_group(a**4-a-1,a)
assert G.order()==24
print("PASS: 3 genuine four-root Stein models, collective quartic map, and irreducible quartic S4 exclusion")
