#!/usr/bin/env python3
"""Exact F_47 regression for the generic shortest-path (V1,Theta,V2) rank.

Checks the clean witness from
checkpoints/c02-length2-v1-theta-v2-generic-finite.md.

No external packages are required.
"""

P_MOD = 47
KAPPA = 1
K_LEVEL = 1


def inv(a, p=P_MOD):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, p=P_MOD, kappa=KAPPA):
    return (x**3 + kappa * x) % p


def Pprime(x, p=P_MOD, kappa=KAPPA):
    return (3 * x * x + kappa) % p


class AD:
    """Three-variable first-order automatic differentiation over F_p."""

    def __init__(self, value, deriv=(0, 0, 0), p=P_MOD):
        self.p = p
        self.v = value % p
        self.d = tuple(x % p for x in deriv)

    def coerce(self, other):
        if isinstance(other, AD):
            return other
        return AD(other, (0, 0, 0), self.p)

    def __add__(self, other):
        other = self.coerce(other)
        return AD(
            self.v + other.v,
            tuple(a + b for a, b in zip(self.d, other.d)),
            self.p,
        )

    __radd__ = __add__

    def __neg__(self):
        return AD(-self.v, tuple(-a for a in self.d), self.p)

    def __sub__(self, other):
        return self + (-self.coerce(other))

    def __rsub__(self, other):
        return self.coerce(other) - self

    def __mul__(self, other):
        other = self.coerce(other)
        return AD(
            self.v * other.v,
            tuple(
                self.v * b + other.v * a
                for a, b in zip(self.d, other.d)
            ),
            self.p,
        )

    __rmul__ = __mul__

    def inverse(self):
        iv = inv(self.v, self.p)
        return AD(
            iv,
            tuple(-a * iv * iv for a in self.d),
            self.p,
        )

    def __truediv__(self, other):
        return self * self.coerce(other).inverse()

    def __rtruediv__(self, other):
        return self.coerce(other) * self.inverse()

    def __pow__(self, n):
        if n == 0:
            return AD(1, (0, 0, 0), self.p)
        if n < 0:
            return self.inverse() ** (-n)
        out = AD(1, (0, 0, 0), self.p)
        x = self
        while n:
            if n & 1:
                out = out * x
            x = x * x
            n >>= 1
        return out


def det3(M, p=P_MOD):
    return (
        M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1])
        - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0])
        + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0])
    ) % p


def edge_values(D, C, A, B, K=K_LEVEL):
    j = A - B
    r = C - D
    h = j - r

    assert j.v and r.v and h.v

    V1 = K * r / h
    V2 = K * K * j * r * (A + B - C - D) / (h**3)

    alpha = j / r
    beta = (C - A) / (D - B)
    lam = alpha - 1 / alpha
    mu = beta - 1 / beta

    assert lam.v and mu.v

    theta = lam / mu
    return V1, theta, V2


def main():
    p = P_MOD

    X0 = 0
    X1 = 2
    X2 = 1
    A1, B1 = 4, 42
    A2, B2 = 5, 39

    roots = [X0, X1, X2, A1, B1, A2, B2]
    assert len(set(roots)) == 7
    assert len({P(x) for x in roots}) == 7

    assert (P(A1) - P(B1)) % p == (P(X1) - P(X0)) % p
    assert (P(A2) - P(B2)) % p == (P(X2) - P(X1)) % p

    D_turn = (P(B1) - P(A2)) % p
    Q_turn = D_turn * inv(B1 - A2) % p
    assert (D_turn, Q_turn) == (22, 26)

    # Local coordinates are (A1, A2, X1).
    X = AD(X1, (0, 0, 1))
    AA1 = AD(A1, (1, 0, 0))
    AA2 = AD(A2, (0, 1, 0))

    # Implicit derivatives on the two fixed-level companion curves.
    dB1_dA1 = Pprime(A1) * inv(Pprime(B1)) % p
    dB1_dX = -Pprime(X1) * inv(Pprime(B1)) % p
    dB2_dA2 = Pprime(A2) * inv(Pprime(B2)) % p
    dB2_dX = Pprime(X1) * inv(Pprime(B2)) % p

    BB1 = AD(B1, (dB1_dA1, 0, dB1_dX))
    BB2 = AD(B2, (0, dB2_dA2, dB2_dX))

    e1 = edge_values(AD(X0), X, AA1, BB1)
    e2 = edge_values(X, AD(X2), AA2, BB2)

    V1 = e1[0] + e2[0]
    Theta = e1[1] * e2[1]
    V2 = e1[2] + e2[2]

    assert (V1.v, Theta.v, V2.v) == (17, 35, 43)

    # d log Theta = dTheta / Theta.
    dlog_theta = tuple(
        d * inv(Theta.v) % p
        for d in Theta.d
    )

    J = [
        V1.d,
        dlog_theta,
        V2.d,
    ]

    expected = [
        (25, 37, 38),
        (19, 42, 40),
        (30, 16, 37),
    ]
    assert J == expected

    determinant = det3(J, p)
    assert determinant == 23
    assert determinant != 0

    print({
        "p": p,
        "roots": roots,
        "turn": (D_turn, Q_turn),
        "state": (V1.v, Theta.v, V2.v),
        "jacobian": J,
        "det": determinant,
    })
    print("C02 length-2 (V1,Theta,V2) rank regression: PASS")


if __name__ == "__main__":
    main()
