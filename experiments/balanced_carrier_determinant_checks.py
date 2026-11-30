#!/usr/bin/env python3
"""Exact finite checks of the weighted determinant, resultants and exponent gaps."""

from fractions import Fraction as F
from math import gcd
from random import Random

import sympy as sp


def weighted_check(rng):
    q = rng.choice((72, 101, 343))
    a0 = rng.choice([a for a in range(1, q) if gcd(a, q) == 1])
    x0, k0 = rng.randrange(-3, 4), rng.randrange(-10, 11)
    cols = [(i, j) for j in range(3) for i in range(7 - 3*j)]
    roots = rng.sample(range(-16, 21), len(cols))
    poly = [3*(u+x0)**3 - 5*(u+x0) + 1 for u in roots]
    ks = [(-a0*y-k0) % q + q*rng.randrange(-1, 2) for y in poly]
    mat = sp.Matrix([[u**i*v**j for i, j in cols] for u, v in zip(roots, ks)])
    det = mat.det()
    assert det != 0
    power = sum(j for _, j in cols)
    assert det % q**power == 0
    moved1 = sp.Matrix([[u**i*(v+a0*p+k0)**j for i, j in cols]
                        for u, v, p in zip(roots, ks, poly)])
    moved2 = sp.Matrix([[u**i*(v-sp.Rational(3,101)*p+4)**j for i, j in cols]
                        for u, v, p in zip(roots, ks, poly)])
    assert moved1.det() == moved2.det() == det


def resultant_check(rng):
    x, k = sp.symbols("x k")
    q = rng.choice((8, 9, 125, 101, 103))
    a0 = rng.choice([a for a in range(1, q) if gcd(a, q) == 1])
    r = rng.randrange(-30, 31)
    P = 30*x**3 + 2*x**2 - 5*x + 11
    c = (-a0*P.subs(x,r)) % q
    R0 = rng.randrange(-3, 4)
    Q = (x-r)**2 + (k-c)*(1 + R0*x + k**7)
    S = sp.Poly(sp.resultant(a0*P+k, Q, x), k)
    assert not S.is_zero and S.degree() <= 26
    assert S.eval(c) % q == 0
    if q in (101, 103):
        assert any(z % q for z in S.all_coeffs())


def lifted_modulus_check(rng):
    x, k = sp.symbols("x k")
    q = rng.choice((8, 9, 25, 101, 103))
    a0 = rng.choice([a for a in range(1, q) if gcd(a, q) == 1])
    D = rng.choice((6, 15, 101, 909))
    z = rng.randrange(-50, 51)
    P = 30*x**3 + 2*x**2 - 5*x + 11
    k0 = (-a0*P.subs(x,z)) % q
    R = (k-k0)**3 + (k-k0) + D*z
    G = sp.Poly(sp.cancel(D**3*(a0*P.subs(x,R/D) + k)).expand(), k)
    assert G.eval(k0) % (D**3*q) == 0
    assert all(t.q == 1 for t in G.all_coeffs())
    if q in (101, 103):
        assert any(t % q != 0 for t in G.all_coeffs())


def exponent_gaps():
    b = F(4,3)-F(1,10000)
    kap = F(1,3)-F(1,5000)
    assert 1+kap < b
    for a0, a1, dx, dk, D in [
        (F(4), F(449,100), 2, 8, 22),
        (F(449,100), F(9,2)+F(1,300), 3, 9, 26),
    ]:
        h = max(0,a1-3-b)
        assert h < min(kap, kap - kap/dx, kap - b/dk, a0/D)
    a = F(41,9)
    h = F(2,9)
    assert h + F(1,9) == F(1,3)
    assert h + F(4,39) < F(1,3)
    assert h + (F(1,3)-a/38)/2 < F(1,3)


def later_exponent_gaps():
    a = F(33,7)
    nu, b, kap = F(2,7), F(10,7), F(3,7)
    assert nu-2*kap/3 == 0
    assert nu+b/11-kap == -F(1,77)
    assert nu-kap/2-a/64 == -F(1,448)
    for w in [F(1,1000), F(1,100), F(1,10), F(2,5)]:
        a, b, kap = 5-w, F(4,3)-w/6, 1-w
        h = max(a-3-b, 1+kap-b)
        assert b < a/3 and 3*b+kap < a
        budget = kap-h
        assert budget-kap/3 == w/6
        assert budget-b/5 == (1-2*w)/15
        assert budget-(kap-a/14)/2 == (1+25*w)/84
    assert (F(4,3)-F(5,7))/2 < F(1,3)
    assert (F(4,3)-F(5,9))/3 < F(1,3)
    assert (F(4,3)-F(5,12))/4 < F(1,3)


if __name__ == "__main__":
    rng = Random(926)
    for _ in range(12):
        weighted_check(rng)
    for _ in range(48):
        resultant_check(rng)
    for _ in range(36):
        lifted_modulus_check(rng)
    exponent_gaps()
    later_exponent_gaps()
    print("PASS: 12 weighted determinants, 48 resultants, 36 lifted moduli, rational exponent gaps")
