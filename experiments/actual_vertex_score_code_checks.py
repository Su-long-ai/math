#!/usr/bin/env python3
"""Exact identities and one genuinely marked unit-separated block."""
from fractions import Fraction
from math import gcd
import sympy as sp

h, k, d, z = sp.symbols("h k d z")
C = (h**3+k*h-d)*((h**3-2*k*h-d)**2+9*k*h**4)
assert sp.expand(C+d**3+3*d**2*k*h
                 - h**3*(h**6+6*k*h**4-3*d*h**3+9*k**2*h**2
                          -3*d*k*h+3*d**2+4*k**3)) == 0
assert sp.expand(4*(27*z**3*(d-z**3)-h**6+3*d*h**3-3*d**2)
                 - (24*d**2-(2*h**3-3*d)**2-27*(2*z**3-d)**2)) == 0
u,v=sp.symbols("u v")
assert sp.expand(u*(d-u)-(-v)*(d+v)-(u+v)*(d-u+v)) == 0

p,q,s=5,11,17
x,xp,y,yp=13,46,23,261
d=x**3-xp**3+yp**3-y**3
h=x-xp+yp-y
assert (d,h)==(17672275,205)
assert (x-y)%p==(yp-xp)%p==(x-xp)%q==(yp-y)%s==0
assert all(d%(p0) and h%(p0) for p0 in (q,s))
def G(t):
    return t**3*(d-t**3)
def Z(t):
    return (h**3-d)**3-27*h**3*G(t)
assert G(x)-G(-y)==(x**3+y**3)*(yp**3-xp**3)
assert Z(x)%s==Z(-y)%q==0
assert Z(x)%q and Z(-y)%s and Z(x) and Z(-y)
w=Fraction(h**3-d,3*h)
J=w**3
for t in (x,-y):
    B=J-G(t)
    assert B.denominator==w.denominator**3
    g=gcd(abs(h),abs(d))
    lam=3*abs(h)//(w.denominator*g)
    assert lam in (1,3)
    assert Z(t)==(lam*g)**3*B.numerator
def deficit(z):
    return d-z**3+(z-h)**3
assert deficit(x)==3*(yp-y)*(yp-xp)*(y+xp)
assert deficit(-y)==3*(x-xp)*(xp-yp)*(x+yp)
print(f"Exact virtual vertex tags: top {Z(x)}, bottom {Z(-y)}, with opposite real moduli {(s,q)}.")
