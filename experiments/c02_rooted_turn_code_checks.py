#!/usr/bin/env python3
"""Finite exact regressions for C02 rooted/path boundary codes.

No external dependencies.
"""

from collections import defaultdict
from itertools import permutations


def P(x, kappa):
    return x**3 + kappa * x


def natural(q, kappa):
    x, y, z, w = q
    S = x + y + z + w
    h = x - y - z + w
    T = x*x + y*y + z*z + w*w
    k = x*x - y*y - z*z + w*w
    D = P(x, kappa) - P(y, kappa) - P(z, kappa) + P(w, kappa)
    R = (x-y)*(x-z)*(w-y)*(w-z)
    psi = 4*R - k*k
    assert 8*D == -h**3 - 3*h*S*S + 6*h*T + 6*k*S + 8*kappa*h
    assert 3*psi == h**4 + 4*kappa*h*h - 4*D*h
    return D, S, h, T, k, psi


def Eminus(S, T, h, D, r, kappa):
    return (
        8*D + 3*S**3 - 3*S*S*h - 12*S*S*r - 6*S*T
        + 3*S*h*h + 12*S*h*r + 24*S*r*r
        - 6*T*h + h**3 - 8*kappa*h
    )


def Eplus(S, T, h, D, r, kappa):
    return (
        -8*D + 3*S**3 + 3*S*S*h - 12*S*S*r - 6*S*T
        + 3*S*h*h - 12*S*h*r + 24*S*r*r
        + 6*T*h - h**3 + 8*kappa*h
    )


def check_rooted_incidence():
    for kappa in (-5, 0, 7):
        for q in permutations(range(1, 9), 4):
            D, S, h, T, _, _ = natural(q, kappa)
            x, y, z, w = q
            assert Eplus(S, T, h, D, x, kappa) == 0
            assert Eplus(S, T, h, D, w, kappa) == 0
            assert Eminus(S, T, h, D, y, kappa) == 0
            assert Eminus(S, T, h, D, z, kappa) == 0


def companion(q, role, root):
    x, y, z, w = q
    if role == +1:
        assert root in (x, w)
        return w if root == x else x
    assert root in (y, z)
    return z if root == y else y


def check_leading_degeneracy_dictionary():
    # The cubic leading coefficient vanishes exactly when the non-anchor
    # same-sign companion roots coincide.
    for kappa in (-2, 3):
        records = list(permutations(range(1, 8), 4))
        data = {q: natural(q, kappa) for q in records}
        for q in records[:300]:
            D, S, h, T, _, _ = data[q]
            for qp in records[:300]:
                Dp, Sp, hp, Tp, _, _ = data[qp]
                if D != Dp:
                    continue
                u = Sp - S
                for role0, roots0 in ((+1, (q[0], q[3])), (-1, (q[1], q[2]))):
                    for role1, roots1 in ((+1, (qp[0], qp[3])), (-1, (qp[1], qp[2]))):
                        for r0 in roots0:
                            for r1 in roots1:
                                lead_zero = (
                                    u + role1*hp - role0*h
                                    - 2*(r1-r0)
                                ) == 0
                                same_companion = (
                                    companion(q, role0, r0)
                                    == companion(qp, role1, r1)
                                )
                                assert lead_zero == same_companion


def check_fixed_level_feature_fibre():
    for kappa in (-4, 0, 5):
        fibres = defaultdict(int)
        for q in permutations(range(1, 10), 4):
            D, S, h, T, k, psi = natural(q, kappa)
            fibres[(D, psi, S, T)] += 1
        assert max(fibres.values(), default=0) <= 16


def main():
    check_rooted_incidence()
    check_leading_degeneracy_dictionary()
    check_fixed_level_feature_fibre()
    print("C02 rooted/path boundary-code regressions: PASS")


if __name__ == "__main__":
    main()
