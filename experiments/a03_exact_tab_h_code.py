#!/usr/bin/env python3
"""Exact finite regression for A03's constant (t,A,B,h) fibre theorem."""

from collections import Counter
from itertools import product


def phi(a,b,x):
    return 3*a*x*x + 2*b*x


def P(a,b,c,d,x):
    return a*x**3 + b*x*x + c*x + d


def check(coeffs, roots):
    a,b,c,d = coeffs
    assert a != 0

    cnt = Counter()
    for x,y,z,w in product(roots, repeat=4):
        t = P(a,b,c,d,x)-P(a,b,c,d,y)-P(a,b,c,d,z)+P(a,b,c,d,w)
        if t == 0:
            continue

        A = phi(a,b,x)+phi(a,b,w)
        B = phi(a,b,y)+phi(a,b,z)
        h = x-y-z+w

        s = x+w
        r = y+z
        u = x*w
        v = y*z

        assert 6*a*u == 3*a*s*s + 2*b*s - A
        assert 6*a*v == 3*a*r*r + 2*b*r - B

        FA = (
            -3*a*a*s**3
            -6*a*b*s*s
            +(3*a*A+6*a*c-4*b*b)*s
            +2*b*A+12*a*d
        )
        FB = (
            -3*a*a*r**3
            -6*a*b*r*r
            +(3*a*B+6*a*c-4*b*b)*r
            +2*b*B+12*a*d
        )
        assert 6*a*t == FA-FB

        cnt[(t,A,B,h)] += 1

    m = max(cnt.values(), default=0)
    assert m <= 8
    return len(cnt), m


def main():
    roots = list(range(1,8))
    for coeffs in [
        (1,0,0,0),
        (2,-3,5,7),
        (-1,4,2,-6),
    ]:
        print(coeffs, check(coeffs, roots))
    print("A03 exact (t,A,B,h) fibre regression: PASS")


if __name__ == "__main__":
    main()
