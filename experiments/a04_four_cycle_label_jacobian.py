#!/usr/bin/env python3
"""Exact Jacobian certificate for the A04 four-cycle label map."""

from fractions import Fraction


def det_bareiss(A):
    A = [list(map(int, row)) for row in A]
    n = len(A)
    sign = 1
    prev = 1
    for k in range(n - 1):
        if A[k][k] == 0:
            pivot_row = next((i for i in range(k + 1, n)
                              if A[i][k] != 0), None)
            if pivot_row is None:
                return 0
            A[k], A[pivot_row] = A[pivot_row], A[k]
            sign *= -1
        pivot = A[k][k]
        for i in range(k + 1, n):
            for j in range(k + 1, n):
                A[i][j] = (
                    A[i][j] * pivot - A[i][k] * A[k][j]
                ) // prev
        prev = pivot
        for i in range(k + 1, n):
            A[i][k] = 0
    return sign * A[-1][-1]


def row_for_edge(edge, power):
    # Variable order:
    # x1,x2,y1,y2,c1,d1,c2,d2,c3,d3,c4,d4.
    row = [0] * 12
    for idx, value, sign in edge:
        deriv = 1 if power == 1 else power * value ** (power - 1)
        row[idx] = sign * deriv
    return row


def main():
    # Genuine t=442 witness already formalized in
    # GoldbachResearch/DisjointCycleWitness.lean.
    x1, x2, y1, y2 = 1, 9, 14, 7
    c1, d1 = 17, 12
    c2, d2 = 18, 15
    c3, d3 = 4, 2
    c4, d4 = 10, 6

    roots = [x1,x2,y1,y2,c1,d1,c2,d2,c3,d3,c4,d4]
    assert len(set(roots)) == 12

    edges = [
        [(0,x1,+1),(2,y1,-1),(4,c1,+1),(5,d1,-1)],
        [(1,x2,+1),(2,y1,-1),(6,c2,+1),(7,d2,-1)],
        [(1,x2,+1),(3,y2,-1),(8,c3,+1),(9,d3,-1)],
        [(0,x1,+1),(3,y2,-1),(10,c4,+1),(11,d4,-1)],
    ]

    def score(vals):
        return sum(sign * value**3 for _, value, sign in vals)

    assert [score(e) for e in edges] == [442, 442, 442, 442]

    # Output order: four T rows, four H rows, four Q rows.
    J = []
    for power in (3, 1, 2):
        J.extend(row_for_edge(e, power) for e in edges)

    determinant = det_bareiss(J)
    assert determinant == -22516185600
    print(f"det={determinant}")
    print("four_cycle_label_jacobian=PASS")


if __name__ == "__main__":
    main()
