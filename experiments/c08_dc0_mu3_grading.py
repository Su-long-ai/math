#!/usr/bin/env python3
"""Regression for exact D_c=0 mu_3 Laurent grading."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def path(BL, signs, K=1):
    cur = {}
    for (B,L),sgn in zip(BL,signs):
        cur = compose_edge(
            cur,
            edge_coeffs(Fraction(B),Fraction(L),Fraction(sgn*K),Fraction(0))
        )
    return {m:v.v for m,v in cur.items()}

def main():
    shapes = [
        [(1,1),(2,1),(3,1)],
        [(2,0),(3,2),(1,-1)],
        [(3,1),(1,2),(2,3)],
        [(1,3),(4,1),(2,-2)],
        [(2,2),(5,-1),(3,4)],
    ]
    signs_list = [
        (1,-1,1),(-1,1,-1),(1,1,-1),(-1,-1,1),
        (1,1,1),(-1,-1,-1),
    ]
    active={2,5,8,11,14,17}
    for K in (1,2,3):
        for BL in shapes:
            for signs in signs_list:
                c=path(BL,signs,K)
                for m in range(2,18):
                    if m not in active:
                        assert c[m] == 0, (K,BL,signs,m,c[m])
    print("PASS: D_c=0 composites have Laurent support only at m=2 mod 3")

if __name__=="__main__":
    main()
