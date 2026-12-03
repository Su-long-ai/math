#!/usr/bin/env python3
"""Exact regressions for C02 projected-fiber J identities.

Finite checks only; the asymptotic proofs are in
notes/c02-projected-fiber-zero-j-resonance.md and
notes/c02-fixed-j-lai-wu-saving.md.
"""
from collections import defaultdict
from itertools import permutations, product


def P(x, kappa):
    return x**3 + kappa*x


def invs(q, kappa):
    x1, x2, y1, y2 = q
    h = x1 + x2 - y1 - y2
    k = x1*x1 + x2*x2 - y1*y1 - y2*y2
    ell = x1**3 + x2**3 - y1**3 - y2**3
    D = ell + kappa*h
    R = (x1-y1)*(x1-y2)*(x2-y1)*(x2-y2)
    assert 12*R == h**4 + 3*k*k - 4*h*ell
    assert 12*R == h**4 + 4*kappa*h*h + 3*k*k - 4*D*h
    return D, h, k, R


def check_factor_identity():
    for kappa in (-7, -1, 0, 5, 11):
        for q in permutations(range(-4, 5), 4):
            D, h, _, _ = invs(q, kappa)
            x1, x2, y1, y2 = q
            r = y2
            lhs = (h+r)**3 - (D-kappa*h+r**3)
            rhs = 3*(x1+x2)*(x1-y1)*(x2-y1)
            assert lhs == rhs


def check_resonance_and_fixed_j_divisors():
    observed_fixed_j_shifts = defaultdict(set)
    for kappa in (-7, -1, 0, 5, 11):
        blocks = []
        for q in permutations(range(-4, 5), 4):
            blocks.append((q, invs(q, kappa)))
        by_D = defaultdict(list)
        for q, data in blocks:
            by_D[data[0]].append((q, data))

        for D, items in by_D.items():
            neighbors = defaultdict(set)
            for (_, a), (_, b) in product(items, repeat=2):
                _, h, k, R = a
                _, hp, kp, Rp = b
                if h == hp:
                    continue
                J = 4*(R-Rp) - (k*k-kp*kp)
                delta = h-hp
                lhs = 3*J
                rhs = delta*((h+hp)*(h*h+hp*hp) + 4*kappa*(h+hp) - 4*D)
                assert lhs == rhs

                if J == 0:
                    assert 4*D == (h+hp)*(h*h+hp*hp+4*kappa)
                    neighbors[h].add(hp)
                else:
                    # This is the exact arithmetic input of checkpoint 02.
                    assert (3*J) % delta == 0
                    observed_fixed_j_shifts[(kappa, J)].add(delta)

            # The resonance polynomial is cubic in h'; finite enumeration
            # must therefore never exhibit more than three distinct neighbors.
            assert all(len(v) <= 3 for v in neighbors.values())

    # Every observed delta for a fixed nonzero J is a signed divisor of 3J.
    for (_, J), shifts in observed_fixed_j_shifts.items():
        assert J != 0
        assert all((3*J) % delta == 0 for delta in shifts)

    return len(observed_fixed_j_shifts)


def check_exceptional_opposite_cell():
    # A symmetric root set demonstrates the unique thick cell (D,h)=(0,0).
    A = tuple(range(-5, 6))
    kappa = 3
    counts = defaultdict(int)
    for q in permutations(A, 4):
        D, h, _, _ = invs(q, kappa)
        counts[(D, h)] += 1

    # The opposite/opposite family contributes quadratically to (0,0).
    opposite = 0
    for x in A:
        if -x not in A or x == 0:
            continue
        for y in A:
            if -y not in A or y == 0 or len({x, -x, y, -y}) < 4:
                continue
            opposite += 1
            assert invs((x, -x, y, -y), kappa)[:2] == (0, 0)
    assert opposite > 0

    # Any zero-J edge incident to h=0 has at most the two nonzero roots
    # of h'^2 + 4*kappa = 0, in addition to the excluded diagonal h'=0.
    D = 0
    candidates = [
        hp for hp in range(-30, 31)
        if hp != 0 and (0+hp)*(0+hp*hp+4*kappa) == 4*D
    ]
    assert len(candidates) <= 2


def main():
    check_factor_identity()
    fixed_j_classes = check_resonance_and_fixed_j_divisors()
    check_exceptional_opposite_cell()
    print("C02 projected-fiber J checks: PASS")
    print("observed nonzero fixed-J classes:", fixed_j_classes)


if __name__ == "__main__":
    main()
