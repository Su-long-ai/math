#!/usr/bin/env python3
"""C03 checkpoint 84 weighted prime-sum identity sanity."""

from collections import defaultdict


def energy(labels, weights, p):
    bins = defaultdict(float)
    for (tau, w), a in zip(labels, weights):
        bins[(tau % p, w % p)] += a
    return sum(x * x for x in bins.values())


def main() -> None:
    labels = [(1, 2), (8, 9), (1, 2), (4, 20)]
    weights = [1.0, 2.0, 3.0, 1.5]
    primes = [5, 7, 11]

    lhs = sum(energy(labels, weights, p) for p in primes)

    rhs = 0.0
    for i, ((t1, w1), a1) in enumerate(zip(labels, weights)):
        for j, ((t2, w2), a2) in enumerate(zip(labels, weights)):
            mult = sum(
                (t1 - t2) % p == 0 and (w1 - w2) % p == 0
                for p in primes
            )
            rhs += a1 * a2 * mult

    assert abs(lhs - rhs) < 1e-12
    print("C03 exact joint-code prime-sum regression: PASS")
    print("prime-summed modular collision =", lhs)


if __name__ == "__main__":
    main()
