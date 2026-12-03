#!/usr/bin/env python3
"""Exact finite regression for C02 checkpoint 13."""

from itertools import product


def P(x, kappa):
    return x**3 + kappa*x


def qdiv(x, y, kappa):
    return x*x + x*y + y*y + kappa


def main():
    tested = 0
    # Small exact records; canonical a is any integer representative satisfying
    # j-a*r = p*U. We only test homogeneous records with U != 0.
    for p, kappa in [(5, 0), (7, 2), (11, -3)]:
        roots = range(1, 11)
        for A, B, C, D in product(roots, repeat=4):
            j = A-B
            r = C-D
            if j == 0 or r == 0:
                continue
            S = A+B
            T = C+D
            if j*S*S != r*T*T:
                continue

            q = qdiv(A, B, kappa)
            qp = qdiv(C, D, kappa)
            t = P(A, kappa)-P(B, kappa)-P(C, kappa)+P(D, kappa)

            for a in range(1, p):
                carry = j-a*r
                if carry % p:
                    continue
                U = carry//p
                if U == 0:
                    continue
                lift2 = qp-a*q
                if lift2 % p:
                    continue
                V = lift2//p

                lhs = 4*p*V
                rhs = (
                    3*p*U*T*T//j
                    + r*r-a*j*j+4*kappa*(1-a)
                )
                # Divisibility by j follows from the exact identity on
                # attained physical records.
                assert (3*p*U*T*T) % j == 0
                assert lhs == rhs
                tested += 1

    # The fixture is deliberately small; exact homogeneous examples are rare.
    assert tested > 0
    print(f"C02 resonant second-lift regression: PASS ({tested} records)")


if __name__ == "__main__":
    main()
