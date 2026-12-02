#!/usr/bin/env python3
"""Finite arithmetic regression for the B07 near-N two-prime cut.

This checks divisor incidence, exact cubic pair-lift counts, and the two
per-level record bounds on deterministic finite inputs. It is not an
asymptotic proof and does not assert that the sample has an eight-distinct
open repeat.
"""
import collections
import math
import random


def primes_between(lo, hi):
    out = []
    for x in range(max(2, lo), hi + 1):
        if all(x % d for d in range(2, math.isqrt(x) + 1)):
            out.append(x)
    return out


def tau(n):
    n = abs(n)
    ans, d = 1, 2
    while d * d <= n:
        e = 0
        while n % d == 0:
            n //= d
            e += 1
        ans *= e + 1
        d += 1
    if n > 1:
        ans *= 2
    return ans


def two_chord_blocks(chords):
    by_level = collections.defaultdict(list)
    for i, (a, b, c1) in enumerate(chords):
        for j, (c, d, c2) in enumerate(chords):
            if i != j and len({a, b, c, d}) == 4:
                by_level[c1 + c2].append((a, b, c, d, c1, c2))
    return by_level


def check_level_divisor_budget():
    n, seed = 30, 20261202
    rng = random.Random(seed)
    roots = sorted(rng.sample(range(1, n * n + 1), n))
    f = lambda x: x**3 + x
    scores = sorted(f(x) for x in roots)
    two_sums = {scores[i] + scores[j]
                for i in range(n) for j in range(i, n)}
    levels = {a - b for a in two_sums for b in two_sums if a != b}

    p_bank = primes_between(n, 2 * n)
    q_bank = primes_between(2 * n + 1, 4 * n)
    incidences = {
        (p, q): sum(1 for d in levels if d % (p * q) == 0)
        for p in p_bank for q in q_bank
    }
    max_p = max(sum(1 for p in p_bank if d % p == 0) for d in levels)
    max_q = max(sum(1 for q in q_bank if d % q == 0) for d in levels)
    assert sum(incidences.values()) <= max_p * max_q * len(levels)

    return {
        "N": n,
        "level_support_size": len(levels),
        "p_bank_size": len(p_bank),
        "q_bank_size": len(q_bank),
        "max_p_labels_per_level": max_p,
        "max_q_labels_per_level": max_q,
        "total_pair_level_incidences": sum(incidences.values()),
        "average_levels_per_prime_pair":
            sum(incidences.values()) / len(incidences),
        "prime_pair_count": len(incidences),
    }


def check_chord_lift_and_repeat_bounds():
    n, seed = 80, 3
    rng = random.Random(seed)
    roots = sorted(rng.sample(range(1, n * n + 1), n))
    f = lambda x: x**3 + x
    scores = {f(x) for x in roots}
    differences = {a - b for a in scores for b in scores if a != b}

    p_bank = primes_between(n, 2 * n)
    q_bank = primes_between(2 * n + 1, 4 * n)

    def D(r):
        return {c for c in differences if c % r == 0}

    q = min(q_bank, key=lambda r: len(D(r)))

    best = None
    for p0 in p_bank:
        used, matching = set(), []
        for i, x in enumerate(roots):
            for y in roots[i + 1:]:
                if (x - y) % p0 == 0 and x not in used and y not in used:
                    used.update((x, y))
                    matching.append((x, y))
        if best is None or len(matching) > best[0]:
            best = (len(matching), p0, matching)
    _, p, matching = best

    p_chords = []
    for x, y in matching:
        p_chords.extend([
            (x, y, f(x) - f(y)),
            (y, x, f(y) - f(x)),
        ])
    q_chords = [
        (x, y, f(x) - f(y))
        for x in roots for y in roots
        if x != y and (x - y) % q == 0
    ]

    p_blocks = two_chord_blocks(p_chords)
    q_blocks = two_chord_blocks(q_chords)

    lifts = collections.Counter(
        f(x) - f(y) for x in roots for y in roots if x != y
    )
    lift_max = max(lifts.values(), default=0)
    for c, count in lifts.items():
        assert count <= 4 * tau(c)

    Dq = len(D(q))
    for blocks in p_blocks.values():
        assert len(blocks) <= n * lift_max
    for blocks in q_blocks.values():
        assert len(blocks) <= Dq * lift_max * lift_max

    p_open = {
        t: [b for b in blocks
            if (b[0] - b[1]) % q and (b[2] - b[3]) % q
            and b[4] % q and b[5] % q]
        for t, blocks in p_blocks.items()
    }
    q_open = {
        t: [b for b in blocks
            if (b[0] - b[1]) % p and (b[2] - b[3]) % p
            and b[4] % p and b[5] % p]
        for t, blocks in q_blocks.items()
    }
    common = [
        t for t in set(p_open) & set(q_open)
        if t != 0 and t % p == 0 and t % q == 0
        and p_open[t] and q_open[t]
    ]
    open_pairs = sum(len(p_open[t]) * len(q_open[t]) for t in common)
    eight_distinct = sum(
        1
        for t in common
        for b in p_open[t]
        for c in q_open[t]
        if len(set(b[:4] + c[:4])) == 8
    )
    assert eight_distinct <= open_pairs
    assert open_pairs <= len(common) * n * Dq * lift_max**3

    return {
        "N": n,
        "p": p,
        "q": q,
        "p_matching_edges": len(matching),
        "q_actual_chords": len(q_chords),
        "q_divisible_score_differences": Dq,
        "max_actual_pair_lifts": lift_max,
        "common_nonzero_pq_levels": len(common),
        "open_block_pairs": open_pairs,
        "eight_distinct_open_pairs": eight_distinct,
        "per_level_upper": n * Dq * lift_max**3,
        "all_per_level_bounds_pass": True,
    }


if __name__ == "__main__":
    print("level-divisor-budget:", check_level_divisor_budget())
    print("chord-lift/repeat-bound:", check_chord_lift_and_repeat_bounds())
