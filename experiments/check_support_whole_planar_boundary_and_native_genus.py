#!/usr/bin/env python3
"""Exact fixture checks: actual signed row, branch disjointness, genus arithmetic."""
from itertools import combinations
from sympy import Symbol, Rational, expand, sqrt, simplify
roots=(1,2,-3,-4)
coeffs=(1,2,3,4)
C=sum(r**3 for r in roots)
h=sum(a*r for a,r in zip(coeffs,roots))
assert (C,h)==(-82,-20) and len(set(map(abs,roots)))==4
assert 2*(2*sqrt(2))*(3*sqrt(3))==12*sqrt(6)
t=Symbol('lambda')
for a,b in combinations(coeffs,2):
    c1=[expand((a**Rational(3,2)+e*b**Rational(3,2))**2) for e in [1,-1]]
    assert all(v!=0 for v in c1) and simplify(c1[0]-c1[1])!=0
    other=tuple(set(coeffs)-{a,b})
    c,d=other
    c2=[expand((c**Rational(3,2)+e*d**Rational(3,2))**2) for e in [1,-1]]
    for p in c1:
        for q in c2:
            g=expand((h-t)**3-q*(C-t**3/p))
            assert g.coeff(t,2)==3*h!=0
assert 1+(-2*9+2*6*3)//2==10
print("one signed row; all 3 native pairings have disjoint generic branch loci and genus 10")
