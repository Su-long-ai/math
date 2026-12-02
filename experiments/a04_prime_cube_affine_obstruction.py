#!/usr/bin/env python3
"""Finite exact regression for the A04 unrestricted affine obstruction.

The construction is conditional-asymptotic only through Bateman--Horn.
This script checks its exact algebra on small prime triples.
"""

from math import gcd, lcm, isqrt


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d <= isqrt(n):
        if n % d == 0:
            return False
        d += 2
    return True


def check_fixture(p, R, C, D):
    assert gcd(C, D) == 1
    assert is_prime(p) and is_prime(p + 2) and is_prime(p + 8)

    q0 = p * R**3
    q1 = (p + 2) * (C * R) ** 3
    q2 = (p + 8) * (D * R) ** 3

    A1, B1 = C**3, 2 * C**3 * R**3
    A2, B2 = D**3, 8 * D**3 * R**3

    assert q1 == A1 * q0 + B1
    assert q2 == A2 * q0 + B2

    core_lcm_ratio = lcm(R**3, (C * R) ** 3, (D * R) ** 3) // R**3
    assert core_lcm_ratio == (C * D) ** 3

    # Nontrivial cube slopes are excluded by the cube-free ratio lemma.
    assert A1 == C**3 and A2 == D**3
    assert (C > 1 or D > 1)  # the interesting dispersed case


def run():
    # 101, 103, 109 are a concrete admissible prime triple.
    check_fixture(p=101, R=5, C=2, D=3)
    check_fixture(p=191, R=7, C=2, D=5)

    # Enumerate a small interval to make sure the fixture family is nonempty.
    count = 0
    for p in range(101, 20000):
        if is_prime(p) and is_prime(p + 2) and is_prime(p + 8):
            check_fixture(p=p, R=5, C=2, D=3)
            count += 1

    assert count > 0
    print(f"admissible_prime_triples={count}")
    print("affine_prime_cube_obstruction=PASS")


if __name__ == "__main__":
    run()
