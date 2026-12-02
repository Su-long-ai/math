#!/usr/bin/env python3
"""Finite-field regression for A03 checkpoint 38.

This is a regression, not a proof.  The proof is the Jacobian + Bezout
argument in notes/a03-bounded-degree-resultant-trackers.md.
"""

from collections import Counter


def eval_cubic(coeffs, x, p):
    a, b, c, d = coeffs
    return (a * x**3 + b * x**2 + c * x + d) % p


def pinned(anchor, z, w, p):
    x, y = anchor
    return ((x - z) * (w - y) * (w - z)) % p


def check_fixture(p, coeffs, anchors):
    assert p > 3 and coeffs[0] % p != 0
    for i, C in enumerate(anchors):
        assert C[0] % p != C[1] % p
        for D in anchors[i + 1:]:
            assert C != D
            assert D[0] % p != D[1] % p

            for g in range(1, p):
                row = [
                    (z, w)
                    for z in range(p)
                    for w in range(p)
                    if (eval_cubic(coeffs, z, p) -
                        eval_cubic(coeffs, w, p)) % p == g
                ]
                left = [pinned(C, z, w, p) for z, w in row]
                right = [pinned(D, z, w, p) for z, w in row]

                # One pinned resultant level has at most nine row points.
                assert max(Counter(left).values(), default=0) <= 9

                # Every affine line in the two-resultant plane has <= 9
                # row points; the equal-slope line has the sharper bound 6.
                for lam in range(p):
                    fibres = Counter(
                        (u - lam * v) % p for u, v in zip(left, right)
                    )
                    bound = 6 if lam == 1 else 9
                    assert max(fibres.values(), default=0) <= bound, (
                        p, coeffs, C, D, g, lam,
                        max(fibres.values(), default=0)
                    )
    return True


def main():
    fixtures = [
        (43, (1, 2, 3, 5), ((1, 2), (3, 5), (7, 11), (19, 4))),
        (47, (2, 1, 4, 7), ((1, 3), (4, 9), (12, 5), (22, 17))),
    ]
    for fixture in fixtures:
        assert check_fixture(*fixture)
    print("A03 bounded-degree resultant-tracker regressions: PASS")


if __name__ == "__main__":
    main()
