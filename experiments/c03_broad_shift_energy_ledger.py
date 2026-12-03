#!/usr/bin/env python3
"""C03 checkpoint 115: broad-shift exponent ledger."""


def main() -> None:
    # Critical menu K^(1-e), each critical correlation K^(1-e).
    # Cross-correlation L2^2 is K^(3-3e).
    for e in (0.005, 0.01, 0.02):
        cross_exp = (1 - e) + 2 * (1 - e)
        assert abs(cross_exp - (3 - 3 * e)) < 1e-12

        # If one self-energy had a fixed loss delta while the other stayed
        # at the universal K^(3+o(1)) maximum, the geometric mean would have
        # a fixed delta/2 loss and could not reach K^(3-o(1)).
        delta = 0.25
        geom_exp = ((3 - delta) + (3 + e)) / 2
        assert geom_exp < 3 - 3 * e

    print("C03 broad-shift near-max energy ledger: PASS")


if __name__ == "__main__":
    main()
