#!/usr/bin/env python3
"""Finite-dimensional regression for the two-transition Hilbert-unitary placement.

The physical content is abstracted to the exact operator typing:

- d is the forward B09 target variable;
- m is the opposite-transition Hilbert coordinate;
- theta_plus(d), r_plus(d) are forward phases;
- theta_minus(m), r_minus(m) are opposite phases;
- coefficients a[d,m] are independent of character/Fourier frequencies.

For every multiplicative character chi and additive frequency xi the opposite
phases form a diagonal unitary on m, so the Hilbert norm after summing d must
equal the norm with the opposite phases removed.

The script also checks that embedding an atom with amplitude
sqrt(1/(n^4*N_g*N_h)) reproduces the exact original positive measure once
and only once.
"""

import cmath
import math
from itertools import product


def primitive_root(p):
    n = p - 1
    factors = []
    m = n
    q = 2
    while q * q <= m:
        if m % q == 0:
            factors.append(q)
            while m % q == 0:
                m //= q
        q += 1
    if m > 1:
        factors.append(m)

    for g in range(2, p):
        if all(pow(g, n // q, p) != 1 for q in factors):
            return g
    raise RuntimeError("primitive root not found")


def character(p, k):
    g = primitive_root(p)
    logs = {}
    x = 1
    for j in range(p - 1):
        logs[x] = j
        x = x * g % p
    values = {0: 0j}
    for x, j in logs.items():
        values[x] = cmath.exp(2j * math.pi * k * j / (p - 1))
    return values


def ep(p, n):
    return cmath.exp(2j * math.pi * (n % p) / p)


def norm2(vec):
    return sum(abs(z) ** 2 for z in vec)


def check_unitary_factorization():
    p = 7
    targets = [1, 2, 3, 4]
    mates = [1, 2, 3, 4, 5]

    theta_plus = {d: (d * d + 2) % p or 1 for d in targets}
    r_plus = {d: (3 * d + 1) % p for d in targets}
    theta_minus = {m: (2 * m * m + 1) % p or 1 for m in mates}
    r_minus = {m: (m * m + m + 1) % p for m in mates}

    # Deterministic nonseparable coefficient matrix, with some zero support.
    a = {}
    for d, m in product(targets, mates):
        if (d + 2 * m) % 5 != 0:
            a[d, m] = complex(d - m, d + m) / 13.0
        else:
            a[d, m] = 0j

    checked = 0
    for k in range(p - 1):
        chi = character(p, k)
        for xi in range(p):
            base = []
            full = []
            for m in mates:
                s = sum(
                    a[d, m]
                    * chi[theta_plus[d]]
                    * ep(p, xi * r_plus[d])
                    for d in targets
                )
                base.append(s)

                # Opposite character and opposite gap Fourier phase:
                # a diagonal unitary depending only on m.
                u = chi[theta_minus[m]].conjugate() * ep(
                    p, -xi * r_minus[m]
                )
                full.append(u * s)

            assert abs(norm2(base) - norm2(full)) < 1e-10
            checked += 1

    return checked


def check_weight_embedding():
    n = 11
    atoms = [
        # (N_g, N_h, |z|^2)
        (3, 5, 2.0),
        (4, 7, 1.5),
        (6, 2, 0.75),
        (9, 8, 3.25),
    ]

    direct = sum(z2 / (n**4 * Ng * Nh) for Ng, Nh, z2 in atoms)
    embedded = sum(
        abs(cmath.sqrt(z2 / (n**4 * Ng * Nh))) ** 2
        for Ng, Nh, z2 in atoms
    )
    assert abs(direct - embedded) < 1e-15
    return len(atoms)


def main():
    unitary = check_unitary_factorization()
    weights = check_weight_embedding()
    print(
        "PASS two-transition Hilbert placement:",
        f"frequency_tuples={unitary}, weight_atoms={weights}",
    )


if __name__ == "__main__":
    main()
