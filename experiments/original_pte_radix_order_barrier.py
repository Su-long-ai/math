"""Finite arithmetic regression for the radix PTE order obstruction."""
from collections import Counter
from itertools import combinations_with_replacement
from math import comb


def encoded(e, p, L, i):
    B = 4 * L * len(e) * p * p
    return sum(pow(i, k, p) * B ** (len(e) - 1 - j)
               for j, k in enumerate(e))


def equations(e):
    r = len(e)
    return [Counter(e[i] + e[s-i] for i in range(r) if 0 <= s-i < r)
            for s in range(2 * r - 1)]


def coefficient_checks():
    for r in range(2, 31):
        a = list(range(1, r)) + [r + 1]
        eq = equations(a)
        for s in range(r - 1):
            assert set(eq[s]) == {s + 2}
        for s in range(r - 1, 2 * r - 3):
            assert set(eq[s]) == {s + 2, s + 3}
            assert eq[s][s + 3] == 2
        assert eq[-2] == {2 * r: 2}
        assert eq[-1] == {2 * r + 2: 1}
        if r >= 4:
            b = [1] + list(range(3, r + 2))
            for s, eq_s in enumerate(equations(b)):
                if s == 0:
                    assert eq_s == {2: 1}
                elif s >= 2:
                    assert eq_s[s + 4] >= 1
                    assert eq_s.get(s + 3, 0) == (2 if s < r else 0)
                    assert sum(eq_s.values()) == eq_s[s + 4] + (2 if s < r else 0)


def blocks(r):
    a = (r - 1) // 2
    b = r - a
    e = [0] * r
    for i in range(1, a + 1):
        e[a - i] = i
    for j in range(b):
        e[r - 1 - j] = 2 * a + 1 + j
    return a, b, e


def block_coefficient_checks():
    for r in range(3, 51):
        a, b, e = blocks(r)
        eq = equations(e)
        known = set(e)
        for k in range(a + 1, 2 * a + 1):
            row = {j for j in eq[2 * a - k] if j not in known}
            assert row == {k}, (r, k, row)
            known.add(k)
        for k in range(2 * a + b + 1, 3 * a + b + 1):
            row = {j for j in eq[3 * a + r - k] if j not in known}
            assert row == {k}, (r, k, row)
            known.add(k)
        for k in range(3 * a + b + 1, 4 * a + 2 * b + 1):
            row = {j for j in eq[2 * r + 4 * a - k] if j not in known}
            assert row == {k}, (r, k, row)
            known.add(k)
        assert known == set(range(1, 4 * a + 2 * b + 1))


def witness(words, size):
    table = {}
    for w in combinations_with_replacement(words, size):
        a, b, c = (sum(x**j for x in w) for j in (1, 2, 3))
        if (a, b) in table and table[a, b] != c:
            return True
        table[a, b] = c
    return False


def exhaustive(e, p, L, indices):
    words = [encoded(e, p, L, i) for i in indices]
    assert len(words) == len(set(words))
    tested = 0
    for size in range(1, L + 1):
        seen = set()
        for w in combinations_with_replacement(words, size):
            key = (sum(w), sum(x * x for x in w))
            assert key not in seen, (e, p, size, w)
            seen.add(key)
        assert len(seen) == comb(len(words) + size - 1, size)
        tested += len(seen)
    return tested


def main():
    coefficient_checks()
    block_coefficient_checks()
    n = 0
    for r in range(2, 8):
        L = 2 * r + 1
        p = 211
        m = p // (2 * L)
        n += exhaustive(list(range(1, r)) + [r + 1], p, L,
                        [1, 2, m - 2, m - 1, m])
    for r in range(4, 10):
        L = 2 * r + 2
        p = 53
        n += exhaustive([1] + list(range(3, r + 2)), p, L,
                        [1, 2, 11, 28, 51, 52])
    for r in range(3, 10):
        a, b, e = blocks(r)
        n += exhaustive(e, 43, 4 * a + 2 * b, [1, 2, 13, 41, 42])
    assert witness(range(8), 4), "2^3-cube parity must make a true cubic defect"
    print(f"triangular coefficients through r=30 and two-block coefficients through r=50; {n} exact radix multisets; "
          "positive parity witness")


if __name__ == "__main__":
    main()
