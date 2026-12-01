#!/usr/bin/env python3
"""Finite exact checks for the A07 fixed-level chord-product theorem."""

from collections import defaultdict
from itertools import product


def f(x, kappa):
    return x**3 + kappa*x


def audit(A, kappa):
    fibres = defaultdict(int)
    nonres_fibres = defaultdict(int)
    resonant_by_level = defaultdict(int)
    resonant_gap_pairs = defaultdict(set)

    for u1, u2, u3, u4 in product(A, repeat=4):
        if len({u1, u2, u3, u4}) != 4:
            continue

        d1 = u1-u2
        d2 = u3-u4
        if d1 == 0 or d2 == 0:
            continue

        s1 = u1+u2
        s2 = u3+u4
        tau = f(u1, kappa)-f(u2, kappa)-f(u3, kappa)+f(u4, kappa)
        if tau == 0:
            continue

        J = d1*d2
        K = 4*tau-d1**3+d2**3-4*kappa*(d1-d2)

        assert 4*tau == (
            d1*(d1*d1+3*s1*s1+4*kappa)
            - d2*(d2*d2+3*s2*s2+4*kappa)
        )
        assert 3*d1*s1*s1-3*d2*s2*s2 == K

        fibres[(tau, J)] += 1

        if K:
            nonres_fibres[(tau, J)] += 1
        else:
            h = d1-d2
            g = d1+d2
            assert h != 0
            assert 16*tau == h*(3*g*g+h*h+16*kappa)
            assert (16*tau) % h == 0
            resonant_by_level[tau] += 1
            resonant_gap_pairs[tau].add((d1, d2))

        # Chord determinant / resultant identity.
        h = d1-d2
        R = (u1-u2)*(u1-u3)*(u4-u2)*(u4-u3)
        Delta = d1*d2*(s2-s1)
        assert Delta*Delta == J*(J*h*h+4*R)

    return {
        "records": sum(fibres.values()),
        "levels": len({t for t, _ in fibres}),
        "max_full_fixed_J_fibre": max(fibres.values(), default=0),
        "max_nonres_fixed_J_fibre": max(nonres_fibres.values(), default=0),
        "max_resonant_level_mass": max(resonant_by_level.values(), default=0),
        "max_resonant_gap_pairs": max(
            (len(v) for v in resonant_gap_pairs.values()), default=0
        ),
    }


if __name__ == "__main__":
    fixtures = [
        (list(range(-4, 5)), 0),
        (list(range(-5, 6)), 2),
        (list(range(1, 9)), -3),
        ([-7, -4, -1, 2, 5, 9], 5),
    ]
    for A, kappa in fixtures:
        print("PASS", "kappa=", kappa, audit(A, kappa))
    print("fixed-level chord-product regressions: PASS")


def audit_side_sum_product(A, kappa):
    """Check the same norm identity after grouping the two positive and two negative slots."""
    fibres = defaultdict(int)
    resonant = defaultdict(set)
    zero_factor = 0

    for u1, u2, u3, u4 in product(A, repeat=4):
        if len({u1, u2, u3, u4}) != 4:
            continue
        tau = f(u1, kappa)-f(u2, kappa)-f(u3, kappa)+f(u4, kappa)
        if tau == 0:
            continue

        p1 = u1+u4
        p2 = u2+u3
        r1 = u1-u4
        r2 = u2-u3
        if p1 == 0 or p2 == 0:
            zero_factor += 1
            continue

        C = p1*p2
        K = 4*tau-p1**3+p2**3-4*kappa*(p1-p2)
        assert 4*tau == (
            p1*(p1*p1+3*r1*r1+4*kappa)
            - p2*(p2*p2+3*r2*r2+4*kappa)
        )
        assert 3*p1*r1*r1-3*p2*r2*r2 == K
        fibres[(tau, C)] += 1

        if K == 0:
            h = p1-p2
            g = p1+p2
            assert h != 0
            assert 16*tau == h*(3*g*g+h*h+16*kappa)
            assert (16*tau) % h == 0
            resonant[tau].add((p1, p2))

    return {
        "max_fixed_C_fibre": max(fibres.values(), default=0),
        "max_resonant_side_sum_pairs": max((len(v) for v in resonant.values()), default=0),
        "zero_factor_records": zero_factor,
    }


if __name__ == "__main__":
    print("side-sum product checks")
    for A, kappa in fixtures:
        print("PASS-C", "kappa=", kappa, audit_side_sum_product(A, kappa))


def audit_three_product_coordinates(Aset, kappa):
    triples = defaultdict(int)
    pairs_ab = defaultdict(int)
    pairs_ac = defaultdict(int)
    pairs_bc = defaultdict(int)

    for x, y, z, w in product(Aset, repeat=4):
        tau = f(x, kappa)-f(y, kappa)-f(z, kappa)+f(w, kappa)
        if tau == 0:
            continue

        A = (x-y)*(w-z)
        B = (x-z)*(w-y)
        C = (x+w)*(y+z)

        P = x+w
        N = y+z
        rr = x-w
        ss = y-z
        h = P-N
        T = P+N
        u = rr+ss
        v = rr-ss

        assert 4*A == h*h-v*v
        assert 4*B == h*h-u*u
        assert 4*C == T*T-h*h
        assert 16*tau == (
            3*h*T*T + 6*T*u*v + h**3 + 16*kappa*h
            + 3*h*(u*u+v*v)
        )

        lhs = (
            8*tau - 5*h**3 - 6*h*(C-A-B) - 8*kappa*h
        )**2
        rhs = 9*(h*h+4*C)*(h*h-4*A)*(h*h-4*B)
        assert lhs == rhs

        triples[(tau, A, B, C)] += 1
        pairs_ab[(tau, A, B)] += 1
        pairs_ac[(tau, A, C)] += 1
        pairs_bc[(tau, B, C)] += 1

    assert max(triples.values(), default=0) <= 48
    return {
        "max_ABC_fibre": max(triples.values(), default=0),
        "max_AB_fibre": max(pairs_ab.values(), default=0),
        "max_AC_fibre": max(pairs_ac.values(), default=0),
        "max_BC_fibre": max(pairs_bc.values(), default=0),
    }


if __name__ == "__main__":
    print("three-product coordinate checks")
    for Aset, kappa in fixtures:
        print("PASS-ABC", "kappa=", kappa, audit_three_product_coordinates(Aset, kappa))
