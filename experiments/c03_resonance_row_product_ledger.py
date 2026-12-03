#!/usr/bin/env python3
"""Exponent ledger for C03 checkpoint 61."""


def main() -> None:
    # Symbolically: D >= n^(2+2d), resonance gives D*G*H <= n^3.
    # Therefore G*H <= n^(1-2d).
    for d_num in range(1, 10):
        delta = d_num / 100
        hard_D_exp = 2 + 2 * delta
        gh_max_exp = 3 - hard_D_exp
        assert abs(gh_max_exp - (1 - 2 * delta)) < 1e-12

    print("C03 resonance row-product exponent ledger: PASS")


if __name__ == "__main__":
    main()
