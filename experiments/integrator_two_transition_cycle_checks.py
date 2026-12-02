#!/usr/bin/env python3
"""Exact regressions for the two-transition code on an oriented cycle.

Standard library only. These checks verify identities, not asymptotic bounds.
"""
from random import Random


def P(x, coeff):
    a, b, c, d = coeff
    return ((a*x + b)*x + c)*x + d


def edge(X, Z, C, D, coeff):
    t = P(X, coeff) - P(Z, coeff) - P(C, coeff) + P(D, coeff)
    sigma = P(X, coeff) + P(Z, coeff) - P(C, coeff) - P(D, coeff)
    u = P(Z, coeff) - P(D, coeff)
    v = P(X, coeff) - P(C, coeff)
    assert v - u == t
    assert u + v == sigma
    assert 2*u == sigma - t
    assert 2*v == sigma + t
    return t, sigma, u, v


def run():
    rng = Random(20261202)
    checks = 0
    for _ in range(5000):
        coeff = (
            rng.choice([-5, -3, -1, 1, 2, 3, 5]),
            rng.randint(-7, 7),
            rng.randint(-9, 9),
            rng.randint(-11, 11),
        )
        X0, X1, X2, C0, D0, C1, D1 = rng.sample(range(-100, 101), 7)
        t0, s0, u0, v0 = edge(X0, X1, C0, D0, coeff)
        t1, s1, u1, v1 = edge(X1, X2, C1, D1, coeff)

        lhs = 2 * (P(D0, coeff) - P(C1, coeff))
        rhs = s1 - s0 + t0 + t1
        assert lhs == rhs
        if t0 == t1:
            assert lhs == s1 - s0 + 2*t0

        for p in (7, 11, 13, 17, 101):
            if t0 % p == 0:
                rho = u0 % p
                k0 = (u0 - rho) // p
                k1 = (v0 - rho) // p
                kappa = t0 // p
                theta = k0 + k1
                assert k1 - k0 == kappa
                assert s0 == 2*rho + p*theta
        checks += 1

    print(f"two-transition cycle identities: PASS ({checks} random tests)")


if __name__ == "__main__":
    run()
