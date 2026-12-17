"""Exact finite regression for the two halves of the binomial angular filter."""

from fractions import Fraction as F
from math import comb, factorial, gcd, lcm, prod


def choose(n, j):
    return prod(n - a for a in range(j)) // factorial(j)


def filter_value(k, d, q, L):
    return sum(
        (L // comb(d, j))
        * choose(k + q, d - j) * choose(k - q, j)
        * choose(q + j, j) * choose(d - j - q, d - j)
        for j in range(d + 1)
    )


def main():
    filters = derivatives = snaps = moments = 0
    for k in range(1, 23):
        w = {q: comb(2 * k, k + q) for q in range(-k, k + 1)}
        for d in range(k + 1):
            filters += 1
            L = lcm(*(comb(d, j) for j in range(d + 1)))
            assert lcm(*range(1, d + 2)) % L == 0
            P = {q: filter_value(k, d, q, L) for q in w}
            assert P[0] > 0 and all(P[-q] == P[q] for q in P)
            # Evaluate forward differences on an interval wider than [-k,k].
            seq = [filter_value(k, d, q, L) for q in range(-k - 2, k + 3)]
            for _ in range(2 * d + 1):
                seq = [b - a for a, b in zip(seq, seq[1:])]
            assert not any(seq)
            total = sum(w[q] * P[q] for q in w)
            assert total == L * comb(2 * k, d) * 2 ** (2 * k - d)
            for j in range(1, d + 1):
                assert not sum(w[q] * P[q] * q**j for q in range(1, k + 1))
                moments += 1
            for j in range(2 * k - 2 * d):
                assert not sum((-1 if q % 2 else 1) * w[q] * P[q] * choose(q, j)
                               for q in w)
                moments += 1
            for z in (F(1), F(3, 2), F(2, 3), F(13, 12), F(12, 13)):
                lhs = sum(q * w[q] * P[q] * z**q for q in range(1, k + 1))
                rhs = (1 / z - 1)**d * sum(
                    comb(2 * k - d, k - d + u) * prod(u - j for j in range(d + 1))
                    * z**u for u in range(d + 1, k + 1)
                )
                assert lhs * factorial(d) * 2**(2 * k - d) == total * rhs
                derivatives += 1
            if d == k:
                continue
            for h in (4, 6, 9, 10, 12, 15, 21, 25, 27, 32, 35, 49):
                m = h**(2 * k - 2 * d)
                for x in range(1, h):
                    y = h - x
                    if gcd(x, y) != 1:
                        continue
                    z = -x * pow(y, -1, m) % m
                    a = sum((-1 if q % 2 else 1) * w[q] * P[q] * pow(z, q, m)
                            for q in range(-k, 0))
                    b = sum((-1 if q % 2 else 1) * w[q] * P[q] * pow(z, q, m)
                            for q in range(0, k + 1))
                    assert not (a + b) % m
                    # Integer representatives after the two denominator clearances.
                    lo = sum(w[q] * P[q] * x**(k + q) * y**(-q) for q in range(-k, 0))
                    hi = sum(w[q] * P[q] * x**q * y**(k - q) for q in range(0, k + 1))
                    assert not (x**k * a - lo) % m and not (y**k * b - hi) % m
                    snaps += 1
    print("PASS:", filters, "filters,", moments, "moments,", derivatives,
          "derivative identities,", snaps, "two-half congruences")


if __name__ == "__main__":
    main()
