#!/usr/bin/env python3
"""Exact round-trip regression for the normalized six-state and J13."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def normalize(c,D):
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

def reconstruct(s,D):
    C,E,Z,X,Y,T = s
    c = {}
    c[2] = C
    c[3] = Fraction(0)
    c[4] = -D*C
    c[5] = E-C*C
    c[6] = D*D*C
    c[7] = -3*D*c[5]
    c[8] = Z + Fraction(5,3)*C**3 - Fraction(7,2)*C*E - D**3*C
    c[9] = 6*D*D*c[5]
    c[10] = X - D*(Fraction(26,3)*C**3 - 18*C*E) - Fraction(16,3)*D*Z
    c[11] = (
        Y
        - Fraction(10,3)*C**4
        + Fraction(25,2)*C*C*E
        - Fraction(5,2)*E*E
        - 5*C*Z
        + 10*D**3*C*C
    )
    c[12] = -5*D*c[10] - 10*D*D*c[8] - 6*D**5*C
    c[13] = (
        T
        - 6*C*X
        - Fraction(70,9)*D*Y
        + 25*D*C**4
        - 93*D*C*C*E
        + 18*D*E*E
        + 38*D*C*Z
        - 9*D**4*C*C
    )
    return c

def path(BL, signs, D, K=1):
    cur = {}
    for (B,L),sgn in zip(BL,signs):
        cur = compose_edge(
            cur,
            edge_coeffs(Fraction(B),Fraction(L),Fraction(sgn*K),Fraction(D))
        )
    return {m:v.v for m,v in cur.items()}

def main():
    shapes = [
        [(1,1),(2,1),(3,1)],
        [(2,0),(3,2),(1,-1)],
        [(3,1),(1,2),(2,3)],
        [(1,3),(4,1),(2,-2)],
    ]
    signs_list = [(1,-1,1),(-1,1,-1),(1,1,-1),(-1,-1,1)]
    for D in (1,2,3,5,-3):
        for K in (1,2,3):
            for BL in shapes:
                for signs in signs_list:
                    c = path(BL,signs,D,K)
                    s = normalize(c,D)
                    rr = reconstruct(s,D)
                    for m in range(2,14):
                        assert rr[m] == c[m], (D,K,BL,signs,m,rr[m],c[m])
                    assert normalize(rr,D) == s
    print("PASS: (C,E,Z,X,Y,T) <-> full J13 exactly")

if __name__ == "__main__":
    main()
