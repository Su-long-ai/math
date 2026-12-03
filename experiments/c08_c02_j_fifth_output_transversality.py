#!/usr/bin/env python3
"""C08 stress test: ordinary defect / C02 J as a fifth aggregate-center output.

Uses the three exact rank-two Jacobians from the verified F_23 aggregate-center
regression.  For every legal fourth center root, complete the center record at
its fixed exact level and test whether dh raises rank 2 -> 3.
"""

P = 23
KAPPA = 1
TARGET_ROOTS = {1, 2, 3, 5, 7, 9, 11, 13}

RANK_TWO = [
    (
        (10, 17, 13),
        [
            [1, 14, 4],
            [13, 22, 4],
            [10, 7, 7],
            [13, 5, 15],
        ],
    ),
    (
        (10, 21, 18),
        [
            [4, 1, 9],
            [14, 4, 11],
            [5, 2, 15],
            [21, 18, 19],
        ],
    ),
    (
        (16, 18, 12),
        [
            [17, 4, 22],
            [21, 5, 19],
            [15, 20, 7],
            [18, 19, 18],
        ],
    ),
]


def poly(x):
    return (x**3 + KAPPA * x) % P


def dpoly(x):
    return (3 * x * x + KAPPA) % P


def rank_mod(matrix):
    a = [[x % P for x in row] for row in matrix]
    m = len(a)
    n = len(a[0])
    rank = 0

    for col in range(n):
        pivot = next(
            (i for i in range(rank, m) if a[i][col] % P),
            None,
        )
        if pivot is None:
            continue

        a[rank], a[pivot] = a[pivot], a[rank]
        inv = pow(a[rank][col], -1, P)
        a[rank] = [(x * inv) % P for x in a[rank]]

        for i in range(m):
            if i == rank or a[i][col] == 0:
                continue
            factor = a[i][col]
            a[i] = [
                (a[i][j] - factor * a[rank][j]) % P
                for j in range(n)
            ]

        rank += 1

    return rank


def defect_gradient(x, j1, j2, x2):
    """dh on the fixed-t completion P(x)-P(x-j1)-P(x-j2)+P(x2)=t."""

    a = (x - j1) % P
    b = (x - j2) % P

    denom = dpoly(x2)
    if denom == 0:
        raise ZeroDivisionError

    inv = pow(denom, -1, P)

    dx2_dx = (
        -dpoly(x) + dpoly(a) + dpoly(b)
    ) * inv % P
    dx2_dj1 = -dpoly(a) * inv % P
    dx2_dj2 = -dpoly(b) * inv % P

    return [
        (-1 + dx2_dx) % P,
        (1 + dx2_dj1) % P,
        (1 + dx2_dj2) % P,
    ]


def main():
    total = 0
    transverse = 0
    failures = []

    for (x, j1, j2), jac in RANK_TWO:
        assert rank_mod(jac) == 2

        a = (x - j1) % P
        b = (x - j2) % P

        for x2 in range(P):
            center_roots = {x, a, b, x2}
            if len(center_roots) != 4:
                continue
            if x2 in TARGET_ROOTS:
                continue
            if dpoly(x2) == 0:
                continue

            t = (
                poly(x) - poly(a) - poly(b) + poly(x2)
            ) % P
            if t == 0:
                continue

            dh = defect_gradient(x, j1, j2, x2)
            new_rank = rank_mod(jac + [dh])

            total += 1
            if new_rank == 3:
                transverse += 1
            else:
                failures.append((x, j1, j2, x2, t, dh))

    assert total == 35
    assert transverse == 34
    assert failures == [
        (16, 18, 12, 0, 6, [5, 11, 21])
    ]

    # Explicit fully live transverse completion used in the note.
    x, j1, j2, x2 = 10, 17, 13, 8
    jac = RANK_TWO[0][1]
    a = (x - j1) % P
    b = (x - j2) % P
    t = (poly(x) - poly(a) - poly(b) + poly(x2)) % P
    h = (j1 + j2 - x + x2) % P
    dh = defect_gradient(x, j1, j2, x2)

    assert t == 1
    assert h == 5
    assert dh == [3, 5, 3]
    assert rank_mod(jac + [dh]) == 3

    # Psi_t'(h) = (4h^3 + 8*kappa*h - 4t)/3.
    psi_prime = (
        (4 * h**3 + 8 * KAPPA * h - 4 * t)
        * pow(3, -1, P)
    ) % P
    assert psi_prime == 10
    assert psi_prime != 0

    print("rank-two points:", len(RANK_TWO))
    print("legal fixed-t fourth-root completions:", total)
    print("defect-transverse completions:", transverse)
    print("only failure:", failures[0])
    print("explicit witness: t=1, h=5, dh=(3,5,3), Psi'_t(h)=10")
    print("PASS")


if __name__ == "__main__":
    main()
