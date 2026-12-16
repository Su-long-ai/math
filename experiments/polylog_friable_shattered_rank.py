#!/usr/bin/env python3
"""Exact finite checks for the shattered-frame rank note (no estimator)."""

from collections import defaultdict
from itertools import combinations, product
from math import factorial, gcd, isqrt, prod


def primes_below(h):
    return [p for p in range(2, h)
            if all(p % d for d in range(2, isqrt(p) + 1))]


def bits(mask):
    while mask:
        b = mask & -mask
        yield b
        mask ^= b


def subsets(mask):
    sub = mask
    while True:
        yield sub
        if not sub:
            return
        sub = (sub - 1) & mask


def minors(rows):
    if not rows:
        return [1]
    if len(rows) == 1:
        return list(rows[0])
    if len(rows) == 2:
        a, b = rows
        return [a[i]*b[j] - a[j]*b[i]
                for i, j in combinations(range(3), 2)]
    a, b, c = rows
    return [a[0]*(b[1]*c[2] - b[2]*c[1])
            - a[1]*(b[0]*c[2] - b[2]*c[0])
            + a[2]*(b[0]*c[1] - b[1]*c[0])]


def check_face(base, single, prime, slot, height):
    """single maps just the switched bits to full literal witnesses."""
    pivots = []
    exceptions = []
    for bit, word in single.items():
        assert word[0] + word[1] == word[2] + word[3]
        i, p = slot[bit], prime[bit]
        assert base[i] % p == 0 and word[i] % p
        assert all(word[slot[b]] % prime[b] == 0 for b in single if b != bit)
        d = tuple(word[i] - base[i] for i in range(3))
        if len(pivots) < 3 and any(minors(pivots + [d])):
            pivots.append(d)
            exceptions.append(bit)
    r = len(pivots)
    index = gcd(*minors(pivots))
    marked = prod(prime[b] for b in single)
    excepted = prod(prime[b] for b in exceptions)
    assert index > 0 and index % (marked // excepted) == 0
    assert marked <= excepted * factorial(r) * height**r
    if r < 3:
        return r, [], None
    parts = [1, 1, 1]
    good = []
    for bit in single:
        if bit in exceptions:
            continue
        p = prime[bit]
        rank = 0
        if any(t % p for row in pivots for t in row):
            rank = 1
        if any(t % p for pair in combinations(pivots, 2) for t in minors(pair)):
            rank = 2
        parts[rank] *= p
        if rank == 2:
            good.append(bit)
    i, j, k = parts
    assert i*j*k*excepted == marked
    assert index % (i**3 * j**2 * k) == 0
    assert k * excepted**2 * index >= marked**2 * i
    return r, good, pivots


def smooth_fixture():
    ps = primes_below(120)
    height = 30000
    lists = []
    for i in range(4):
        palette = ps[i::4]
        lists.append([prod(s) for length in range(1, len(palette) + 1)
                      for s in combinations(palette, length) if prod(s) <= height])
    by_sum = defaultdict(list)
    for x, y in product(lists[0], lists[1]):
        by_sum[x+y].append((x, y))
    words = [(x, y, z, w) for z, w in product(lists[2], lists[3])
             for x, y in by_sum[z+w]]
    counts = [0]*4
    n_shattered = 0
    for order in [(0, 1, 2, 3), (0, 1, 3, 2),
                  (2, 3, 0, 1), (2, 3, 1, 0)]:
        slot = {1 << j: order.index(j % 4) for j in range(len(ps))
                if order.index(j % 4) < 3}
        prime = {bit: ps[bit.bit_length()-1] for bit in slot}
        masks = {}
        menu = set()
        for w in words:
            v = tuple(w[j] for j in order)
            mask = sum(b for b in slot if v[slot[b]] % prime[b] == 0)
            assert mask not in masks
            masks[mask] = v
            menu.update(subsets(mask))
        shattered = 0
        for frame in menu:
            reps = {frame & m: w for m, w in masks.items()}
            if len(reps) != 1 << frame.bit_count():
                continue
            shattered += 1
            for face in subsets(frame):
                locked = frame ^ face
                for on in subsets(locked):
                    full = on | face
                    singles = {b: reps[full ^ b] for b in bits(face)}
                    r, _, _ = check_face(reps[full], singles, prime, slot, height)
                    counts[r] += 1
        assert shattered >= len(words)
        n_shattered += shattered
    assert all(counts)
    print("smooth words", len(words), "four projected frame counts (sum)",
          n_shattered, "tested faces by rank", counts)


def crt_fixture():
    # No smoothness is asserted for these completions.
    ps = primes_below(54)
    groups = [[], [], []]
    for p in reversed(ps):
        min(groups, key=prod).append(p)
    height = 20 * max(map(prod, groups))
    assert prod(ps) > 2 * ps[-1]**2 * height**2
    prime = {1 << j: p for j, p in enumerate(ps)}
    slot = {b: next(i for i, g in enumerate(groups) if p in g)
            for b, p in prime.items()}
    full = (1 << len(ps))-1
    tables = []
    for i, g in enumerate(groups):
        modulus = prod(g)
        mask = sum(b for b in prime if slot[b] == i)
        stride = {b: (modulus//prime[b]) *
                  pow(modulus//prime[b], -1, prime[b]) for b in bits(mask)}
        start = (72*height+99)//100
        values = {}
        for subset in subsets(mask):
            target = sum(stride[b] for b in bits(mask ^ subset))
            value = start + (target - start) % modulus
            assert 72*height <= 100*value <= 78*height
            assert all(value % prime[b] == int(not (subset & b)) for b in bits(mask))
            values[subset] = value
        tables.append((mask, values))

    def witness(m):
        x, y, z = (table[m & mask] for mask, table in tables)
        w = x + y - z
        assert height < 2*w <= 2*height
        return x, y, z, w

    base = witness(full)
    singles = {b: witness(full ^ b) for b in bits(full)}
    rank, good, pivots = check_face(base, singles, prime, slot, height)
    assert rank == 3 and good

    def forms(w):
        diff = tuple(w[i]-base[i] for i in range(3))
        return [minors([a, b, diff])[0] for a, b in combinations(pivots, 2)]

    def linear(vals, t):
        return vals[0] + t*vals[1] + t*t*vals[2]

    tested = [b for b in good if prime[b] > 2*len(good)+2]
    assert tested
    t = next(t for t in range(2*len(good)+1)
             if all(linear(forms(singles[b]), t) % prime[b] for b in tested))
    n = 0
    for m in subsets(full):
        value = linear(forms(witness(m)), t)
        for b in tested:
            assert (value % prime[b] == 0) == bool(m & b)
            n += 1
    print("non-smooth CRT stress masks", 1 << len(ps), "pivot rank", rank,
          "rank-2 primes", len(good), "scalar bit checks", n)


if __name__ == "__main__":
    smooth_fixture()
    crt_fixture()
