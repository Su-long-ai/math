#!/usr/bin/env python3
"""Exact finite regression for the vertex->edge replication obstruction.

For X = Z/NZ define K_J(i,j)=1/N if j=i+J.  Every fixed-J block has
Schur/operator norm 1/N and every physical edge can be given a private
edge-label copy of degree one.  Yet sum_J K_J is the rank-one averaging
matrix with norm 1.  Thus edge-label copy control plus fixed-J block
control does not imply a lossless vertex-level direct sum.
"""

from fractions import Fraction


def check(N: int) -> None:
    assert N >= 2

    # Fixed-J blocks: exactly one nonzero entry of size 1/N per row/column.
    for J in range(N):
        rows = []
        cols = []
        for i in range(N):
            row = [Fraction(0) for _ in range(N)]
            row[(i + J) % N] = Fraction(1, N)
            rows.append(sum(abs(x) for x in row))
        for j in range(N):
            col_sum = Fraction(0)
            for i in range(N):
                if j == (i + J) % N:
                    col_sum += Fraction(1, N)
            cols.append(col_sum)
        assert max(rows) == Fraction(1, N)
        assert max(cols) == Fraction(1, N)

    # Sum over all shifts: every (i,j) occurs exactly once.
    S = [[Fraction(0) for _ in range(N)] for _ in range(N)]
    for J in range(N):
        for i in range(N):
            S[i][(i + J) % N] += Fraction(1, N)

    for row in S:
        assert all(x == Fraction(1, N) for x in row)
        assert sum(row) == 1

    # The all-ones vector is an eigenvector with eigenvalue 1.
    ones = [Fraction(1) for _ in range(N)]
    image = [sum(S[i][j] * ones[j] for j in range(N)) for i in range(N)]
    assert image == ones

    # Give each edge e=(i,i+J) its own private compressed label V_e and
    # private Mellin label lambda_e.  Then both sides of the edge-label
    # incidence are unique: row degree = column degree = 1.
    edge_labels = set()
    for J in range(N):
        for i in range(N):
            e = (i, (i + J) % N)
            edge_labels.add((e, J))
    assert len(edge_labels) == N * N


if __name__ == "__main__":
    for n in (2, 3, 5, 8, 13):
        check(n)
    print("PASS: fixed-J norm scale 1/N, edge-copy degree 1, summed vertex norm scale 1.")
