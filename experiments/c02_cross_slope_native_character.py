#!/usr/bin/env python3
"""Regression for c02-cross-slope-native-character-sqrtp.md.

Checks:
1. the exact translation/scaling/multiplicative-convolution normal form;
2. all Mellin eigenvalues for several small retained primes and every
   nonprincipal character satisfy a generous 4*sqrt(p) bound.

No external packages are required.
"""

import cmath
import math


def factor(n):
    out = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            out.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        out.append(n)
    return out


def primitive_root(p):
    fac = factor(p - 1)
    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in fac):
            return g
    raise RuntimeError("no primitive root")


def character_table(p):
    g = primitive_root(p)
    log = {}
    x = 1
    for j in range(p - 1):
        log[x] = j
        x = x * g % p

    def chi(k, x):
        x %= p
        if x == 0:
            return 0j
        return cmath.exp(
            2j * math.pi * k * log[x] / (p - 1)
        )

    return chi


def kernel(chi, k, p, rho0, rho1, beta, u, v):
    return chi(
        k,
        ((v - u) * (rho1 * v - rho0 * u + beta)) % p,
    )


def check_normal_form(p):
    chi = character_table(p)

    for k in range(1, p - 1):
        for rho0, rho1, beta in (
            (1, 2, 3),
            (2, 5, 7),
            (3, 8, 0),
        ):
            rho0 %= p
            rho1 %= p
            beta %= p
            if rho0 == 0 or rho1 == 0 or rho0 == rho1:
                continue

            shift = (
                -beta * pow((rho1 - rho0) % p, p - 2, p)
            ) % p
            r = rho0 * pow(rho1, p - 2, p) % p

            for U in range(1, p):
                u = (U + shift) % p
                for V in range(1, p):
                    v = (V + shift) % p

                    lhs = kernel(
                        chi, k, p,
                        rho0, rho1, beta, u, v,
                    )

                    t = V * pow(U, p - 2, p) % p
                    rhs = (
                        chi(k, rho1)
                        * chi(2 * k % (p - 1), U)
                        * chi(k, (t - 1) * (t - r) % p)
                    )

                    assert abs(lhs - rhs) < 1e-8


def check_mellin_sqrtp(p):
    chi = character_table(p)
    worst = 0.0
    worst_data = None

    for k in range(1, p - 1):
        for r in range(2, p):
            if r == 1:
                continue
            for ell in range(p - 1):
                total = 0j
                for t in range(1, p):
                    total += (
                        chi(k, (t - 1) * (t - r) % p)
                        * chi((-ell) % (p - 1), t)
                    )
                mag = abs(total)
                if mag > worst:
                    worst = mag
                    worst_data = (k, r, ell)

    assert worst <= 4.0 * math.sqrt(p) + 1e-8
    return worst, worst_data


def main():
    for p in (11, 23, 47):
        check_normal_form(p)
        worst, data = check_mellin_sqrtp(p)
        print({
            "p": p,
            "worst_mellin": worst,
            "worst_over_sqrtp": worst / math.sqrt(p),
            "data": data,
        })

    print("C02 cross-slope native character regression: PASS")


if __name__ == "__main__":
    main()
