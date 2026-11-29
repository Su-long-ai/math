"""Exact finite checks for folded norm labels; no asymptotic inference."""
from collections import Counter, defaultdict
from itertools import product
import random


def add(a, b):
    result = Counter()
    for x, m in a.items():
        for y, n in b.items():
            result[x + y] += m * n
    return result


def norm(x, y):
    return x*x + x*y + y*y


def energy_outer(a, b):
    return sum(a[t] * b[t] for t in a.keys() & b.keys())


def partition(roots, p):
    roots = [a for a in roots if a % p]
    ordinary = Counter()
    slope = defaultdict(Counter)
    vertical = Counter()
    actual = defaultdict(list)
    for a, b in product(roots, repeat=2):
        if a == b:
            continue
        d, v = a-b, a**3-b**3
        ordinary[v] += 1
        if not d % p:
            assert not v % p
            vertical[v] += 1
            continue
        lam = norm(a, b) % p
        assert lam and v % p == (lam*d) % p
        slope[lam][v] += 1
        actual[lam].append((a, b))
    assert ordinary == sum(slope.values(), vertical)
    return vertical, slope, actual


def main():
    rng = random.Random(0xE825)
    checks = Counter()
    for A in [list(range(1, 46)), sorted(rng.sample(range(1, 181), 38)),
              [2+12*i for i in range(27)] + [1, 9, 20, 34, 93]]:
        for p, q in [(11, 17), (17, 23), (29, 41)]:
            vertical_p, _, _ = partition(A, p)
            _, by_slope, actual = partition(A, q)
            Dp = add(vertical_p, vertical_p)
            left = Counter()
            right = 0
            for lam, values in by_slope.items():
                Dq = add(values, values)
                assert Dq == Counter({-t:m for t,m in Dq.items()})
                left.update(Dq)
                right += sum(weight * Dq[-t] for t, weight in Dp.items())
                classes = defaultdict(set)
                for a, b in actual[lam]:
                    ap, bp = a % q, b % q
                    cp = (-ap-bp) % q
                    assert norm(ap, bp) % q == norm(bp, cp) % q == norm(cp, ap) % q == lam
                    triangle = frozenset((ap, bp, cp))
                    for vertex in triangle:
                        classes[vertex].add(triangle)
                assert all(len(c) == 1 for c in classes.values())
                checks["triangle components"] += len(classes)
                for (a,b),(c,d) in product(actual[lam], repeat=2):
                    h1, h2 = a-b, c-d
                    t = a**3-b**3+c**3-d**3
                    if t % q == 0:
                        assert (h1+h2) % q == 0
                        assert (c+d) % q in {(a+b) % q,(-a-b) % q}
                        checks["zero-level residues"] += 1
                    else:
                        assert (h1+h2) % q
                        checks["unit horizontal sum"] += 1
                    if t and t % p == 0:
                        assert (h1 % p == 0) == (h2 % p == 0)
                        checks["mixed vertical privacy"] += 1
                    Q = norm(a,b)
                    if norm(c,d) == Q and t:
                        assert t % Q == 0
                        checks["exact-norm divisor"] += 1
            assert energy_outer(Dp, left) == right
            checks["signed mixed constant coefficient"] += 1
    print(dict(checks))
    assert checks["unit horizontal sum"] > 10_000


if __name__ == "__main__":
    main()
