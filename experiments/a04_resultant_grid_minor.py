#!/usr/bin/env python3
"""Exact regression for the A04 centered resultant minor."""


def resultant(U, V):
    x, w = U
    y, z = V
    return (x - y) * (x - z) * (w - y) * (w - z)


def det_bareiss(A):
    """Exact determinant of an integer matrix via fraction-free Bareiss."""
    A = [row[:] for row in A]
    n = len(A)
    if n == 0:
        return 1
    sign = 1
    prev = 1
    for k in range(n - 1):
        if A[k][k] == 0:
            pivot = next((i for i in range(k + 1, n) if A[i][k] != 0), None)
            if pivot is None:
                return 0
            A[k], A[pivot] = A[pivot], A[k]
            sign *= -1
        pivot = A[k][k]
        for i in range(k + 1, n):
            for j in range(k + 1, n):
                A[i][j] = (A[i][j] * pivot - A[i][k] * A[k][j]) // prev
        prev = pivot
        for i in range(k + 1, n):
            A[i][k] = 0
    return sign * A[-1][-1]


def check_grid(outer, inner):
    assert len(outer) == 6
    assert len(inner) == 6
    roots = [x for U in outer for x in U] + [x for V in inner for x in V]
    assert len(set(roots)) == 24

    R = [[resultant(U, V) for V in inner] for U in outer]
    C = [
        [R[i][j] - R[i][0] - R[0][j] + R[0][0] for j in range(1, 6)]
        for i in range(1, 6)
    ]
    assert det_bareiss(C) == 0
    return C


if __name__ == "__main__":
    roots = list(range(1, 25))
    outer = [(roots[2*i], roots[2*i+1]) for i in range(6)]
    inner = [(roots[12+2*i], roots[12+2*i+1]) for i in range(6)]
    C = check_grid(outer, inner)
    print("centered_5x5_det=0")
    print("rows=5 cols=5")
    print("resultant_rank4_grid=PASS")
