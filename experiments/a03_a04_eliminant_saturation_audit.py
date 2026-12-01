#!/usr/bin/env python3
"""Exact regression for the A03 audit of A04's second eliminant.

The fixture is
    P(x)=x^3,
    U0=(1,4), U1=(2,6), U2=(3,8), V=(5,7).

For D1=87, D2=48 the first eliminants specialize to two degree-eight
integer polynomials in Y.  Their Sylvester determinant is K(D1,D2).
The regression checks:
  * t=-403=-13*31;
  * v_31(K)=2;
  * K is divisible by t^2;
  * (K/t^2) mod 31 = 24 != 0.

Thus the assigned prime 31 disappears after saturation by the unavoidable
scalar-square factor.
"""

def bareiss_det(A):
    A = [list(map(int, row)) for row in A]
    n = len(A)
    sign = 1
    prev = 1
    for k in range(n - 1):
        if A[k][k] == 0:
            swap = next((i for i in range(k + 1, n) if A[i][k] != 0), None)
            if swap is None:
                return 0
            A[k], A[swap] = A[swap], A[k]
            sign = -sign
        pivot = A[k][k]
        for i in range(k + 1, n):
            for j in range(k + 1, n):
                num = A[i][j] * pivot - A[i][k] * A[k][j]
                assert num % prev == 0
                A[i][j] = num // prev
        for i in range(k + 1, n):
            A[i][k] = 0
        prev = pivot
    return sign * A[-1][-1]


def resultant(f, g):
    # f,g are coefficient lists in descending degree order.
    m = len(f) - 1
    n = len(g) - 1
    rows = []
    for i in range(n):
        rows.append([0] * i + list(f) + [0] * (n - 1 - i))
    for i in range(m):
        rows.append([0] * i + list(g) + [0] * (m - 1 - i))
    return bareiss_det(rows)


def valuation(n, p):
    n = abs(n)
    e = 0
    while n and n % p == 0:
        n //= p
        e += 1
    return e


def main():
    # H_01(Y,87), descending coefficients.
    h1 = [
        621, -9729, 58979, -181848, 603909,
        -2657155, 5309955, 696480, -9058535,
    ]

    # H_02(Y,48), descending coefficients.
    h2 = [
        6048, -116928, 919784, -3738288, 10232352,
        -33082600, 105694416, -180102432, 107112448,
    ]

    K = resultant(h1, h2)

    t = 65 - 5**3 - 7**3
    assert t == -403
    assert t == -13 * 31

    expected = (
        2065881796677792405226666572470021504730429782545620369676819210844687999749324800
    )
    assert K == expected

    assert valuation(t, 31) == 1
    assert valuation(K, 31) == 2
    assert K % (t * t) == 0

    saturated = K // (t * t)
    assert saturated % 31 == 24
    assert saturated % 31 != 0

    print("A03 A04-eliminant saturation audit: PASS")
    print("t =", t)
    print("v31(K) =", valuation(K, 31))
    print("(K/t^2) mod 31 =", saturated % 31)


if __name__ == "__main__":
    main()
