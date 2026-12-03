#!/usr/bin/env python3
"""C03 checkpoint 102 exponent ledger for the heavy pair-score inverse."""


def main() -> None:
    for delta_num in range(1, 21):
        delta = delta_num / 100
        eta = delta / 4
        q_exp = -2 + 4 * eta
        assert abs(q_exp - (-2 + delta)) < 1e-12

    print("C03 heavy pair-score inverse exponent ledger: PASS")


if __name__ == "__main__":
    main()
