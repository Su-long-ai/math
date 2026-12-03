#!/usr/bin/env python3
"""C03 checkpoint 83 exponent ledger for pair-score prime budget."""

def main() -> None:
    # critical M ~ n^2, pool ~ n^2
    # exact pair-score energy ~ n^2, so diagonal prime sum ~ n^4
    diagonal_exp = 2 + 2
    offdiag_exp = 4
    assert diagonal_exp == 4
    assert offdiag_exp == 4

    # V_p >= n^(2+eta) => at most n^(2-eta) primes.
    for k in range(1, 10):
        eta = k / 10
        bad_prime_exp = 4 - (2 + eta)
        assert abs(bad_prime_exp - (2 - eta)) < 1e-12

    print("C03 pair-score prime first-moment ledger: PASS")


if __name__ == "__main__":
    main()
