"""Finite exact tests of the true normalized-center identities."""
from fractions import Fraction
from itertools import product
from math import gcd
from random import Random

rng = Random(917)


def f(x, k):
    return x**3+k*x


regular = exceptional = 0
for k in (-31, -4, 0, 11):
    for a,b,c,e in product((1, 3, 6, 12, 17, 23),repeat=4):
        u,v = a-b,c-e
        s,t = a+b,c+e
        if u*v == 0:
            continue
        d = f(a,k)-f(b,k)+f(c,k)-f(e,k)
        z = u*v
        n = u*s*s+v*t*t
        g = Fraction(n,z)
        j = Fraction(-(u**3+v**3+4*k*(u+v)),4*z)
        h = u+v
        assert 4*d == h*(h*h+4*k)+3*(g-h)*z
        assert 4*d == -z*(4*j-3*g)
        A,B = g.numerator,g.denominator
        E = 4*B**3*d-A**3-4*k*A*B**2
        F = A-B*h
        if E:
            assert F and E%F == 0
            regular += 1
        else:
            assert B == 1
            exceptional += 1
        assert 4*(g**3+4*k*g-4*d) == (g-h)*((2*g+h)**2+3*(u-v)**2+16*k)
        assert 3*(u*u*(-v)-u*v*v) == u**3+v**3-(u+v)**3
assert regular > 0 and exceptional > 0

for _ in range(3000):
    a,b = rng.randint(1,30),rng.randint(1,30)
    if gcd(a,b) != 1:
        continue
    t,k = rng.randint(-50,50),rng.randint(-100,100)
    x,y = rng.randint(25,100),rng.randint(25,100)
    xx,yy = x+b*t,y-a*t
    assert a*x+b*y == a*xx+b*yy
    dv = f(xx,k)-f(yy,k)-f(x,k)+f(y,k)
    assert 4*dv == t*((a**3+b**3)*t*t+4*k*(a+b)+3*(b*(2*x+b*t)**2+a*(2*y-a*t)**2))

print('verified true center quotient regular/exceptional cases:', regular, exceptional)
