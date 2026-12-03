#!/usr/bin/env python3
"""Exact regression for the normalized order-13 central coordinate."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def norm(c,D):
    C = c[2]
    E = c[5] + C*C
    Z = c[8] - Fraction(5,3)*C**3 + Fraction(7,2)*C*E + D**3*C
    X = c[10] + D*(Fraction(26,3)*C**3 - 18*C*E) + Fraction(16,3)*D*Z
    Y = (
        c[11]
        + Fraction(10,3)*C**4
        - Fraction(25,2)*C*C*E
        + Fraction(5,2)*E*E
        + 5*C*Z
        - 10*D**3*C*C
    )
    T = (
        c[13]
        + 6*C*X
        + Fraction(70,9)*D*Y
        - 25*D*C**4
        + 93*D*C*C*E
        - 18*D*E*E
        - 38*D*C*Z
        + 9*D**4*C*C
    )
    return C,E,Z,X,Y,T

def edge(B,L,K,D):
    ds = edge_coeffs(Fraction(B),Fraction(L),Fraction(K),Fraction(D))
    return ds,{m:v.v for m,v in ds.items()}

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
            C1,E1,Z1,X1,Y1,T1 = norm(c1,D)
            C2,E2,Z2,X2,Y2,T2 = norm(c2,D)
            C,E,Z,X,Y,T = norm(cc,D)
            assert T == T1+T2+4*(C2*X1-C1*X2)

            rev = compose_edge(d2,d1)
            cr = {m:v.v for m,v in rev.items()}
            Tr = norm(cr,D)[5]
            assert T-Tr == 8*(C2*X1-C1*X2)

    print("PASS: normalized order-13 coordinate has the [C,X] central law")

if __name__ == "__main__":
    main()
