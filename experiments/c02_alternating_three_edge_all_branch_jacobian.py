#!/usr/bin/env python3
"""Exact certificate for C02 all-branch alternating three-edge germ Jacobians.

For the native level pattern (+K,-K,+K), use the rational shape witness
  (B1,L1)=(2,1/3), (B2,L2)=(3,1/2), (B3,L3)=(2,2/3).
The nonunit multiplier pairs are
  {1/2,2/3}, {2/3,7/10}, {1/2,3/4}.

For every branch word in {0,1,2}^3 except 000:
  * build the selected simple Laurent branch through W^-14;
  * compose the three branches;
  * compute the 6x6 Jacobian of
      (M,c2,c5,c8,c11,c14)
    with respect to (B1,L1,B2,L2,B3,L3);
  * use weighted homogeneity to interpolate the degree <=6 polynomial
      Delta = const * K^15 * P(Dc^3/K^2)
    from seven exact values;
  * verify at two extra values;
  * factor P over Q and assert it is irreducible of degree >=3.

Requires SymPy. All arithmetic before final determinant/factorization is exact
Fraction arithmetic; no floating point is used.
"""

from fractions import Fraction
from itertools import product
from math import comb
import sympy as sp

NVAR = 6

class Dual:
    __slots__ = ("v", "g")

    def __init__(self, v, g=None):
        self.v = Fraction(v)
        self.g = tuple(Fraction(0) for _ in range(NVAR)) if g is None else tuple(Fraction(x) for x in g)

    def __add__(self, other):
        other = as_dual(other)
        return Dual(self.v + other.v, [a+b for a,b in zip(self.g, other.g)])
    __radd__ = __add__

    def __neg__(self):
        return Dual(-self.v, [-a for a in self.g])

    def __sub__(self, other):
        return self + (-as_dual(other))

    def __rsub__(self, other):
        return as_dual(other) - self

    def __mul__(self, other):
        other = as_dual(other)
        return Dual(
            self.v * other.v,
            [self.v*b + other.v*a for a,b in zip(self.g, other.g)],
        )
    __rmul__ = __mul__

    def inv(self):
        return Dual(
            1 / self.v,
            [-a / (self.v*self.v) for a in self.g],
        )

    def __truediv__(self, other):
        return self * as_dual(other).inv()

    def __rtruediv__(self, other):
        return as_dual(other) * self.inv()

    def __pow__(self, n):
        if n == 0:
            return Dual(1)
        if n < 0:
            return self.inv() ** (-n)
        return Dual(
            self.v ** n,
            [Fraction(n) * self.v**(n-1) * a for a in self.g],
        )

def as_dual(x):
    return x if isinstance(x, Dual) else Dual(x)

def variable(value, i):
    g = [Fraction(0)] * NVAR
    g[i] = Fraction(1)
    return Dual(value, g)

def s_add(a, b):
    out = dict(a)
    for e, v in b.items():
        out[e] = out.get(e, Dual(0)) + v
    return out

def s_scale(a, c):
    return {e: v*c for e,v in a.items()}

def s_mul(a, b, emin=-30, emax=30):
    out = {}
    for ea, va in a.items():
        for eb, vb in b.items():
            e = ea + eb
            if emin <= e <= emax:
                out[e] = out.get(e, Dual(0)) + va*vb
    return out

def s_pow(a, n, emin=-30, emax=30):
    out = {0: Dual(1)}
    for _ in range(n):
        out = s_mul(out, a, emin, emax)
    return out

def shape(B, L):
    A1 = B*B + 2*B*L + 2*B + 2*L
    A2 = (
        B**3 + 3*B*B*L + 3*B*B
        + 3*B*L*L + 6*B*L + 3*B
        + 3*L*L + 3*L
    )
    return A1, A2

def Q(B, L, mu):
    A1, A2 = shape(B, L)
    return A2*(mu-1)**2 + 3*A1*(mu-1) + 3*B

def branch_mu(B, L, mu_value):
    # Implicit derivative of Q(B,L,mu)=0 at a simple rational root.
    mu0 = Dual(mu_value)
    q = Q(B, L, mu0)
    A1, A2 = shape(B, L)
    q_mu = 2*A2.v*(Fraction(mu_value)-1) + 3*A1.v
    assert q.v == 0
    assert q_mu != 0
    return Dual(mu_value, [-gi/q_mu for gi in q.g])

def edge_series(B, L, K, Dc, branch_value, order=14):
    A1, A2 = shape(B, L)
    mu = Dual(1) if branch_value == 1 else branch_mu(B, L, branch_value)

    # Delta=(mu-1)W + a0 + a1 W^-1 + ...
    # In x=1/W this is (mu-1)x^-1 + sum a_n x^n.
    coeffs = []

    for idx in range(order + 1):
        def equation_coefficient(candidate):
            ds = {-1: mu - 1}
            for j, av in enumerate(coeffs):
                ds[j] = av
            ds[idx] = candidate

            W = {-1: Dual(1)}
            expr = {}
            expr = s_add(expr, s_scale(s_pow(ds, 3, -3, order+4), A2))
            expr = s_add(
                expr,
                s_scale(
                    s_mul(W, s_pow(ds, 2, -3, order+4), -3, order+4),
                    3*A1,
                ),
            )
            W2 = s_mul(W, W, -3, order+4)
            W2[0] = W2.get(0, Dual(0)) + Dual(Dc)
            expr = s_add(
                expr,
                s_scale(s_mul(W2, ds, -3, order+4), 3*B),
            )
            expr[0] = expr.get(0, Dual(0)) - Dual(3*K)

            # After multiplying the edge equation by x^3, a_idx first enters
            # the coefficient x^(idx+1), i.e. pre-shift exponent idx-2.
            return expr.get(idx-2, Dual(0))

        z = equation_coefficient(Dual(0))
        o = equation_coefficient(Dual(1))
        lin = o - z
        assert lin.v != 0
        coeffs.append(-z / lin)

    F = {-1: mu}
    for n, av in enumerate(coeffs):
        if n >= 1:
            F[n] = av
    return F

def inverse_power(F, n, order):
    lead = F[-1]
    u = {}
    for e, v in F.items():
        if e == -1:
            continue
        u[e+1] = v/lead

    result = {0: Dual(1)}
    if u:
        up = {0: Dual(1)}
        m0 = min(u)
        max_k = (order-n)//m0 + 1 if order >= n else 0
        for k in range(1, max_k+1):
            up = s_mul(up, u, 0, order-n)
            ck = Fraction(((-1)**k) * comb(n+k-1, k))
            result = s_add(result, s_scale(up, ck))

    return {
        e+n: v*(lead**(-n))
        for e,v in result.items()
        if e+n <= order
    }

def compose(F, G, order=14):
    # Return G o F.
    out = s_scale(F, G[-1])
    for e, b in G.items():
        if e <= 0:
            continue
        out = s_add(out, s_scale(inverse_power(F, e, order), b))
    return {e:v for e,v in out.items() if -1 <= e <= order}

SHAPES = [
    (Fraction(2), Fraction(1,3)),
    (Fraction(3), Fraction(1,2)),
    (Fraction(2), Fraction(2,3)),
]
ROOTS = [
    (Fraction(1,2), Fraction(2,3)),
    (Fraction(2,3), Fraction(7,10)),
    (Fraction(1,2), Fraction(3,4)),
]
LEVEL_SIGNS = (1, -1, 1)
BRANCHES = (0, 1, 2)

def one_batch(Dc):
    Bs = [variable(SHAPES[i][0], 2*i) for i in range(3)]
    Ls = [variable(SHAPES[i][1], 2*i+1) for i in range(3)]

    maps = {}
    for i in range(3):
        values = (Fraction(1), ROOTS[i][0], ROOTS[i][1])
        for b, mu in enumerate(values):
            maps[(i,b)] = edge_series(
                Bs[i], Ls[i], LEVEL_SIGNS[i], Fraction(Dc), mu, 14
            )

    dets = {}
    for word in product(BRANCHES, repeat=3):
        if word == (0,0,0):
            continue
        F12 = compose(maps[(0,word[0])], maps[(1,word[1])], 14)
        F = compose(F12, maps[(2,word[2])], 14)

        outputs = [F[-1]] + [F[e] for e in (2,5,8,11,14)]
        M = sp.Matrix([
            [sp.Rational(x.g[j].numerator, x.g[j].denominator) for j in range(NVAR)]
            for x in outputs
        ])
        det = sp.factor(M.det())
        assert det != 0
        dets[word] = sp.Rational(det)
    return dets

def main():
    y = sp.symbols("y")
    # Degree <= 6, so seven points suffice.
    batches = {d: one_batch(d) for d in range(7)}
    extra = {7: one_batch(7), -1: one_batch(-1)}

    degree_groups = {3: [], 4: [], 5: [], 6: []}

    for word in product(BRANCHES, repeat=3):
        if word == (0,0,0):
            continue

        pts = [
            (sp.Integer(d)**3, batches[d][word])
            for d in range(7)
        ]
        P = sp.Poly(sp.interpolate(pts, y), y, domain=sp.QQ)

        # Exact out-of-sample checks.
        assert P.eval(7**3) == extra[7][word]
        assert P.eval((-1)**3) == extra[-1][word]

        fac = sp.factor_list(P.as_expr())
        nonconstant = [
            (sp.Poly(f, y, domain=sp.QQ), e)
            for f,e in fac[1]
            if sp.Poly(f, y).degree() > 0
        ]

        # The parameter polynomial is irreducible of degree 3,4,5,or6.
        assert len(nonconstant) == 1
        f, e = nonconstant[0]
        assert e == 1
        assert f.degree() == P.degree()
        assert P.degree() in degree_groups
        assert P.degree() >= 3
        degree_groups[P.degree()].append(word)

    assert len(degree_groups[3]) == 4
    assert len(degree_groups[4]) == 2
    assert len(degree_groups[5]) == 12
    assert len(degree_groups[6]) == 8

    print("all_nonunit_branch_jacobians=PASS")
    for d in (3,4,5,6):
        print("degree", d, "words", ["".join(map(str,w)) for w in degree_groups[d]])

if __name__ == "__main__":
    main()
