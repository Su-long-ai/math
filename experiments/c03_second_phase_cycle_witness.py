#!/usr/bin/env python3
"""C03 checkpoint 86: clean physical witness H_nu=1 but H_lambda=H_mu!=1."""

P_MOD = 23
KAPPA = 1


def inv(a: int) -> int:
    return pow(a % P_MOD, -1, P_MOD)


def P(x: int) -> int:
    return (x**3 + KAPPA * x) % P_MOD


def Q(a: int, b: int) -> int:
    return (a*a + a*b + b*b + KAPPA) % P_MOD


def phases(c, d):
    x, y = c
    z, w = d
    j = (x - y) % P_MOD
    k = (z - w) % P_MOD
    g = (P(x) - P(y)) % P_MOD
    rho = (P(z) - P(x)) % P_MOD
    omega = (j * Q(z, w) - k * Q(x, y)) % P_MOD
    omega_x = (
        (z - x) * Q(w, y)
        - (w - y) * Q(z, x)
    ) % P_MOD

    assert all(v % P_MOD != 0 for v in (j, k, g, rho, omega, omega_x))

    lam = omega * inv(g) % P_MOD
    mu = omega_x * inv(rho) % P_MOD
    nu = lam * inv(mu) % P_MOD
    return lam, mu, nu


def hol(vals):
    a11, a12, a21, a22 = vals
    return a11 * a22 * inv(a12) * inv(a21) % P_MOD


def main():
    c1 = (1, 2)
    c2 = (3, 4)
    d1 = (5, 6)
    d2 = (8, 12)

    roots = c1 + c2 + d1 + d2
    assert len(set(roots)) == 8

    derivatives = [(3*x*x + KAPPA) % P_MOD for x in roots]
    assert all(v != 0 for v in derivatives)

    edge_phases = [
        phases(c1, d1),
        phases(c1, d2),
        phases(c2, d1),
        phases(c2, d2),
    ]

    assert edge_phases == [
        (22, 10, 16),
        (14, 22, 9),
        (22, 1, 22),
        (1, 11, 21),
    ]

    h_lambda = hol([x[0] for x in edge_phases])
    h_mu = hol([x[1] for x in edge_phases])
    h_nu = hol([x[2] for x in edge_phases])

    assert h_lambda == 5
    assert h_mu == 5
    assert h_nu == 1

    print("C03 second-phase non-coboundary witness: PASS")
    print("H_lambda =", h_lambda)
    print("H_mu     =", h_mu)
    print("H_nu     =", h_nu)


if __name__ == "__main__":
    main()
