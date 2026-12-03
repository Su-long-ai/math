#!/usr/bin/env python3
"""Regression: fixed composite c2 does not fix edge c2."""

from fractions import Fraction
import runpy

ns = runpy.run_path("experiments/c08_alternating_three_edge_jacobian.py")
edge_coeffs = ns["edge_coeffs"]
compose_edge = ns["compose_edge"]

def edge(B,L,K,D=1):
    return edge_coeffs(Fraction(B),Fraction(L),Fraction(K),Fraction(D))

def main():
    K=1
    # Two nontrivial +,- words with the same composite c2=0,
    # but different individual edge c2 values.
    for B in (1,2,3):
        e1=edge(B,0,K)
        e2=edge(B,1,-K)
        comp=compose_edge(e1,e2)
        assert e1[2].v == Fraction(K,B)
        assert e2[2].v == Fraction(-K,B)
        assert comp[2].v == 0
        # Higher coefficient is nonzero: not literal cancellation.
        assert any(comp[m].v != 0 for m in range(5,14))
    assert edge(1,0,K)[2].v != edge(2,0,K)[2].v
    print("PASS: same composite c2, varying individual edge c2/zeta")

if __name__=="__main__":
    main()
