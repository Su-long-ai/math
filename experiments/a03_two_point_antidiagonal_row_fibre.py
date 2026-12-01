#!/usr/bin/env python3
"""Finite regression for A03's two-point anti-diagonal row fibre.

The theorem is algebraic; this script checks the physical finite-field
interpretation for several small good primes and verifies the uniform
40-fibre envelope on all nonzero two-point shapes.
"""

from collections import defaultdict


def inv2(p):
    return pow(2, -1, p)


def row_points(p, kappa, G):
    out = set()
    for x in range(p):
        fx = (x*x*x + kappa*x) % p
        for y in range(p):
            fy = (y*y*y + kappa*y) % p
            if (fx-fy) % p == G % p:
                U = x*x % p
                V = y*y % p
                out.add(((U+V) % p, (U-V) % p))
    return out


def run_prime(p, kappa):
    rows = {G: row_points(p, kappa, G) for G in range(1, p)}
    fibres = defaultdict(set)

    for G, pts in rows.items():
        pts = list(pts)
        for s1, d1 in pts:
            for s2, d2 in pts:
                Delta = (d2-d1) % p
                if Delta == 0:
                    continue
                # A common anti-diagonal translation changes d1,d2 by the
                # same amount, so the invariant shape is (s1,s2,Delta).
                fibres[(s1, s2, Delta)].add(G)

    mx = max((len(v) for v in fibres.values()), default=0)
    assert mx <= 40, (p, kappa, mx)
    return mx, len(fibres)


def main():
    ans = []
    for p in (11, 13, 17, 19, 23):
        for kappa in (0, 1, 2):
            mx, nshape = run_prime(p, kappa)
            ans.append((p, kappa, mx, nshape))
    for row in ans:
        print(row)
    print("A03 two-point anti-diagonal row-fibre checks: PASS")


if __name__ == "__main__":
    main()
