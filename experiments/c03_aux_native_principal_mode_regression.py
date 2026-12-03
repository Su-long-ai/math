#!/usr/bin/env python3
"""C03 checkpoint 104: Parseval average does not control the principal mode.

The model intentionally has injective labels, so the failure cannot be blamed
on local fibre multiplicity.
"""

import cmath
from math import pi


def main() -> None:
    q = 101
    K = 37

    # K unit coefficients on K distinct additive labels.
    coeff = {j: 1.0 for j in range(K)}

    principal = abs(sum(coeff.values())) ** 2

    spectral = []
    for gamma in range(q):
        s = sum(
            a * cmath.exp(2j * pi * gamma * label / q)
            for label, a in coeff.items()
        )
        spectral.append(abs(s) ** 2)

    average = sum(spectral) / q

    # Exact additive Parseval because all K labels are distinct modulo q.
    assert abs(average - K) < 1e-9
    assert principal == K * K
    assert abs(principal / average - K) < 1e-9

    print("C03 auxiliary-native principal-mode regression: PASS")
    print("K =", K)
    print("normalized spectral average =", round(average, 10))
    print("principal mode =", principal)
    print("principal / average =", round(principal / average, 10))


if __name__ == "__main__":
    main()
