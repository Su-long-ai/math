"""Finite arithmetic checks for common-scale quotient collapse."""
from math import gcd, lcm
from itertools import product

checks=0
for vals in product(range(1,21), repeat=3):
    a,b,c=vals
    m=min(vals)
    L=lcm(a,b,c)
    # only inspect moderately commensurate triples
    Q=(L+m-1)//m
    D=gcd(gcd(a,b),c)
    ell=(a//D,b//D,c//D)
    # The theoretical implication uses L/m <= Q exactly, with real Q.
    # Check the clean integer inequalities against Q_int=ceil(L/m).
    assert min(ell) <= Q*Q
    assert max(ell) <= Q**3
    checks+=1
print(f"PASS: {checks} common-scale quotient inequalities")
