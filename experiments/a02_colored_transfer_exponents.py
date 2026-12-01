#!/usr/bin/env python3
"""Exponent ledger checks for A02 per-prime colored switching transfer."""

from fractions import Fraction


def exponents(delta, theta):
    # lambda = n^{-theta}; subpower D/log factors omitted.
    prime_count = 2 - 4*theta
    heavy_per_prime = 2 - 4*theta
    L = 1 + delta/2 - 4*theta
    light_prime_bound = 2 - delta/2 - 4*theta
    colored_pairs = 5 + delta/2 - 20*theta
    return {
        "prime_count": prime_count,
        "heavy_per_prime": heavy_per_prime,
        "L": L,
        "light_prime_bound": light_prime_bound,
        "colored_pairs": colored_pairs,
    }


def main():
    for d_num in range(1, 9):
        delta = Fraction(d_num, 10)
        E = exponents(delta, Fraction(0))
        assert E["prime_count"] == 2
        assert E["heavy_per_prime"] == 2
        assert E["light_prime_bound"] == 2-delta/2
        assert E["colored_pairs"] == 5+delta/2

        # The good-prime proportion gains n^{-delta/2}, independently of theta.
        for theta in [
            Fraction(0),
            delta/Fraction(80),
            delta/Fraction(50),
            delta/Fraction(40),
        ]:
            E = exponents(delta, theta)
            assert E["prime_count"]-E["light_prime_bound"] == delta/2

        # Shared-endpoint fifth scale is beaten exactly below theta=delta/40.
        lo = delta/Fraction(50)
        edge = delta/Fraction(40)
        hi = delta/Fraction(30)
        assert exponents(delta, lo)["colored_pairs"] > 5
        assert exponents(delta, edge)["colored_pairs"] == 5
        assert exponents(delta, hi)["colored_pairs"] < 5

    print("A02 per-prime colored-transfer exponent checks: PASS")


if __name__ == "__main__":
    main()
