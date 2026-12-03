#!/usr/bin/env python3
"""Exact symbolic regression for the C08 fixed-four-edge partner rank theorem.

The calculation uses forward-mode exact automatic differentiation.  Center
variables are evaluated at rational witnesses before the determinant is
formed, leaving only the depressed-cubic parameter kappa symbolic.  This
keeps the exact Q(kappa) calculation small.

Physical map:
  T = C(y)-C(x)
  left/right relative one-port labels at four fixed target chords
  shift-invariant outputs:
    T,
    Z_L2-Z_L1, Q_L2/Q_L1,
    Z_R2-Z_R1, Q_R2/Q_R1,
    Z_L1+Z_R1.

The full physical four-edge state also fixes Q_L1*Q_R1, but the displayed
six scalar outputs already have generic rank six.
"""

import sympy as sp

k = sp.symbols("k")

class Dual:
    __slots__ = ("v", "g")

    def __init__(self, v, g=None):
        self.v = sp.factor(v)
        self.g = [sp.Integer(0)] * 6 if g is None else g

    def _coerce(self, other):
        return other if isinstance(other, Dual) else Dual(other)

    def __add__(self, other):
        other = self._coerce(other)
        return Dual(self.v + other.v, [a + b for a, b in zip(self.g, other.g)])

    __radd__ = __add__

    def __neg__(self):
        return Dual(-self.v, [-a for a in self.g])

    def __sub__(self, other):
        return self + (-self._coerce(other))

    def __rsub__(self, other):
        return Dual(other) - self

    def __mul__(self, other):
        other = self._coerce(other)
        return Dual(
            self.v * other.v,
            [a * other.v + self.v * b for a, b in zip(self.g, other.g)],
        )

    __rmul__ = __mul__

    def inv(self):
        return Dual(
            1 / self.v,
            [-a / (self.v * self.v) for a in self.g],
        )

    def __truediv__(self, other):
        return self * self._coerce(other).inv()

    def __rtruediv__(self, other):
        return Dual(other) * self.inv()

    def __pow__(self, n):
        assert isinstance(n, int) and n >= 0
        if n == 0:
            return Dual(1)
        return Dual(
            self.v**n,
            [n * self.v ** (n - 1) * a for a in self.g],
        )


def var(value, idx):
    grad = [sp.Integer(0)] * 6
    grad[idx] = sp.Integer(1)
    return Dual(sp.Integer(value), grad)


def P(x):
    return x**3 + k * x


def qdiv(a, b):
    return a * a + a * b + b * b + k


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


def center_score(x, j1, j2):
    return P(x - j1) + P(x - j2)


def relative_label(x, jx, y, jy, target):
    z, w = map(Dual, target)
    Z = voltage(y, y - jy, z, w) - voltage(x, x - jx, z, w)
    Q = theta(y, y - jy, z, w) / theta(x, x - jx, z, w)
    return Z, Q


def jacobian_det(point, targets):
    X = var(point[0], 0)
    j1 = var(point[1], 1)
    j2 = var(point[2], 2)
    Y = var(point[3], 3)
    l1 = var(point[4], 4)
    l2 = var(point[5], 5)

    dL1, dL2, dR1, dR2 = targets
    L1 = relative_label(X, j1, Y, l1, dL1)
    L2 = relative_label(X, j1, Y, l1, dL2)
    R1 = relative_label(X, j2, Y, l2, dR1)
    R2 = relative_label(X, j2, Y, l2, dR2)

    T = center_score(Y, l1, l2) - center_score(X, j1, j2)

    outputs = [
        T,
        L2[0] - L1[0],
        L2[1] / L1[1],
        R2[0] - R1[0],
        R2[1] / R1[1],
        L1[0] + R1[0],
    ]

    M = sp.Matrix([[entry for entry in out.g] for out in outputs])
    det = sp.cancel(M.det(method="domain-ge"))
    num, den = sp.fraction(det)
    return sp.Poly(num, k), sp.Poly(den, k)


def linear_roots(poly):
    roots = set()
    for factor, exponent in sp.factor_list(poly.as_expr())[1]:
        p = sp.Poly(factor, k)
        assert p.degree() == 1
        a, b = p.all_coeffs()
        roots.add(sp.Rational(-b, a))
    return roots


# Witness I
N1, D1 = jacobian_det(
    (5, 2, 3, 4, 1, 2),
    ((11, 7), (9, 6), (13, 9), (12, 8)),
)

# Witness II
N2, D2 = jacobian_det(
    (4, 1, 2, 7, 2, 3),
    ((9, 5), (10, 7), (12, 7), (14, 9)),
)

R1 = linear_roots(D1)
R2 = linear_roots(D2)

expected_R1 = {
    -237, -229, -181, -151, 33, 42, 165, 195, 288, 311, 756, 989
}
expected_R2 = {
    -277, -268, -193, -156, -67, 7, 54, 111, 168, 183, 222, 392
}

assert R1 == {sp.Rational(x) for x in expected_R1}
assert R2 == {sp.Rational(x) for x in expected_R2}
assert R1.isdisjoint(R2)

assert N1.degree() == 25
assert D1.degree() == 24
assert N2.degree() == 23
assert D2.degree() == 22

# The two determinant numerators never vanish simultaneously.
assert sp.gcd(N1, N2).degree() == 0

# At every pole of one witness, the opposite witness is defined and nonzero.
assert all(N2.eval(r) != 0 for r in R1)
assert all(N1.eval(r) != 0 for r in R2)

# Spot-check the first witness at representative cubic parameters.
for kval in [0, 1, -1, 2, -2, 3, 5, 7, 11]:
    assert D1.eval(kval) != 0
    assert N1.eval(kval) != 0

print("fixed_four_edge_partner_rank=PASS")
print("degrees witness1:", N1.degree(), D1.degree())
print("degrees witness2:", N2.degree(), D2.degree())
print("numerator_gcd_degree:", sp.gcd(N1, N2).degree())
print("denominator_roots_disjoint:", True)
