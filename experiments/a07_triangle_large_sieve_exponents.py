#!/usr/bin/env python3
"""Exponent ledger for the A07 triangle / A04 cubic-modulus large-sieve audit."""

from fractions import Fraction as F

def main():
    # Work in n-exponents at critical M=n^2.
    # Balanced rich family:
    # K=n^(1-d), V=n^d, R^3=n^(2-d).
    for d in (F(1,10),F(1,4),F(2,5),F(1,2),F(3,4)):
        K=1-d
        V=d
        MQ=d                 # M/R^3
        B=(1-d)/2            # (R^6/M)^(1/4)
        rhs=MQ+K/2+B+1       # times sum|c|^2=n
        lhs=K+2*V
        assert rhs==2
        assert lhs==1+d
        assert rhs-lhs==1-d
    print("triangle cubic large-sieve exponent audit: PASS")

if __name__=="__main__":
    main()
