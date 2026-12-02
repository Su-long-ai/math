#!/usr/bin/env python3
"""Finite regression for A03 checkpoint 39.

Checks the exact transition sum/difference, A01 chirp identity, the
resultant/Jacobi identity, and the divisor-sized (t, Sigma) fibres.
"""

from collections import Counter, defaultdict


def P(x):
    return x**3 + 2*x**2 + 3*x + 5


def phi(x):
    return 3*x*x + 4*x


def check():
    p = 101
    A = []
    seen = set()
    for x in range(1, 45):
        residue = P(x) % p
        if residue not in seen:
            seen.add(residue)
            A.append(x)

    rows = defaultdict(list)
    for x in A:
        for y in A:
            if x != y:
                score = P(x) - P(y)
                rows[score % p].append((x, y, score))

    difference_counts = Counter(
        P(x) - P(y) for x in A for y in A if x != y
    )
    D = max(difference_counts.values())
    assert D > 0

    records = []
    for chords in rows.values():
        for x, y, sx in chords:
            for z, w, sz in chords:
                t = sx - sz
                if t == 0 or t % p or len({x, y, z, w}) != 4:
                    continue

                u = P(z) - P(x)
                v = P(w) - P(y)
                Sigma = u + v
                assert t == v - u
                assert u == (Sigma - t) // 2
                assert v == (Sigma + t) // 2
                assert u != 0 and v != 0

                h1, h2 = z - x, w - y
                xi1, xi2 = phi(z) - phi(x), phi(w) - phi(y)
                kappa = 12 * 1 * 3 - 4 * 2**2

                # Exact A01 endpoint-transition identities.
                assert 12 * h1 * u == xi1**2 + kappa*h1**2 + 3*h1**4
                assert 12 * h2 * v == xi2**2 + kappa*h2**2 + 3*h2**4

                # Exact A03 resultant/Jacobi identity.
                j, jp = x - y, z - w
                h = j - jp
                R = (x-y) * (x-z) * (w-y) * (w-z)
                J = h2*xi1 - h1*xi2
                assert J**2 == 9*h1**2*h2**2*h**2 + 36*h1*h2*R

                records.append((x, y, z, w, t, Sigma))

    assert records
    fibre = Counter((t, Sigma) for _, _, _, _, t, Sigma in records)
    rooted = Counter((x, t, Sigma) for x, _, _, _, t, Sigma in records)
    assert max(fibre.values()) <= D**2
    assert max(rooted.values()) <= 3*D

    # At each fixed carry, exact Sigma support is at least mass / D^2.
    by_t = defaultdict(list)
    for r in records:
        by_t[r[4]].append(r[5])
    for t, values in by_t.items():
        assert len(set(values)) >= len(values) / (D**2)

    print(
        "A03 transition-sum lift regression: PASS "
        f"(roots={len(A)}, records={len(records)}, D={D})"
    )


if __name__ == "__main__":
    check()
