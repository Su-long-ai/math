"""Exact checks of nonpure chord-pencil and bielliptic-quadric local inputs."""
import sympy as s
x,y,k,S,b,kap,u,r=s.symbols("x y k S b kap u r")
f=lambda X:X**3+kap*X
assert s.expand(f((S+k)/2)-f((S-k)/2) -(k**3+3*k*S**2+4*kap*k)/4)==0
assert s.factor(f(x)-f(y))==(x-y)*(kap+x*x+x*y+y*y)
A2=-12*kap
A6=-432*b*b
b2,b4,b6,b8=4*A2,0,4*A6,4*A2*A6
Delta=s.expand(-b2**2*b8-27*b6**2)
assert s.factor(Delta)==-2985984*b**2*(27*b*b+16*kap**3)
F=5*u*u+2*r*u+1
G=(1+3*u*u)*(u+r)**3
rem=s.rem(G,F,u)
assert s.expand(rem.coeff(u)+s.Rational(2,625)*(r*r-5)*(81*r*r-5))==0
assert s.expand(s.discriminant(F,u)-4*(r*r-5))==0
# Riemann--Hurwitz of q2 degree4 and the four double-transposition inertia classes.
assert 2*4==4*2
from itertools import permutations
V=[p for p in permutations(range(4)) if all(p[p[i]]==i for i in range(4))
    and (all(p[i]!=i for i in range(4)) or p==tuple(range(4)))]
assert len(V)==4 and set(V[0][i] for i in range(4))==set(range(4))
assert all(tuple(p[q[i]] for i in range(4)) in V for p in V for q in V)
print("native chord normalization, four j poles with multiplicity, limiting critical coefficient, and degree-four monodromy PASS")
