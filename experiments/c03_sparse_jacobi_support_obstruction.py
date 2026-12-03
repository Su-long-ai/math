#!/usr/bin/env python3
"""C03 checkpoint 20: sparse positive-character support obstruction.

Finite demonstration only.  For a non-square rational shifted-ratio kernel,
the positive Legendre level contains far more than sqrt(p) points, so an
arbitrary sqrt(p)-sized support can have zero cancellation.
"""

from math import isqrt


def legendre(a: int, p: int) -> int:
    a %= p
    if a == 0:
        return 0
    x = pow(a, (p - 1) // 2, p)
    return -1 if x == p - 1 else x


def inv(a: int, p: int) -> int:
    return pow(a % p, -1, p)


def R(x: int, p: int) -> int:
    # A fixed quadratic with simple roots over an extension for many p.
    return (x * x + x + 1) % p


def main() -> None:
    # prime ~ 10^4, sqrt scale ~100
    p = 10007
    a, b = 3, 11

    pos = []
    neg = []
    for x in range(p):
        den = R((x - b) % p, p)
        num = R((x - a) % p, p)
        if den == 0 or num == 0:
            continue
        chi = legendre(num * inv(den, p), p)
        if chi == 1:
            pos.append(x)
        elif chi == -1:
            neg.append(x)

    n = isqrt(p)
    assert len(pos) > n
    S = pos[:n]
    signed_sum = sum(
        legendre(
            R((x - a) % p, p) * inv(R((x - b) % p, p), p),
            p,
        )
        for x in S
    )
    assert signed_sum == n

    print("C03 sparse Jacobi support obstruction regression: PASS")
    print("p =", p, "sqrt_scale =", n)
    print("positive_level_size =", len(pos))
    print("negative_level_size =", len(neg))
    print("chosen_incomplete_sum =", signed_sum)


if __name__ == "__main__":
    main()
