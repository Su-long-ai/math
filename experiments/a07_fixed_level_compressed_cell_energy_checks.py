#!/usr/bin/env python3
"""Finite regression for the fixed-level compressed-cell surface."""

from collections import Counter
from itertools import permutations, product

def f(u, kappa):
    return u**3 + kappa*u

def cell(r, kappa):
    u1,u2,u3,u4 = r
    tau = f(u1,kappa)-f(u2,kappa)-f(u3,kappa)+f(u4,kappa)
    h = u1-u2-u3+u4
    q = u1*u1-u2*u2-u3*u3+u4*u4
    R = (u1-u2)*(u1-u3)*(u4-u2)*(u4-u3)
    assert 12*R == h**4 + 4*kappa*h*h + 3*q*q - 4*tau*h
    return tau,(h,q,R)

def line_coeffs(h0,q0,r0,dh,dq,dr,kappa,tau):
    # F=12R-h^4-4*k h^2-3q^2+4*tau*h.
    # Return t^0 ... t^4 coefficients.
    c0 = 12*r0 - h0**4 - 4*kappa*h0*h0 - 3*q0*q0 + 4*tau*h0
    c1 = (
        12*dr
        -4*h0**3*dh
        -8*kappa*h0*dh
        -6*q0*dq
        +4*tau*dh
    )
    c2 = -6*h0*h0*dh*dh - 4*kappa*dh*dh - 3*dq*dq
    c3 = -4*h0*dh**3
    c4 = -dh**4
    return (c0,c1,c2,c3,c4)

def audit(U,kappa):
    by_tau = {}
    for r in permutations(U,4):
        tau,c = cell(r,kappa)
        if tau == 0:
            continue
        by_tau.setdefault(tau,[]).append(c)

    # Exact line-free coefficient check on a bounded integer grid.
    for tau in list(by_tau)[:10]:
        for h0,q0,r0 in [(0,0,0),(1,2,3),(-2,3,1)]:
            for dh,dq,dr in product(range(-2,3), repeat=3):
                if dh==dq==dr==0:
                    continue
                coeff = line_coeffs(h0,q0,r0,dh,dq,dr,kappa,tau)
                assert any(coeff), (tau,h0,q0,r0,dh,dq,dr)
                # Strong symbolic implication visible in coefficients:
                if coeff[4] == 0:
                    assert dh == 0
                    if coeff[2] == 0:
                        assert dq == 0
                        if coeff[1] == 0:
                            assert dr == 0

    # Record-pair shift accounting and cell multiplicities.
    summaries=[]
    for tau,cells in by_tau.items():
        w=Counter(cells)
        shifts=Counter()
        for c0,m0 in w.items():
            for c1,m1 in w.items():
                d=tuple(a-b for a,b in zip(c0,c1))
                shifts[d]+=m0*m1
        assert sum(shifts.values()) == len(cells)**2
        assert shifts[(0,0,0)] == sum(v*v for v in w.values())
        summaries.append((
            tau,len(cells),len(w),len(shifts),
            max(w.values()),max(shifts.values())
        ))
    print("PASS", {"kappa":kappa,"levels":len(by_tau),
                   "sample":summaries[:5]})

def main():
    for U,kappa in [
        (list(range(4,10)),0),
        ([5,7,9,12,16,21],2),
        ([8,11,15,20,26,33],-3),
    ]:
        audit(U,kappa)

if __name__=="__main__":
    main()
