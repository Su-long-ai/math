#!/usr/bin/env python3
"""Regression for the native fifth output G2 on the aggregate-center map."""

KAPPA = 1
TARGETS1 = (2, 1, 5, 2)
TARGETS2 = (9, 2, 13, 2)
TARGET_ROOTS_RAW = {1, 2, 3, 5, 7, 9, 11, 13}

def scan(P):
    class Dual:
        __slots__ = ("v", "g")
        def __init__(self, v, g=(0, 0, 0)):
            self.v = v % P
            self.g = tuple(x % P for x in g)
        def __add__(self, other):
            other = other if isinstance(other, Dual) else Dual(other)
            return Dual(self.v + other.v, tuple(a + b for a, b in zip(self.g, other.g)))
        __radd__ = __add__
        def __neg__(self):
            return Dual(-self.v, tuple(-a for a in self.g))
        def __sub__(self, other):
            return self + -(other if isinstance(other, Dual) else Dual(other))
        def __rsub__(self, other):
            return Dual(other) - self
        def __mul__(self, other):
            other = other if isinstance(other, Dual) else Dual(other)
            return Dual(self.v * other.v, tuple(self.v * b + other.v * a for a, b in zip(self.g, other.g)))
        __rmul__ = __mul__
        def inv(self):
            if self.v == 0:
                raise ZeroDivisionError
            iv = pow(self.v, -1, P)
            return Dual(iv, tuple(-a * iv * iv for a in self.g))
        def __truediv__(self, other):
            other = other if isinstance(other, Dual) else Dual(other)
            return self * other.inv()
        def __rtruediv__(self, other):
            return Dual(other) / self
        def __pow__(self, n):
            out = Dual(1)
            x = self
            while n:
                if n & 1:
                    out = out * x
                x = x * x
                n //= 2
            return out

    def poly(x):
        return x ** 3 + KAPPA * x

    def qform(a, b):
        return a * a + a * b + b * b + KAPPA

    def edge(j, z, gap, x):
        y = x - j
        voltage = ((poly(x) - poly(y) - poly(z) + poly(z - gap)) * gap / (j - gap))
        lam = qform(z, z - gap) / qform(x, y) - gap / j
        mu = qform(z - gap, y) / qform(z, x) - (z - gap - y) / (z - x)
        return voltage, lam / mu

    def physical_map(xv, j1v, j2v):
        x = Dual(xv, (1, 0, 0))
        j1 = Dual(j1v, (0, 1, 0))
        j2 = Dual(j2v, (0, 0, 1))
        a, q, b, r = TARGETS1
        c, s, d, u = TARGETS2
        w11, t11 = edge(j1, Dual(a), Dual(q), x)
        w12, t12 = edge(j2, Dual(b), Dual(r), x)
        w21, t21 = edge(j1, Dual(c), Dual(s), x)
        w22, t22 = edge(j2, Dual(d), Dual(u), x)
        return [-w11 + w12, t12 / t11, -w21 + w22, t22 / t21]

    def score2(xv, j2v):
        x = Dual(xv, (1, 0, 0))
        j2 = Dual(j2v, (0, 0, 1))
        return poly(x) - poly(x - j2)

    def rank(rows):
        a = [[x % P for x in row] for row in rows]
        r = 0
        for c in range(3):
            pivot = next((i for i in range(r, len(a)) if a[i][c]), None)
            if pivot is None:
                continue
            a[r], a[pivot] = a[pivot], a[r]
            iv = pow(a[r][c], -1, P)
            a[r] = [(z * iv) % P for z in a[r]]
            for i in range(len(a)):
                if i != r and a[i][c]:
                    f = a[i][c]
                    a[i] = [(a[i][j] - f * a[r][j]) % P for j in range(3)]
            r += 1
            if r == 3:
                break
        return r

    targets = {x % P for x in TARGET_ROOTS_RAW}
    drops = []
    for x in range(P):
        for j1 in range(1, P):
            for j2 in range(1, P):
                if j1 == j2:
                    continue
                try:
                    vals = physical_map(x, j1, j2)
                except ZeroDivisionError:
                    continue
                source = {x, (x - j1) % P, (x - j2) % P}
                if len(source) != 3 or source & targets:
                    continue
                if any(v.v == 0 for v in vals):
                    continue
                jac = [list(v.g) for v in vals]
                if rank(jac) < 3:
                    g2 = score2(x, j2)
                    drops.append((x, j1, j2, rank(jac + [list(g2.g)])))

    assert drops
    assert all(r == 3 for _, _, _, r in drops)
    return drops

d23 = scan(23)
d47 = scan(47)
assert len(d23) == 3
assert len(d47) == 16
print("p23_full_drop=", len(d23), "g2_repaired=", len(d23))
print("p47_full_drop=", len(d47), "g2_repaired=", len(d47))
print("native_second_score_fifth_output_regression=PASS")
