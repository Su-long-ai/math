#!/usr/bin/env python3
"""Exact integer certificate for the A04 prime/resultant eliminant transfer.

No symbolic package is required.  For numeric y,D the eliminant is the
5x5 Sylvester determinant of a quadratic and a cubic in z.
"""


def det_bareiss(A):
    A = [row[:] for row in A]
    n = len(A)
    sign = 1
    prev = 1
    for k in range(n - 1):
        if A[k][k] == 0:
            j = next((i for i in range(k + 1, n) if A[i][k]), None)
            if j is None:
                return 0
            A[k], A[j] = A[j], A[k]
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


def P(x):
    return 2*x**3 - 3*x**2 + 5*x + 7


def pair_poly(U, x):
    return (x-U[0])*(x-U[1])


def resultant_value(U0, U1, y, D):
    # F(z)=a2 z^2+a1 z+a0.
    s0, p0 = sum(U0), U0[0]*U0[1]
    s1, p1 = sum(U1), U1[0]*U1[1]
    A0y = pair_poly(U0, y)
    A1y = pair_poly(U1, y)
    a2 = A0y - A1y
    a1 = -s0*A0y + s1*A1y
    a0 = p0*A0y - p1*A1y - D

    # G(z)=b3 z^3+b2 z^2+b1 z+b0.
    T0 = P(U0[0]) + P(U0[1])
    b3, b2, b1 = 2, -3, 5
    b0 = 7 + P(y) - T0

    S = [
        [a2, a1, a0, 0, 0],
        [0, a2, a1, a0, 0],
        [0, 0, a2, a1, a0],
        [b3, b2, b1, b0, 0],
        [0, b3, b2, b1, b0],
    ]
    return det_bareiss(S)


def R(U, V):
    x,w = U
    y,z = V
    return (x-y)*(x-z)*(w-y)*(w-z)


def check():
    U0 = (4, 11)
    U1 = (7, 15)
    p = 101

    # Genuine integer examples with nonzero t divisible by p.
    fixtures = [
        (6, 28),
        (9, 24),
        (17, 18),
        (31, 39),
    ]

    for y,z in fixtures:
        t = P(U0[0]) + P(U0[1]) - P(y) - P(z)
        assert t != 0
        assert t % p == 0

        D = R(U0, (y,z)) - R(U1, (y,z))
        H = resultant_value(U0, U1, y, D)
        assert H != 0
        assert H % p == 0

    # In a finite box, verify the claimed zero-eliminant branch is tiny
    # for this fixture.  The theorem gives <=4n; here it is empty.
    zero = []
    for y in range(1, 50):
        for z in range(1, 50):
            if y == z:
                continue
            if y in U0+U1 or z in U0+U1:
                continue
            t = P(U0[0]) + P(U0[1]) - P(y) - P(z)
            if t == 0:
                continue
            D = R(U0, (y,z)) - R(U1, (y,z))
            if resultant_value(U0, U1, y, D) == 0:
                zero.append((y,z))

    assert len(zero) <= 4*49
    print(f"fixtures={len(fixtures)}")
    print(f"zero_eliminant_box_count={len(zero)}")
    print("prime_resultant_eliminant_transfer=PASS")


if __name__ == "__main__":
    check()
