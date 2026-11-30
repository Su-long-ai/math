"""Finite rational checks of the pole-order and mixed-denominator algebra."""
from fractions import Fraction
from itertools import product
from math import gcd
from random import Random

rng = Random(69)


def valuation(q, p):
    a,b = abs(q.numerator),q.denominator
    assert a
    v = 0
    while a % p == 0:
        a //= p
        v += 1
    while b % p == 0:
        b //= p
        v -= 1
    return v


def pole_test():
    good = 0
    for p,m in product((3,5,7,11,13),(2,3,4,5)):
        for _ in range(35):
            a,b,c = rng.randint(1,20),rng.randint(-20,20),rng.randint(-20,20)
            s = rng.choice((1,2,3,5,7,11,13,17))
            y = Fraction(s,p**rng.randint(1,6))
            q = a*y**m+b*y+c
            alpha = rng.randint(1,20)
            beta = rng.randint(-20,20)
            x = (q-beta)/alpha
            if a*alpha % p and x and y and valuation(x,p) < 0:
                assert valuation(x,p) == valuation(q,p) == m*valuation(y,p)
                good += 1
    assert good > 200


def gcd_lifts():
    for _ in range(2500):
        u,v = rng.randint(1,150),rng.randint(1,150)
        s,t = rng.randint(-350,350),rng.randint(-350,350)
        d = rng.choice(list(range(-15,0))+list(range(1,16)))
        n0 = u*s*s+v*t*t
        z = u*v
        g = gcd(z,n0)
        expected = (abs(d)//gcd(abs(d),n0//g))*(z//g)
        assert Fraction(n0,d*z).denominator == expected
        assert g <= gcd(u,v)**2*gcd(u,t)**2*gcd(v,s)**2


def slopes():
    for a,b,m in ((5,3,2),(7,4,5),(7,5,3),(9,5,3)):
        if gcd(a-b,m) != 1 or gcd(b,m) != 1:
            continue
        e = ((a,0),(b,m),(0,2*m))
        for x1,y1 in e:
            for x2,y2 in e:
                if y1 == y2:
                    continue
                t = Fraction(x1-x2,y1-y2)
                values = [x-t*y for x,y in e]
                if values.count(max(values)) > 1:
                    assert t.denominator == m


if __name__ == "__main__":
    pole_test()
    gcd_lifts()
    slopes()
    print("verified mixed denominator, exact pole valuations and supporting slopes")
