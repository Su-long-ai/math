"""Exact finite checks; not a test of the asymptotic inverse or missing upper."""
from collections import Counter
from itertools import product


def convolution(r, s):
    out = Counter()
    for x, wx in r.items():
        for y, wy in s.items():
            out[x + y] += wx * wy
    return out


def difference_counts(A, P, stride=None):
    return Counter(
        P(x) - P(y)
        for x, y in product(A, repeat=2)
        if stride is None or (x != y and (x - y) % stride == 0)
    )


def counts_and_checks(A, P):
    all_chords = difference_counts(A, P)
    R = convolution(all_chords, all_chords)
    T = sum(w**2 for w in R.values())
    B = sum(w**2 for w in all_chords.values())
    assert R[0] == B
    primes = (5, 11, 17)
    deleted = {
        p: frozenset(x for x in A if x % p == 0
                     or sum(y % p == x % p for y in A) > 4)
        for p in primes
    }
    deleted_mass = 0
    for p in primes:
        bad_r = difference_counts(deleted[p], P)
        bad_R = convolution(bad_r, bad_r)
        deleted_mass += sum(w**2 for w in bad_R.values())
    assert deleted_mass <= max(sum(x in deleted[p] for p in primes) for x in A) * T

    r = {p: difference_counts(A - deleted[p], P, p) for p in primes}
    rp = {p: convolution(r[p], r[p]) for p in primes}
    for p in primes:
        support = [d for d in R if d % p == 0]
        assert all(d % p == 0 for d in rp[p])
        j = sum(rp[p][d] * R[d] for d in support)
        assert j * j <= sum(rp[p][d] ** 2 for d in support) * sum(R[d] ** 2 for d in support)
    for p, q in ((5, 11), (5, 17), (11, 17)):
        mixed = sum(w * rp[q][d] for d, w in rp[p].items())
        assert mixed == sum(w * rp[q][d] for d, w in rp[p].items() if d % (p * q) == 0)
        if P(2) == 8 and P(1) == 1:
            for a, b, c, e in product(A - deleted[p], repeat=4):
                if a == b or c == e or (a - b) % p or (c - e) % p:
                    continue
                v, w = P(a) - P(b), P(c) - P(e)
                if (v + w) % q == 0:
                    assert (v % q == 0) == (w % q == 0)
                    assert (v % q == 0) == ((a - b) % q == 0)
                    assert (w % q == 0) == ((c - e) % q == 0)
    return T


A0 = frozenset([2, 3, 7, 9, 13, 14, 19, 22, 25, 31, 35, 41,
               47, 56, 68, 72, 77, 83, 112, 123, 131, 167])
assert counts_and_checks(A0, lambda x: x**3) > 0
assert counts_and_checks(A0, lambda x: 2*x**3 - 5*x**2 + 17*x - 2) > 0
print("Exact stride, deletion, shared-prime, and weighted energy checks passed.")
