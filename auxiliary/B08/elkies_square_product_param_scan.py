#!/usr/bin/env python3
"""Small exact search in Elkies coordinates for square-product Fermat directions.

Standard library only. Run:
    python auxiliary/B08/elkies_square_product_param_scan.py

This is a bounded parameter scan, not a global rational-point theorem.
It checks the explicit complete parametrization of the Fermat cubic surface
and searches the nondegenerate square-product gate in |A|,|B|,|C| <= 40.
"""
from itertools import permutations, product
from math import gcd, isqrt

BMAX = 40
V1 = (243,484,1587,1600)


def G(A,B,C):
    return (
        9*A**3+9*A**2*B+3*A**2*C+3*A*B**2-6*A*B*C+3*A*C**2
        +3*B**3+3*B**2*C+B*C**2+C**3
    )


def primitive_direction(A,B,C):
    # Elkies's four cubic forms on the Fermat cubic w^3+x^3+y^3+z^3=0.
    w = G(A,B,C)
    x = G(-A,B,-C)
    y = G(-A,-B,C)
    z = G(A,-B,-C)
    V = (w,-x,-y,z)
    g = 0
    for v in V:
        g = gcd(g,abs(v))
    if not g:
        return None
    V = tuple(v//g for v in V)
    if next(v for v in V if v)<0:
        V = tuple(-v for v in V)
    return V


def square_product(V):
    if 0 in V:
        return False
    prod = 1
    for v in V:
        prod *= v
    return prod>0 and isqrt(prod)**2==prod


def signed_projective_orbit(V):
    orbit=set()
    for perm in set(permutations(V)):
        for signs in product((1,-1),repeat=4):
            if sum(s<0 for s in signs)%2:
                continue
            w=tuple(x*s for x,s in zip(perm,signs))
            if w[0]**3-w[1]**3-w[2]**3+w[3]**3:
                continue
            g=0
            for x in w:
                g=gcd(g,abs(x))
            w=tuple(x//g for x in w)
            if next(x for x in w if x)<0:
                w=tuple(-x for x in w)
            orbit.add(w)
    return orbit


def main():
    assert V1[0]**3-V1[1]**3-V1[2]**3+V1[3]**3==0
    orbit=signed_projective_orbit(V1)
    assert len(orbit)==24

    found=set()
    for A in range(-BMAX,BMAX+1):
        for B in range(-BMAX,BMAX+1):
            for C in range(-BMAX,BMAX+1):
                if not (A or B or C):
                    continue
                g=gcd(gcd(abs(A),abs(B)),abs(C))
                if g!=1:
                    continue
                first=next(v for v in (A,B,C) if v)
                if first<0:
                    continue
                V=primitive_direction(A,B,C)
                if V is None or len(set(map(abs,V)))!=4:
                    continue
                if square_product(V):
                    found.add(V)

    assert len(found)==12
    assert found.issubset(orbit)
    print({
        "parameter_bound":BMAX,
        "nondegenerate_square_product_directions":len(found),
        "all_in_second_known_orbit":True,
        "known_V1_orbit_size":len(orbit),
        "directions":sorted(found),
    })
    print("Elkies square-product parameter scan: PASS")


if __name__=="__main__":
    main()
