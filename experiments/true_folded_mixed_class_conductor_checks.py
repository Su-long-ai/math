"""Exact finite checks for mixed classes/private shifts and shared conductors.

This does not test asymptotic lattice or divisor bounds.
"""

from fractions import Fraction
from itertools import combinations
from math import gcd, lcm


def factor(z):
    z = abs(z)
    assert z
    result = {}
    k = 2
    while k * k <= z:
        while z % k == 0:
            result[k] = result.get(k, 0) + 1
            z //= k
        k += 1
    if z > 1:
        result[z] = result.get(z, 0) + 1
    return result


def core(z, m):
    z = Fraction(z)
    assert z
    num, den = factor(z.numerator), factor(z.denominator)
    out = -1 if m % 2 == 0 and z < 0 else 1
    for p in num.keys() | den.keys():
        out *= p ** ((num.get(p, 0) - den.get(p, 0)) % m)
    return out


def check_public_exclusions(x, y):
    a, b, c, d = x
    a1, b1, c1, d1 = y
    left, right = (a, d, b1, c1), (a1, d1, b, c)
    assert len(set(left + right)) == 8
    assert sum(left) != sum(right)
    for k in (1, 2):
        assert {v**k + w**k for v, w in combinations(left, 2)}.isdisjoint(
            v**k + w**k for v, w in combinations(right, 2)
        )
    cube_values = {v**3 for v in range(2 * max(left + right) + 1)}
    assert all(
        sum(v**3 for v in triple) not in cube_values
        for side in (left, right)
        for triple in combinations(side, 3)
    )


def native_check(quad, p, q):
    a, b, c, d = quad
    for h in (a - b, c - d):
        assert h % p == 0 and h % (p * p) != 0
    for h in (a - c, b - d):
        assert h % q == 0 and h % (q * q) != 0
    assert (a * a - b * b) % q != 0
    A, B, s, t = a + d, b + c, d - a, b - c
    assert A * B % q != 0 and (A - B) % (p * q) == 0
    C, N = A**3 - B**3, 3 * (A * s * s - B * t * t)
    D = a**3 + d**3 - b**3 - c**3
    assert D and N and C + N == 4 * D
    g = gcd(A, B)
    assert 4 * D % g == 0
    I, J = A // g, B // g
    F = I * I + I * J + J * J
    assert 3 % gcd(abs(I - J), F) == 0
    return D, C, N, I, J, F


def affine_checks():
    for D in (-35, -1, 8, 21):
        coeffs = ((1, 0), (-1, 1), (2, -3), (7, 2))
        dets = [a * d - b * c for (a, b), (c, d) in combinations(coeffs, 2)]
        conductor = abs(4 * D)
        for det in dets:
            assert det
            conductor *= abs(det)
        for C in range(-100, 101):
            L = [a * C + 4 * b * D for a, b in coeffs]
            if not all(L):
                continue
            for U, V in combinations(L, 2):
                assert conductor % gcd(U, V) == 0
            product = Fraction(L[0] * L[1] ** 2 * L[3] ** 3, L[2])
            for m in (2, 3, 5):
                assert core(product * Fraction(5, 11) ** m, m) == core(product, m)
                pc = factor(core(product, m))
                for j, e in enumerate((1, 2, -1, 3)):
                    if gcd(e, m) > 1:
                        continue
                    for prime, val in factor(L[j]).items():
                        if conductor % prime:
                            assert pc.get(prime, 0) == e * val % m


def conductor_fixture():
    p, q = 5, 7
    x, y = (180, 360, 166, 276), (50, 415, 386, 471)
    check_public_exclusions(x, y)
    assert (x[0] % p, x[2] % p) == (y[0] % p, y[2] % p) == (0, 1)
    D, C, N, I, J, F = native_check(x, p, q)
    D1, C1, N1, I1, J1, F1 = native_check(y, p, q)
    assert D == D1 == -24373720
    d = gcd(F, F1)
    assert d == 1303
    assert F != F1 and core(F, 3) != core(F1, 3)
    assert core(C, 2) != core(C1, 2) and core(C, 3) != core(C1, 3)
    for U, V in ((I, J), (I1, J1)):
        t = U * pow(V, -1, d) % d
        assert (t * t + t + 1) % d == 0
        assert gcd(t - 1, d) == 1  # diagonal line pitch is the whole d
        K = lcm(p, q)
        assert gcd(K, d) == 1
        for residue in range(K):
            # (d*index, 0) realizes every I-J class on this directed ideal.
            index = pow(d, -1, K) * residue % K
            assert (d * index) % K == residue
    # A fixed two-factor affine tag can agree while both individual
    # classes differ. This constructed tag is NOT the actual product CN.
    def tag(c):
        return c * (4 * D * (C + C1 - c))
    assert tag(C) == tag(C1) != 0


if __name__ == "__main__":
    affine_checks()
    conductor_fixture()
    print("Mixed affine class identities and true off-class conductor fixture passed.")
