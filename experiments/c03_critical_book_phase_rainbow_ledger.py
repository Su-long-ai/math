#!/usr/bin/env python3
"""C03 checkpoint 96 bookkeeping regression.

The mathematical input is the proved fixed-boundary quotient-phase fibre.
This regression checks the exponent effect of an M^o phase fibre on a
near-linear critical book.
"""


def main() -> None:
    # Model M^o as n^eps and critical book size n^(1-eps0).
    for eps0_num in range(1, 10):
        eps0 = eps0_num / 100
        for eps_num in range(1, 10):
            eps = eps_num / 1000
            book_exp = 1 - eps0
            fibre_exp = eps
            rainbow_exp = book_exp - fibre_exp
            assert rainbow_exp > 0.8

    print("C03 critical-book phase-rainbow exponent ledger: PASS")


if __name__ == "__main__":
    main()
