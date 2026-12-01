#!/usr/bin/env python3
"""Exact finite checks for completion of A01 determinant fibres."""

from collections import defaultdict
from itertools import product


def f(x, k):
    return x**3 + k*x


def cofactor(x, y, k):
    assert x != y
    return (f(x, k)-f(y, k)) // (x-y)


def audit(A, kappa):
    fibres = defaultdict(int)
    plus = minus = 0
    for x, y, z, w in product(A, repeat=4):
        if len({x, y, z, w}) != 4:
            continue
        j = x-y
        jp = z-w
        Q = cofactor(x, y, kappa)
        Qp = cofactor(z, w, kappa)
        tau = j*Q-jp*Qp
        if tau == 0:
            continue
        Omega = j*Qp-jp*Q
        assert tau+Omega == (j-jp)*(Q+Qp)
        assert tau-Omega == (j+jp)*(Q-Qp)
        s = x+y
        sp = z+w
        assert 4*Q == j*j+3*s*s+4*kappa
        assert 4*Qp == jp*jp+3*sp*sp+4*kappa
        if Omega == tau:
            plus += 1
            assert (j+jp == 0) or (Q == Qp)
            if j+jp == 0:
                assert tau % j == 0
            if Q == Qp:
                h = j-jp
                assert h != 0 and tau % h == 0
        if Omega == -tau:
            minus += 1
            assert (j-jp == 0) or (Q == -Qp)
            if Q == -Qp:
                ss = j+jp
                assert ss != 0 and tau % ss == 0
        fibres[(tau, Omega)] += 1
    return {
        "records": sum(fibres.values()),
        "cells": len(fibres),
        "max_finite_fixture_fibre": max(fibres.values(), default=0),
        "Omega_eq_tau_records": plus,
        "Omega_eq_minus_tau_records": minus,
    }


if __name__ == "__main__":
    fixtures = [
        (list(range(-6, 7)), 0),
        (list(range(-5, 8)), 2),
        (list(range(1, 11)), -3),
        ([-9, -6, -2, 1, 5, 8, 12], 5),
    ]
    for A, k in fixtures:
        print("PASS", "kappa=", k, audit(A, k))
    print("cofactor determinant fibre regressions: PASS")
