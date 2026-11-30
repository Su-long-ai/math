#!/usr/bin/env python3
"""Exact denominator, signed-defect, and non-resonance regression."""
from fractions import Fraction
from math import gcd

p, x, u, k = 3, 87, 384, 93921
cases = (
    (5, (62, 184, 485, 385), (-222, 4, -3, 3, 4, -372, 37)),
    (7, (38, 188, 329, 35), (-444, 6, 3, 1, 12, -295, 74)),
)
f = lambda z: z**3 + k*z
D, delta = f(x)-f(u), x-u
assert D == -83859138
for r, (y, c, v, d), expected in cases:
    assert len({x,u,y,c,v,d}) == 6
    assert D == f(y)+f(d)-f(v)-f(c)
    assert all(z % r**2 == 0 and z % r**3 != 0 for z in (x-y,u-c,v-d))
    assert all(z % p == 0 and z != 0 for z in (x-u,y-v,c-d))
    deriv = {(3*z*z+k)%r for z in (x,u,v)}
    assert len(deriv) == 3 and 0 not in deriv
    A, B = y+d, v+c
    C, H, h = A+B, A-B, v-d
    assert H % r and (delta-H) % r**2 == 0
    a, j = h//r**2, (delta-H)//r**2
    g = gcd(A,B)
    C0, H0 = C//g, H//g
    e = gcd(a*C0, 2*H0)
    Pi = Fraction(y*v-d*c,H)
    assert H*(Pi-v) == h*(v+c) and H*(Pi-d) == h*(y+d)
    R = (Pi-Fraction(v+d,2))/r**2
    t, b = R.numerator, R.denominator
    assert R == Fraction(a*C,2*H) and e*b == 2*abs(H0)
    assert a*C0 == t*e*(1 if H0 > 0 else -1)
    assert (H,a,j,g,e,t,b) == expected
    assert 4*D%g == 8*D%e == 2*H%b == 2*delta%gcd(b,j) == 0
    assert A*(y-d)**2 != B*(v-c)**2
print("PASS: genuine distinct-prime records, native normalized slopes and denominator codes")
