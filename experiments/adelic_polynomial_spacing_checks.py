#!/usr/bin/env python3
"""Check exact two-endpoint root inequalities in opposite local/real profiles."""
from fractions import Fraction
from math import prod
from sympy import factorint


def val(x, p):
    x = Fraction(x)
    assert x
    z = 0
    for obj, sign in [(abs(x.numerator), 1), (x.denominator, -1)]:
        while obj % p == 0:
            z += sign
            obj //= p
    return z


def audit(roots, a, x, y, m):
    x, y, d = Fraction(x), Fraction(y), len(roots)
    gaps = [abs(y-x), abs(x-y)]
    vals = [a*prod(z-r for r in roots) for z in (x, y)]
    assert all(v and v.denominator == 1 for v in vals)
    assert both_divide(gaps[0], m, a)
    h = max(abs(v) for v in vals)
    arch_powers = (gaps[0]/3)**d*abs(a)/h
    arch_counts = [sum(abs(z-r) < gaps[0]/3 for r in roots) for z in (x, y)]
    assert sum(arch_counts) <= d
    if arch_powers > 1:
        assert min(arch_counts) > 0
        for z, j in zip((x, y), arch_counts):
            assert min(abs(z-r) for r in roots)**j*(gaps[0]/3)**(d-j) <= h/abs(a)

    c_product_d = Fraction(1)
    mismatch = []
    for p in factorint(a.denominator):
        c = Fraction(-val(a, p), d)
        w = val(gaps[0], p)
        if c <= w:
            continue
        mismatch.append(p)
        cuts = []
        for z in (x, y):
            depths = [val(z-r, p) for r in roots]
            j = sum(depth > w for depth in depths)
            assert j and sum(depths) >= d*c
            exponent = Fraction(d-j, j)
            assert max(depths) >= c+exponent*(c-w)
            cuts.append(exponent)
        assert sum(cuts) >= 2
        c_product_d *= p**(d*(c-w))
    assert gaps[0]**d*abs(a)*c_product_d >= m**d
    return mismatch, arch_powers > 1


def both_divide(delta, m, a):
    from math import gcd
    return delta.denominator == 1 and delta.numerator % m == 0 and gcd(m, a.denominator) == 1


def main():
    # Explicit true integer values on two opposing real and local
    # disks. The leading denominator is coprime to the new modulus.
    for q in (11, 101, 1009):
        n = q*q
        a = Fraction(2, (n-1)**4)
        roots = [Fraction(1)]*4+[Fraction(n-1)]*4+[Fraction(1, 2)]
        primes, real = audit(roots, a, 0, n, n)
        assert primes and real
    # One arbitrary-height fixture with no denominator mismatch.
    roots = [Fraction(3)]*4+[Fraction(-5)]*5
    assert audit(roots, Fraction(1), 0, 49, 49)[0] == []
    print("PASS: genuine opposite profiles, local endpoint pressure, and exact product-formula surplus")


if __name__ == "__main__":
    main()
