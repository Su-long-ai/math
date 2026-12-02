#!/usr/bin/env python3
"""Exact rational regression for shared-anchor formal jet identities."""

from fractions import Fraction as F


def mul(a, b, order):
    out = [F(0)] * (order + 1)
    for i, ai in enumerate(a[: order + 1]):
        for j, bj in enumerate(b[: order + 1 - i]):
            out[i + j] += ai * bj
    return out


def compose(f, g, order):
    out = [F(0)] * (order + 1)
    power = [F(1)] + [F(0)] * order
    for coeff in f[: order + 1]:
        for i, value in enumerate(power):
            out[i] += coeff * value
        power = mul(power, g, order)
    return out


def inverse(f, order):
    assert f[0] == 0 and f[1] != 0
    g = [F(0)] * (order + 1)
    g[1] = 1 / f[1]
    for degree in range(2, order + 1):
        current = compose(f, g, order)
        g[degree] = -current[degree] / f[1]
    return g


def commutator(f, g, order=5):
    return compose(
        inverse(f, order),
        compose(inverse(g, order), compose(f, g, order), order),
        order,
    )


def check_second_order():
    f = [F(0), F(2), F(3), F(5), F(7), F(11)]
    g = [F(0), F(3), F(4), F(6), F(8), F(13)]
    got = commutator(f, g)[2]
    lam_f, a_f = f[1], f[2]
    lam_g, a_g = g[1], g[2]
    expected = a_g * (1 - lam_f) / lam_g + a_f * (lam_g - 1) / lam_f
    chi_f = a_f / (lam_f * (lam_f - 1))
    chi_g = a_g / (lam_g * (lam_g - 1))
    factored = (lam_g - 1) * (1 - lam_f) * (chi_g - chi_f)
    assert got == expected == factored
    return {"quadratic_commutator": str(got), "chi_factorization": True}


def check_tangent_to_identity():
    f = [F(0), F(1), F(2), F(5), F(0), F(0)]
    g = [F(0), F(1), F(4), F(7), F(0), F(0)]
    got = commutator(f, g)[4]
    a, b, c, d = f[2], f[3], g[2], g[3]
    expected = a * c * (c - a) + b * c - a * d
    assert commutator(f, g)[2] == 0
    assert commutator(f, g)[3] == 0
    assert got == expected
    psi_f = b / a - a
    psi_g = d / c - c
    assert got == a * c * (psi_f - psi_g)
    return {"fourth_order_commutator": str(got), "psi_factorization": True}


def check_common_multiplier_path_determinant():
    mu = F(2)
    nu = [F(1), F(3), F(6)]
    kappa = [F(2), F(5), F(9)]
    paths = [
        [F(0), mu, nu[i], kappa[i], F(0), F(0)]
        for i in range(3)
    ]
    c12 = compose(inverse(paths[0], 5), paths[1], 5)
    c13 = compose(inverse(paths[0], 5), paths[2], 5)
    got = commutator(c12, c13)[4]
    zeta = [mu * kappa[i] - nu[i] ** 2 for i in range(3)]
    n1, n2, n3 = nu
    z1, z2, z3 = zeta
    determinant = (
        n2 * z3 - z2 * n3
        - n1 * z3 + z1 * n3
        + n1 * z2 - z1 * n2
    )
    expected = -determinant / mu ** 3
    assert got == expected
    return {"path_commutator": str(got), "jet_determinant": str(determinant)}


def check_distinct_path_multipliers():
    mu = [F(2), F(3), F(5)]
    nu = [F(1), F(4), F(7)]
    paths = [
        [F(0), mu[i], nu[i], F(i + 2), F(0), F(0)]
        for i in range(3)
    ]
    c12 = compose(inverse(paths[0], 5), paths[1], 5)
    c13 = compose(inverse(paths[0], 5), paths[2], 5)
    s = [nu[i] / mu[i] ** 2 for i in range(3)]
    chi12 = c12[2] / (c12[1] * (c12[1] - 1))
    chi13 = c13[2] / (c13[1] * (c13[1] - 1))
    expected12 = mu[0] * mu[1] * (s[1] - s[0]) / (mu[1] - mu[0])
    expected13 = mu[0] * mu[2] * (s[2] - s[0]) / (mu[2] - mu[0])
    assert chi12 == expected12 and chi13 == expected13
    return {"chi12": str(chi12), "chi13": str(chi13)}


if __name__ == "__main__":
    print(check_second_order())
    print(check_tangent_to_identity())
    print(check_common_multiplier_path_determinant())
    print(check_distinct_path_multipliers())
