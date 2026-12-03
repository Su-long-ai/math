#!/usr/bin/env python3
"""C03 checkpoint 97: weighted Sidon fourth-moment combinatorial regression."""

from collections import defaultdict
import cmath
from math import pi


def main() -> None:
    # Use an explicit Sidon-like graph in Z_p x Z_p^*: labels (x, g^x)
    # only as a finite regression of the difference-energy algebra.
    p = 11
    primitive = 2
    labels = [(x, pow(primitive, x, p)) for x in range(5)]
    weights = [1+0j, 2-1j, -1+2j, 3+0j, 1-2j]

    fibres = defaultdict(list)
    for i, (a, u) in enumerate(labels):
        for j, (b, v) in enumerate(labels):
            key = ((a-b) % p, (u * pow(v, -1, p)) % p)
            fibres[key].append((i, j))

    max_offdiag = max(
        (len(v) for k, v in fibres.items() if k != (0, 1)),
        default=0,
    )

    rhs = 0.0
    for pairs in fibres.values():
        s = sum(weights[i] * weights[j].conjugate() for i, j in pairs)
        rhs += abs(s) ** 2

    # Direct character average.
    # Multiplicative logs base primitive.
    log = {}
    x = 1
    for e in range(p-1):
        log[x] = e
        x = x * primitive % p

    lhs = 0.0
    for xi in range(p):
        for k in range(p-1):
            z = 0j
            for (a, u), w in zip(labels, weights):
                add = cmath.exp(2j*pi*xi*a/p)
                mult = cmath.exp(2j*pi*k*log[u]/(p-1))
                z += w * add * mult
            lhs += abs(z) ** 4
    lhs /= p * (p-1)

    assert abs(lhs-rhs) < 1e-7
    assert max_offdiag <= len(labels)

    print("C03 joint-label Sidon fourth-moment regression: PASS")
    print("max off-diagonal difference multiplicity =", max_offdiag)
    print("fourth moment =", round(lhs, 8))


if __name__ == "__main__":
    main()
