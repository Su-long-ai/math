#!/usr/bin/env python3
"""Exact certificate for the shorter alternating-path jet Jacobian."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
basis = ns["basis"]
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]
DIM = ns["DIM"]

COORDS = (2,5,8,10,11,13)
CONST = Fraction(-166503790775, 17006112)

def det_fraction(M):
    A = [row[:] for row in M]
    det = Fraction(1)
    n = len(A)
    for i in range(n):
        pivot = next((r for r in range(i,n) if A[r][i]), None)
        if pivot is None:
            return Fraction(0)
        if pivot != i:
            A[i], A[pivot] = A[pivot], A[i]
            det = -det
        p = A[i][i]
        det *= p
        for j in range(i+1,n):
            A[i][j] /= p
        for r in range(i+1,n):
            q = A[r][i]
            if q:
                for j in range(i+1,n):
                    A[r][j] -= q*A[i][j]
                A[r][i] = 0
    return det

def jacdet(signs, Dc, Kabs=1):
    BL = [
        (basis(1,0), basis(1,1)),
        (basis(2,2), basis(1,3)),
        (basis(3,4), basis(1,5)),
    ]
    current = {}
    for i,(B,L) in enumerate(BL):
        ds = edge_coeffs(B,L,Fraction(signs[i]*Kabs),Fraction(Dc))
        current = compose_edge(current,ds)
    J = [[current[e].g[j] for j in range(DIM)] for e in COORDS]
    return det_fraction(J)

def main():
    # Degree in Dc is at most 17, so 18 points certify the polynomial.
    for Dc in range(18):
        assert jacdet((1,-1,1),Dc,1) == CONST * Dc**2
        assert jacdet((-1,1,-1),Dc,1) == -CONST * Dc**2

    # Check the K^17 weighted-homogeneous scaling explicitly.
    for K in (2,3):
        for Dc in (1,2,5,11):
            assert jacdet((1,-1,1),Dc,K) == CONST * Dc**2 * K**17
            assert jacdet((-1,1,-1),Dc,K) == -CONST * Dc**2 * K**17

    print("PASS: det J_(2,5,8,10,11,13) = CONST * Dc^2 * K^17")

if __name__ == "__main__":
    main()
