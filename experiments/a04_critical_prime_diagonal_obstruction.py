#!/usr/bin/env python3
"""Finite checks for the A04 critical-height prime-diagonal obstruction."""

from collections import defaultdict
from fractions import Fraction


N = 100
theta_num = 1
theta_den = 2  # use [N, 1.5 N] in the finite regression


def is_prime(x):
    if x < 2:
        return False
    d = 2
    while d * d <= x:
        if x % d == 0:
            return False
        d += 1
    return True


lo = N
hi = N + (theta_num * N) // theta_den
prime_levels = [p for p in range(lo, hi + 1) if is_prime(p)]
assert prime_levels


edges = []
by_prime = defaultdict(list)

for i in range(N):
    Tu = 4 * N + i
    for j in range(N):
        Tv = 3 * N + j
        t = Tu - Tv
        if t in prime_levels:
            p = t
            lam = Fraction(1, N)
            edges.append((i, j, p, t, lam))
            by_prime[p].append((i, j, lam))


# Exact p=t and every prime layer is a matching.
for p, es in by_prime.items():
    assert all(p == (4 * N + i) - (3 * N + j) for i, j, _ in es)
    assert len({i for i, _, _ in es}) == len(es)
    assert len({j for _, j, _ in es}) == len(es)
    expected = 2 * N - p
    assert len(es) == expected


# Atom cap and colored energy.
energy = Fraction()
for p, es in by_prime.items():
    mass = sum((w for _, _, w in es), Fraction())
    assert max(w for _, _, w in es) == Fraction(1, N)
    energy += mass * mass

assert energy > 0


# Common-neighbor graph.
nbrs = [set() for _ in range(N)]
for i, j, p, t, lam in edges:
    nbrs[i].add(j)

triple_sum = 0
rich_examples = []
for i0 in range(N):
    for i1 in range(i0 + 1, N):
        for i2 in range(i1 + 1, N):
            common = nbrs[i0] & nbrs[i1] & nbrs[i2]
            triple_sum += len(common)
            if common:
                rich_examples.append((i0, i1, i2, common))


# Prime-triple code is injective on every common neighborhood.
for i0, i1, i2, common in rich_examples:
    seen = set()
    for j in common:
        triple = (
            N + i0 - j,
            N + i1 - j,
            N + i2 - j,
        )
        assert all(is_prime(p) for p in triple)
        assert len(set(triple)) == 3
        assert triple not in seen
        seen.add(triple)


# Synthetic rank-one resultant surrogate.
def R(i, j):
    return i * j

for i0, i1, i2, common in rich_examples[:20]:
    seen = set()
    for j in common:
        code = (R(i0, j) - R(i1, j), R(i0, j) - R(i2, j))
        assert code not in seen
        seen.add(code)


print(f"N={N}")
print(f"prime_colors={len(prime_levels)}")
print(f"edges={len(edges)}")
print(f"colored_energy={float(energy):.6f}")
print(f"triple_common_neighbor_mass={triple_sum}")
print(f"rich_triples_with_nonempty_common_neighborhood={len(rich_examples)}")
print("critical_prime_diagonal_obstruction=PASS")
