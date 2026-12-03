#!/usr/bin/env python3
"""C03 checkpoint 106 exponent ledger."""


def main() -> None:
    # Q >= n^(-2+delta), p=n^2, and Q <= p*mu_max^2.
    for delta_num in range(1, 50):
        delta = delta_num / 100.0
        q_exp = -2.0 + delta
        p_exp = 2.0

        mu_exp = (q_exp - p_exp) / 2.0
        assert abs(mu_exp - (-2.0 + delta / 2.0)) < 1e-12

        # Each physical record atom is <= n^-2.
        record_count_exp = mu_exp + 2.0
        assert abs(record_count_exp - delta / 2.0) < 1e-12

    print("C03 weighted heavy-score record inverse ledger: PASS")
    print("mu_C exponent = -2 + delta/2")
    print("physical-record count exponent = delta/2")


if __name__ == "__main__":
    main()
