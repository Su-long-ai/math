#!/usr/bin/env python3
"""Exact checks of the native genus-three polarization/inertia cut."""
from math import gcd
from sympy import factorint


def detection(m, q, h):
    # Price m-side when one full prime level ell!=3 remains linked
    # and a >3 subgroup on the opposite shore is linked.
    return any(
        ell != 3 and (m*m//h) % (ell**(2*vp)) == 0 and q*q//h > 3
        for ell, vp in factorint(m).items()
    )


def check_degrees():
    detected = residual = 0
    for m in range(2, 81):
        for q in range(2, 81):
            h=gcd(m,q)
            if h not in (1,3):
                continue
            t=m*q//h
            assert m*q//t == h and m*t//q == m*m//h and q*t//m == q*q//h
            live=detection(m,q,h) or detection(q,m,h)
            assert live == (h == 1 or min(m,q)>3), (m,q,h)
            detected += live
            residual += not live
    return detected, residual


def check_omega():
    count=0
    for p in (7,13,19,31,37,43,61,67):
        om=next(z for z in range(2,p) if z**3 % p == 1)
        pts=[None]+[(x,y) for x in range(p) for y in range(p)
                    if (y*y-x**3-1) % p == 0]
        fix=[P for P in pts if P is None or om*P[0] % p == P[0]]
        assert set(fix)=={None,(0,1),(0,p-1)}
        count+=len(pts)
    return count


def check_tate_mod_l():
    count=0
    for ell in (2,3,5,7,11,13,17,19):
        for sgn in (1,-1):
            for t in range(ell):
                order=next(k for k in range(1,2*ell+1)
                           if (pow(sgn,k,ell)-1) % ell == 0 and (k*t) % ell == 0)
                assert (2*ell) % order == 0
                if ell != 3: assert order % 3
                count+=1
    return count


if __name__=='__main__':
    print("polarized degree table:",check_degrees())
    print("actual j=0 automorphism fixture points:",check_omega())
    print("signed Tate mod-prime inertia matrices:",check_tate_mod_l())
