#!/usr/bin/env python3
"""Finite exact regression for A04 cyclic prime-color height obstruction."""

from collections import defaultdict
from fractions import Fraction
from math import prod


# N = m*K, with m large-prime colors and K cyclic matching colors per prime.
m = 4
K = 4
N = m * K
primes = [17, 19, 23, 29]
assert len(primes) == m
L = prod(primes)


def cyclic_color(i, j):
    return (i - j) % N


def prime_index(i, j):
    return cyclic_color(i, j) % m


# Nonzero cyclic colors per prime.
colors_by_prime = defaultdict(list)
for c in range(1, N):
    colors_by_prime[c % m].append(c)

k = {r: len(colors_by_prime[r]) for r in range(m)}
assert k[0] == K - 1
assert all(k[r] == K for r in range(1, m))


edges_by_prime = defaultdict(list)
levels_by_prime = defaultdict(lambda: defaultdict(Fraction))

for i in range(N):
    for j in range(N):
        if i == j:
            continue
        c = cyclic_color(i, j)
        r = c % m
        p = primes[r]
        t = L * (i - j)
        assert t != 0
        assert t % p == 0

        lam = Fraction(1, N * k[r])
        edges_by_prime[r].append((i, j, t, lam))
        levels_by_prime[r][t] += lam


# Every prime layer has unit total mass and atom cap <= 1/N.
for r in range(m):
    mass = sum((e[3] for e in edges_by_prime[r]), Fraction())
    assert mass == 1
    assert max(e[3] for e in edges_by_prime[r]) <= Fraction(1, N)


# Every exact t-level is a partial matching.
by_t = defaultdict(list)
for r in range(m):
    for i, j, t, lam in edges_by_prime[r]:
        by_t[t].append((i, j))

for t, es in by_t.items():
    assert len({i for i, _ in es}) == len(es)
    assert len({j for _, j in es}) == len(es)


# Colored energy lower bound.
energy = Fraction()
for r in range(m):
    for mass in levels_by_prime[r].values():
        energy += mass * mass

theoretical_lower = Fraction(m, 2 * K)
assert energy >= theoretical_lower


# Global common neighborhoods: K_{N,N} minus diagonal.
def common_neighbors(outer_tuple):
    banned = set(outer_tuple)
    return [j for j in range(N) if j not in banned]


# Good triples are those with pairwise distinct residues mod m.
good_triples = 0
bad_triples = 0
max_prime_triple_fibre = 0

for i0 in range(N):
    for i1 in range(N):
        for i2 in range(N):
            if len({i0, i1, i2}) < 3:
                continue
            if len({i0 % m, i1 % m, i2 % m}) < 3:
                bad_triples += 1
                continue
            good_triples += 1
            fibres = defaultdict(int)
            for j in common_neighbors((i0, i1, i2)):
                triple = (
                    prime_index(i0, j),
                    prime_index(i1, j),
                    prime_index(i2, j),
                )
                assert len(set(triple)) == 3
                fibres[triple] += 1
            if fibres:
                max_prime_triple_fibre = max(
                    max_prime_triple_fibre, max(fibres.values())
                )

assert good_triples > bad_triples
assert max_prime_triple_fibre <= K


# Rank-one synthetic resultant and injective two-difference code.
def R(i, j):
    return i * j

for i0, i1, i2 in [(1, 2, 3), (3, 7, 11), (4, 9, 14)]:
    seen = set()
    for j in common_neighbors((i0, i1, i2)):
        code = (R(i0, j) - R(i1, j), R(i0, j) - R(i2, j))
        assert code not in seen
        seen.add(code)

# Centered rectangle identity is rank one.
for i0, i1, j0, j1 in [(1, 3, 5, 7), (2, 8, 4, 13)]:
    mixed = R(i0, j0) - R(i0, j1) - R(i1, j0) + R(i1, j1)
    assert mixed == (i0 - i1) * (j0 - j1)


print(f"N={N} m={m} K={K}")
print(f"L={L}")
print(f"colored_energy={energy} >= {theoretical_lower}")
print(f"good_triples={good_triples} bad_triples={bad_triples}")
print(f"max_prime_triple_fibre={max_prime_triple_fibre}")
print("cyclic_prime_height_obstruction=PASS")
