#!/usr/bin/env python3
"""
Finite-field regression for the fixed-outer fold refinement of the center map

    Phi=(C,Z,Q).

At each listed witness the genuine rational Jacobian has rank two and zero
determinant, while the directional derivative of det(D Phi) along its unique
kernel direction is nonzero.  Thus these are ordinary fold points, not
cusp/totally-contracted critical points.

This is a finite algebra/typing regression.  The proof in the accompanying
note is algebraic and does not rely on finite sampling.
"""

WITNESSES = {
    31: (0, 1, 15),
    37: (0, 1, 23),
    41: (0, 2, 39),
    43: (0, 1, 38),
    47: (0, 9, 9),
    53: (0, 1, 12),
    59: (0, 1, 3),
}

KAPPA = 1
D1 = (11, 7)
D2 = (13, 9)


class Jet2:
    """Value + first and second derivatives in three variables over F_p."""

    def __init__(self, p, value, grad=None, hess=None):
        self.p = p
        self.v = value % p
        self.g = [0, 0, 0] if grad is None else [x % p for x in grad]
        self.h = (
            [[0, 0, 0] for _ in range(3)]
            if hess is None
            else [[x % p for x in row] for row in hess]
        )

    @classmethod
    def var(cls, p, value, index):
        g = [0, 0, 0]
        g[index] = 1
        return cls(p, value, g)

    def _coerce(self, other):
        return other if isinstance(other, Jet2) else Jet2(self.p, other)

    def __add__(self, other):
        other = self._coerce(other)
        return Jet2(
            self.p,
            self.v + other.v,
            [self.g[i] + other.g[i] for i in range(3)],
            [
                [self.h[i][j] + other.h[i][j] for j in range(3)]
                for i in range(3)
            ],
        )

    __radd__ = __add__

    def __neg__(self):
        return Jet2(
            self.p,
            -self.v,
            [-x for x in self.g],
            [[-x for x in row] for row in self.h],
        )

    def __sub__(self, other):
        return self + (-self._coerce(other))

    def __rsub__(self, other):
        return self._coerce(other) - self

    def __mul__(self, other):
        other = self._coerce(other)
        g = [
            self.g[i] * other.v + self.v * other.g[i]
            for i in range(3)
        ]
        h = [
            [
                self.h[i][j] * other.v
                + self.g[i] * other.g[j]
                + self.g[j] * other.g[i]
                + self.v * other.h[i][j]
                for j in range(3)
            ]
            for i in range(3)
        ]
        return Jet2(self.p, self.v * other.v, g, h)

    __rmul__ = __mul__

    def inv(self):
        if self.v == 0:
            raise ZeroDivisionError("non-live rational denominator")
        p = self.p
        iv = pow(self.v, -1, p)
        g = [-self.g[i] * iv * iv for i in range(3)]
        h = [
            [
                2 * self.g[i] * self.g[j] * iv**3
                - self.h[i][j] * iv * iv
                for j in range(3)
            ]
            for i in range(3)
        ]
        return Jet2(p, iv, g, h)

    def __truediv__(self, other):
        return self * self._coerce(other).inv()

    def __rtruediv__(self, other):
        return self._coerce(other) * self.inv()

    def __pow__(self, n):
        if n < 0:
            return self.inv() ** (-n)
        out = Jet2(self.p, 1)
        base = self
        while n:
            if n & 1:
                out = out * base
            base = base * base
            n >>= 1
        return out


def det3(M, p):
    return (
        M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
        - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
        + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
    ) % p


def rank3(M, p):
    A = [[x % p for x in row] for row in M]
    r = 0
    for c in range(3):
        pivot = next((i for i in range(r, 3) if A[i][c]), None)
        if pivot is None:
            continue
        A[r], A[pivot] = A[pivot], A[r]
        iv = pow(A[r][c], -1, p)
        A[r] = [(x * iv) % p for x in A[r]]
        for i in range(3):
            if i != r and A[i][c]:
                f = A[i][c]
                A[i] = [(A[i][j] - f * A[r][j]) % p for j in range(3)]
        r += 1
    return r


def kernel_vector(M, p):
    for i in range(3):
        for j in range(i + 1, 3):
            a, b = M[i], M[j]
            v = [
                a[1] * b[2] - a[2] * b[1],
                a[2] * b[0] - a[0] * b[2],
                a[0] * b[1] - a[1] * b[0],
            ]
            v = [x % p for x in v]
            if not any(v):
                continue
            if all(
                sum(M[row][k] * v[k] for k in range(3)) % p == 0
                for row in range(3)
            ):
                return v
    raise AssertionError("rank-two matrix has no recovered kernel vector")


def center_map_jets(p, point):
    X = Jet2.var(p, point[0], 0)
    j1 = Jet2.var(p, point[1], 1)
    j2 = Jet2.var(p, point[2], 2)

    def P(x):
        return x**3 + KAPPA * x

    def R2(a, b):
        return a * a + a * b + b * b + KAPPA

    def zeta(x, y, z, w):
        gap = x - y
        target_gap = z - w
        return (P(x) - P(y) - P(z) + P(w)) * target_gap / (
            gap - target_gap
        )

    def theta(x, y, z, w):
        gap = x - y
        target_gap = z - w
        lam = R2(z, w) / R2(x, y) - target_gap / gap
        mu = R2(w, y) / R2(z, x) - (w - y) / (z - x)
        return lam / mu

    y1 = X - j1
    y2 = X - j2
    A, V = (Jet2(p, D1[0]), Jet2(p, D1[1]))
    B, W = (Jet2(p, D2[0]), Jet2(p, D2[1]))

    C = P(y1) + P(y2)
    Z = -zeta(X, y1, A, V) + zeta(X, y2, B, W)
    Q = theta(X, y2, B, W) / theta(X, y1, A, V)
    return C, Z, Q


def check_witness(p, point):
    C, Z, Q = center_map_jets(p, point)
    outputs = (C, Z, Q)
    J = [o.g[:] for o in outputs]

    assert det3(J, p) == 0
    assert rank3(J, p) == 2

    v = kernel_vector(J, p)

    # D_v J: row i is Hess(Phi_i) times v.
    drows = [
        [
            sum(o.h[j][k] * v[k] for k in range(3)) % p
            for j in range(3)
        ]
        for o in outputs
    ]

    # Directional derivative of det(J) by multilinearity in its rows.
    ddet = 0
    for i in range(3):
        M = [row[:] for row in J]
        M[i] = drows[i]
        ddet = (ddet + det3(M, p)) % p

    assert ddet != 0
    return {
        "p": p,
        "point": point,
        "kernel": tuple(v),
        "directional_det_derivative": ddet,
        "labels": (C.v, Z.v, Q.v),
    }


def main():
    results = [check_witness(p, point) for p, point in WITNESSES.items()]
    print("PASS fixed-outer center fold witnesses")
    for row in results:
        print(row)


if __name__ == "__main__":
    main()
