"""Exact affine certificates for the global genuine b=0 jet count.

This tests the arithmetic of the exponents, not geometry, local
solvability, or the abundance of true cubic collisions.
"""

from fractions import Fraction as Q


class Linear(dict):
    def __add__(self, rhs):
        if not isinstance(rhs, Linear):
            rhs = Linear(one=Q(rhs))
        return Linear({k: self.get(k, 0) + rhs.get(k, 0) for k in self.keys() | rhs.keys()})

    __radd__ = __add__

    def __mul__(self, factor):
        return Linear({k: Q(factor) * v for k, v in self.items()})

    __rmul__ = __mul__

    def __sub__(self, rhs):
        return self + (-1 * rhs)

    def __rsub__(self, lhs):
        return -1 * self + lhs

    def exact(self, rhs):
        assert all(v == 0 for v in (self - rhs).values()), (self, rhs)


h, j, tau, u, A, gamma, G, e, v = [
    Linear({s: Q(1)}) for s in "h j tau u A gamma G e v".split()
]
g1 = 1 - tau
g2 = 2 - 2*h - 3*j - 6*u
goal_unbalanced = h + j + u + G
goal_comparable = A - 2*h + u + G
coupled_H = 1 + 2*tau + 4*gamma - 5*h - 6*u
coupled_comparable = 1 + 2*tau + 4*gamma - A - h - 6*u

# J-dominant: residual is minus a nonnegative combination
# of j-h, u, tau, and the two upper-bound slacks.
(Q(7, 5) - goal_unbalanced).exact(
    Q(3, 5)*(g1-G) + Q(2, 5)*(g2-G)
    + Q(1, 5)*(j-h) + Q(7, 5)*u + Q(3, 5)*tau
)

# H-dominant: five powers of H come from A0 and the real score.
(Q(7, 5) + Q(4, 15)*gamma - goal_unbalanced).exact(
    Q(2, 3)*(g1-G) + Q(1, 3)*(g2-G)
    + Q(1, 15)*coupled_H + Q(7, 5)*u + Q(8, 15)*tau
)

# Comparable case: count (H, ||J|-|H||), not all (H,J).
(Q(7, 5) + Q(8, 5)*gamma - goal_comparable).exact(
    (g1-G) + Q(2, 5)*coupled_comparable
    + Q(3, 5)*(4*h-A) + Q(1, 5)*tau + Q(7, 5)*u
)

# Good jet prime formula: e=6a+b and exact guaranteed
# pitch e-3*floor(e/6) = 3a+b. The bonus beyond e/2 is b/2.
for k in range(1, 120):
    a, b = divmod(k, 6)
    assert k - 3*(k // 6) == 3*a+b
    assert Q(3*a+b) - Q(k, 2) == Q(b, 2)

# Lower edge Q ~ M^(1/5): point-count baseline and native-J case.
d_h_bound_exp = Q(1, 2) - Q(1, 5)
assert d_h_bound_exp < Q(2, 5)
assert 5*Q(1, 5) == 1
assert Q(7, 5) + Q(8, 5)*Q(1, 20) == Q(37, 25) < Q(3, 2)

print("PASS: global b=0 jet exponent certificates, ground pitch, and lower band edge")
