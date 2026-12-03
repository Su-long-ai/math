#!/usr/bin/env python3
"""C03 checkpoint 88 finite regression for the native potential-axis cap
geometry and same-character factorization.

This checks the exact algebraic identities on small finite fixtures; the
asymptotic binary cubic-sum bound is supplied by the proved repository theorem.
"""

from collections import Counter

P_MOD = 101
KAPPA = 1


def P(x: int) -> int:
    return (x**3 + KAPPA*x) % P_MOD


def main() -> None:
    # Verify the exceptional-intersection reduction:
    # fixed Q=x^2+w^2 and fixed C=P(x)+P(w) has O(1) fibres in the full field.
    max_fibre = 0
    fibres = Counter()
    for x in range(P_MOD):
        for w in range(P_MOD):
            Q = (x*x + w*w) % P_MOD
            C = (P(x) + P(w)) % P_MOD
            fibres[(Q, C)] += 1
    max_fibre = max(fibres.values())

    # The symmetric-polynomial proof gives an absolute bound <= 6
    # away from characteristic 2,3; finite collisions can only lower it.
    assert max_fibre <= 6

    # Native potential factorization on a physical exact-level fixture.
    q = (1, 2, 11, 12)
    d = (3, 8, 5, 10)

    def phiA(r):
        x, y, z, w = r
        return 3*(x*x + w*w) % 13

    def phiB(r):
        x, y, z, w = r
        return 3*(y*y + z*z) % 13

    Aq, Bq = phiA(q), phiB(q)
    Ad, Bd = phiA(d), phiB(d)
    W = -((Ad-Aq)*(Bd-Bq)) % 13

    assert (Aq, Bq) == (6, 11)
    assert (Ad, Bd) == (7, 2)
    assert W == 9

    print("C03 native potential-axis regression: PASS")
    print("max full-field fixed-(Q,C) pair fibre =", max_fibre)
    print("fixture potentials =", (Aq, Bq), (Ad, Bd), "W =", W)


if __name__ == "__main__":
    main()
