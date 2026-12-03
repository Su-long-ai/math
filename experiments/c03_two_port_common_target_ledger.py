#!/usr/bin/env python3
"""C03 checkpoint 118: two-port product-matching intersection ledger."""


def main() -> None:
    for delta, eps in ((0.2,0.02),(0.15,0.01),(0.3,0.04)):
        # product incidence second moment exponent
        second = 2*delta + 2 - 4*eps
        diagonal = delta + 2
        assert second > diagonal

        # average product intersection
        avg_product = second - 2*delta
        assert abs(avg_product - (2 - 4*eps)) < 1e-12

        # if product >= K^(2-4eps) and each factor <=K,
        # each factor >=K^(1-4eps).
        assert (2 - 4*eps) - 1 == 1 - 4*eps

    print("C03 two-port common-target compression ledger: PASS")


if __name__ == "__main__":
    main()
