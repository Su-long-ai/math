"""Exact moving-constant quadric geometry for an actual quadratic Stein base."""
from fractions import Fraction
import sympy as sp

k0,A,G,d,t=sp.symbols("k0 A G d t", nonzero=True)
target=(A*k0+G)/sp.sqrt(k0)
assert sp.simplify(sp.diff(target,k0)-(A*k0-G)/(2*k0**sp.Rational(3,2)))==0
assert sp.simplify(sp.diff(target,k0,2).subs(k0,G/A))!=0
# Leading actual normalized critical value, on k=G/A.
assert sp.simplify((4*d/3)*(target**2).subs(k0,G/A)-16*d*A*G/3)==0

r,a,b,C,K0,K1,K2=sp.symbols("r a b C K0 K1 K2", nonzero=True)
u,v=sp.symbols("u v")
# The derivative-adjusted tangent S(r) square at an ordinary corner:
# the moving constant contributes a nonzero -t r^2 coefficient at u^2.
D=r*r + (r-1)*u + (K0+K1*r+K2*r*r-t*r*r)*u*u
assert sp.Poly(sp.expand(D.subs(r,1+a*u)),u).coeff_monomial(u*u).coeff(t)==-1

# Nonpure parity degree ledger; all common local deltas upper bounded separately.
caps={(2,3):0,(2,5):5,(3,4):6,(3,5):3,(4,5):10,(5,6):12}
from math import gcd
assert set(caps)=={(a,b) for a in range(2,7) for b in range(a+1,7) if gcd(a,b)==1}
assert all(1+a*b-loss>3 for (a,b),loss in caps.items())
assert all((a*a-a*b+b*b)%3!=2 for a in range(3) for b in range(3))
print("PASS finite branch square-root slopes, corner jets, and true genus ledger",caps)
