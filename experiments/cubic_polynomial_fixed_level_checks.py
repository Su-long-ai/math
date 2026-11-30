#!/usr/bin/env python3
"""Polynomial and projective finite-field checks for the nonlinear fixed-d fibre."""
from itertools import product
from sympy import Symbol, expand, Rational


def coords(t):
    return (
        4*(1323*t**3+147*t**2-688*t+3968),
        1323*t**3-9408*t**2+6592*t+8128,
        4*(1323*t**3-147*t**2-688*t-3968),
        1323*t**3+9408*t**2+6592*t-8128,
    )


def signed(xs):
    a, b, c, d = xs
    return a+b-c-d


def check_symbolic():
    t = Symbol("t")
    a = (t+4, 2*t-1, t-4, 2*t+1)
    u = (t+Rational(1, 9), t/4-Rational(16, 9),
         t-Rational(1, 9), t/4+Rational(16, 9))
    assert expand(signed(x**3 for x in a)) == 126
    assert expand(signed(x*x*w for x, w in zip(a, u))) == 0
    C = expand(signed(w**3 for w in u))
    Q = expand(signed(x*w*w for x, w in zip(a, u)))
    assert C == -Rational(910, 81) and Q == 343*t*t/72-Rational(56, 9)
    assert all(expand(x-4160*(a0-3*Q*u0/C)) == 0
               for x, a0, u0 in zip(coords(t), a, u))
    assert expand(signed(x**3 for x in coords(t))) == 126*4160**3
    assert expand(signed(coords(t))) == -120*(147*t*t-400)


def check_no_lines():
    p = 11
    x = tuple(a%p for a in coords(1))
    assert x == (3, 2, 6, 10)
    conic_values = []
    checked = 0
    for i in range(4):
        for tail in product(range(p), repeat=3-i):
            w = (0,)*i+(1,)+tail
            checked += 1
            if signed(t**3 for t in w)%p:
                continue
            if signed(a*a*b for a, b in zip(x, w))%p:
                continue
            conic_values.append(signed(a*b*b for a, b in zip(x, w))%p)
    assert checked == 1464
    assert conic_values == [7, 6, 2, 1, 4, 2, 3, 7, 9, 1, 4, 6, 1]


if __name__ == "__main__":
    check_symbolic()
    check_no_lines()
    print("Cubic varying-defect identity verified; 1464 directions checked modulo 11, none lift.")
