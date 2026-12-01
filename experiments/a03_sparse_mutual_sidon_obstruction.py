#!/usr/bin/env python3
"""Exact finite model for A03's sparse-mutual-Sidon no-go.

Verifies:
  * parabola subsets have Sidon-scale difference energy;
  * anti-diagonal translates preserve cross-row energy;
  * swapped Fourier products are exactly row-independent.
"""

import cmath
from collections import Counter


def ep(p, x):
    return cmath.exp(2j * cmath.pi * (x % p) / p)


def diff_energy(A, B, p):
    r = Counter()
    for a1, a2 in A:
        for b1, b2 in B:
            r[((b1-a1) % p, (b2-a2) % p)] += 1
    return sum(v*v for v in r.values())


def fourier(S, r, s, p):
    return sum(ep(p, r*a+s*b) for a, b in S)


def run(p=101, H=7, rows=(0, 3, 11, 25)):
    X = list(range(H))
    base = [((x) % p, (x*x) % p) for x in X]
    fam = {
        u: [((a+u) % p, (b-u) % p) for a, b in base]
        for u in rows
    }

    e0 = diff_energy(base, base, p)
    assert e0 == H*H + H*(H-1)
    assert e0 < 2*H*H

    for u in rows:
        for v in rows:
            e = diff_energy(fam[u], fam[v], p)
            assert e == e0

    tested_nonzero = False
    for r in range(p):
        for s in range(p):
            products = []
            for u in rows:
                products.append(
                    fourier(fam[u], r, s, p)
                    * fourier(fam[u], s, r, p)
                )
            z0 = products[0]
            assert all(abs(z-z0) < 1e-7 for z in products)
            if (r, s) != (0, 0) and abs(z0) > 1e-7:
                tested_nonzero = True

    assert tested_nonzero
    print({
        "p": p,
        "H": H,
        "rows": len(rows),
        "difference_energy": e0,
        "sidon_ratio": e0/(H*H),
        "nonzero_dual_coherence": True,
    })
    print("A03 sparse mutual-Sidon obstruction: PASS")


if __name__ == "__main__":
    run()
