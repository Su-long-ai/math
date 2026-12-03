#!/usr/bin/env python3
"""Adversarial verifier regression for normalization / projection-order no-goes.

This script checks finite-dimensional bookkeeping statements used in the
adversarial checkpoints. It is not a numerical proof of the scalar eighth.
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
    C_syn = sum(x * x for x in P_beta)
    Theta = sum(x * x for x in P_beta)
    M_identity = Theta
    E_rel = M_identity * M_identity

    assert abs(P - 1.0) < 1e-12
    assert abs(C_syn - 1 / p) < 1e-12
    assert abs(Theta - 1 / p) < 1e-12
    assert abs(E_rel - 1 / (p * p)) < 1e-12
    assert E_rel > P**4 / p**4
    print("boundary-coherence-model: PASS")


def character_gauge_no_extra_saving(p=5):
    zeta = cmath.exp(2j * cmath.pi / p)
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
    same_left_states = p
    independent_outer_states = p * p
    assert independent_outer_states // same_left_states == p
    print("outer-record-independence: PASS")


def prime_scale():
    for n in [7, 13, 31]:
        p = n * n
        q = n
        assert p == q * q
        assert q / p == 1 / n
    print("prime-scale: PASS")


def aggregate_edge_uniform_extremizer(p=11):
    # p boundaries, p absolute labels per boundary, uniform mass p^-2.
    # Normalize P=1 and K=p^-1.
    K = 1 / p
    atom = 1 / (p * p)

    P_beta = p * atom
    P = p * P_beta
    C_syn = p * p * atom * atom
    Theta = p * P_beta * P_beta

    rho_beta_h = p * atom * atom
    M_h = p * rho_beta_h
    E = p * M_h * M_h

    assert abs(P - 1) < 1e-12
    assert C_syn <= K * P + 1e-12
    assert abs(Theta - p * K * K) < 1e-12
    assert abs(M_h - K * K) < 1e-12
    assert abs(E - 1 / (p**3)) < 1e-12
    assert abs(E - Theta * C_syn) < 1e-12
    assert abs(E - K * K * Theta) < 1e-12
    assert E > 1 / (p**4)
    print("aggregate-edge-uniform-extremizer: PASS")


def double_nontrivial_transfer_identity(p=7):
    primitive = 3
    dlog = {}
    x = 1
    for k in range(p - 1):
        dlog[x] = k
        x = (x * primitive) % p
    assert len(dlog) == p - 1

    cells = [
        (0, 0, 1, 1.0),
        (0, 1, 2, 0.5),
        (0, 1, 4, 1.5),
        (0, 3, 6, 0.75),
        (1, 0, 3, 2.0),
        (1, 2, 5, 0.25),
        (1, 2, 6, 0.5),
    ]

    A = {}
    for b, h, q, w in cells:
        A[(b, h, q)] = A.get((b, h, q), 0.0) + w

    boundaries = [0, 1]
    Q = 0.0
    S_h = 0.0
    S_q = 0.0
    Cpos = 0.0

    for b in boundaries:
        Pb = 0.0
        for h in range(p):
            mh = 0.0
            for q in range(1, p):
                v = A.get((b, h, q), 0.0)
                Q += v * v
                mh += v
                Pb += v
            S_h += mh * mh
        for q in range(1, p):
            mq = sum(A.get((b, h, q), 0.0) for h in range(p))
            S_q += mq * mq
        Cpos += Pb * Pb

    def kval(b, xi, chi):
        z = 0j
        for h in range(p):
            for q in range(1, p):
                v = A.get((b, h, q), 0.0)
                if v == 0:
                    continue
                add = cmath.exp(2j * cmath.pi * xi * h / p)
                mult = cmath.exp(
                    2j * cmath.pi * chi * dlog[q] / (p - 1)
                )
                z += v * add * mult
        return z

    direct = 0.0
    for xi in range(1, p):
        for chi in range(1, p - 1):
            direct += sum(
                abs(kval(b, xi, chi)) ** 2 for b in boundaries
            )
    direct /= p * (p - 1)

    formula = (
        Q
        - S_h / (p - 1)
        - S_q / p
        + Cpos / (p * (p - 1))
    )
    assert abs(direct - formula) < 1e-8

    # Exact zero-additive countermodel.
    q0 = 1
    P = 1.0
    for xi in range(1, p):
        for chi in range(1, p - 1):
            s = sum(
                (P / p)
                * cmath.exp(2j * cmath.pi * xi * h / p)
                * cmath.exp(
                    2j * cmath.pi * chi * dlog[q0] / (p - 1)
                )
                for h in range(p)
            )
            assert abs(s) < 1e-8

    v_np = P * P * (p - 2) / (p * (p - 1))
    assert v_np > 0
    print("double-nontrivial-transfer: PASS")


if __name__ == "__main__":
    exponent_ledger()
    boundary_coherence_countermodel()
    character_gauge_no_extra_saving()
    outer_record_independence()
    prime_scale()
    aggregate_edge_uniform_extremizer()
    double_nontrivial_transfer_identity()
