#!/usr/bin/env python3
"""Exact checks for the A02 tangent-excess cut.

These are finite regressions, not the proof.
"""

from fractions import Fraction
from itertools import product
from math import isqrt


def resultant12(t, h, q):
    return h**4 + 3*q*q - 4*t*h


def excess(t, h, q, H, Q):
    return (
        resultant12(t, H, Q)
        - resultant12(t, h, q)
        - 4*(h**3-t)*(H-h)
        - 6*q*(Q-q)
    )


def factored_excess(h, q, H, Q):
    return (H-h)**2*(H*H + 2*h*H + 3*h*h) + 3*(Q-q)**2


def norm_excess(h, q, H, Q):
    return (H*H-h*h)**2 + 2*h*h*(H-h)**2 + 3*(Q-q)**2


def fourth_root_floor(n):
    r = isqrt(isqrt(n))
    while (r+1)**4 <= n:
        r += 1
    while r**4 > n:
        r -= 1
    return r


def main():
    for t, h, q, H, Q in product(range(-4, 5), repeat=5):
        e = excess(t, h, q, H, Q)
        assert e == factored_excess(h, q, H, Q)
        assert e == norm_excess(h, q, H, Q)
        assert e >= 0
        d, s = H-h, Q-q
        assert 3*e >= d**4
        assert e >= 3*s*s
        if e == 0:
            assert (H, Q) == (h, q)

    # Check the crude anisotropic box count against exact enumerations.
    for h in range(-5, 6):
        for q in range(-3, 4):
            for K in range(1, 80):
                exact = 0
                # The inequalities force this finite search box.
                D = fourth_root_floor(3*K) + 2
                S = isqrt(K//3 if K >= 3 else 0) + 2
                for d in range(-D, D+1):
                    for s in range(-S, S+1):
                        H, Q = h+d, q+s
                        if factored_excess(h, q, H, Q) <= K:
                            exact += 1
                crude = (2*D+1)*(2*S+1)
                assert exact <= crude

    print("A02 tangent-excess regressions: PASS")


if __name__ == "__main__":
    main()
