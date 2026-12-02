#!/usr/bin/env python3
"""Exact regression for B07's three-edge prediction and hot-divisor control.

Checks the ten-root orientation, the outer eight-root collision, the middle
same-level record, the exact residual identity t=D1+D2+R, and the m=11
hot-divisor countercontrol. Standard library only; not an asymptotic proof.
"""

P = lambda x: x**3
P0 = 101
T = 187759

FIXTURES = {
    2: (
        (1, 57, 113, 122),
        (54, 57, 8, 60),
        (54, 17, 16, 34),
    ),
    3: (
        (1, 57, 113, 122),
        (79, 57, 50, 17),
        (79, 22, 74, 48),
    ),
    5: (
        (1, 113, 57, 122),
        (96, 113, 32, 92),
        (96, 89, 2, 20),
    ),
    7: (
        (1, 57, 113, 122),
        (79, 57, 50, 17),
        (79, 74, 22, 48),
    ),
    11: (
        (3, 18, 125, 129),
        (96, 18, 98, 63),
        (96, 94, 32, 55),
    ),
}


def check(modulus, records):
    r1, r2, r3 = records
    assert all(P(x) - P(y) - P(a) + P(b) == T
               for x, y, a, b in records)

    X1, X2, a1, b1 = r1
    X3, X4, a3, b3 = r3
    # The middle native record shares the right vertex of r1 and
    # the left vertex of r3, so its stored orientation is (X3, X2, a2, b2).
    assert r2[0] == X3 and r2[1] == X2
    a2, b2 = r2[2], r2[3]

    roots = [root for edge in records for root in edge]
    assert len(set(roots)) == 10

    lhs = P(X1) + P(b1) + P(X4) + P(a3)
    rhs = P(X2) + P(a1) + P(X3) + P(b3)
    assert lhs == rhs

    D1 = P(b1) - P(b2)
    D2 = P(a2) - P(a3)
    R = P(X1) - P(X4) - P(a1) + P(b3)
    assert T == D1 + D2 + R
    assert D1 != 0 and D2 != 0
    assert D1 % modulus == 0 and D2 % modulus == 0
    assert D1 % P0 != 0 and D2 % P0 != 0

    return D1, D2, R, lhs


def main():
    for modulus, records in FIXTURES.items():
        D1, D2, R, outer_value = check(modulus, records)
        print("three-edge", modulus, D1, D2, R, outer_value)

    # Mandatory hot-divisor countercontrol: 11 divides t and both turns,
    # although both turns remain units modulo the native prime 101.
    D1, D2, _, _ = check(11, FIXTURES[11])
    assert T % 11 == 0 and D1 % 11 == 0 and D2 % 11 == 0
    assert T % P0 == 0 and D1 % P0 != 0 and D2 % P0 != 0
    print("hot-divisor-11: PASS")
    print("B07 three-edge prediction regression: PASS")


if __name__ == "__main__":
    main()
