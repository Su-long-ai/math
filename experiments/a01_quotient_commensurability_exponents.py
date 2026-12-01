"""Exponent ledger for eliminating quotient commensurability."""
from fractions import Fraction as Q

# Fixed quotient fibre exponent 5/3; ratio-shape menu costs Q0^9.
threshold=(Q(2)-Q(5,3))/9
assert threshold == Q(1,27)

for rho in (Q(1,100),Q(1,50),Q(1,30)):
    assert rho < Q(1,27)
    exponent=Q(5,3)+9*rho
    assert exponent < 2

print("PASS: quotient commensurability threshold = 1/27")
