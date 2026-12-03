#!/usr/bin/env python3
"""C03 checkpoint 93.

Checks:
1. the universal c9 = 6*Dc^2*c5 relation is preserved by composition;
2. on the native alternating (+,-,+) three-edge fixture, the Jacobian of
   (c2,c5,c8,c10) has rank four while (c2,c5,c8) has rank three.

Uses exact rational dual arithmetic only.
"""

from fractions import Fraction
import math
import itertools

DIM = 6
N = 10


class Dual:
    __slots__ = ("v", "g")

    def __init__(self, v, g=None):
        self.v = v if isinstance(v, Fraction) else Fraction(v)
        self.g = list(g) if g is not None else [Fraction(0)] * DIM

    def __add__(self, other):
        other = dual(other)
        return Dual(self.v + other.v, [a + b for a, b in zip(self.g, other.g)])

    __radd__ = __add__

    def __neg__(self):
        return Dual(-self.v, [-x for x in self.g])

    def __sub__(self, other):
        return self + (-dual(other))

    def __rsub__(self, other):
        return dual(other) - self

    def __mul__(self, other):
        other = dual(other)
        return Dual(
            self.v * other.v,
            [a * other.v + self.v * b for a, b in zip(self.g, other.g)],
        )

    __rmul__ = __mul__

    def inv(self):
        return Dual(1 / self.v, [-a / (self.v * self.v) for a in self.g])

    def __truediv__(self, other):
        return self * dual(other).inv()

    def __rtruediv__(self, other):
        return dual(other) / self

    def __pow__(self, n):
        if n == 0:
            return Dual(1)
        if n < 0:
            return self.inv() ** (-n)
        out, base = Dual(1), self
        while n:
            if n & 1:
                out = out * base
            base = base * base
            n //= 2
        return out


def dual(x):
    return x if isinstance(x, Dual) else Dual(x)


def basis(value, i):
    g = [Fraction(0)] * DIM
    g[i] = Fraction(1)
    return Dual(value, g)


def edge_coeffs(B, L, K, Dc):
    alpha = B + 1
    A1 = (L + alpha) ** 2 - L**2 - 1
    A2 = (L + alpha) ** 3 - L**3 - 1
    ds = {}
    for m in range(2, N + 1):
        e = 2 - m
        known = Dual(0)
        items = list(ds.items())
        for i, di in items:
            for j, dj in items:
                for k, dk in items:
                    if -(i + j + k) == e:
                        known += A2 * di * dj * dk
        for i, di in items:
            for j, dj in items:
                if 1 - i - j == e:
                    known += 3 * A1 * di * dj
        for i, di in items:
            if -i == e:
                known += 3 * B * Dc * di
        rhs = Dual(3 * K) if e == 0 else Dual(0)
        ds[m] = (rhs - known) / (3 * B)
    return ds


def poly_mul(a, b, maxdeg):
    out = {}
    for i, ai in a.items():
        for j, bj in b.items():
            if i + j <= maxdeg:
                out[i + j] = out.get(i + j, Dual(0)) + ai * bj
    return out


def neg_binom(m, k):
    return Fraction(((-1) ** k) * math.comb(m + k - 1, k))


def compose(current, ds):
    out = dict(current)
    u = {e + 1: c for e, c in current.items()}
    for m, dm in ds.items():
        series = {0: Dual(1)}
        upow = {0: Dual(1)}
        for k in range(1, (N - m) // 3 + 2):
            upow = poly_mul(upow, u, N - m)
            if not upow:
                break
            coeff = neg_binom(m, k)
            for e, v in upow.items():
                if e <= N - m:
                    series[e] = series.get(e, Dual(0)) + coeff * v
        for e, v in series.items():
            if m + e <= N:
                out[m + e] = out.get(m + e, Dual(0)) + dm * v
    return out


def determinant(M):
    A = [row[:] for row in M]
    n = len(A)
    det = Fraction(1)
    for i in range(n):
        pivot = next((r for r in range(i, n) if A[r][i]), None)
        if pivot is None:
            return Fraction(0)
        if pivot != i:
            A[i], A[pivot] = A[pivot], A[i]
            det = -det
        p = A[i][i]
        det *= p
        for j in range(i + 1, n):
            A[i][j] /= p
        for r in range(i + 1, n):
            q = A[r][i]
            if q:
                for j in range(i + 1, n):
                    A[r][j] -= q * A[i][j]
                A[r][i] = 0
    return det


def main():
    Dc = Fraction(1)
    BL = [
        (basis(1, 0), basis(1, 1)),
        (basis(2, 2), basis(1, 3)),
        (basis(3, 4), basis(1, 5)),
    ]
    signs = (1, -1, 1)

    current = {}
    for i, (B, L) in enumerate(BL):
        current = compose(current, edge_coeffs(B, L, signs[i], Dc))

    # Universal passive identity on this composite.
    assert current[9].v == 6 * Dc * Dc * current[5].v
    assert current[9].g == [6 * Dc * Dc * x for x in current[5].g]

    M3 = [[current[e].g[j] for j in (0, 1, 2)] for e in (2, 5, 8)]
    det3 = determinant(M3)
    assert det3 == Fraction(875, 4)

    M4 = [
        [current[e].g[j] for j in (0, 1, 2, 3)]
        for e in (2, 5, 8, 10)
    ]
    det4 = determinant(M4)
    assert det4 == Fraction(1791, 32)

    print("C03 order-10 return-coordinate regression: PASS")
    print("det(c2,c5,c8)/(B1,L1,B2) =", det3)
    print("det(c2,c5,c8,c10)/(B1,L1,B2,L2) =", det4)


if __name__ == "__main__":
    main()
