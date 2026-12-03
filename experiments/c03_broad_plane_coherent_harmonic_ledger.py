#!/usr/bin/env python3
"""C03 checkpoint 89 scalar coherent-sum ledger.

Finite nonnegative sanity checks of the inequalities used in the light/heavy
plane decomposition. This is not the arithmetic proof of checkpoint 85.
"""

from itertools import product


def check(mu, H, n=1000, L=7.0):
    labels = list(range(len(mu)))
    # Synthetic upper envelope from CP85:
    # I_CD <= n^-2 min(mu_C H_D, mu_D H_C).
    # Use one fixed tau represented by cyclic D=C+tau for each tau.
    total_light_mass = 0.0
    max_light_cell = 0.0

    for tau in labels:
        cell = 0.0
        for C in labels:
            D = (C + tau) % len(labels)
            if H[C] <= L or H[D] <= L:
                cell += min(mu[C] * H[D], mu[D] * H[C]) / (n*n)
        max_light_cell = max(max_light_cell, cell)
        total_light_mass += cell

    S = sum(mu)
    assert max_light_cell <= 2 * L * S / (n*n) + 1e-15

    # The real physical total mass is <= S^2. The synthetic envelope need not
    # saturate that identity; this just checks the pointwise coherent bound.
    return max_light_cell, total_light_mass


def main():
    fixtures = [
        ([.10, .20, .15, .05], [2, 20, 3, 30]),
        ([.25, .25, .25, .25], [1, 2, 3, 4]),
        ([.05, .35, .10, .20], [50, 2, 60, 3]),
    ]
    for mu, H in fixtures:
        m, t = check(mu, H)
        print("max light coherent cell =", m, "synthetic envelope mass =", t)
    print("C03 broad-plane light/heavy coherent-sum ledger: PASS")


if __name__ == "__main__":
    main()
