"""Exact symbolic regression for C04 checkpoint 43.

Checks that the S1 and P1 augmented Jacobian residuals are irreducible
degree-11 and coprime, so the full edge-1 multiplier quadratic has no
divisorial rank-drop locus.
"""

import sympy as sp

x = sp.symbols("x")
K, Dc = sp.symbols("K Dc")
B, L = sp.symbols("B L")
B1, L1, B2, L2 = sp.symbols("B1 L1 B2 L2")
VARS = (B1, L1, B2, L2)


def edge_coeffs(Bv, Lv, nmax=8):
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


def compose():
    base = edge_coeffs(B, L)
    d1 = {m: sp.cancel(v.subs({B: B1, L: L1})) for m, v in base.items()}
    d2 = {m: sp.cancel(v.subs({B: B2, L: L2})) for m, v in base.items()}
    delta1 = sum(d1[m] * x ** m for m in d1)
    xp = sp.series(x / (1 + x * delta1), x, 0, 9).removeO()
    comp = sp.series(
        delta1 + sum(d2[m] * xp ** m for m in d2),
        x,
        0,
        9,
    ).removeO()
    return {
        m: sp.cancel(sp.expand(comp).coeff(x, m))
        for m in (2, 5, 8)
    }


def multiplier_SP(Bv, Lv):
    alpha = Bv + 1
    A1 = sp.expand((Lv + alpha) ** 2 - Lv ** 2 - 1)
    A2 = sp.expand((Lv + alpha) ** 3 - Lv ** 3 - 1)
    S = sp.cancel((2 * A2 - 3 * A1) / A2)
    P = sp.cancel((A2 - 3 * A1 + 3 * Bv) / A2)
    return S, P


def residual(cs, inv, edge):
    jac = sp.Matrix(
        [[sp.diff(cs[m], v) for v in VARS] for m in (2, 5, 8)]
        + [[sp.diff(inv, v) for v in VARS]]
    )
    det = sp.factor(sp.cancel(jac.det(method="domain-ge")))
    num, _ = sp.fraction(det)
    poly = sp.Poly(
        sp.cancel(num / (6 * K ** 6 * (B1 + 1) * (B2 + 1))),
        *VARS,
        domain=sp.QQ,
    )
    assert poly.total_degree() == 11
    expected = [7, 4, 4, 2] if edge == 1 else [4, 2, 7, 4]
    assert [poly.degree(v) for v in VARS] == expected
    unit, factors = sp.factor_list(poly)
    assert len(factors) == 1
    assert factors[0][1] == 1
    assert factors[0][0].total_degree() == 11
    assert Dc not in poly.as_expr().free_symbols
    return poly


def main():
    cs = compose()
    S1, P1 = multiplier_SP(B1, L1)
    S2, P2 = multiplier_SP(B2, L2)

    J_S1 = residual(cs, S1, 1)
    J_P1 = residual(cs, P1, 1)
    J_S2 = residual(cs, S2, 2)
    J_P2 = residual(cs, P2, 2)

    all_polys = [J_S1, J_P1, J_S2, J_P2]
    for i in range(len(all_polys)):
        for j in range(i + 1, len(all_polys)):
            assert sp.gcd(all_polys[i], all_polys[j]).total_degree() == 0

    print("PASS: full multiplier quadratic has no divisorial augmented critical locus")


if __name__ == "__main__":
    main()
