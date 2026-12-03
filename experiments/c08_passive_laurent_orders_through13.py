#!/usr/bin/env python3
"""Exact regression for passive all-unity Laurent orders c9 and c12."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def path(BL, signs, Dc, K=1):
    cur = {}
    for (B,L),sgn in zip(BL,signs):
        cur = compose_edge(
            cur,
            edge_coeffs(Fraction(B),Fraction(L),Fraction(sgn*K),Fraction(Dc))
        )
    return {m:v.v for m,v in cur.items()}

def check(c,D):
    assert c[9] == 6*D*D*c[5]
    assert c[12] == -5*D*c[10] - 10*D*D*c[8] - 6*(D**5)*c[2]

def main():
    shapes = [
        [(1,1),(2,1),(3,1)],
        [(2,0),(3,2),(1,-1)],
        [(3,1),(1,2),(2,3)],
        [(1,3),(4,1),(2,-2)],
        [(2,2),(5,-1),(3,4)],
    ]
    signs_list = [
        (1,-1,1),
        (-1,1,-1),
        (1,1,-1),
        (-1,-1,1),
    ]
    for D in (0,1,2,3,5,-3):
        for K in (1,2,3):
            for BL in shapes:
                for signs in signs_list:
                    check(path(BL,signs,D,K),D)
    print("PASS: c9=6 D^2 c5 and c12=-5D c10-10D^2 c8-6D^5 c2")

if __name__ == "__main__":
    main()
