#!/usr/bin/env python3
"""Exact regression for the normalized order-11 central coordinate."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def norm(c,D):
    C = c[2]
    E = c[5] + C*C
    Z = c[8] - Fraction(5,3)*C**3 + Fraction(7,2)*C*E + D**3*C
    Y = (
        c[11]
        + Fraction(10,3)*C**4
        - Fraction(25,2)*C*C*E
        + Fraction(5,2)*E*E
        + 5*C*Z
        - 10*D**3*C*C
    )
    return C,E,Z,Y

def edge(B,L,K,D):
    ds = edge_coeffs(Fraction(B),Fraction(L),Fraction(K),Fraction(D))
    return ds, {m:v.v for m,v in ds.items()}

def main():
    cases = [
        ((1,1,1),(2,1,-1)),
        ((2,0,2),(3,2,1)),
        ((3,-1,-2),(1,3,2)),
        ((4,2,3),(2,-2,-1)),
    ]
    for D in (0,1,2,5,-3):
        for left,right in cases:
            d1,c1 = edge(*left,D)
            d2,c2 = edge(*right,D)
            comp = compose_edge(d1,d2)
            cc = {m:v.v for m,v in comp.items()}
            C1,E1,Z1,Y1 = norm(c1,D)
            C2,E2,Z2,Y2 = norm(c2,D)
            C,E,Z,Y = norm(cc,D)
            assert C == C1+C2
            assert E == E1+E2
            assert Z == Z1+Z2-Fraction(3,2)*(C1*E2-C2*E1)
            assert Y == (
                Y1+Y2
                +3*C2*Z1-3*C1*Z2
                -Fraction(9,2)*C1*C2*(E1+E2)
            )

            # Adjacent transposition formula.
            rev = compose_edge(d2,d1)
            cr = {m:v.v for m,v in rev.items()}
            Yr = norm(cr,D)[3]
            assert Y-Yr == 6*(C2*Z1-C1*Z2)

    print("PASS: normalized order-11 coordinate has the step-three central law")

if __name__ == "__main__":
    main()
