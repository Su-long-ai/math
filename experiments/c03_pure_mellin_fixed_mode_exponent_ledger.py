#!/usr/bin/env python3
"""C03 checkpoint 105 exponent ledger."""


def main() -> None:
    # p = n^2 at exponent level.
    p_exp = 2.0

    # sqrt(p(p-1)) ~ p, so matrix scaling exponent is +2.
    matrix_scale_exp = p_exp

    # fourth power scaling is +8.
    fourth_scale_exp = 4 * matrix_scale_exp
    assert fourth_scale_exp == 8.0

    # C01 unnormalized S4^4 target n^-4.
    c01_target = -4.0

    # normalized C02 matrix target = -4 - 8 = -12.
    c02_s4_target = c01_target - fourth_scale_exp
    assert c02_s4_target == -12.0

    # Fixed-mode op norm n^-1 + normalized HS^2 n^-4 only gives S4^4 n^-6.
    op_sq_exp = -2.0
    hs_sq_exp = -4.0
    interpolation = op_sq_exp + hs_sq_exp
    assert interpolation == -6.0

    assert interpolation - c02_s4_target == 6.0

    print("C03 pure-Mellin / normalized-Paley exponent ledger: PASS")
    print("fourth-power normalization shift:", fourth_scale_exp)
    print("normalized S4 target exponent:", c02_s4_target)
    print("fixed-mode interpolation exponent:", interpolation)
    print("remaining exponent gap:", interpolation - c02_s4_target)


if __name__ == "__main__":
    main()
