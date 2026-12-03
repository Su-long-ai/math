#!/usr/bin/env python3
"""C04 checkpoint 22: fixed-eta cone Fourier spectrum regression."""

import cmath
import math


def legendre(x, p):
    x %= p
    if x == 0:
        return 0
    v = pow(x, (p - 1) // 2, p)
    return 1 if v == 1 else -1


def ep(x, p):
    return cmath.exp(2j * math.pi * (x % p) / p)


def inv(a, p):
    return pow(a % p, -1, p)


def spectrum_sum(p, alpha, xi, beta, gamma):
    total = 0j
    ia = inv(alpha, p)
    for y in range(p):
        for z in range(p):
            w = (y * y - z * z) % p
            if w == 0:
                continue
            u = (w * ia) % p
            total += legendre(u, p) * ep(xi * u + beta * z + gamma * y, p)
    return total


def check_prime(p):
    # alpha can be any nonzero residue; choose a generic one.
    alpha = 3 % p
    assert alpha

    rootp = math.sqrt(p)

    # Pure-Sigma large mode.
    s = spectrum_sum(p, alpha, 1, 0, 0)
    assert abs(abs(s) - (p - 1) * rootp) < 1e-7 * p * rootp

    # xi=0, B,C both nonzero -> magnitude p.
    # beta=1,gamma=0 gives B=-1/2,C=1/2.
    s = spectrum_sum(p, alpha, 0, 1, 0)
    assert abs(abs(s) - p) < 1e-7 * p

    # xi=0 and B=0 (beta=gamma=1) -> zero because one Gauss factor is G(0).
    s = spectrum_sum(p, alpha, 0, 1, 1)
    assert abs(s) < 1e-7 * p

    # xi!=0, C=0: gamma=-beta.
    s = spectrum_sum(p, alpha, 1, 1, p - 1)
    assert abs(abs(s) - rootp) < 1e-7 * p

    # xi!=0, B=0: gamma=beta.
    s = spectrum_sum(p, alpha, 1, 1, 1)
    assert abs(abs(s) - rootp) < 1e-7 * p

    # Generic mixed frequency obeys the 2p Weil envelope.
    s = spectrum_sum(p, alpha, 1, 1, 2)
    assert abs(s) <= 2 * p + 1e-7

    print("p=", p, "fixed-eta cone spectrum fixtures: PASS")


def main():
    for p in (11, 19, 23):
        check_prime(p)
    print("C04 fixed-eta cone spectrum regression: PASS")


if __name__ == "__main__":
    main()
