"""Exact symbolic regression for C04 checkpoint 42.

Shows that the old universal two-edge four-jet divisor H is removed
generically by retaining either physical multiplier trace S1 or S2.
"""

import sympy as sp

x = sp.symbols("x")
K, Dc = sp.symbols("K Dc")
B, L = sp.symbols("B L")
B1, L1, B2, L2 = sp.symbols("B1 L1 B2 L2")
VARS = (B1, L1, B2, L2)


def edge_coeffs(Bv, Lv, nmax):
    alpha = Bv + 1
    A1 = sp.expand((Lv + alpha) ** 2 - Lv ** 2 - 1)
    A2 = sp.expand((Lv + alpha) ** 3 - Lv ** 3 - 1)

    delta = 0
    out = {}
    for m in range(2, nmax + 1):
        dm = sp.symbols(f"d{m}")
        trial = delta + dm * x ** m
        eq = (
            3 * Bv * (1 + Dc * x ** 2) * trial
            + 3 * A1 * x * trial ** 2
            + A2 * x ** 2 * trial ** 3
            - 3 * K * x ** 2
        )
        coeff = sp.expand(eq).coeff(x, m)
        sol = sp.cancel(sp.solve(sp.Eq(coeff, 0), dm)[0])
        out[m] = sol
        delta += sol * x ** m
    return out


def compose_coeffs(nmax):
    base = edge_coeffs(B, L, nmax)
    d1 = {m: sp.cancel(v.subs({B: B1, L: L1})) for m, v in base.items()}
    d2 = {m: sp.cancel(v.subs({B: B2, L: L2})) for m, v in base.items()}

    delta1 = sum(d1[m] * x ** m for m in d1)
    xp = sp.series(x / (1 + x * delta1), x, 0, nmax + 1).removeO()
    comp = sp.series(
        delta1 + sum(d2[m] * xp ** m for m in d2),
        x,
        0,
        nmax + 1,
    ).removeO()
    return {
        m: sp.cancel(sp.expand(comp).coeff(x, m))
        for m in range(2, nmax + 1)
    }


def multiplier_trace(Bv, Lv):
    alpha = Bv + 1
    A1 = sp.expand((Lv + alpha) ** 2 - Lv ** 2 - 1)
    A2 = sp.expand((Lv + alpha) ** 3 - Lv ** 3 - 1)
    return sp.cancel((2 * A2 - 3 * A1) / A2), A2


def old_H():
    # H is independent of K,Dc.  Reconstruct with K=1,Dc=0 through c11.
    base = edge_coeffs(B, L, 11)
    base = {m: sp.cancel(v.subs({K: 1, Dc: 0})) for m, v in base.items()}
    d1 = {m: sp.cancel(v.subs({B: B1, L: L1})) for m, v in base.items()}
    d2 = {m: sp.cancel(v.subs({B: B2, L: L2})) for m, v in base.items()}
    delta1 = sum(d1[m] * x ** m for m in d1)
    xp = sp.series(x / (1 + x * delta1), x, 0, 12).removeO()
    comp = sp.series(
        delta1 + sum(d2[m] * xp ** m for m in d2), x, 0, 12
    ).removeO()
    cs = {
        m: sp.cancel(sp.expand(comp).coeff(x, m))
        for m in (2, 5, 8, 11)
    }
    jac = sp.Matrix(
        [[sp.diff(cs[m], v) for v in VARS] for m in (2, 5, 8, 11)]
    )
    det = sp.cancel(jac.det(method="domain-ge"))
    num, den = sp.fraction(det)
    assert sp.factor(den) == B1 ** 13 * B2 ** 13
    H = sp.cancel(num / (4 * (B1 + 1) * (B2 + 1)))
    return sp.Poly(H, *VARS, domain=sp.QQ)


def augmented_residual(cs, S, edge):
    jac = sp.Matrix(
        [[sp.diff(cs[m], v) for v in VARS] for m in (2, 5, 8)]
        + [[sp.diff(S, v) for v in VARS]]
    )
    det = sp.factor(sp.cancel(jac.det(method="domain-ge")))
    num, _ = sp.fraction(det)
    stripped = sp.cancel(
        num / (6 * K ** 6 * (B1 + 1) * (B2 + 1))
    )
    P = sp.Poly(stripped, *VARS, domain=sp.QQ)
    assert P.total_degree() == 11
    if edge == 1:
        assert [P.degree(v) for v in VARS] == [7, 4, 4, 2]
    else:
        assert [P.degree(v) for v in VARS] == [4, 2, 7, 4]
    unit, fac = sp.factor_list(P)
    assert len(fac) == 1 and fac[0][1] == 1 and fac[0][0].total_degree() == 11
    return P, det


def main():
    cs = compose_coeffs(8)
    S1, A21 = multiplier_trace(B1, L1)
    S2, A22 = multiplier_trace(B2, L2)

    J1, det1 = augmented_residual(cs, S1, 1)
    J2, det2 = augmented_residual(cs, S2, 2)
    H = old_H()

    assert sp.gcd(H, J1).total_degree() == 0
    assert sp.gcd(H, J2).total_degree() == 0
    assert sp.gcd(J1, J2).total_degree() == 0

    # The augmented residuals are independent of Dc after stripping K^6.
    assert Dc not in J1.as_expr().free_symbols
    assert Dc not in J2.as_expr().free_symbols

    # Exact live witness on H=0.
    pt = {B1: -2, L1: 2, B2: -2, L2: 0}
    assert H.eval(pt) == 0
    assert A21.subs(pt) == -8
    assert A22.subs(pt) == -2

    d1 = sp.factor(det1.subs(pt))
    d2 = sp.factor(det2.subs(pt))
    assert d1 == -sp.Rational(9, 512) * K ** 6
    assert d2 == sp.Rational(9, 128) * K ** 6

    print("PASS: multiplier traces remove H as a universal rank-drop divisor")


if __name__ == "__main__":
    main()
