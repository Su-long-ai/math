#!/usr/bin/env python3
"""A genuine square-root pair-gcd shift with resonant top coefficients."""
from math import gcd
import sympy as sp

p, q = (117, 210, 94), (13, 175, 185)
L = sum(a**3 for a in p)
assert sum(a**3 for a in q)==L and len(set(p+q))==6
assert not sp.integer_nthroot(L,3)[1]
u = tuple(b-a for a,b in zip(p,q))
assert u==(-104,-35,91) and gcd(*u)==1
g1,g2 = gcd(u[1],u[2]),gcd(u[0],u[2])
assert (g1,g2)==(7,13)
assert ((u[1]//g1)**3+(u[2]//g1)**3)%7==0
assert ((u[0]//g2)**3+(u[2]//g2)**3)%13==0
X,Y,z = sp.symbols("X Y z")
a,b,z = p[0]%g1+g1*X,p[1]%g2+g2*Y,z
v = (a,b,z)
F=sum(w**3 for w in v)-L
Q=sum((w+ui)**3-w**3 for w,ui in zip(v,u))
E=sp.Poly(sp.resultant(F,Q,z),X,Y,domain=sp.ZZ)
content,prim=E.primitive()
assert content%(g1*g2)**3==0
assert gcd(content//(g1*g2)**3,g1*g2)==1
assert abs(prim.coeff_monomial(X**3*Y**3))>=abs(u[2])**3

# The positive fixture is not a rational-cover artifact. Check that the exact
# (3,2)-curve is smooth (hence geometrically integral, genus 4).
assert all(u[i]+u[j]!=0 for i in range(3) for j in range(i+1,3))
C=sum(ui**3 for ui in u)
assert C!=0
t=sp.symbols("t")
for A in [C]+[ui**3 for ui in u]:
    B=C-A
    eq1=3*A*t**4+C*t**2+3*B
    eq2=A*(t**6+3*t**4)+B*(1+3*t**2)-8*L*t**3
    root_factor=sp.Poly(sp.gcd(eq1,eq2),t,domain=sp.QQ)
    # t=0 is disallowed by the nonzero product of the two critical ratios.
    assert root_factor.monic().as_expr() == t**root_factor.degree()
print("genuine two-sided resonance checked; resultant content",content)
