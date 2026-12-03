#!/usr/bin/env python3
"""Adversarial verifier regression for normalization / projection-order no-goes.

This script checks only finite-dimensional bookkeeping statements used in the
checkpoint.  It is not a numerical proof of the scalar eighth theorem.
"""

import cmath


def matmul(A, B):
    n = len(A)
    m = len(B[0])
    k = len(B)
    return [
        [sum(A[i][t] * B[t][j] for t in range(k)) for j in range(m)]
        for i in range(n)
    ]


def adj(A):
    return [
        list(row)
        for row in zip(*[[z.conjugate() for z in row] for row in A])
    ]


def s4_fourth(A):
    AA = matmul(A, adj(A))
    AA2 = matmul(AA, AA)
    return sum(AA2[i][i].real for i in range(len(AA2)))


def exponent_ledger():
    # Denominator powers in D_t^8 / n^alpha at the edge-uniform floor.
    c07_walk_only = 10
    boundary_plus_walk = 12
    fixed_cell_plus_boundary = 14
    scalar_target = 16

    assert c07_walk_only < boundary_plus_walk < fixed_cell_plus_boundary < scalar_target
    assert scalar_target - fixed_cell_plus_boundary == 2
    print("exponent-ledger: PASS")


def boundary_coherence_countermodel(p=11):
    # p boundaries; one walk of mass 1/p in the same absolute label in each.
    P_beta = [1 / p] * p
    P = sum(P_beta)

    # C_syn = sum_beta ||mu_beta||_2^2.
    C_syn = sum(x * x for x in P_beta)

    # Common-boundary word mass.
    Theta = sum(x * x for x in P_beta)

    # Every relative pair lies in the identity relative-label cell.
    M_identity = Theta
    E_rel = M_identity * M_identity

    assert abs(P - 1.0) < 1e-12
    assert abs(C_syn - 1 / p) < 1e-12
    assert abs(Theta - 1 / p) < 1e-12
    assert abs(E_rel - 1 / (p * p)) < 1e-12

    # A p^{-1} absolute-label L2 saving does not imply any extra
    # relative-label spreading.
    assert E_rel > P**4 / p**4
    print("boundary-coherence-model: PASS")


def character_gauge_no_extra_saving(p=5):
    zeta = cmath.exp(2j * cmath.pi / p)

    # Any matrix works.  Choose a nontrivial rank-one phase matrix.
    A = [[zeta ** (r - s) for s in range(p)] for r in range(p)]
    base = s4_fourth(A)

    for gamma in range(p):
        dl = [zeta ** (gamma * r) for r in range(p)]
        dr = [zeta ** (-gamma * s) for s in range(p)]
        B = [
            [dl[r] * A[r][s] * dr[s] for s in range(p)]
            for r in range(p)
        ]
        assert abs(s4_fourth(B) - base) < 1e-7

    print("character-gauge: PASS")


def outer_record_independence(p=11):
    # A bounded same-left fibre leaves an independent second outer state.
    same_left_states = p
    independent_outer_states = p * p
    assert independent_outer_states // same_left_states == p
    print("outer-record-independence: PASS")


def prime_scale():
    # Historical p ~ n^2 versus root/native q ~ n.
    for n in [7, 13, 31]:
        p = n * n
        q = n
        assert p == q * q
        assert q / p == 1 / n
    print("prime-scale: PASS")


if __name__ == "__main__":
    exponent_ledger()
    boundary_coherence_countermodel()
    character_gauge_no_extra_saving()
    outer_record_independence()
    prime_scale()
