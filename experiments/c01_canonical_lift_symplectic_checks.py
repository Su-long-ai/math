#!/usr/bin/env python3
"""Exact regression for C01 checkpoint 08.

Verifies that C04's two canonical lift representatives encode the
original carry quotient t/p as an integer symplectic determinant.
"""

from itertools import product


def P(x):
    return x**3 + x


def dd(x, y):
    assert x != y
    return (P(x) - P(y)) // (x - y)


def invmod(a, p):
    return pow(a % p, -1, p)


def code(x, y, z, w, p):
    j = x - y
    jp = z - w
    q = dd(x, y)
    qp = dd(z, w)
    t = j * q - jp * qp
    assert t == P(x) - P(y) - P(z) + P(w)
    assert t % p == 0
    assert jp % p != 0
    a = (j * invmod(jp, p)) % p
    assert 1 <= a <= p - 1
    assert (qp - a * q) % p == 0
    U0 = (j - a * jp) // p
    V0 = (qp - a * q) // p
    U1 = (j - (a - p) * jp) // p
    V1 = (qp - (a - p) * q) // p
    K = t // p
    det = U0 * V1 - U1 * V0
    assert U1 - U0 == jp
    assert V1 - V0 == q
    assert det == K
    return (a, U0, V0, U1, V1, K)


# Exhaustive small physical records for several primes.  Only records on
# the p-unit canonical chart are tested.
tested = 0
for p in (5, 7, 11, 13, 17):
    A = range(1, min(p, 11))
    for x, y, z, w in product(A, repeat=4):
        if x == y or z == w:
            continue
        t = P(x) - P(y) - P(z) + P(w)
        jp = z - w
        if t == 0 or t % p != 0 or jp % p == 0:
            continue
        j = x - y
        q = dd(x, y)
        qp = dd(z, w)
        if j % p == 0 or q % p == 0 or qp % p == 0:
            continue
        code(x, y, z, w, p)
        tested += 1

assert tested > 100

# Repository B09 checkpoint-11 fixture, viewed as each alternate transition.
p = 13
# + level: Uhat0=(1,12), Vhat0=(2,11)
plus = code(1, 12, 2, 11, p)
# - level can be oriented as Uhat1=(8,5), Vhat1=(10,3)
minus = code(8, 5, 10, 3, p)
assert plus[-1] == 30
assert minus[-1] == -30
assert plus[-1] + minus[-1] == 0

print(f"canonical_symplectic_identity=PASS ({tested} records)")
print("b09_opposite_area_fixture=PASS")
