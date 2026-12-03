#!/usr/bin/env python3
"""Exact regression for C01 two-edge all-unity composition Jacobian.

Standard library only.  Uses first-order dual numbers over Fraction and a
truncated Laurent-series composition to recover the Jacobian of
(c2,c5,c8,c11) with respect to (B1,L1,B2,L2).
"""

from fractions import Fraction
from itertools import permutations


NVAR = 4
ORDER = 11


class Dual:
    __slots__ = ("v", "d")

    def __init__(self, v, d=None):
        self.v = Fraction(v)
        self.d = tuple(Fraction(0) for _ in range(NVAR)) if d is None else tuple(d)

    @staticmethod
    def var(v, i):
        d = [Fraction(0) for _ in range(NVAR)]
        d[i] = Fraction(1)
        return Dual(v, d)

    def __add__(self, other):
        other = lift(other)
        return Dual(self.v + other.v, [a + b for a, b in zip(self.d, other.d)])

    __radd__ = __add__

    def __neg__(self):
        return Dual(-self.v, [-a for a in self.d])

    def __sub__(self, other):
        return self + (-lift(other))

    def __rsub__(self, other):
        return lift(other) - self

    def __mul__(self, other):
        other = lift(other)
        return Dual(
            self.v * other.v,
            [a * other.v + self.v * b for a, b in zip(self.d, other.d)],
        )

    __rmul__ = __mul__

    def inv(self):
        if self.v == 0:
            raise ZeroDivisionError
        return Dual(
            1 / self.v,
            [-a / (self.v * self.v) for a in self.d],
        )

    def __truediv__(self, other):
        return self * lift(other).inv()

    def __rtruediv__(self, other):
        return lift(other) / self

    def __pow__(self, n):
        if n < 0:
            return (self.inv()) ** (-n)
        out = Dual(1)
        base = self
        while n:
            if n & 1:
                out = out * base
            base = base * base
            n >>= 1
        return out


def lift(x):
    return x if isinstance(x, Dual) else Dual(x)


def shape(B, L):
    alpha = B + 1
    A1 = 2 * alpha * L + alpha * alpha - 1
    A2 = 3 * alpha * L * L + 3 * alpha * alpha * L + alpha ** 3 - 1
    return A1, A2


def edge_coeffs(B, L, K, Dc):
    """Unit-branch coefficients W' = W + sum d_n W^{-n} through n=11."""
    A1, A2 = shape(B, L)
    return {
        2: K / B,
        3: Dual(0),
        4: -Dc * K / B,
        5: -A1 * K ** 2 / B ** 3,
        6: Dc ** 2 * K / B,
        7: 3 * A1 * Dc * K ** 2 / B ** 3,
        8: 2 * A1 ** 2 * K ** 3 / B ** 5
           - A2 * K ** 3 / (3 * B ** 4)
           - Dc ** 3 * K / B,
        9: -6 * A1 * Dc ** 2 * K ** 2 / B ** 3,
        10: Dc * K * (
            -30 * A1 ** 2 * K ** 2
            + 4 * A2 * B * K ** 2
            + 3 * B ** 4 * Dc ** 3
        ) / (3 * B ** 5),
        11: 5 * A1 * K ** 2 * (
            -3 * A1 ** 2 * K ** 2
            + A2 * B * K ** 2
            + 6 * B ** 4 * Dc ** 3
        ) / (3 * B ** 7),
    }


def poly_mul(a, b, maxdeg):
    out = {}
    for i, ai in a.items():
        for j, bj in b.items():
            if i + j <= maxdeg:
                out[i + j] = out.get(i + j, Dual(0)) + ai * bj
    return out


def binom_neg(n, m):
    # (-n choose m) = (-1)^m (n+m-1 choose m)
    if m == 0:
        return Fraction(1)
    num = 1
    den = 1
    for j in range(m):
        num *= n + j
        den *= j + 1
    return Fraction((-1) ** m * num, den)


def inv_power_series(d1, n, maxdeg):
    """Return coefficients of F1(W)^(-n) in x=1/W through x^maxdeg."""
    # F1 = x^-1 (1 + u), u=sum d_j x^(j+1)
    u = {j + 1: dj for j, dj in d1.items() if j + 1 <= maxdeg}
    base = {0: Dual(1)}
    result = {0: Dual(1)}
    upow = {0: Dual(1)}
    # u starts at x^3, so this many terms suffice.
    for m in range(1, maxdeg // 3 + 2):
        upow = poly_mul(upow, u, maxdeg)
        coeff = binom_neg(n, m)
        for e, val in upow.items():
            result[e] = result.get(e, Dual(0)) + coeff * val
    # multiply by x^n
    return {e + n: val for e, val in result.items() if e + n <= maxdeg}


def compose_coeffs(d1, d2):
    # F2(F1)=F1+sum_n d2[n] F1^{-n}
    out = {n: c for n, c in d1.items()}
    for n, coeff in d2.items():
        invn = inv_power_series(d1, n, ORDER)
        for e, val in invn.items():
            out[e] = out.get(e, Dual(0)) + coeff * val
    return out


def det4(mat):
    total = Fraction(0)
    for p in permutations(range(4)):
        inv = sum(p[i] > p[j] for i in range(4) for j in range(i + 1, 4))
        term = Fraction(-1 if inv % 2 else 1)
        for i in range(4):
            term *= mat[i][p[i]]
        total += term
    return total


for K0 in (1, 2, 3):
    for Dc0 in (-7, 0, 5):
        B1 = Dual.var(1, 0)
        L1 = Dual.var(1, 1)
        B2 = Dual.var(2, 2)
        L2 = Dual.var(1, 3)
        K = Dual(K0)
        Dc = Dual(Dc0)

        d1 = edge_coeffs(B1, L1, K, Dc)
        d2 = edge_coeffs(B2, L2, K, Dc)
        comp = compose_coeffs(d1, d2)

        rows = [comp[n].d for n in (2, 5, 8, 11)]
        det = det4(rows)
        expected = Fraction(28125, 128) * Fraction(K0) ** 10
        assert det == expected, (K0, Dc0, det, expected)

print("two_edge_exact_composite_jacobian=PASS")
