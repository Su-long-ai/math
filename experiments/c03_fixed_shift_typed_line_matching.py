#!/usr/bin/env python3
"""C03 checkpoint 100: fixed pair-score shift makes a typed line-pair block
a partial matching.

Finite-field regression of the exact line/score formulas.
"""


def inv(a, p):
    return pow(a % p, -1, p)


def line_B(A, s, r, kappa, p):
    rhs = (s-r) * (s*s + s*r + r*r - 2*kappa)
    return ((s*A - rhs) * inv(r, p)) % p


def Cplus(A, s, kappa, p):
    return (s * (A + 2*kappa - s*s) * inv(2, p)) % p


def main():
    for p in (11, 23, 47):
        kappa = 1
        # Several live typed-line pairs, including same-slope examples.
        types = [
            (2, 1),
            (4, 2),  # same slope as (2,1)
            (3, 1),
            (5, 2),
        ]
        for s0, r0 in types:
            for s1, r1 in types:
                assert s0 % p and r0 % p and s1 % p and r1 % p
                for tau in range(p):
                    support = []
                    rowdeg = {}
                    coldeg = {}
                    for A0 in range(p):
                        B0 = line_B(A0, s0, r0, kappa, p)
                        C0 = Cplus(A0, s0, kappa, p)
                        for A1 in range(p):
                            B1 = line_B(A1, s1, r1, kappa, p)
                            C1 = Cplus(A1, s1, kappa, p)
                            if (C1-C0) % p == tau:
                                support.append((A0, A1, B0, B1))
                                rowdeg[A0] = rowdeg.get(A0, 0) + 1
                                coldeg[A1] = coldeg.get(A1, 0) + 1

                    assert max(rowdeg.values(), default=0) <= 1
                    assert max(coldeg.values(), default=0) <= 1

    print("C03 fixed-shift typed-line partial-matching regression: PASS")


if __name__ == "__main__":
    main()
