#!/usr/bin/env python3
"""C03 checkpoint 117: matching-intersection exponent ledger."""


def main() -> None:
    # F=K^delta partner sets, each size K^(1-eps), universe/matching size K.
    # Average pair intersection is K^(1-2eps).
    for delta, eps in ((0.2,0.02),(0.1,0.01),(0.3,0.04)):
        total_second_exp = 2*delta + 1 - 2*eps
        diagonal_exp = delta + 1
        assert total_second_exp > diagonal_exp
        avg_intersection_exp = total_second_exp - 2*delta
        assert abs(avg_intersection_exp - (1 - 2*eps)) < 1e-12

    print("C03 fixed-translation common-target compression ledger: PASS")


if __name__ == "__main__":
    main()
