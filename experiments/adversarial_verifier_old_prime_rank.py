#!/usr/bin/env python3
"""Exact rank-sharpness regression for the positive-HS to S4 gap."""

import cmath


def matmul(A, B):
    return [
        [sum(A[i][k] * B[k][j] for k in range(len(B)))
         for j in range(len(B[0]))]
        for i in range(len(A))
    ]


def adj(A):
    return [list(row) for row in zip(*[[z.conjugate() for z in row] for row in A])]


def check_fourier_rank_sharpness(N=7, b=0.3):
    zeta = cmath.exp(2j * cmath.pi / N)
    F = [[b * zeta ** ((r * s) % N) for s in range(N)] for r in range(N)]
    FF = matmul(F, adj(F))

    for r in range(N):
        for s in range(N):
            target = N * b * b if r == s else 0
            assert abs(FF[r][s] - target) < 1e-9

    hs2 = sum(abs(z) ** 2 for row in F for z in row)
    s4_4 = sum(abs(FF[i][j]) ** 2 for i in range(N) for j in range(N))

    assert abs(hs2 - N * N * b * b) < 1e-9
    assert abs(s4_4 - N**3 * b**4) < 1e-9
    assert abs(s4_4 - hs2**2 / N) < 1e-9

    r_eff = hs2**2 / s4_4
    assert abs(r_eff - N) < 1e-9
    print("old-prime-rank-sharpness: PASS")


if __name__ == "__main__":
    check_fourier_rank_sharpness()
