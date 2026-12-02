#!/usr/bin/env python3
"""Check exact integral modulus propagation, including shared prime powers."""
from itertools import product


def cube_shift(x, y):
    return x**3-y**3-x


def check():
    witnessed = [0, 0, 0, 0]
    mods = [m for m in range(2, 74)] + [7**3, 7**5, 7**2*17**2, 2**4*3**3*7]
    for m in mods:
        possible = [x for x in range(m) if (x*x-2) % m == 0]
        for x in possible:
            for y in range(m):
                if (x**3-y**3) % m == 0:
                    assert (y**6-8) % m == 0
                    witnessed[0] += 1
                if cube_shift(x, y) % m == 0:
                    assert (y**6-2) % m == 0
                    z = (y-1) % m
                    assert ((z+1)**6-2) % m == 0
                    witnessed[1] += 1
                if (x*y-3) % m == 0:
                    assert (9-2*y*y) % m == 0
                    witnessed[2] += 1
    for x,y in product(range(1, 35), repeat=2):
        for m in range(2, 100):
            if x % m == 0 and (x**3-y**3) % m == 0:
                assert y**3 % m == 0
                witnessed[3] += 1
    assert all(witnessed)
    # A repeated factor, bad reduction, and true full modulus, with
    # both endpoint values and the original difference nonzero.
    x, y, m = 14, 21, 7**3
    assert x**3 % m == 0 and (x**3-y**3) % m == 0 and y**3 % m == 0
    # Why a nonzero eliminant is necessary: F(X,Y)=G(X) says
    # nothing about Y, at arbitrarily many distinct residues.
    g = 7**3
    assert all((7*g) % g == 0 for y in range(g))
    print("PASS: exact composite propagation cases", witnessed)


if __name__ == "__main__":
    check()
