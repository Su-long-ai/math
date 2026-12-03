#!/usr/bin/env python3
"""Exact algebra regressions for C02 antipodal double resonance."""

from itertools import product


def A(h, p, a, U, kappa):
    c = p * U
    d = a - 1
    return (
        (c-a*h)**2
        + (c-a*h)*(c-h)
        + (c-h)**2
        + 4*kappa*d*d
    )


def R(h, p, t, a, U, kappa):
    d = a - 1
    return h*A(h, p, a, U, kappa) - 4*t*d*d


def check_symbolic_identities():
    for p, t, a, U, kappa, h in product(
        (5, 7, 11),
        (-22, -7, 9, 33),
        (2, 3, 4),
        (-2, -1, 1, 2),
        (-5, -1, 0, 3),
        (-4, -2, -1, 1, 3, 5),
    ):
        if a == 1 or U == 0 or h == 0:
            continue
        c = p*U
        d = a-1
        Ah = A(h, p, a, U, kappa)
        Am = A(-h, p, a, U, kappa)
        assert Ah + Am == (
            6*c*c + 2*(a*a+a+1)*h*h + 8*kappa*d*d
        )
        assert Ah - Am == -6*(a+1)*c*h

        if R(h, p, t, a, U, kappa) == 0 and R(-h, p, t, a, U, kappa) == 0:
            assert (
                (a*a+a+1)*h*h
                + 3*p*p*U*U
                + 4*kappa*d*d
            ) == 0
            assert 4*t*d*d == -3*(a+1)*p*U*h*h


def enumerate_double_resonances():
    hits = []
    for p in (5, 7, 11, 13):
        for kappa in range(-20, 5):
            for a in range(2, p):
                for U in range(-5, 6):
                    if U == 0:
                        continue
                    for K in range(-12, 13):
                        if K == 0:
                            continue
                        t = p*K
                        for h in range(-30, 31):
                            if h == 0:
                                continue
                            if R(h, p, t, a, U, kappa) == 0 and R(-h, p, t, a, U, kappa) == 0:
                                hits.append((p,kappa,a,U,K,h))
                                assert kappa < 0
                                assert 3*U*U < 4*abs(kappa)
                                poly = (
                                    -4*K*(a-1)**2*(a*a+a+1)
                                    + 9*(a+1)*p*p*U**3
                                    + 12*kappa*(a+1)*U*(a-1)**2
                                )
                                assert poly == 0
    return hits


def main():
    check_symbolic_identities()
    hits = enumerate_double_resonances()
    print(f"C02 antipodal double-resonance regressions: PASS ({len(hits)} hits)")


if __name__ == "__main__":
    main()
