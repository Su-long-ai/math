#!/usr/bin/env python3
"""Exact two-window scalar alignment on a genuine critical-size matching."""

from collections import Counter


def fixture(p):
    assert p >= 101 and p % 2 == 1
    h = p - 1
    r = p // 30
    b = 2 * (20 * p * h + p // 4)
    a, c, used = [], [], set()
    for t in range(1, r + 1):
        w = b + 2 * t
        for h0, center, scores in [(h, 2 * w, a), (4 * h, w, c)]:
            x, y = (center + p * h0) // 2, (center - p * h0) // 2
            assert 0 < y < x <= 50 * p**2
            assert x - y == p * h0 and x % p == y % p
            assert y not in used and x not in used
            used.update([x, y])
            k, rem = divmod(x**3 - y**3, p)
            assert rem == 0
            scores.append(k)
    assert len(set(a)) == len(set(c)) == r
    assert set(Counter(x % p for x in used).values()) == {2}
    shift = 63 * p * p * h**3 // 4
    assert all(y - x == shift for x, y in zip(a, c, strict=True))
    # It is not just equal difference sets: the full difference histograms agree.
    assert Counter(x-y for x in a for y in a) == Counter(x-y for x in c for y in c)
    return r, shift


if __name__ == "__main__":
    for p in [101, 211, 503, 1009]:
        print(p, fixture(p))
    print("PASS: exact cross-window translation, genuine matching, and no residue reuse")
