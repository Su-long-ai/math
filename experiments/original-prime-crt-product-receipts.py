"""Exact finite receipts for the genuine prime chord CRT product."""
from collections import defaultdict
from itertools import product

p = 11
bank = (13, 17, 19)
t0 = 13*17*19
X = (0, *range(1, 81), t0, 2*t0)
f = lambda x: x**3 + 2*x**2 + x + 3
S = set(map(f, X))


def normalized_chords(r):
    receipts = defaultdict(list)
    for u, v in product(X, repeat=2):
        if (u-v) % r == 0 and f(u) != f(v):
            difference = f(u)-f(v)
            assert difference % r == 0
            receipts[difference//r].append((u, v))
    return receipts


def rep_set(D, r, preferred=()):
    assert all(d in D for d in preferred)
    reps = {d % r: d for d in preferred}
    assert len(reps) == len(preferred)
    for d in D:
        reps.setdefault(d % r, d)
    return tuple(reps.values())


D0 = normalized_chords(p)
lots = defaultdict(dict)
for q in bank:
    D1 = normalized_chords(q)
    special = ((f(t0)-f(2*t0))//q, (f(0)-f(2*t0))//q)
    A0, A1 = rep_set(D0, q), rep_set(D1, p, special)
    receipts = {}
    for a, b in product(A0, A1):
        score = p*a + q*b
        assert score not in receipts
        assert (score - p*a) % q == (score - q*b) % p == 0
        receipts[score] = (a, b)
    B = receipts
    assert len(B) == len(A0)*len(A1)
    sumset = {s+b for s in S for b in B}
    differences = {}
    for b, b2 in product(B, repeat=2):
        differences.setdefault(b-b2, (b, b2))
    counts = defaultdict(int)
    for x, y in product(X, repeat=2):
        t = f(x)-f(y)
        if t not in differences:
            continue
        counts[x, y] = sum((b+t) in B for b in B)
        if t % p == 0:
            continue
        z, z2 = differences[t]
        a, b = receipts[z]
        a2, b2 = receipts[z2]
        e, eq = a-a2, b-b2
        assert t == p*e+q*eq
        assert t-p*e and (t-p*e) % q == 0
        anchor_pairs = (*D0[a][0], *D0[a2][0])
        variable_pairs = (*D1[b][0], *D1[b2][0])
        assert all(x0 in X for x0 in (*anchor_pairs, *variable_pairs))
        lots[x, y][q] = (e, eq)
    assert sum(counts.values())*len(sumset) >= len(X)**2*len(B)**2

assert len(lots[t0, 0]) == len(bank)
for (x, y), book in lots.items():
    by_e = defaultdict(list)
    for q, (e, _) in book.items():
        by_e[e].append(q)
    for e, qs in by_e.items():
        product_of_primes = 1
        for q in qs:
            product_of_primes *= q
        assert (f(x)-f(y)-p*e) % product_of_primes == 0
print(f"PASS: {len(lots)} actual marked pairs have CRT product receipts, including a shared anchor across all test primes")
