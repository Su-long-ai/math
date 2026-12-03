#!/usr/bin/env python3
"""C03 checkpoint 62: weighted codegree-to-S4 lemma regression."""

import random


def s4_direct(A):
    rows=len(A)
    cols=len(A[0]) if rows else 0
    total=0.0
    for i in range(rows):
        for j in range(rows):
            ip=sum(A[i][r]*A[j][r] for r in range(cols))
            total += ip*ip
    return total


def bound(A):
    rows=len(A)
    cols=len(A[0]) if rows else 0

    # maximum common support of distinct rows
    Delta=0
    for i in range(rows):
        for j in range(i+1,rows):
            common=sum(1 for r in range(cols) if A[i][r] and A[j][r])
            Delta=max(Delta,common)

    diag=sum(
        (sum(x*x for x in row))**2
        for row in A
    )
    c=[
        sum(A[i][r]**2 for i in range(rows))
        for r in range(cols)
    ]
    return diag + Delta*sum(x*x for x in c), Delta


def main():
    rng=random.Random(0)
    for _ in range(200):
        rows=7
        cols=9
        A=[]
        for _i in range(rows):
            row=[]
            for _r in range(cols):
                row.append((rng.randint(1,4) if rng.random()<0.35 else 0))
            A.append(row)
        lhs=s4_direct(A)
        rhs,Delta=bound(A)
        assert lhs <= rhs + 1e-9, (lhs,rhs,Delta)

    print("C03 weighted codegree-to-S4 regression: PASS")


if __name__=="__main__":
    main()
