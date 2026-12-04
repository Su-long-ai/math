#!/usr/bin/env python3
"""Symbolic and exact small checks for the shifted score transport note."""
from fractions import Fraction
from sympy import Poly, expand, factor, symbols

x, y, h, q, X, Z, s, t, k = symbols("x y h q X Z s t k")
f = lambda a: a**3 + k*a
assert expand(4*(f((q+h)/2)-f((q-h)/2))-h*(h*h+3*q*q+4*k)) == 0
assert expand(4*(f((h+q)/2)+f((h-q)/2))-h*(h*h+3*q*q+4*k)) == 0
# h^3 + 3 h q^2 + 4 k h = 4 s, then (X_E,Y_E)=(12s/h,36sq/h).
rhs = (12*s/h)**3 - 12*k*(12*s/h)**2 - 432*s*s
lhs = (36*s/h)**2*(4*s/h-h*h-4*k)/3
assert expand(lhs-rhs) == 0
A, B = -48*k*k, -128*k**3-432*s*s
assert expand((Z+4*k)**3-12*k*(Z+4*k)**2-(Z**3+A*Z-128*k**3)) == 0
assert factor(4*A**3+27*B**2) == 186624*s*s*(16*k**3+27*s*s)
assert expand(1728*4*A**3+4096*k**6*186624) == 0
# Nonzero branch sets for the two h double covers cannot overlap.
g = h**3+4*k*h-4*s
gp = h**3+4*k*h-4*(s+t)
assert expand(g-gp) == 4*t
assert expand(Poly(s*s*(16*k**3+27*s*s), s).as_expr().subs(s,s+t)
              -s*s*(16*k**3+27*s*s)).coeff(s,3) == 108*t

f0 = lambda z: z**3+2*z
xa, ya, xb, yb = 2, 1, 5, 4
assert len({xa,ya,xb,yb}) == 4
sa, sb = f0(xa)-f0(ya), f0(xb)-f0(yb)
assert (sa,sb) == (9,63)
ha, hb = xa-ya, xb-yb
qa, qb = xa+ya, xb+yb
assert ha == hb and 4*(sb-sa) == 3*ha*(qb-qa)*(qb+qa)
j = lambda s: Fraction(-4096*2**6, s*s*(16*2**3+27*s*s))
assert j(sa).denominator % 5 == 0 and j(sb).denominator % 5 != 0

A, B, C, D, hp = symbols("A B C D hp")
assert expand((C*h+D)*(C*hp-A)-(B*C-A*D)
              -C*((C*h+D)*hp-(A*h+B))) == 0

def divs(n):
    return [d for d in range(-abs(n),abs(n)+1) if d and n%d == 0]

root_cubes = {u**3:u for u in range(-120,121) if u}
for t in range(-21,22):
    if not t:
        continue
    expected = set()
    for s in range(-80,81):
        if not s or not s+t:
            continue
        c = Fraction(s+t,s)
        if c.numerator in root_cubes and c.denominator in root_cubes:
            expected.add((s,s+t))
    actual = set()
    for d in divs(t):
        for w in divs(t//d):
            # For w=u-v, u^3-v^3=w(3v^2+3wv+w^2).
            for v in range(1,42):
                u = v+w
                if u and d*(3*v*v+3*w*v+w*w)*w == t and abs(d*v**3) <= 80:
                    actual.add((d*v**3,d*u**3))
    assert actual == expected, (t,actual,expected)

num_native = 0
for p in (5,7,13,19,31):
    roots = [z for z in range(p) if z**3 % p == 1]
    for k in (0,2):
        fp = lambda z: (z**3+k*z) % p
        for x in range(p):
            for y in range(p):
                assert pow(x,p,p) == x and pow(y,p,p) == y
                for a in (roots if k == 0 else [1]):
                    for b in (roots if k == 0 else [1]):
                        assert (fp(a*x),fp(b*y)) == (fp(x),fp(y))
                        assert (fp(-a*y),fp(-b*x)) == ((-fp(y))%p,(-fp(x))%p)
                        num_native += 1
print("exact shifted-score receiver regression PASS: 42 pure shifts,",
      num_native,"native score comparisons, and one 4-private zero-trace pair")
