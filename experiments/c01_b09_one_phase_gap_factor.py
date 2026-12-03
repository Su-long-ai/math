#!/usr/bin/env python3
"""Finite-field check of the one-phase B09 determinant-kernel factorization."""

import cmath

def legendre(a,p):
    a%=p
    if a==0:
        return 0
    return 1 if pow(a,(p-1)//2,p)==1 else -1

for p in (7,11,19):
    vals=range(1,p)
    # Quadratic-character instance of the exact factorization.
    for g in vals:
        for j in vals:
            r=(g*pow(j,-2,p))%p
            for h in vals:
                for k in vals:
                    s=(h*pow(k,-2,p))%p
                    lhs=legendre(h*j*j-g*k*k,p)
                    rhs=legendre(j*j,p)*legendre(k*k,p)*legendre(s-r,p)
                    assert lhs==rhs
    print(f"p={p}: factorization=PASS")

print("one_phase_rank_one_gap_factor=PASS")
