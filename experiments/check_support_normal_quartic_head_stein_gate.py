"""Exact exponent and form identities for the normal raw quartic gate."""
from fractions import Fraction as F
import sympy as sp
for m in (0,1):
    s=4-m
    for k in range(1,s+1):
        if s%k:continue
        E=min(F(1),F(2,k))+F(2*k,3*s)-1
        if E>F(2,9):
            assert (m,k) in ((0,2),(1,3))
for e in range(1,25):
    for r in range(5,12):
        for s in range(5,12):
            if (e*r)%2 or (e*s)%2: continue
            assert e*(F(r,2)+F(s,2)-2)-1 > 2*e
    if e>1:
        assert e*(F(6,2)+2-2)-1 > 2*e

x,y,z,a,b=sp.symbols("x y z a b", nonzero=True)
assert sp.discriminant(x**4-a,y) in (0,1)  # no y in the binary specialization
assert sp.discriminant(x**4-a,x)==-256*a**3
assert sp.resultant(x**4-a,x**3-b,x)==b**4-a**3
# Two independent linear squares cannot differ by a square of a linear form.
q=a*x*x-b*y*y
assert sp.det(sp.hessian(q,(x,y)))==-4*a*b
# Actual odd head chart: even square factor cannot cancel the unit W derivative.
W,U,V,t=sp.symbols("W U V t")
T=U+W*(V+t)
P=V**3+W*V*V
assert sp.diff(T*T-W*P,W).subs({W:0,U:0})==-V**3
print("PASS exact raw quartic coefficient/vanishing and critical-height ledger")
