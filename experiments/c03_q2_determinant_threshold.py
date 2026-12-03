#!/usr/bin/env python3
"""C03 checkpoint 137: second-order determinant threshold ledger."""


def main() -> None:
    d = 9
    root_prime_log_weight = 0.5
    per_normal = root_prime_log_weight / (d + 1)
    assert abs(per_normal - 1/20) < 1e-12

    arch_best = 5 / 10

    first_first = (4 + 1) * per_normal
    first_second = (4 + 2) * per_normal
    second_first = (8 + 1) * per_normal
    second_second = (8 + 2) * per_normal

    assert abs(first_first - 1/4) < 1e-12
    assert abs(first_second - 3/10) < 1e-12
    assert abs(second_first - 9/20) < 1e-12
    assert abs(second_second - 1/2) < 1e-12

    assert first_second < arch_best
    assert second_first < arch_best
    assert abs(second_second - arch_best) < 1e-12

    print("C03 second-order determinant threshold ledger: PASS")


if __name__ == "__main__":
    main()
