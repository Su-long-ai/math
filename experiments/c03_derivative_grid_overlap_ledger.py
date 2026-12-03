#!/usr/bin/env python3
"""C03 checkpoint 121: overlap exponent ledger for derivative-grid compression."""


def main() -> None:
    for e in (0.001, 0.005, 0.01, 0.02):
        total_inc = (1 - e) + (1 - e)
        pair_overlap = 2 * total_inc - (1 + e)
        assert abs(pair_overlap - (3 - 5 * e)) < 1e-12

        avg_intersection = pair_overlap - 2 * (1 - e)
        assert abs(avg_intersection - (1 - 3 * e)) < 1e-12
        assert avg_intersection > 0.9

    print("C03 two-direction derivative-flatness ledger: PASS")


if __name__ == "__main__":
    main()
