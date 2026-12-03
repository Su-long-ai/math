#!/usr/bin/env python3
"""C03 checkpoint 13: collision-size-biased theta identity regression."""

from collections import defaultdict


def main() -> None:
    # Synthetic cell-labelled bipartite physical edge measure.
    # edge = (cell, U, V, lambda)
    edges = [
        ("c0", "u0", "v0", 0.10),
        ("c0", "u1", "v0", 0.15),
        ("c0", "u0", "v1", 0.05),
        ("c1", "u1", "v1", 0.20),
        ("c1", "u2", "v2", 0.10),
        ("c2", "u0", "v2", 0.08),
        ("c2", "u1", "v2", 0.12),
    ]

    m = defaultdict(float)
    for c, u, v, lam in edges:
        m[c] += lam
    assert all(x <= 1.0 for x in m.values())

    collision = sum(x * x for x in m.values())

    # Size-biased physical measure.
    mu = []
    for c, u, v, lam in edges:
        mu.append((u, v, m[c] * lam))

    assert abs(sum(w for _, _, w in mu) - collision) < 1e-12

    # Scale by an arbitrary constant here; identities are homogeneous.
    scale = 3.0
    b = defaultdict(float)
    for u, v, w in mu:
        b[(u, v)] += scale * w

    B = sum(b.values())
    d = defaultdict(float)
    for (u, v), w in b.items():
        d[v] += w

    theta = defaultdict(float)
    us = sorted({u for u, _ in b})
    vs = sorted({v for _, v in b})
    for u0 in us:
        for u1 in us:
            theta[(u0, u1)] = sum(
                b.get((u0, v), 0.0) * b.get((u1, v), 0.0)
                for v in vs
            )

    lhs = sum(theta.values())
    rhs = sum(x * x for x in d.values())
    assert abs(lhs - rhs) < 1e-12

    N = len(vs)
    assert rhs + 1e-12 >= B * B / N

    print("C03 collision-size-bias theta regression: PASS")
    print("collision_energy =", collision)
    print("size_biased_mass =", sum(w for _, _, w in mu))
    print("theta_total =", lhs)
    print("cauchy_lower =", B * B / N)


if __name__ == "__main__":
    main()
