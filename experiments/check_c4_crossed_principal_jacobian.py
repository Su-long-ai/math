#!/usr/bin/env python3
"""Exact finite-field regression for the crossed-principal Jacobian witness.

Verifies at p=79, kappa=-1:
- 12 distinct roots;
- four equal native transition residues;
- both root-disjoint B09 pairings are clean and principal;
- incidence Jacobian rank = 3;
- incidence + two literal principal residuals rank = 5;
- one 3x3 and one 5x5 pivot minor are nonzero.

No external packages.
"""

P_MOD = 79
KAPPA = -1

SRC = (17, 72, 8, 32)
E02 = (1, 61)
E13 = (29, 59)
E03 = (3, 11)
E12 = (53, 51)


def inv(a, p=P_MOD):
    a %= p
    if not a:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def poly(x):
    return (x**3 + KAPPA * x) % P_MOD


def qform(x, y):
    return (x*x + x*y + y*y + KAPPA) % P_MOD


def score(c):
    x, y = c
    return (poly(x) - poly(y)) % P_MOD


def lam(c):
    x, y = c
    return qform(x, y) * inv(x - y) % P_MOD


def mu(c, d):
    x, y = c
    z, w = d
    den = (z - x) * qform(z, x) % P_MOD
    num = ((z - x) * qform(w, y) - (w - y) * qform(z, x)) % P_MOD
    return num * inv(den) % P_MOD


def principal_residual(a, b, ap, bp):
    la, lb, lap, lbp = map(lam, (a, b, ap, bp))
    m_ab = mu(a, b)
    m_apbp = mu(ap, bp)
    m_aap = mu(a, ap)
    m_bbp = mu(b, bp)
    return (
        (lb - la) * (lbp - lap) * m_aap * m_bbp
        - (lap - la) * (lbp - lb) * m_ab * m_apbp
    ) % P_MOD


class AD:
    def __init__(self, val, grad):
        self.val = val % P_MOD
        self.grad = [x % P_MOD for x in grad]

    @staticmethod
    def const(val, n):
        return AD(val, [0] * n)

    def coerce(self, other):
        return other if isinstance(other, AD) else AD.const(other, len(self.grad))

    def __add__(self, other):
        other = self.coerce(other)
        return AD(self.val + other.val, [a + b for a, b in zip(self.grad, other.grad)])

    __radd__ = __add__

    def __neg__(self):
        return AD(-self.val, [-x for x in self.grad])

    def __sub__(self, other):
        return self + (-self.coerce(other))

    def __rsub__(self, other):
        return self.coerce(other) + (-self)

    def __mul__(self, other):
        other = self.coerce(other)
        return AD(
            self.val * other.val,
            [self.val * b + other.val * a for a, b in zip(self.grad, other.grad)],
        )

    __rmul__ = __mul__

    def inverse(self):
        iv = inv(self.val)
        return AD(iv, [-g * iv * iv for g in self.grad])

    def __truediv__(self, other):
        return self * self.coerce(other).inverse()

    def __rtruediv__(self, other):
        return self.coerce(other) * self.inverse()

    def __pow__(self, n):
        if n == 0:
            return AD.const(1, len(self.grad))
        out = AD.const(1, len(self.grad))
        base = self
        while n:
            if n & 1:
                out = out * base
            base = base * base
            n //= 2
        return out


def p_ad(x):
    return x**3 + KAPPA * x


def q_ad(x, y):
    return x*x + x*y + y*y + KAPPA


def score_ad(c):
    x, y = c
    return p_ad(x) - p_ad(y)


def lam_ad(c):
    x, y = c
    return q_ad(x, y) / (x - y)


def mu_ad(c, d):
    x, y = c
    z, w = d
    return ((z - x) * q_ad(w, y) - (w - y) * q_ad(z, x)) / ((z - x) * q_ad(z, x))


def principal_ad(a, b, ap, bp):
    la, lb, lap, lbp = map(lam_ad, (a, b, ap, bp))
    return (
        (lb - la) * (lbp - lap) * mu_ad(a, ap) * mu_ad(b, bp)
        - (lap - la) * (lbp - lb) * mu_ad(a, b) * mu_ad(ap, bp)
    )


def rank_mod(matrix):
    a = [[x % P_MOD for x in row] for row in matrix]
    m = len(a)
    n = len(a[0])
    r = 0
    pivots = []
    for col in range(n):
        pivot = next((i for i in range(r, m) if a[i][col]), None)
        if pivot is None:
            continue
        a[r], a[pivot] = a[pivot], a[r]
        iv = inv(a[r][col])
        a[r] = [x * iv % P_MOD for x in a[r]]
        for i in range(m):
            if i != r and a[i][col]:
                f = a[i][col]
                a[i] = [(a[i][j] - f * a[r][j]) % P_MOD for j in range(n)]
        pivots.append(col)
        r += 1
        if r == m:
            break
    return r, pivots


def det_mod(matrix):
    a = [[x % P_MOD for x in row] for row in matrix]
    n = len(a)
    det = 1
    for col in range(n):
        pivot = next((i for i in range(col, n) if a[i][col]), None)
        if pivot is None:
            return 0
        if pivot != col:
            a[col], a[pivot] = a[pivot], a[col]
            det = -det
        pv = a[col][col] % P_MOD
        det = det * pv % P_MOD
        iv = inv(pv)
        for i in range(col + 1, n):
            f = a[i][col] * iv % P_MOD
            for j in range(col, n):
                a[i][j] = (a[i][j] - f * a[col][j]) % P_MOD
    return det % P_MOD


def main():
    roots = list(SRC) + list(E02) + list(E13) + list(E03) + list(E12)
    assert len(set(roots)) == 12

    a0, a1, a2, a3 = SRC
    c02, c13 = (a0, a2), (a1, a3)
    c03, c12 = (a0, a3), (a1, a2)

    chords = ((c02, E02), (c13, E13), (c03, E03), (c12, E12))
    expected_scores = ((47, 47), (29, 29), (47, 47), (29, 29))
    assert tuple((score(c), score(e)) for c, e in chords) == expected_scores

    expected_lambdas = ((63, 66), (37, 57), (29, 39), (70, 27))
    assert tuple((lam(c), lam(e)) for c, e in chords) == expected_lambdas

    assert principal_residual(c02, E02, c13, E13) == 0
    assert principal_residual(c03, E03, c12, E12) == 0

    # Clean side lambda differences.
    for a, b, ap, bp in ((c02, E02, c13, E13), (c03, E03, c12, E12)):
        la, lb, lap, lbp = map(lam, (a, b, ap, bp))
        assert all(x % P_MOD for x in (lb-la, lbp-lap, lap-la, lbp-lb))
        assert all(mu(c, d) for c, d in ((a, b), (ap, bp), (a, ap), (b, bp)))

    n = len(roots)
    xs = [
        AD(roots[i], [1 if i == j else 0 for j in range(n)])
        for i in range(n)
    ]
    a0, a1, a2, a3 = xs[:4]
    e02 = (xs[4], xs[5])
    e13 = (xs[6], xs[7])
    e03 = (xs[8], xs[9])
    e12 = (xs[10], xs[11])
    c02, c13 = (a0, a2), (a1, a3)
    c03, c12 = (a0, a3), (a1, a2)

    t02 = score_ad(e02) - score_ad(c02)
    t13 = score_ad(e13) - score_ad(c13)
    t03 = score_ad(e03) - score_ad(c03)
    t12 = score_ad(e12) - score_ad(c12)

    equations = [
        t13 - t02,
        t03 - t02,
        t12 - t02,
        principal_ad(c02, e02, c13, e13),
        principal_ad(c03, e03, c12, e12),
    ]
    assert [f.val for f in equations] == [0, 0, 0, 0, 0]

    jac = [f.grad for f in equations]
    r3, p3 = rank_mod(jac[:3])
    r5, p5 = rank_mod(jac)
    assert r3 == 3
    assert r5 == 5
    assert p3 == [0, 2, 4]
    assert p5 == [0, 1, 2, 3, 4]

    d3 = det_mod([[row[c] for c in p3] for row in jac[:3]])
    d5 = det_mod([[row[c] for c in p5] for row in jac])
    assert d3 == 39
    assert d5 == 77

    print("PASS: 12 distinct clean residues")
    print("PASS: both B09 pairings principal")
    print(f"PASS: incidence rank={r3}, pivot minor={d3}")
    print(f"PASS: full principal rank={r5}, pivot minor={d5}")


if __name__ == "__main__":
    main()
