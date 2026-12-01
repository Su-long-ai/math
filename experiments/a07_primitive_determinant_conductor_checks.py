#!/usr/bin/env python3
"""Exact finite checks for the A07 primitive determinant/conductor normal form."""

from math import gcd
from itertools import permutations


def f(x, kappa):
    return x**3 + kappa*x


def fp(x, kappa):
    return 3*x*x + kappa


def audit_record(x, w, y, z, kappa):
    s = x + w
    r = y + z
    a = x*x - x*w + w*w + kappa
    b = y*y - y*z + z*z + kappa
    tau = f(x, kappa) + f(w, kappa) - f(y, kappa) - f(z, kappa)

    assert f(x, kappa) + f(w, kappa) == s*a
    assert f(y, kappa) + f(z, kappa) == r*b
    assert tau == s*a - r*b

    g = gcd(abs(s), abs(r))
    h = gcd(abs(a), abs(b))
    assert tau % (g*h) == 0

    s0, r0 = s // g, r // g
    a0, b0 = a // h, b // h
    D = tau // (g*h)
    assert gcd(abs(s0), abs(r0)) == 1
    assert gcd(abs(a0), abs(b0)) == 1
    assert s0*a0 - r0*b0 == D
    assert D % gcd(abs(s0), abs(b0)) == 0
    assert D % gcd(abs(r0), abs(a0)) == 0

    cu = gcd(abs(s), abs(a))
    cv = gcd(abs(r), abs(b))
    assert cu == gcd(abs(s), abs(fp(x, kappa)))
    assert cu == gcd(abs(s), abs(fp(w, kappa)))
    assert cv == gcd(abs(r), abs(fp(y, kappa)))
    assert cv == gcd(abs(r), abs(fp(z, kappa)))
    common = gcd(cu, cv)
    assert tau % (common*common) == 0

    # Quadratic norm used in the low-a0 / low-b0 strip.
    assert 4*(a-kappa) == s*s + 3*(x-w)*(x-w)
    assert 4*(b-kappa) == r*r + 3*(y-z)*(y-z)

    # Every off-level prime dividing two entries must occupy one physical corner.
    for p in (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31):
        if tau % p == 0:
            continue
        hit = [name for name, v in (("s", s), ("r", r), ("a", a), ("b", b))
               if v % p == 0]
        if len(hit) >= 2:
            assert set(hit) in ({"s", "a"}, {"r", "b"})

    return tau


def main():
    # Positive one-sign fixtures; skip the zero scalar level.
    tested = 0
    for kappa in (-7, -1, 0, 2, 11):
        A = (11, 14, 19, 23, 31, 38, 46)
        for x, w, y, z in permutations(A, 4):
            tau = f(x, kappa) + f(w, kappa) - f(y, kappa) - f(z, kappa)
            if tau == 0:
                continue
            audit_record(x, w, y, z, kappa)
            tested += 1

    # Explicit determinant-one sanity checks are found by a small search when present;
    # the theorem itself does not require a fixture at every kappa.
    det1 = 0
    B = range(2, 28)
    for kappa in (-2, 0, 3):
        for x, w, y, z in permutations(B, 4):
            tau = f(x, kappa) + f(w, kappa) - f(y, kappa) - f(z, kappa)
            if abs(tau) != 1:
                continue
            audit_record(x, w, y, z, kappa)
            s, r = x+w, y+z
            a = x*x-x*w+w*w+kappa
            b = y*y-y*z+z*z+kappa
            assert gcd(abs(s), abs(r)) == 1
            assert gcd(abs(a), abs(b)) == 1
            assert gcd(abs(s), abs(b)) == 1
            assert gcd(abs(r), abs(a)) == 1
            det1 += 1
            if det1 >= 8:
                break
        if det1 >= 8:
            break

    print("primitive determinant/conductor checks: PASS", tested, "records; det1 fixtures", det1)


if __name__ == "__main__":
    main()
