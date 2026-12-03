#!/usr/bin/env python3
"""Exact finite regression for the C01 tensor-realignment obstruction."""

import math


def matmul(A, B):
    return [
        [sum(A[i][k] * B[k][j] for k in range(len(B))) for j in range(len(B[0]))]
        for i in range(len(A))
    ]


def transpose(A):
    return [list(row) for row in zip(*A)]


def power_iteration_symmetric(A, steps=80):
    n = len(A)
    v = [1.0 / math.sqrt(n)] * n
    for _ in range(steps):
        w = [sum(A[i][j] * v[j] for j in range(n)) for i in range(n)]
        norm = math.sqrt(sum(x * x for x in w))
        if norm == 0:
            return 0.0
        v = [x / norm for x in w]
    Av = [sum(A[i][j] * v[j] for j in range(n)) for i in range(n)]
    return sum(v[i] * Av[i] for i in range(n))


def opnorm(A):
    AAt = matmul(A, transpose(A))
    return math.sqrt(max(0.0, power_iteration_symmetric(AAt)))


def s4_fourth(A):
    AAt = matmul(A, transpose(A))
    return sum(AAt[i][j] * AAt[j][i] for i in range(len(AAt)) for j in range(len(AAt)))


for d in range(2, 9):
    # B09-style matricization: rows=(a,b), cols=(c,d2), identity tensor.
    N = d * d
    T = [[0.0] * N for _ in range(N)]
    for a in range(d):
        for b in range(d):
            row = a * d + b
            col = a * d + b
            T[row][col] = 1.0

    # Alternate A01 realignment: rows=(a,c), cols=(b,d2).
    R = [[0.0] * N for _ in range(N)]
    for a in range(d):
        for b in range(d):
            for c in range(d):
                for d2 in range(d):
                    val = 1.0 if (a == c and b == d2) else 0.0
                    R[a * d + c][b * d + d2] = val

    nT = opnorm(T)
    nR = opnorm(R)
    s4 = s4_fourth(R)

    assert abs(nT - 1.0) < 1e-8, (d, nT)
    assert abs(nR - d) < 1e-7, (d, nR)
    # R has one singular value d, hence ||R||_{S4}^4=d^4.
    assert abs(s4 - d ** 4) < 1e-8, (d, s4)

print("b09_pairing_identity_norm=1: PASS")
print("a01_realignment_norm=d: PASS")
print("s4_four_cycle_identity=d^4: PASS")
