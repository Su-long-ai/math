#!/usr/bin/env python3
"""A finite partial-label example. No fake label is used as a divisor."""
from itertools import combinations, permutations
from math import gcd, prod

from polylog_friable_adelic_bracket_height import factors, pair_lift


def scopes(table):
    return {p: {i for i, row in enumerate(table) if p in row}
            for p in set.union(*table)}


def costs(table, masks, top):
    js = scopes(table)
    a = prod(p**(len(j)//2) for p, j in js.items())
    d = {s: prod(p**(abs(2*len(s & j)-len(j))//2) for p, j in js.items())
         for s in masks}
    return a, d[top], {s: d[s]//gcd(d[s], d[top]) for s in masks}


def main():
    h = 18480
    xs = [6973, 8189, 8203, 8359, 8653, 8891, 9637, 10327]
    ys = [h-x for x in xs]
    px = [19, 19, 13, 13, 17, 17, 23, 23]
    py = [37, 41, 43, 29, 31, 43, 37, 31]
    rx = [47, 53, 47, 53, 59, 61, 59, 61]
    ry = [67, 71, 73, 79, 67, 71, 73, 79]
    assert not set(px+rx) & set(py+ry)
    k = len(xs)
    slots = frozenset(range(k))
    top = frozenset(range(k//2, k))
    actual, formal = [], []
    for x, y, p, q, r, s in zip(xs, ys, px, py, rx, ry):
        assert gcd(x, y) == 1
        assert x % p == y % q == 0
        assert x//p > 200 and y//q > 200
        assert factors(x) == {p, x//p}
        assert factors(y) == {q, y//q}
        assert gcd(h*x*y, r*s) == 1
        assert all(factors(v) == {v} for v in (p, q, r, s))
        actual.append({p, q})
        formal.append({p, q, r, s})
    assert all(gcd(p, h) == 1 for p in scopes(formal))
    assert all(gcd(x*y, prod(set(rx+ry))) == 1 for x, y in zip(xs, ys))
    overlaps = broken = 0
    for i, j in combinations(slots, 2):
        delta = abs(xs[i]-xs[j])
        assert delta % prod(actual[i] & actual[j]) == 0
        formal_gcd = prod(formal[i] & formal[j])
        assert formal_gcd <= delta
        overlaps += 1
        broken += int(delta % formal_gcd != 0)
    assert broken > 0
    masks = [frozenset(s) for s in combinations(slots, k//2)]
    a0, d0, raw = costs(actual, masks, top)
    _, _, filled = costs(formal, masks, top)
    ideal = 0
    for s in masks:
        assert filled[s] % raw[s] == 0
        mon = prod(xs[i] if i in s else ys[i] for i in slots)
        assert (d0*filled[s]*mon) % a0 == 0
        for moduli in (raw, filled):
            assert gcd(*(pair_lift(tuple(zip(sorted(s), perm)), moduli)
                         for perm in permutations(slots-s))) == moduli[s]
            ideal += 1
    assert raw[top] == filled[top] == 1
    print("genuine pairs, overlap bounds, nondividing formal overlaps",
          len(xs), overlaps, broken)
    print("normalized mask ledgers, projected ideals", len(masks), ideal)


if __name__ == "__main__":
    main()
