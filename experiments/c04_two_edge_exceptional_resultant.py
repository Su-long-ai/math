"""Exact symbolic reconstruction for C04 checkpoint 41.

Reconstructs the residual H in the two-edge Jacobian, verifies its degrees,
irreducibility over Q, and a concrete coprime pair of specialized curves.
"""

import sympy as sp

x = sp.symbols("x")
B, L = sp.symbols("B L")
B1, L1, B2, L2 = sp.symbols("B1 L1 B2 L2")


def edge_coeffs(Bv, Lv, nmax=11):
    alpha = Bv + 1
    A1 = sp.expand((Lv + alpha) ** 2 - Lv ** 2 - 1)
    A2 = sp.expand((Lv + alpha) ** 3 - Lv ** 3 - 1)

    delta = 0
    out = {}
    for m in range(2, nmax + 1):
        dm = sp.symbols(f"d{m}")
        trial = delta + dm * x ** m
        # K=1, Dc=0; multiply the exact edge equation by x^2.
        eq = 3 * Bv * trial + 3 * A1 * x * trial ** 2 + A2 * x ** 2 * trial ** 3 - 3 * x ** 2
        coeff = sp.expand(eq).coeff(x, m)
        sol = sp.cancel(sp.solve(sp.Eq(coeff, 0), dm)[0])
        out[m] = sol
        delta += sol * x ** m
    return out


def reconstruct_H():
    base = edge_coeffs(B, L)
    d1 = {m: sp.cancel(v.subs({B: B1, L: L1})) for m, v in base.items()}
    d2 = {m: sp.cancel(v.subs({B: B2, L: L2})) for m, v in base.items()}

    delta1 = sum(d1[m] * x ** m for m in d1)
    xprime = sp.series(x / (1 + x * delta1), x, 0, 12).removeO()
    delta2_at = sum(d2[m] * xprime ** m for m in d2)
    comp = sp.series(delta1 + delta2_at, x, 0, 12).removeO()

    cs = {
        m: sp.cancel(sp.expand(comp).coeff(x, m))
        for m in (2, 5, 8, 11)
    }
    variables = (B1, L1, B2, L2)
    jac = sp.Matrix([[sp.diff(cs[m], v) for v in variables] for m in (2, 5, 8, 11)])
    det = sp.cancel(jac.det(method="domain-ge"))
    num, den = sp.fraction(det)

    expected_den = B1 ** 13 * B2 ** 13
    assert sp.factor(den) == expected_den

    H = sp.cancel(num / (4 * (B1 + 1) * (B2 + 1)))
    H = sp.Poly(H, B1, L1, B2, L2, domain=sp.QQ).as_expr()
    return sp.expand(H)


def main():
    H = reconstruct_H()
    P = sp.Poly(H, B1, L1, B2, L2, domain=sp.QQ)

    assert P.total_degree() == 16
    assert P.degree(B1) == 8
    assert P.degree(L1) == 4
    assert P.degree(B2) == 8
    assert P.degree(L2) == 4

    # C02's two characteristic leading coefficients.
    coeff_24 = sp.Poly(H, B2, L2).coeff_monomial(B2 ** 4 * L2 ** 4)
    coeff_14 = sp.Poly(H, B1, L1).coeff_monomial(B1 ** 4 * L1 ** 4)
    assert sp.expand(coeff_24 - 105 * B1 ** 8) == 0
    assert sp.expand(coeff_14 - 105 * B2 ** 8) == 0

    # Exact irreducibility over Q.
    unit, factors = sp.factor_list(P)
    assert len(factors) == 1
    assert factors[0][1] == 1
    assert factors[0][0].total_degree() == 16

    # A concrete pair of specialized second-shape curves has no common factor.
    f = sp.Poly(H.subs({B1: 1, L1: 1}), B2, L2, domain=sp.QQ)
    g = sp.Poly(H.subs({B1: 2, L1: 1}), B2, L2, domain=sp.QQ)
    gg = sp.gcd(f, g)
    assert gg.total_degree() == 0

    # Extra independent sanity checks.
    for s, t in [((1, 1), (1, 2)), ((2, 1), (3, 2)), ((1, 2), (2, 3))]:
        f = sp.Poly(H.subs({B1: s[0], L1: s[1]}), B2, L2, domain=sp.QQ)
        g = sp.Poly(H.subs({B1: t[0], L1: t[1]}), B2, L2, domain=sp.QQ)
        assert sp.gcd(f, g).total_degree() == 0

    print("PASS: H reconstructed, irreducible, and specialized pair is coprime")


if __name__ == "__main__":
    main()
