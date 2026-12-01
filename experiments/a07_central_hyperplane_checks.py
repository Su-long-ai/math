#!/usr/bin/env python3
"""Exact checks for A07 central-hyperplane and determinant-zero cuts."""

from itertools import product


def f(x, k):
    return x**3 + k*x


def check(A, kappa):
    counts = {
        "h0": 0, "T0": 0, "u0": 0, "v0": 0, "q0": 0, "Delta0": 0
    }
    for x, y, z, w in product(A, repeat=4):
        if len({x, y, z, w}) != 4:
            continue
        tau = f(x, kappa)-f(y, kappa)-f(z, kappa)+f(w, kappa)
        if tau == 0:
            continue

        P = x+w
        N = y+z
        r = x-w
        s = y-z
        h = P-N
        T = P+N
        u = r+s
        v = r-s
        q = x*x-y*y-z*z+w*w

        assert 16*tau == (
            h*(3*T*T+3*u*u+3*v*v+h*h+16*kappa)+6*T*u*v
        )
        assert 2*q == h*T+u*v

        if h == 0:
            counts["h0"] += 1
            assert 6*T*u*v == 16*tau
        if T == 0:
            counts["T0"] += 1
            assert (16*tau) % h == 0
        if u == 0:
            counts["u0"] += 1
            assert (16*tau) % h == 0
        if v == 0:
            counts["v0"] += 1
            assert (16*tau) % h == 0

        if q == 0:
            counts["q0"] += 1
            assert h != 0
            assert (16*tau) % h == 0
            S = u+v
            lhs = 3*(S-(T-h))*(S+(T-h))
            rhs = 16*tau//h - 4*h*h - 16*kappa
            assert lhs == rhs
            # The zero-factor exception would force a cross repetition.
            assert rhs != 0

        d1 = x-y
        d2 = z-w
        s1 = x+y
        s2 = z+w
        Delta = d1*d2*(s2-s1)
        if Delta == 0:
            counts["Delta0"] += 1
            assert s1 == s2
            hh = d1-d2
            kk = d1+d2
            assert hh != 0
            assert (4*tau) % hh == 0
            assert 3*kk*kk+12*s1*s1 == 16*tau//hh-hh*hh-16*kappa

    return counts


if __name__ == "__main__":
    fixtures = [
        (list(range(-6, 7)), 0),
        (list(range(-5, 8)), 2),
        (list(range(1, 11)), -3),
        ([-9, -6, -2, 1, 5, 8, 12], 5),
    ]
    for A, k in fixtures:
        print("PASS", "kappa=", k, check(A, k))
    print("central hyperplane / q=0 / Delta=0 regressions: PASS")
