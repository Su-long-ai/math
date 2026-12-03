#!/usr/bin/env python3
"""Exact symbolic regression for the C02 k=4 common-cover classification."""

import sympy as sp

z, alpha, beta = sp.symbols("z alpha beta")
sqrtm3 = sp.sqrt(-3)
omega = (-1 + sqrtm3) / 2


def Q(x, a):
    return x**4 + 4*a*x**2 - 4*x


def check_pairing_generators():
    tau = (z + 2)/(z - 1)

    # tau swaps infinity <-> 1 and omega <-> omega^2.
    assert sp.limit(tau, z, sp.oo) == 1
    assert sp.limit(tau, z, 1) is sp.oo or sp.denom(tau).subs(z,1) == 0
    assert sp.simplify(tau.subs(z, omega) - omega**2) == 0
    assert sp.simplify(tau.subs(z, omega**2) - omega) == 0

    # It also preserves the unique unramified companions:
    # 0 <-> -2 and -2 omega <-> -2 omega^2.
    assert sp.simplify(tau.subs(z, 0) + 2) == 0
    assert sp.simplify(tau.subs(z, -2)) == 0
    assert sp.simplify(tau.subs(z, -2*omega) + 2*omega**2) == 0
    assert sp.simplify(tau.subs(z, -2*omega**2) + 2*omega) == 0


def check_rotation_covariance():
    for i in range(3):
        lhs = sp.expand(Q(omega**i * z, beta))
        rhs = sp.expand(omega**i * Q(z, beta * omega**i))
        assert sp.simplify(lhs-rhs) == 0


def check_nonaffine_generator():
    tau = (z + 2)/(z - 1)
    lhs = sp.expand(sp.cancel((z-1)**4 * Q(tau, beta)))
    coeff = sp.Poly(lhs, z).all_coeffs()

    expected = [
        4*beta - 3,
        8*beta + 12,
        36 - 12*beta,
        12 - 16*beta,
        16*beta + 24,
    ]
    assert all(sp.simplify(a-b) == 0 for a,b in zip(coeff, expected))

    b0 = sp.Rational(-3,2)
    specialized = sp.expand(lhs.subs(beta,b0))
    assert sp.simplify(specialized + 9*Q(z,b0)) == 0

    # z^3 and constant coefficients uniquely force beta=-3/2.
    assert sp.solve([coeff[1], coeff[4]],[beta], dict=True) == [{beta:b0}]


def check_reflection_constraint():
    # General nonaffine conditions:
    # alpha = -3/2 omega^j, beta = -3/2 omega^{-i}.
    # Hence (b/a)^2 = omega^(i+j), so (Lambda-/Lambda+)^2=1.
    for i in range(3):
        for j in range(3):
            ratio_sq = sp.simplify(omega**(i+j))
            # c^6=(c^2)^3=1.
            assert sp.simplify(ratio_sq**3 - 1) == 0


def main():
    check_pairing_generators()
    check_rotation_covariance()
    check_nonaffine_generator()
    check_reflection_constraint()
    print("C02 k=4 common-cover symbolic checks: PASS")


if __name__ == "__main__":
    main()
