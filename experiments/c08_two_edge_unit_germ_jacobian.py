#!/usr/bin/env python3
"""Exact two-edge unit-germ Jacobian witness.

Uses the existing C08 Laurent recursion and checks
det d(c2,c5,c8,c11)/d(B1,L1,B2,L2)
at (1,1,2,1) for alternating levels (+K,-K).
The triangular normalized change (c2,c5,c8,c11)->(C,E,Z,Y)
has unit diagonal, so the determinant is the same.
"""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
basis = ns["basis"]
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]
det_fraction = ns["det_fraction"]

def jacdet(D,K=1):
    B1,L1 = basis(1,0), basis(1,1)
    B2,L2 = basis(2,2), basis(1,3)
    cur={}
    cur=compose_edge(cur,edge_coeffs(B1,L1,Fraction(K),Fraction(D)))
    cur=compose_edge(cur,edge_coeffs(B2,L2,Fraction(-K),Fraction(D)))
    exps=(2,5,8,11)
    J=[[cur[e].g[j] for j in range(4)] for e in exps]
    return det_fraction(J)

def main():
    const=Fraction(-4419345,128)
    # Y is affine in D^3, so two D values already certify the D coefficient
    # once the exact formulas in the checkpoint are used; we check more.
    for D in (0,1,2,3,5,-2):
        for K in (1,2,3):
            assert jacdet(D,K) == const*K**10, (D,K,jacdet(D,K))
    print("PASS: two-edge unit-germ Jacobian =", const, "* K^10")

if __name__=="__main__":
    main()
