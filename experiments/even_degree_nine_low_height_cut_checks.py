"""Exact denominator and lifting checks for the small-height even-t cut."""

from fractions import Fraction
from math import gcd, prod


def vp(x, p):
    x = Fraction(x)
    assert x
    m, d = abs(x.numerator), x.denominator
    v = 0
    while m % p == 0:
        m //= p
        v += 1
    while d % p == 0:
        d //= p
        v -= 1
    return v


def main():
    H = 17
    coeffs = tuple(Fraction(((-1)**j) * (j+1), 2*j+1) for j in range(9))
    coeffs += (Fraction(14, 13),)
    D = prod(p.denominator for p in coeffs)
    top = int(D * coeffs[-1])
    assert D <= H**10 and 0 < abs(top) <= H**11
    for m in (-2017, -11, 0, 1, 74, 20003):
        for d in (1, 2, 7, 14, 19, 113):
            if gcd(m, d) != 1:
                continue
            num = sum(int(D*p)*m**j*d**(9-j) for j, p in enumerate(coeffs))
            value = Fraction(num, D*d**9)
            assert value == sum(p*Fraction(m, d)**j for j, p in enumerate(coeffs))
            assert (D * abs(top)**9) % gcd(num, D*d**9) == 0

    # At u=1, the first derivative vanishes but the second is a unit.
    S = lambda u: u**3-3*u+1
    Z = lambda u: u**4+u+1
    q = 101
    u0 = 1 + 17*q
    assert S(u0) % q and Z(u0) % q
    assert (3*u0**2-3) % q == 0 and (4*u0**3+1) % q != 0
    hits = [u for u in range(q**2)
            if (S(u)-S(u0)) % q**2 == (Z(u)-Z(u0)) % q**2 == 0]
    assert u0 in hits and len(hits) == len({u % q for u in hits}) <= 3

    # A common integer scale divisible by q cannot normalize the two
    # unequal negative valuations to units at once.
    for k in (1, 2, 3):
        for m in (1, 3, 11):
            u = Fraction(m, q**k)
            for j in range(1, 4*k + 2):
                g = q**j
                assert vp(g*S(u), q) == j-3*k
                assert vp(g*Z(u), q) == j-4*k
                assert (vp(g*S(u), q), vp(g*Z(u), q)) != (0, 0)

    print("even degree-nine projective-height and native lifting checks: PASS")


if __name__ == "__main__":
    main()
