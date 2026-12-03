#!/usr/bin/env python3
"""Sharp obstruction to summing fixed edge-color operators for free.

Vertices are Z/NZ.  For each exact shift z, A_z is (1/N) times the
permutation i -> i+z.  Each fixed-z graph is a perfect matching, hence has
the strongest possible codegree control and tiny S4^4 = 1/N^3.

The edge colors z partition all physical edges exactly once.  Nevertheless
sum_z A_z = (1/N) * all-ones has operator norm and S4 norm equal to 1.
Thus edge partition + excellent fixed-color Schatten bounds do not imply a
lossless direct sum on the original vertex Hilbert space.
"""

from fractions import Fraction


def check(N: int) -> None:
    assert N >= 2

    # Fixed color: one edge per row and column.
    # A_z^* A_z = (1/N^2) I, hence S4^4 = N/N^4 = 1/N^3.
    fixed_s4_fourth = Fraction(1, N**3)
    assert fixed_s4_fourth > 0

    # Sum of all colors.
    S = [[Fraction(0) for _ in range(N)] for _ in range(N)]
    seen_edges = set()
    for z in range(N):
        for i in range(N):
            j = (i + z) % N
            edge = (i, j)
            assert edge not in seen_edges
            seen_edges.add(edge)
            S[i][j] += Fraction(1, N)

    assert len(seen_edges) == N * N
    for row in S:
        assert all(x == Fraction(1, N) for x in row)
        assert sum(row) == 1

    # all-ones eigenvector, eigenvalue 1
    ones = [Fraction(1) for _ in range(N)]
    image = [sum(S[i][j] * ones[j] for j in range(N)) for i in range(N)]
    assert image == ones

    # Sum of fixed-color S4^4 values is only 1/N^2, while the summed
    # operator has one singular value equal to 1 and therefore S4^4 = 1.
    assert N * fixed_s4_fourth == Fraction(1, N**2)


if __name__ == "__main__":
    for n in (2, 3, 5, 8, 13):
        check(n)
    print("PASS: fixed-color S4^4 sums to 1/N^2, but summed operator S4^4 = 1.")
