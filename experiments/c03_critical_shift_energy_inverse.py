#!/usr/bin/env python3
"""C03 checkpoint 114: cross-correlation/self-energy identity on finite groups."""

from collections import defaultdict


def conv_corr(mu, nu, mod):
    out = defaultdict(int)
    for x, ax in mu.items():
        for y, by in nu.items():
            out[(x - y) % mod] += ax * by
    return out


def l2sq(f):
    return sum(v * v for v in f.values())


def main() -> None:
    mod = 17
    mu = {0: 2, 1: 1, 4: 3, 9: 1}
    nu = {2: 1, 3: 2, 8: 1, 12: 2}

    cross = conv_corr(mu, nu, mod)
    auto_mu = conv_corr(mu, mu, mod)
    auto_nu = conv_corr(nu, nu, mod)

    lhs = l2sq(cross)
    rhs = sum(auto_mu.get(g, 0) * auto_nu.get(g, 0) for g in range(mod))
    assert lhs == rhs

    e_mu = l2sq(auto_mu)
    e_nu = l2sq(auto_nu)
    assert lhs * lhs <= e_mu * e_nu

    print("C03 critical-shift energy inverse regression: PASS")
    print("cross L2^2 =", lhs)
    print("self energies =", e_mu, e_nu)


if __name__ == "__main__":
    main()
