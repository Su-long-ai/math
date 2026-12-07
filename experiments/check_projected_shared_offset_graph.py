#!/usr/bin/env python3
"""True tangent mates and symbolic constant-offset invariants."""
from fractions import Fraction
from sympy import symbols, Poly, factor, expand, simplify

def cross(A,B):
    return tuple(A[i]*B[j]-A[j]*B[i] for i,j in ((1,2),(2,0),(0,1)))

fixtures=[
 (0,(-22,-20,16),(-6,-24,-8),(-8,-2,-5)),
 (1,(-23,-3,17),(-2,15,-22),(-8,5,-2)),
 (-3,(-23,-22,4),(-24,-21,7),(-8,-5,-1)),
 (7,(-24,-11,8),(-21,-17,-7),(-8,1,-2)),
]
for k,P,Q,v in fixtures:
    assert len(set(map(abs,P+Q)))==6
    assert len(set(v))==3 and all(v)
    f=lambda t:t**3+k*t
    assert sum(map(f,P))==sum(map(f,Q))
    assert sum(a*x for a,x in zip(v,P))==sum(a*x for a,x in zip(v,Q))
    d=cross(v,tuple(3*x*x+k for x in P))
    delta=Fraction(-3*sum(x*t*t for x,t in zip(P,d)),sum(t**3 for t in d))
    assert tuple(x+delta*t for x,t in zip(P,d))==Q

a,b,s,t,k,E,h,D=symbols('a b s t k E h D')
f=lambda u:u**3+k*u
g=lambda S,u:f(u)+f((S-a*u)/b)
A,B,C,C0=Poly(g(s,t),t).all_coeffs()
depressed=simplify(C-B**2/(3*A))
r=a/b
assert simplify(depressed-(k*(1-r)-3*r*s**2/(b*b*(1-r**3))))==0
assert simplify(depressed.subs(s,s+E)-depressed+3*r*E*(2*s+E)/(b*b*(1-r**3)))==0
P=Poly(g(s+E,t+h)-g(s,t)-D,t)
assert simplify(P.nth(2).subs(E,0)-3*A*h)==0
assert simplify(P.as_expr().subs({E:0,h:0})+D)==0
print("PASS: four actual six-private-root tangent mates and exact shared-offset cubic coefficients")
