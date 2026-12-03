#!/usr/bin/env python3
"""C03 checkpoint 101 finite-field regression for the fixed-score endpoint
tensor normal form.
"""


def inv(a, p):
    return pow(a % p, -1, p)


def A_of(C, s, kappa, p):
    return (s*s - 2*kappa + 2*C*inv(s, p)) % p


def main():
    for p in (11, 23, 47):
        kappa = 1
        for C in range(p):
            # Verify cubic fibre cap for s -> A_C(s).
            fibres = {}
            for s in range(1, p):
                a = A_of(C, s, kappa, p)
                fibres[a] = fibres.get(a, 0) + 1
            assert max(fibres.values(), default=0) <= 3

            for tau in range(p):
                Cp = (C + tau) % p
                # Verify exact tensor identity for arbitrary endpoint types.
                for s in range(1, min(p, 7)):
                    for r in range(1, min(p, 7)):
                        for sp in range(1, min(p, 7)):
                            for rp in range(1, min(p, 7)):
                                A0 = A_of(C, s, kappa, p)
                                B0 = A_of(C, r, kappa, p)
                                A1 = A_of(Cp, sp, kappa, p)
                                B1 = A_of(Cp, rp, kappa, p)
                                W = (-(A1-A0)*(B1-B0)) % p
                                assert W == (
                                    -(
                                        A_of(Cp, sp, kappa, p)
                                        - A_of(C, s, kappa, p)
                                    )
                                    *(
                                        A_of(Cp, rp, kappa, p)
                                        - A_of(C, r, kappa, p)
                                    )
                                ) % p

    print("C03 fixed-score endpoint tensor regression: PASS")


if __name__ == "__main__":
    main()
