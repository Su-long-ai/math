#!/usr/bin/env python3
"""Congruence ledger for C04 checkpoint 99."""

for q in [101, 103, 107]:
    A = 27
    assert A % q != 0
    invA = pow(A, -1, q)
    c0 = 7
    Cexc = (2*c0*invA) % q

    zeros = [C for C in range(q) if (A*C-2*c0) % q == 0]
    assert zeros == [Cexc]

    # h is q-divisible and U is q-nonzero.
    h = q * 3
    for C in range(q):
        if C == Cexc:
            continue
        lam = A*C-2*c0
        assert lam % q != 0
        assert (lam-A*h) % q != 0

print("PASS: unique exceptional q-column; remaining divisor scores are q-units")
