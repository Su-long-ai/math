#!/usr/bin/env python3
"""Exact regression for the normalized additive order-10 coordinate."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def coords(c,D):
    C = c[2]
    E = c[5] + C*C
    Z = c[8] - Fraction(5,3)*C**3 + Fraction(7,2)*C*E + D**3*C
    X = (
        c[10]
        + D*(Fraction(26,3)*C**3 - 18*C*E)
        + Fraction(16,3)*D*Z
    )
    return C,E,Z,X

def one_edge(B,L,K,D):
    d = edge_coeffs(Fraction(B),Fraction(L),Fraction(K),Fraction(D))
    return {m:v.v for m,v in d.items()}

def path(BL, signs, K,D):
    cur = {}
    edge_X = Fraction(0)
    for (B,L),sgn in zip(BL,signs):
        d = edge_coeffs(Fraction(B),Fraction(L),Fraction(sgn*K),Fraction(D))
        dc = {m:v.v for m,v in d.items()}
        edge_X += coords(dc,D)[3]
        cur = compose_edge(cur,d)
    c = {m:v.v for m,v in cur.items()}
    return coords(c,D)[3], edge_X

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
                    total,edge_sum = path(BL,signs,K,D)
                    assert total == edge_sum
    print("PASS: normalized order-10 coordinate is exactly additive")

if __name__ == "__main__":
    main()
