#!/usr/bin/env python3
"""C03 checkpoint 63: same-row-state diagonal S4 closure."""

import random


def main():
    rng=random.Random(1)
    for _ in range(200):
        rows=8
        cols=10
        A=[
            [
                (rng.randint(1,5) if rng.random()<0.35 else 0)
                for _c in range(cols)
            ]
            for _r in range(rows)
        ]

        row_l2=[
            sum(x*x for x in row)
            for row in A
        ]
        diagonal=sum(x*x for x in row_l2)
        total=sum(row_l2)

        assert diagonal <= total*total + 1e-12

        col_l2=[
            sum(A[i][j]**2 for i in range(rows))
            for j in range(cols)
        ]
        assert abs(total-sum(col_l2)) < 1e-12

    print("C03 same-state S4 diagonal closure: PASS")


if __name__=="__main__":
    main()
