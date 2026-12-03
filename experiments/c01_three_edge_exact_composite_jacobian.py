#!/usr/bin/env python3
"""Exact standard-library regression for the C01 three-edge Jacobian.

Uses first-order dual numbers over fractions, solves the unit-branch implicit
series recursively, composes three germs, and checks the 6x6 determinant of
(c2,c5,c8,c11,c14,c17) at shapes (1,1),(2,1),(3,1).
"""

from fractions import Fraction


NVAR = 6
MAXDEG = 17
A = 599037745682880
B = 1924973545465152
C = 10534262751768115
R = 198359290368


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
        return Dual(1 / self.v, [-a / (self.v * self.v) for a in self.d])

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


def series_mul(a, b, maxdeg):
    out = {}
    for i, ai in a.items():
        for j, bj in b.items():
            if i + j <= maxdeg:
                out[i + j] = out.get(i + j, Dual(0)) + ai * bj
    return out


def shape(B0, L):
    alpha = B0 + 1
    A1 = 2 * alpha * L + alpha ** 2 - 1
    A2 = 3 * alpha * L ** 2 + 3 * alpha ** 2 * L + alpha ** 3 - 1
    return A1, A2


def unit_edge(B0, L, K, Dc):
    """Solve the exact implicit unit branch through W^-17."""
    A1, A2 = shape(B0, L)
    d = {}
    for n in range(2, MAXDEG + 1):
        p = n - 2
        delta = dict(d)

        d2 = series_mul(delta, delta, p + 1)
        d3 = series_mul(d2, delta, p)

        residual = A2 * d3.get(p, Dual(0))
        residual += 3 * A1 * d2.get(p + 1, Dual(0))
        residual += 3 * B0 * Dc * delta.get(p, Dual(0))
        if p == 0:
            residual -= 3 * K

        # The only occurrence of the new d_n is 3 B0 W^2 Delta.
        d[n] = -residual / (3 * B0)
    return d


def binom_neg(n, m):
    # (-n choose m)
    if m == 0:
        return Fraction(1)
    num = 1
    den = 1
    for j in range(m):
        num *= n + j
        den *= j + 1
    return Fraction(((-1) ** m) * num, den)


def inv_power_series(d, n):
    """F(W)^(-n) in x=1/W through x^MAXDEG."""
    u = {j + 1: dj for j, dj in d.items() if j + 1 <= MAXDEG}
    out = {0: Dual(1)}
    upow = {0: Dual(1)}
    for m in range(1, MAXDEG // 3 + 2):
        upow = series_mul(upow, u, MAXDEG)
        coeff = binom_neg(n, m)
        for e, val in upow.items():
            out[e] = out.get(e, Dual(0)) + coeff * val
    return {e + n: val for e, val in out.items() if e + n <= MAXDEG}


def compose(first, second):
    """Return second(first(W))."""
    out = dict(first)
    for n, coeff in second.items():
        if n > MAXDEG:
            continue
        for e, val in inv_power_series(first, n).items():
            out[e] = out.get(e, Dual(0)) + coeff * val
    return out


def determinant(mat):
    a = [[Fraction(x) for x in row] for row in mat]
    n = len(a)
    det = Fraction(1)
    for i in range(n):
        pivot = next((r for r in range(i, n) if a[r][i]), None)
        if pivot is None:
            return Fraction(0)
        if pivot != i:
            a[i], a[pivot] = a[pivot], a[i]
            det = -det
        piv = a[i][i]
        det *= piv
        for j in range(i, n):
            a[i][j] /= piv
        for r in range(i + 1, n):
            fac = a[r][i]
            if fac:
                for j in range(i, n):
                    a[r][j] -= fac * a[i][j]
    return det


def compute(K0, Dc0):
    shapes = [(1, 1), (2, 1), (3, 1)]
    edges = []
    for i, (b0, l0) in enumerate(shapes):
        B0 = Dual.var(b0, 2 * i)
        L = Dual.var(l0, 2 * i + 1)
        edges.append(unit_edge(B0, L, Dual(K0), Dual(Dc0)))

    comp = compose(edges[0], edges[1])
    comp = compose(comp, edges[2])

    rows = [comp[n].d for n in (2, 5, 8, 11, 14, 17)]
    return determinant(rows)


for K0, Dc0 in [
    (1, 0), (1, 1), (1, 5), (1, -7),
    (2, 0), (2, 1), (2, 5),
    (3, 1), (3, 4),
]:
    got = compute(K0, Dc0)
    expected = Fraction(
        K0 ** 17 * (-A * Dc0 ** 6 + B * Dc0 ** 3 * K0 ** 2 + C * K0 ** 4),
        R,
    )
    assert got == expected, (K0, Dc0, got, expected)

# The discriminant of A*y^2-B*y-C is not a square.
disc = B * B + 4 * A * C
root = int(disc ** 0.5)
while (root + 1) * (root + 1) <= disc:
    root += 1
while root * root > disc:
    root -= 1
assert root * root != disc

print("three_edge_exact_composite_jacobian=PASS")
