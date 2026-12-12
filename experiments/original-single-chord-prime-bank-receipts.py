"""Exact finite records, not a claim about an asymptotic near-six family."""
from collections import defaultdict
from itertools import product

X = tuple(range(-8, 9))
p = 7
Q = (3, 5)
f = {x: x**3 + 2*x for x in X}
E = set()
for u, v in product(X, repeat=2):
    if (v-u) % p == 0 and f[v] != f[u]:
        E.add((f[v]-f[u])//p)


def scores(words):
    return sum(f[x] for x in words)


for r in (1, 2):
    multiplicities = defaultdict(set)
    exact = set()
    joined = defaultdict(list)
    zero = 0
    for q in Q:
        slots = tuple(product(X, repeat=r))
        classes = defaultdict(list)
        for x in X:
            classes[x % q].append(x)
        for H in classes.values():
            by_sum = defaultdict(list)
            for a, words, u in product(E, slots, H):
                by_sum[p*a + scores(words) + f[u]].append((a, words, u))
            rhs = sum(len(v)**2 for v in by_sum.values())
            assert rhs * len(by_sum) >= (len(E)*len(slots)*len(H))**2
            for bucket in by_sum.values():
                for (a, x, u), (ap, y, v) in product(bucket, repeat=2):
                    e, lam = ap-a, f[v]-f[u]
                    assert scores(x)-scores(y) == p*e+lam
                    assert (v-u) % q == lam % q == 0
                    if not lam:
                        assert (scores(x)-scores(y)) % p == 0
                        zero += 1
                        continue
                    w = scores(x)-p*e
                    assert w == scores(y)+lam
                    exact.add((q, w, y, u, v))
                    if r == 1:
                        multiplicities[(x, y, e)].add(q)
    for (x, y, e), qs in multiplicities.items():
        divisor = 1
        for q in qs:
            divisor *= q
        assert (scores(x)-scores(y)-p*e) % divisor == 0

    special = {(3, scores((0,)*(r-1)), (-3,)+(0,)*(r-1), 0, 3),
               (5, scores((0,)*(r-1)), (-5,)+(0,)*(r-1), 0, 5)}
    assert special <= exact
    selected = {}
    for row in sorted(special) + sorted(exact-special):
        q, w, y, u, v = row
        selected.setdefault((w, y), (q, u, v))
    for (w, y), (q, u, v) in selected.items():
        joined[w].append((y, q, u, v))
    physical = set()
    proper = 0
    for w, entries in joined.items():
        for (y1, q1, u1, v1), (y2, q2, u2, v2) in product(entries, repeat=2):
            if q1 == q2:
                continue
            left = (*y1, v1, u2)
            right = (*y2, v2, u1)
            assert scores(left) == scores(right)
            assert (left, right) not in physical
            physical.add((left, right))
            proper += sorted(left) != sorted(right)
    assert E and exact and zero and proper
    print(f"PASS r={r}: {len(exact)} exact chord tags, "
          f"{len(selected)} deduplicated shores, "
          f"{len(physical)} distinct cross-prime solutions ({proper} proper)")
