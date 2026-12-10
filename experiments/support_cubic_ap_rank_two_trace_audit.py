#!/usr/bin/env python3
"""Deterministic integer checks for the sparse-AP/rank-two/trace support notes.

These small checks calibrate exact algebraic identities; the asymptotic
inequalities and random-padding existence claim are proved in the notes.
"""
from collections import Counter, defaultdict
from itertools import product
from math import comb, gcd
from random import Random


def conv(left, right, add):
    out = Counter()
    for x, w in left.items():
        for y, v in right.items():
            out[add(x, y)] += w * v
    return out


def fourth_sums(values, add):
    first = Counter(values)
    second = conv(first, first, add)
    return conv(second, second, add)


def moment(values, add):
    return sum(value**2 for value in fourth_sums(values, add).values())


def polynomial(a, b, c, e, x):
    return ((a * x + b) * x + c) * x + e


def sparse_mixed_difference():
    rng = Random(20261210)
    total_zero = 0
    tested = 0
    for a, c2, c1, c0 in [(1, 0, 0, 0), (2, -9, 5, 7), (-17, 51, 8, 1),
                           (103, 283, -553, 1729)]:
        for rep in range(12):
            xs = set(x for x in range(-9, 13) if rng.randrange(4) or rep == 0)
            pairs = []
            zero_keys = set()
            for x, y, z in product(xs, repeat=3):
                h, k = y - x, z - x
                w = y + z - x
                if not h or not k or w not in xs:
                    continue
                p = lambda j: polynomial(a, c2, c1, c0, j)
                v = p(w) - p(y) - p(z) + p(x)
                assert v == h * k * (6 * a * x + 3 * a * (h + k) + 2 * c2)
                if v:
                    assert v % (h * k) == 0
                    pairs.append((v, h, k))
                else:
                    assert 3 * a * (x + w) + 2 * c2 == 0
                    assert x + w == y + z and (x, y) not in zero_keys
                    zero_keys.add((x, y))
                tested += 1
            assert len(pairs) == len(set(pairs))
            assert len(zero_keys) <= len(xs) ** 2
            total_zero += len(zero_keys)
    assert total_zero > 500
    print(f"sparse differencing: {tested} admissible corners, {total_zero} paid zeros")


def minimal_congruence_cosets(f, p, k, value):
    modulus = p**k
    roots = {x for x in range(modulus) if f(x) % modulus == value}
    frontier = list(roots)
    cover = []
    mod = modulus
    while mod > 1:
        parent = mod // p
        children = Counter(x % parent for x in frontier)
        cover.extend((x, mod) for x in frontier if children[x % parent] != p)
        frontier = [x for x, count in children.items() if count == p]
        mod = parent
    cover.extend((x, mod) for x in frontier)
    assert len(cover) <= 3
    assert roots == {x for x in range(modulus) if any(x % q == r for r, q in cover)}
    return len(roots), len(cover)


def crt_and_rank_two():
    rng = Random(973472)
    trials = 0
    for prime in [2, 3, 5, 7]:
        for exponent in range(1, 5):
            for rep in range(18):
                coeffs = (rng.randrange(1, 30), *(rng.randrange(-15, 16) for _ in range(3)))
                f = lambda x: polynomial(*coeffs, x)
                modulus = prime**exponent
                value = f(rng.randrange(modulus)) % modulus if rep % 2 else rng.randrange(modulus)
                minimal_congruence_cosets(f, prime, exponent, value)
                trials += 1
    wraps = 0
    cases = 0
    for q1, q2, jmax in [(9, 4, 7), (35, 14, 8), (29, 12, 3), (13, 26, 16)]:
        Q = q1 // gcd(q1, q2)
        parts = defaultdict(list)
        for x in range(1, 14):
            score = x**3
            rows = [j for j in range(-jmax, jmax + 1) if (score-q2*j) % q1 == 0]
            if rows:
                j = rng.choice(rows)
                assert abs((score-q2*j)//q1) <= 2500
                parts[j].append(score)
        lifted = fourth_sums(((score, j) for j, scores in parts.items() for score in scores),
                             lambda x, y: (x[0]+y[0], x[1]+y[1]))
        seen = defaultdict(set)
        for score, j in lifted:
            seen[score].add(j)
        for jset in seen.values():
            assert len({j % Q for j in jset}) == 1
            wraps += len(jset) > 1
        a = Counter()
        for j in range(-jmax, jmax + 1):
            a[j % Q] += 1 + rng.randrange(7)
        energy = sum(w * w for w in fourth_sums(a.elements(), lambda x, y: (x+y) % Q).values())
        assert energy <= len(a)**3 * sum(w*w for w in a.values())**4
        cases += 1
    assert wraps > 0
    print(f"CRT/rank-two: {trials} residue trees, {cases} Young tests, {wraps} genuine wrapped sums")


def trace():
    plus = lambda x, y: x + y
    add_pair = lambda x, y: (x[0]+y[0], x[1]+y[1])
    strict = 0
    for m, d in [(8, 11), (12, 17), (16, 19), (20, 23), (24, 29)]:
        interval = range(m, 2*m)
        core = [d*x for x in interval]
        sample = core + [m*d+1, m*d+3, m*d+5, m*d+8]
        scalar = moment((x**3 for x in interval), plus)
        joint = moment(((x, x**3) for x in interval), add_pair)
        assert scalar == moment((x**3 for x in core), plus)
        assert joint == moment(((x, x**3) for x in core), add_pair)
        assert scalar <= moment((x**3 for x in sample), plus)
        assert scalar >= joint
        strict += scalar > joint
        assert gcd(sample[0], sample[len(core)]) == 1
        for p in [3, 7, 11, 13, 19]:
            capacity = max(Counter(pow(x, 3, p**3) for x in range(p**3) if x % p).values())
            assert capacity <= 3
        print(f"trace fixture m={m}, d={d}: scalar={scalar}, joint={joint}")
    assert strict > 0


def effective_rank_counterexample():
    plus = lambda x, y: x+y
    for d in [2, 3, 4]:
        labels = [sum(sign*8**i for i, sign in enumerate(eps))
                  for eps in product((-1, 1), repeat=d)]
        assert len(set(labels)) == 2**d
        assert gcd(*labels) == 1
        current = Counter({0: 1})
        first = Counter(labels)
        for k in range(1, 8):
            current = conv(current, first, plus)
            assert len(current) == (k+1)**d
            assert sum(value*value for value in current.values()) == comb(2*k, k)**d
    print("effective-rank barrier: exact carry-free energies through seven steps")


if __name__ == "__main__":
    effective_rank_counterexample()
    sparse_mixed_difference()
    crt_and_rank_two()
    trace()
