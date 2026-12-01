#!/usr/bin/env python3
"""Finite checks for the modular (A,B,h) fibre bound."""

from collections import Counter
from itertools import product


def inv(x,p):
    return pow(x % p, -1, p)


def check_prime(coeffs, p):
    a,b,c,d = coeffs
    assert p % 2 and (6*a) % p

    cnt = Counter()
    for x,y,z,w in product(range(p), repeat=4):
        t = (
            a*(x**3-y**3-z**3+w**3)
            + b*(x*x-y*y-z*z+w*w)
            + c*(x-y-z+w)
        ) % p
        if t != 0:
            continue

        h = (x-y-z+w) % p
        if h == 0:
            continue

        A = (3*a*(x*x+w*w)+2*b*(x+w)) % p
        B = (3*a*(y*y+z*z)+2*b*(y+z)) % p
        cnt[(A,B,h)] += 1

    m = max(cnt.values(), default=0)
    assert m <= 8
    return len(cnt), m


def main():
    tests = [
        ((1,0,0,0), 7),
        ((2,-3,5,7), 11),
        ((-1,4,2,-6), 13),
    ]
    for coeffs,p in tests:
        print(coeffs,p,check_prime(coeffs,p))
    print("A03 modular (A,B,h) fibre regression: PASS")


if __name__ == "__main__":
    main()
