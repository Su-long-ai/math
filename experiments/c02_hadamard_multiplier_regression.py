#!/usr/bin/env python3
"""Exact regressions for the C02 Hadamard/B04 multiplier checkpoints.

Checks:
1. exact integer Hadamard identities for t and Omega;
2. exact shape formulas alpha,L and cleared A2;
3. the split factorization used in checkpoint 41;
4. exhaustive finite-field live-edge fibres at p=11,13,17 for
   - fixed (h,t,Omega,P_mult),
   - split P=S^2 at fixed (h,t,Omega),
   - A2=0 at fixed (h,t,Omega).

Finite exhaustive checks are regressions, not the asymptotic proofs.
"""

from collections import Counter
from fractions import Fraction
import random


def Pk(x, kappa):
    return x**3 + kappa*x


def inv(x, p):
    return pow(x % p, -1, p)


def hadamard(D, C, A, B):
    return (
        A - B - C + D,
        A + B - C - D,
        A - B + C - D,
        A + B + C + D,
    )


def divdiff(x, y, kappa):
    return x*x + x*y + y*y + kappa


def A1_A2(alpha, L):
    A1 = 2*alpha*L + alpha*alpha - 1
    A2 = 3*alpha*L*L + 3*alpha*alpha*L + alpha**3 - 1
    return A1, A2


def split_Q(h, u, v):
    return (
        -4*h**4*v
        - 9*h**3*u*u
        + 9*h**3*v*v
        + 27*h*h*u*u*v
        - 3*h*h*v**3
        + 9*h*u**4
        - 9*h*u*u*v*v
        + 9*u**4*v
        + 3*u*u*v**3
    )


def check_exact_integer_identities():
    for seed in range(500):
        rng = random.Random(seed)
        D, C, A, B = rng.sample(range(-30, 31), 4)
        kappa = rng.randint(-7, 7)

        h, u, v, w = hadamard(D, C, A, B)
        j = A - B
        r = C - D
        if h == 0 or j == 0 or r == 0 or j == r or j == -r:
            continue

        t = Pk(A, kappa) - Pk(B, kappa) - Pk(C, kappa) + Pk(D, kappa)
        q = divdiff(A, B, kappa)
        qp = divdiff(C, D, kappa)
        Omega = j*qp - r*q

        assert 16*t == (
            h**3 + 16*kappa*h
            + 3*h*u*u + 3*h*v*v + 3*h*w*w
            + 6*u*v*w
        )
        assert 16*Omega == (
            h**3 + 16*kappa*h
            + 3*h*u*u - h*v*v + 3*h*w*w
            - 6*u*v*w
        )
        assert 4*(t-Omega) == v*(h*v + 3*u*w)
        assert 8*(t+Omega) == h*(h*h + 16*kappa + 3*u*u + v*v + 3*w*w)

        alpha = Fraction(j, r)
        L = Fraction(B-D, r)
        assert alpha == Fraction(v+h, v-h)
        assert L == Fraction(u-h, v-h)

        _, A2 = A1_A2(alpha, L)
        D3 = (u+v)**3 - (u-h)**3 - (v-h)**3
        assert A2 == Fraction(D3, (v-h)**3)

        N3 = (u+h)**3 - (u-v)**3 - (v-h)**3
        A1bar = (u+v)**2 - (u-h)**2 - (v-h)**2
        lhs = N3*D3 - (2*D3 - 3*(v-h)*A1bar)**2
        rhs = -3*(h+v)*split_Q(h, u, v)
        assert lhs == rhs


def finite_field_fibres(p, kappa):
    norm = Counter()
    split = Counter()
    a2zero = Counter()

    for D in range(p):
        for C in range(p):
            for A in range(p):
                for B in range(p):
                    if len({D, C, A, B}) < 4:
                        continue

                    h, u, v, w = hadamard(D, C, A, B)
                    h %= p
                    u %= p
                    v %= p
                    w %= p

                    j = (A-B) % p
                    r = (C-D) % p
                    if not h or not j or not r or not v:
                        continue
                    if j == r or j == (-r) % p:
                        continue

                    t = (
                        Pk(A, kappa) - Pk(B, kappa)
                        - Pk(C, kappa) + Pk(D, kappa)
                    ) % p
                    q = (A*A + A*B + B*B + kappa) % p
                    qp = (C*C + C*D + D*D + kappa) % p
                    Omega = (j*qp - r*q) % p

                    alpha = j*inv(r, p) % p
                    L = (B-D)*inv(r, p) % p
                    A1 = (2*alpha*L + alpha*alpha - 1) % p
                    A2 = (
                        3*alpha*L*L
                        + 3*alpha*alpha*L
                        + pow(alpha, 3, p)
                        - 1
                    ) % p

                    if A2 == 0:
                        a2zero[(h, t, Omega)] += 1
                        continue

                    A2i = inv(A2, p)
                    S = (2 - 3*A1*A2i) % p
                    Pmult = (
                        1 - 3*A1*A2i + 3*(alpha-1)*A2i
                    ) % p

                    norm[(h, t, Omega, Pmult)] += 1
                    if Pmult == S*S % p:
                        split[(h, t, Omega)] += 1

    return {
        "norm_max": max(norm.values(), default=0),
        "split_max": max(split.values(), default=0),
        "a2zero_max": max(a2zero.values(), default=0),
        "norm_cells": len(norm),
        "split_cells": len(split),
        "a2zero_cells": len(a2zero),
    }


def main():
    check_exact_integer_identities()
    print("C02 Hadamard exact identities: PASS")

    reports = {}
    for p in (11, 13, 17):
        reports[p] = finite_field_fibres(p, kappa=2)
        # Proven crude bounds: 36 / 60 / 36.
        assert reports[p]["norm_max"] <= 36
        assert reports[p]["split_max"] <= 60
        assert reports[p]["a2zero_max"] <= 36

    print("C02 Hadamard finite-field fibres: PASS")
    print(reports)


if __name__ == "__main__":
    main()
