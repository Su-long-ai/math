#!/usr/bin/env python3
"""C08 regression: one aggregate-center 3x3 minor is not the full rank-drop locus.

Pure standard library.  Arithmetic and automatic differentiation are over F_23.
"""

from itertools import combinations

P = 23
KAPPA = 1
TARGETS1 = (2, 1, 5, 2)   # (2,1), (5,3)
TARGETS2 = (9, 2, 13, 2)  # (9,7), (13,11)
TARGET_ROOTS = {1, 2, 3, 5, 7, 9, 11, 13}


class Dual:
    __slots__ = ("v", "g")

    def __init__(self, v, g=(0, 0, 0)):
        self.v = v % P
        self.g = tuple(x % P for x in g)

    def __add__(self, other):
        other = other if isinstance(other, Dual) else Dual(other)
        return Dual(self.v + other.v,
                    tuple(a + b for a, b in zip(self.g, other.g)))

    __radd__ = __add__

    def __neg__(self):
        return Dual(-self.v, tuple(-a for a in self.g))

    def __sub__(self, other):
        return self + -(other if isinstance(other, Dual) else Dual(other))

    def __rsub__(self, other):
        return Dual(other) - self

    def __mul__(self, other):
        other = other if isinstance(other, Dual) else Dual(other)
        return Dual(
            self.v * other.v,
            tuple(self.v * b + other.v * a for a, b in zip(self.g, other.g)),
        )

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
    voltage = (
        (poly(x) - poly(y) - poly(z) + poly(z - gap))
        * gap
        / (j - gap)
    )
    lam = qform(z, z - gap) / qform(x, y) - gap / j
    mu = (
        qform(z - gap, y) / qform(z, x)
        - (z - gap - y) / (z - x)
    )
    theta = lam / mu
    return voltage, theta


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


def det3(rows):
    a = rows
    return (
        a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
        - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
        + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0])
    ) % P


def minors(vals):
    jac = [list(v.g) for v in vals]
    return [
        det3([jac[i] for i in comb])
        for comb in combinations(range(4), 3)
    ]


def is_live(x, j1, j2, vals):
    if j1 == 0 or j2 == 0 or j1 == j2:
        return False
    source_roots = {x, (x - j1) % P, (x - j2) % P}
    if len(source_roots) != 3:
        return False
    if source_roots & TARGET_ROOTS:
        return False
    if any(v.v == 0 for v in vals):
        return False
    return True


def main():
    # Exact witness.
    vals = physical_map(0, 6, 5)
    assert is_live(0, 6, 5, vals)
    ms = minors(vals)
    assert [v.v for v in vals] == [14, 10, 5, 18]
    assert ms == [0, 14, 4, 13]

    live = chosen_zero = full_drop = 0
    for x in range(P):
        for j1 in range(1, P):
            for j2 in range(1, P):
                if j1 == j2:
                    continue
                try:
                    vals = physical_map(x, j1, j2)
                except ZeroDivisionError:
                    continue
                if not is_live(x, j1, j2, vals):
                    continue

                live += 1
                ms = minors(vals)
                if ms[0] == 0:
                    chosen_zero += 1
                    if all(v == 0 for v in ms):
                        full_drop += 1

    assert (live, chosen_zero, full_drop) == (1162, 50, 3)

    print("p=23 retained prime class: PASS")
    print("witness labels:", [v.v for v in physical_map(0, 6, 5)])
    print("witness minors:", minors(physical_map(0, 6, 5)))
    print("live/chosen-minor-zero/full-rank-drop:",
          live, chosen_zero, full_drop)
    print("single_minor_is_strict_overapproximation=PASS")


if __name__ == "__main__":
    main()
