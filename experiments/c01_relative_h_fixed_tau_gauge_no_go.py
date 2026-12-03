#!/usr/bin/env python3
"""Regression for C01 fixed-(t,tau) relative-H gauge no-go."""

P = lambda x: x**3 + x
p = 59

q1 = ((7, 29), (21, 45))
q2 = ((34, 38), (9, 42))
d1 = ((40, 16), (27, 26))
d2 = ((51, 13), (43, 19))

records = {"q1": q1, "q2": q2, "d1": d1, "d2": d2}


def row_level_C(rec):
    (x, y), (xp, yp) = rec
    D1 = P(x) - P(y)
    D2 = P(xp) - P(yp)
    return D1 % p, D1 - D2, (P(x) + P(yp)) % p


assert row_level_C(q1) == (4, 57820, 11)
assert row_level_C(q2) == (4, 57820, 11)
assert row_level_C(d1) == (43, 57820, 45)
assert row_level_C(d2) == (43, 57820, 45)
assert 57820 == 980 * p
assert (45 - 11) % p == 34

roots = []
for rec in records.values():
    for chord in rec:
        roots.extend(chord)

assert len(roots) == 16
assert len(set(roots)) == 16
assert len({P(x) % p for x in roots}) == 16

inv2 = pow(2, -1, p)


def midpoint_gap(chord):
    x, y = chord
    return ((x + y) * inv2 % p, (x - y) % p)


def H(src, tgt):
    (m, j), (n, s) = map(midpoint_gap, src)
    (u, r), (v, t) = map(midpoint_gap, tgt)
    assert (j - r) % p
    assert (s - t) % p
    gh = (4 - 43) % p
    return gh * (
        (u - m) * pow((j - r) % p, -1, p)
        - (v - n) * pow((s - t) % p, -1, p)
    ) % p


M = [
    [H(q1, d1), H(q1, d2)],
    [H(q2, d1), H(q2, d2)],
]

assert M == [[12, 24], [42, 34]]
curl = (M[0][0] - M[0][1] - M[1][0] + M[1][1]) % p
assert curl == 39
assert curl != 0

print("fixed exact level t=57820=980*59: PASS")
print("fixed native shift tau=34: PASS")
print("16 distinct roots and 16 distinct P residues mod 59: PASS")
print("relative-H matrix =", M)
print("rectangle curl = 39 != 0 mod 59: PASS")
print("nonzero-xi vertex-gauge factorization impossible: PASS")
