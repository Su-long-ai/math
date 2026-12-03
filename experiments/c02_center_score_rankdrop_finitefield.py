#!/usr/bin/env python3
"""Exact finite-field regression for the C02 center-score two-port rank-drop locus.

Pure cubic kappa=0, fixed target chords (11,7) and (13,9).
All derivatives are automatic derivatives in F_p; no symbolic factorization
or floating point arithmetic is used.
"""

from collections import defaultdict


class AD:
    __slots__ = ("v", "d", "p")

    def __init__(self, v, d=(0, 0, 0), p=101):
        self.p = p
        self.v = v % p
        self.d = tuple(x % p for x in d)

    def _coerce(self, other):
        if isinstance(other, AD):
            return other
        return AD(other, p=self.p)

    def __add__(self, other):
        other = self._coerce(other)
        return AD(
            self.v + other.v,
            tuple(a + b for a, b in zip(self.d, other.d)),
            self.p,
        )

    __radd__ = __add__

    def __neg__(self):
        return AD(-self.v, tuple(-x for x in self.d), self.p)

    def __sub__(self, other):
        return self + (-self._coerce(other))

    def __rsub__(self, other):
        return self._coerce(other) - self

    def __mul__(self, other):
        other = self._coerce(other)
        return AD(
            self.v * other.v,
            tuple(
                self.d[i] * other.v + self.v * other.d[i]
                for i in range(3)
            ),
            self.p,
        )

    __rmul__ = __mul__

    def inv(self):
        if self.v == 0:
            raise ZeroDivisionError
        iv = pow(self.v, -1, self.p)
        iv2 = iv * iv % self.p
        return AD(
            iv,
            tuple(-x * iv2 for x in self.d),
            self.p,
        )

    def __truediv__(self, other):
        return self * self._coerce(other).inv()

    def __rtruediv__(self, other):
        return self._coerce(other) / self

    def __pow__(self, n):
        if n == 0:
            return AD(1, p=self.p)
        if n < 0:
            return self.inv() ** (-n)
        out = AD(1, p=self.p)
        base = self
        while n:
            if n & 1:
                out = out * base
            base = base * base
            n //= 2
        return out


def enumerate_prime(p):
    def P(x):
        return x ** 3

    def qdiv(a, b):
        return a * a + a * b + b * b

    def theta(x, y, z, w):
        j = x - y
        r = z - w
        lam = qdiv(z, w) / qdiv(x, y) - r / j
        mu = qdiv(w, y) / qdiv(z, x) - (w - y) / (z - x)
        return lam / mu

    def voltage(x, y, z, w):
        j = x - y
        r = z - w
        return (P(x) - P(y) - P(z) + P(w)) * r / (j - r)

    live = 0
    critical = 0
    by_c = defaultdict(int)

    for xv in range(p):
        for j1v in range(p):
            for j2v in range(p):
                X = AD(xv, (1, 0, 0), p)
                j1 = AD(j1v, (0, 1, 0), p)
                j2 = AD(j2v, (0, 0, 1), p)
                try:
                    C = P(X - j1) + P(X - j2)
                    Z = (
                        -voltage(X, X - j1, AD(11, p=p), AD(7, p=p))
                        + voltage(X, X - j2, AD(13, p=p), AD(9, p=p))
                    )
                    Q = (
                        theta(X, X - j2, AD(13, p=p), AD(9, p=p))
                        / theta(X, X - j1, AD(11, p=p), AD(7, p=p))
                    )
                except ZeroDivisionError:
                    continue

                live += 1
                M = (C.d, Z.d, Q.d)
                det = (
                    M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
                    - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
                    + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
                ) % p

                if det == 0:
                    critical += 1
                    by_c[C.v] += 1

    return (
        live,
        critical,
        len(by_c),
        max(by_c.values()) if by_c else 0,
    )


def main():
    expected = {
        23: (8245, 358, 23, 28),
        29: (18143, 643, 29, 46),
        41: (55475, 1449, 41, 67),
    }

    for p, want in expected.items():
        got = enumerate_prime(p)
        assert got == want, (p, got, want)
        print(p, got)

    print("C02 center-score two-port finite-field rank-drop regression: PASS")


if __name__ == "__main__":
    main()
