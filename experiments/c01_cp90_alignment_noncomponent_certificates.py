#!/usr/bin/env python3
"""Exact certificate: common CP90 gap/reflection alignments are NOT universal
rank-drop components.

For each candidate alignment family we choose three exact source points,
keep the depressed-cubic parameter kappa symbolic, and compute the CP90
six-output Jacobian determinant using forward-mode exact AD.

For a witness i write determinant = N_i(kappa)/D_i(kappa).  A parameter is
bad for that witness if either N_i=0 or D_i=0.  We therefore form
B_i=N_i D_i.  For every alignment family below, gcd(B_1,B_2,B_3)=1 in
Q[kappa].  Hence for every rational kappa at least one witness is defined
and has nonzero determinant on that alignment locus.

This proves that none of these whole loci is a universal component of the
CP90 rank-drop set:
  * left same gap;
  * right same gap;
  * left reversed chord;
  * right reversed chord;
  * both same gaps.

It does NOT classify the remaining determinant-zero set.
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
        return Dual(self.v + other.v, [a+b for a,b in zip(self.g, other.g)])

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
            [a*other.v + self.v*b for a,b in zip(self.g, other.g)],
        )

    __rmul__ = __mul__

    def inv(self):
        return Dual(
            1/self.v,
            [-a/(self.v*self.v) for a in self.g],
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
            [n*self.v**(n-1)*a for a in self.g],
        )


def var(value, idx):
    g = [sp.Integer(0)] * 6
    g[idx] = sp.Integer(1)
    return Dual(sp.Integer(value), g)


def P(x):
    return x**3 + k*x


def qdiv(a, b):
    return a*a + a*b + b*b + k


def theta(x, y, z, w):
    j = x-y
    r = z-w
    lam = qdiv(z,w)/qdiv(x,y) - r/j
    mu = qdiv(w,y)/qdiv(z,x) - (w-y)/(z-x)
    return lam/mu


def voltage(x, y, z, w):
    j = x-y
    r = z-w
    return (P(x)-P(y)-P(z)+P(w))*r/(j-r)


def score(x, j1, j2):
    return P(x-j1) + P(x-j2)


def relative_label(x, jx, y, jy, target):
    z, w = map(Dual, target)
    Z = voltage(y,y-jy,z,w) - voltage(x,x-jx,z,w)
    Q = theta(y,y-jy,z,w) / theta(x,x-jx,z,w)
    return Z, Q


TARGETS = ((11,7), (9,6), (13,9), (12,8))


def jacobian_bad_poly(point):
    X = var(point[0],0)
    j1 = var(point[1],1)
    j2 = var(point[2],2)
    Y = var(point[3],3)
    l1 = var(point[4],4)
    l2 = var(point[5],5)

    L1 = relative_label(X,j1,Y,l1,TARGETS[0])
    L2 = relative_label(X,j1,Y,l1,TARGETS[1])
    R1 = relative_label(X,j2,Y,l2,TARGETS[2])
    R2 = relative_label(X,j2,Y,l2,TARGETS[3])

    T = score(Y,l1,l2) - score(X,j1,j2)

    outputs = [
        T,
        L2[0]-L1[0],
        L2[1]/L1[1],
        R2[0]-R1[0],
        R2[1]/R1[1],
        L1[0]+R1[0],
    ]

    M = sp.Matrix([out.g for out in outputs])
    det = sp.cancel(M.det(method="domain-ge"))
    num, den = sp.fraction(det)
    N = sp.Poly(num, k)
    D = sp.Poly(den, k)
    assert not N.is_zero
    return sp.Poly(N.as_expr()*D.as_expr(), k), N.degree(), D.degree()


FAMILIES = {
    "left_same_gap": [
        (15,13,2,17,13,17),
        (7,18,17,16,18,11),
        (16,6,8,6,6,20),
    ],
    "right_same_gap": [
        (16,11,8,3,12,8),
        (16,18,18,10,5,18),
        (2,20,6,6,6,6),
    ],
    "left_reversed": [
        (5,17,15,-12,-17,12),
        (19,5,5,14,-5,14),
        (4,15,19,-11,-15,16),
    ],
    "right_reversed": [
        (14,20,17,-3,10,-17),
        (5,17,16,-11,2,-16),
        (8,13,12,-4,19,-12),
    ],
    "both_same_gaps": [
        (16,18,10,5,18,10),
        (14,18,11,4,18,11),
        (18,8,19,15,8,19),
    ],
}


def main():
    for name, points in FAMILIES.items():
        bad = []
        degree_data = []
        for point in points:
            B, nd, dd = jacobian_bad_poly(point)
            bad.append(B)
            degree_data.append((nd,dd,B.degree()))

        g = bad[0]
        for B in bad[1:]:
            g = sp.gcd(g,B)

        assert g.degree() == 0
        print(name, "degrees=", degree_data, "bad_gcd_degree=0")

    print("cp90_alignment_noncomponent_certificates=PASS")


if __name__ == "__main__":
    main()
