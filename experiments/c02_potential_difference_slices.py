#!/usr/bin/env python3
"""Exact finite regressions for C02 potential-difference slices.

The asymptotic counting arguments are in
checkpoints/c02-fixed-potential-difference-slices.md.
"""

from collections import defaultdict
from itertools import permutations


def P(x, kappa):
    return x**3 + kappa * x


def invariants(block, kappa):
    x1, x2, y1, y2 = block
    h = x1 + x2 - y1 - y2
    k = x1*x1 + x2*x2 - y1*y1 - y2*y2
    D = P(x1, kappa) + P(x2, kappa) - P(y1, kappa) - P(y2, kappa)
    R = (x1-y1)*(x1-y2)*(x2-y1)*(x2-y2)
    psi = 4*R - k*k

    assert 12*R == h**4 + 4*kappa*h*h + 3*k*k - 4*D*h
    assert 3*psi == h**4 + 4*kappa*h*h - 4*D*h
    return D, h, k, R, psi


def check_quartic_degree_and_divisor_relation():
    for kappa in (-7, -1, 0, 5, 11):
        blocks = [(q, invariants(q, kappa))
                  for q in permutations(range(-4, 5), 4)]
        by_D = defaultdict(list)
        for q, data in blocks:
            by_D[data[0]].append((q, data))

        # For one fixed (D,h,J), the partner-defect fibre has size <= 4.
        fibres = defaultdict(set)
        for D, items in by_D.items():
            hs = sorted({data[1] for _, data in items})
            psi_by_h = {
                h: (h**4 + 4*kappa*h*h - 4*D*h) // 3
                for h in hs
            }
            for h in hs:
                for hp in hs:
                    if h == hp:
                        continue
                    J = psi_by_h[h] - psi_by_h[hp]
                    fibres[(D, h, J)].add(hp)

                    delta = h - hp
                    assert (3*J) % delta == 0
                    D4 = (
                        (h + hp) * (h*h + hp*hp + 4*kappa)
                        - (3*J) // delta
                    )
                    assert D4 == 4*D

        assert max(map(len, fibres.values()), default=0) <= 4


def check_zero_j_offdiagonal_degree():
    for kappa in (-7, -1, 0, 5, 11):
        blocks = [(q, invariants(q, kappa))
                  for q in permutations(range(-4, 5), 4)]
        by_D = defaultdict(set)
        for _, data in blocks:
            by_D[data[0]].add(data[1])

        for D, hs in by_D.items():
            neighbors = defaultdict(set)
            for h in hs:
                ph = h**4 + 4*kappa*h*h - 4*D*h
                for hp in hs:
                    if h == hp:
                        continue
                    php = hp**4 + 4*kappa*hp*hp - 4*D*hp
                    if ph == php:
                        neighbors[h].add(hp)
            assert all(len(v) <= 3 for v in neighbors.values())


def main():
    check_quartic_degree_and_divisor_relation()
    check_zero_j_offdiagonal_degree()
    print("C02 potential-difference regressions: PASS")


if __name__ == "__main__":
    main()
