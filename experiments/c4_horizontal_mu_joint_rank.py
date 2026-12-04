"""Regression for the joint horizontal-mu tangent rank on a genuine hollow C4.

Standard library only.
"""

from fractions import Fraction

KAPPA = -1
P_MOD = 79
NVAR = 12

ROOTS = [2, 15, 22, 6, 10, 21, 19, 11, 20, 18, 1, 17]


class Dual:
    def __init__(self, val, grad=None):
        self.val = Fraction(val)
        self.grad = [Fraction(0) for _ in range(NVAR)] if grad is None else list(grad)

    @staticmethod
    def var(val, i):
        g = [Fraction(0) for _ in range(NVAR)]
        g[i] = Fraction(1)
        return Dual(val, g)

    def __add__(self, other):
        other = other if isinstance(other, Dual) else Dual(other)
        return Dual(self.val + other.val, [a+b for a,b in zip(self.grad, other.grad)])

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
            [self.val*b + other.val*a for a,b in zip(self.grad, other.grad)],
        )

    __rmul__ = __mul__

    def inv(self):
        assert self.val != 0
        return Dual(
            1 / self.val,
            [-a / (self.val*self.val) for a in self.grad],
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


def Q(x, y):
    return x*x + x*y + y*y + KAPPA


def P(x):
    return x**3 + KAPPA*x


def score(pair):
    x, y = pair
    return P(y) - P(x)


def mu(c, d):
    x, y = c
    z, w = d
    return ((z-x)*Q(w,y) - (w-y)*Q(z,x)) / ((z-x)*Q(z,x))


def rank_fraction(rows):
    A = [list(r) for r in rows]
    m = len(A)
    n = len(A[0])
    r = 0
    for c in range(n):
        piv = next((i for i in range(r, m) if A[i][c]), None)
        if piv is None:
            continue
        A[r], A[piv] = A[piv], A[r]
        z = A[r][c]
        A[r] = [x/z for x in A[r]]
        for i in range(m):
            if i != r and A[i][c]:
                z = A[i][c]
                A[i] = [x-z*y for x,y in zip(A[i], A[r])]
        r += 1
        if r == m:
            break
    return r


def fmod(x, p):
    x = Fraction(x)
    return (x.numerator % p) * pow(x.denominator % p, -1, p) % p


def rank_mod(rows, p):
    A = [[fmod(x, p) for x in r] for r in rows]
    m = len(A)
    n = len(A[0])
    rr = 0
    for c in range(n):
        piv = next((i for i in range(rr, m) if A[i][c] % p), None)
        if piv is None:
            continue
        A[rr], A[piv] = A[piv], A[rr]
        inv = pow(A[rr][c], -1, p)
        A[rr] = [(x*inv) % p for x in A[rr]]
        for i in range(m):
            if i != rr and A[i][c]:
                z = A[i][c]
                A[i] = [(x-z*y) % p for x,y in zip(A[i], A[rr])]
        rr += 1
        if rr == m:
            break
    return rr


def main():
    v = [Dual.var(x, i) for i, x in enumerate(ROOTS)]
    a0,a1,a2,a3,x02,y02,x13,y13,x03,y03,x12,y12 = v

    c02=(a0,a2); c13=(a1,a3); c03=(a0,a3); c12=(a1,a2)
    e02=(x02,y02); e13=(x13,y13); e03=(x03,y03); e12=(x12,y12)

    T02 = score(e02)-score(c02)
    T13 = score(e13)-score(c13)
    T03 = score(e03)-score(c03)
    T12 = score(e12)-score(c12)

    assert T02.val == T13.val == T03.val == T12.val == -2370
    assert len(set(ROOTS)) == 12

    F = [T13-T02, T03-T02, T12-T02]
    H1 = mu(c02,c13)*mu(e02,e13)
    H2 = mu(c03,c12)*mu(e03,e12)

    rows3 = [x.grad for x in F]
    rows5 = rows3 + [H1.grad, H2.grad]

    assert rank_fraction(rows3) == 3
    assert rank_fraction(rows5) == 5
    assert rank_mod(rows3, P_MOD) == 3
    assert rank_mod(rows5, P_MOD) == 5

    assert fmod(H1.val, P_MOD) == 61
    assert fmod(H2.val, P_MOD) == 38

    print("verified: exact increment", T02.val)
    print("verified: Q-rank 3 -> 5")
    print("verified: F_79-rank 3 -> 5, H=(61,38)")


if __name__ == "__main__":
    main()
