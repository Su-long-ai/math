#!/usr/bin/env python3
"""Finite regression for C04 canonical two-representative B03 code.

For p-unit four-root transitions with p | t, this checks:
  * canonical directions (1,a), (1,a-p);
  * integrality of both exact lift pairs;
  * U1-U0 = j' and V1-V0 = q;
  * exact recovery of (j,j',q,q');
  * canonical-code physical fibre <= 4.

The theorem is algebraic; finite enumeration is only a regression.
"""

from collections import defaultdict
from itertools import product


def poly(x, coeffs):
    A, B, C, D = coeffs
    return ((A * x + B) * x + C) * x + D


def secant(x, y, coeffs):
    assert x != y
    A, B, C, _ = coeffs
    return A * (x * x + x * y + y * y) + B * (x + y) + C


def inv_mod(a, p):
    return pow(a % p, -1, p)


def canonical_code(rec, p, coeffs):
    x, y, z, w = rec
    j = x - y
    jp = z - w
    if jp % p == 0:
        return None

    q = secant(x, y, coeffs)
    qp = secant(z, w, coeffs)
    t = j * q - jp * qp
    if t == 0 or t % p != 0:
        return None

    a = (j * inv_mod(jp, p)) % p
    if a == 0:
        return None

    # p | t and j == a*j' mod p imply q' == a*q mod p.
    assert (qp - a * q) % p == 0

    U0 = (j - a * jp) // p
    V0 = (qp - a * q) // p
    U1 = (j - (a - p) * jp) // p
    V1 = (qp - (a - p) * q) // p

    assert U1 - U0 == jp
    assert V1 - V0 == q

    rec_jp = U1 - U0
    rec_q = V1 - V0
    rec_j = a * rec_jp + p * U0
    rec_qp = a * rec_q + p * V0
    assert (rec_j, rec_jp, rec_q, rec_qp) == (j, jp, q, qp)

    return (a, U0, V0, U1, V1)


def check(coeffs, p, lo=1, hi=10):
    fibres = defaultdict(list)
    tested = 0

    for rec in product(range(lo, hi + 1), repeat=4):
        x, y, z, w = rec
        if x == y or z == w:
            continue
        code = canonical_code(rec, p, coeffs)
        if code is None:
            continue
        tested += 1
        fibres[code].append(rec)

    max_fibre = max((len(v) for v in fibres.values()), default=0)
    assert max_fibre <= 4, (coeffs, p, max_fibre)

    # Every fibre has exactly one recovered invariant quadruple.
    for code, rs in fibres.items():
        invs = {
            (
                x - y,
                z - w,
                secant(x, y, coeffs),
                secant(z, w, coeffs),
            )
            for x, y, z, w in rs
        }
        assert len(invs) == 1

    return tested, len(fibres), max_fibre


if __name__ == "__main__":
    cubics = [
        (1, 0, 1, 0),   # x^3 + x
        (2, 3, -5, 7),
        (-1, 4, 2, -3),
    ]
    for coeffs in cubics:
        for p in (5, 7, 11, 13):
            tested, codes, mx = check(coeffs, p)
            print(
                f"coeffs={coeffs} p={p}: "
                f"tested={tested} codes={codes} max_fibre={mx}"
            )
    print("C04 canonical two-representative code regression: PASS")
