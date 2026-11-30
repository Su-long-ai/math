#!/usr/bin/env python3
"""Exact rational and p-adic residue checks for real-jet pitch formulas."""

from fractions import Fraction
from math import inf


def val(a, p):
    a = Fraction(a)
    if not a:
        return inf
    m, n = abs(a.numerator), a.denominator
    e = 0
    while m % p == 0:
        m //= p
        e += 1
    while n % p == 0:
        n //= p
        e -= 1
    return e


def residue(a, m):
    a = Fraction(a)
    return (a.numerator * pow(a.denominator, -1, m)) % m


def jet(sig, t0):
    sig, t0 = Fraction(sig), Fraction(t0)
    u = t0 / sig
    a = (u*u-1)*(3*u*u+1) / (8*u**3*sig)
    b = -(u*u+1)/(2*u)
    l = sig*(3*t0*t0+sig*sig)/4

    def t(s):
        r = s-sig
        return t0+b*r+a*r*r

    def z3(s):
        return l-s*(3*t(s)**2+s*s)/4

    def norm(delta):
        return 1-(u*u+1)/(2*u*u)*delta+(u*u-1)*(3*u*u+1)/(8*u**4)*delta**2

    return t, z3, norm


def check():
    for p in (11, 17, 19, 23):
        for e in (1, 2, 6, 11, 18):
            sig, t0 = p**e, 2*p**e
            t, z3, norm = jet(sig, t0)
            for r in range(e):
                s = sig + p**r
                assert t(s) == t0*norm(Fraction(s-sig, sig))
                assert val(t(s), p) == 2*r-e
                assert val(z3(s), p) == 5*r-2*e
                if 2*r >= e and (5*r-2*e) % 3 == 0:
                    j = (e-r)//3
                    assert r == e-3*j and 0 < j <= e//6
                    assert val((s+t(s))/2, p) == e-6*j
                    assert val((s-t(s))/2, p) == e-6*j
                    assert val(z3(s), p)//3 == e-5*j >= 1
            for r in (e, e+1):
                s = sig + 3*p**r
                assert val(t(s), p) >= e and val(z3(s), p) >= 3*e

    p = 7
    # q | J: even v_q(J), nonzero local z forces a unit t.
    sig, t0 = 4, 4*p*p
    t, z3, _ = jet(sig, t0)
    target = residue(t(sig+p**3), p*p)
    hits = [v for v in range(p*p) if residue(t(sig+p**3*v), p*p) == target]
    assert len(hits) == 2 and all(v % p and val(z3(sig+p**3*v), p) == 0 for v in hits)
    assert all((v-1) % p**2 == 0 or (v+1) % p == 0 for v in hits)

    # q | H, d_1=1: the denominator adds one further power to the lift.
    sig, t0 = Fraction(4*p**3,p), Fraction(4,p)
    t, z3, norm = jet(sig, t0)
    coeffs = [residue(norm(v), p) for v in range(p)]
    assert coeffs == [residue(1-Fraction(v,2)+Fraction(3*v*v,8), p) for v in range(p)]
    roots = [v for v in range(p) if not coeffs[v]]
    assert len(roots) == 2
    v0 = roots[0]
    target = residue(t(sig*(1+v0)), p*p)
    hits = [v for v in range(p**3) if val(t(sig*(1+v)),p) >= 0
            and residue(t(sig*(1+v)),p*p) == target]
    assert len(hits) == 2 and {v%p for v in hits} == set(roots)
    assert all(val(z3(sig*(1+v)),p) == 0 for v in hits)


if __name__ == "__main__":
    check()
    print("singular elliptic jet common numerator and native square pitch: PASS")
