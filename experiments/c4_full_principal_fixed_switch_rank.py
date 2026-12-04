"""Exact regression for crossed literal-B09 principal rank at fixed (t0,h).

Checks one twelve-root physical K4 specialization for both normal forms:
  kappa = 0  (pure cube)
  kappa = 1  (all nonzero depressed coefficients after algebraic scaling)

The three physical-gradient equations have rank 3, while adjoining
(t0, h, H1, H2) raises the rank to 7.  Thus after fixing t0 and h, the
two root-disjoint literal B09 holonomies still have tangent rank 2.

Standard library only.
"""
from fractions import Fraction

NVAR = 12
ROOTS = [3, 5, -6, -1, 8, 15, -5, -2, 11, 16, 20, 22]


class Dual:
    def __init__(self, val, grad=None):
        self.val = Fraction(val)
        self.grad = (
            [Fraction(0) for _ in range(NVAR)]
            if grad is None
            else list(grad)
        )

    @staticmethod
    def var(val, i):
        g = [Fraction(0) for _ in range(NVAR)]
        g[i] = Fraction(1)
        return Dual(val, g)

    def __add__(self, other):
        other = other if isinstance(other, Dual) else Dual(other)
        return Dual(
            self.val + other.val,
            [a + b for a, b in zip(self.grad, other.grad)],
        )

    __radd__ = __add__

    def __neg__(self):
        return Dual(-self.val, [-a for a in self.grad])

    def __sub__(self, other):
        return self + (-other if isinstance(other, Dual) else -Dual(other))

    def __rsub__(self, other):
        return Dual(other) - self

    def __mul__(self, other):
        other = other if isinstance(other, Dual) else Dual(other)
        return Dual(
            self.val * other.val,
            [
                self.val * b + other.val * a
                for a, b in zip(self.grad, other.grad)
            ],
        )

    __rmul__ = __mul__

    def inv(self):
        assert self.val != 0
        return Dual(
            1 / self.val,
            [-a / (self.val * self.val) for a in self.grad],
        )

    def __truediv__(self, other):
        other = other if isinstance(other, Dual) else Dual(other)
        return self * other.inv()

    def __rtruediv__(self, other):
        return Dual(other) / self

    def __pow__(self, n):
        assert isinstance(n, int) and n >= 0
        out = Dual(1)
        for _ in range(n):
            out = out * self
        return out


def rank_fraction(rows):
    A = [list(r) for r in rows]
    m = len(A)
    n = len(A[0])
    rr = 0
    for c in range(n):
        piv = next((i for i in range(rr, m) if A[i][c]), None)
        if piv is None:
            continue
        A[rr], A[piv] = A[piv], A[rr]
        z = A[rr][c]
        A[rr] = [x / z for x in A[rr]]
        for i in range(m):
            if i != rr and A[i][c]:
                z = A[i][c]
                A[i] = [
                    x - z * y for x, y in zip(A[i], A[rr])
                ]
        rr += 1
        if rr == m:
            break
    return rr


def det_fraction(square):
    A = [list(r) for r in square]
    n = len(A)
    sign = 1
    out = Fraction(1)
    for c in range(n):
        piv = next((i for i in range(c, n) if A[i][c]), None)
        if piv is None:
            return Fraction(0)
        if piv != c:
            A[c], A[piv] = A[piv], A[c]
            sign *= -1
        z = A[c][c]
        out *= z
        for i in range(c + 1, n):
            if A[i][c]:
                q = A[i][c] / z
                for j in range(c, n):
                    A[i][j] -= q * A[c][j]
    return sign * out


def run(kappa):
    v = [Dual.var(x, i) for i, x in enumerate(ROOTS)]
    (
        x01, y01,
        x02, y02,
        x03, y03,
        x12, y12,
        x13, y13,
        x23, y23,
    ) = v

    def P(x):
        return x**3 + kappa * x

    def Q(x, y):
        return x*x + x*y + y*y + kappa

    def score(e):
        x, y = e
        return P(y) - P(x)

    def mu(c, d):
        x, y = c
        z, w = d
        return (
            (z - x) * Q(w, y) - (w - y) * Q(z, x)
        ) / (
            (z - x) * Q(z, x)
        )

    def phi(c, d):
        x, y = c
        z, w = d
        jc = x - y
        jd = z - w
        num = jc * Q(z, w) - jd * Q(x, y)
        return num / mu(c, d)

    e01 = (x01, y01)
    e02 = (x02, y02)
    e03 = (x03, y03)
    e12 = (x12, y12)
    e13 = (x13, y13)
    e23 = (x23, y23)

    d01 = score(e01)
    d02 = score(e02)
    d03 = score(e03)
    d12 = score(e12)
    d13 = score(e13)
    d23 = score(e23)

    g1 = d01 + d12 - d02
    g2 = d01 + d13 - d03
    g3 = d02 + d23 - d03

    assert g1.val == g2.val == g3.val == 0
    assert len(set(ROOTS)) == 12

    # Matching-0 source connectors.
    c02 = (x01, x23)
    c13 = (y01, y23)
    c03 = (x01, y23)
    c12 = (y01, x23)

    H1 = (
        phi(c02, e02) * phi(c13, e13)
        / (phi(c02, c13) * phi(e02, e13))
    )
    H2 = (
        phi(c03, e03) * phi(c12, e12)
        / (phi(c03, c12) * phi(e03, e12))
    )

    h = d01
    t0 = d02 - P(x23) + P(x01)

    rows3 = [g1.grad, g2.grad, g3.grad]
    rows7 = rows3 + [t0.grad, h.grad, H1.grad, H2.grad]

    assert rank_fraction(rows3) == 3
    assert rank_fraction(rows7) == 7

    # The proof checkpoint uses these seven coordinates.
    cols = [0, 1, 2, 3, 4, 5, 6]
    minor = det_fraction([[row[c] for c in cols] for row in rows7])
    assert minor != 0

    expected = {
        0: Fraction(
            -880104173897543543046719622107022339000000,
            3771535443793113010510198225922399,
        ),
        1: Fraction(
            -1475728638201403982654248646656,
            5740469119296909546875,
        ),
    }
    assert minor == expected[kappa]

    print(
        "verified kappa=", kappa,
        "rank 3 -> 7; minor=", minor,
    )


def main():
    run(0)
    run(1)


if __name__ == "__main__":
    main()
