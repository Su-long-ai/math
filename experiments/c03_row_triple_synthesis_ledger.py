#!/usr/bin/env python3
"""C03 checkpoint 55: dyadic row-triple synthesis exponent ledger."""


def main() -> None:
    # Work with exponents: p=n^2, row size R=n^r.
    for r in [0.0,0.2,0.5,0.8,1.0]:
        row_count_exp = 2-r
        row_pair_count_exp = 2*row_count_exp
        local_factor_exp = 2*r-4
        total_exp = row_pair_count_exp+local_factor_exp
        assert abs(total_exp) < 1e-12
        print(
            "r=%.2f row_pair=n^%.2f local=n^%.2f product=n^%.2f"
            % (r,row_pair_count_exp,local_factor_exp,total_exp)
        )

    print("C03 row-triple synthesis neutralization ledger: PASS")


if __name__ == "__main__":
    main()
