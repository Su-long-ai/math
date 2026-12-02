#!/usr/bin/env python3
"""Exponent ledger for aggregate pair-gcd cubic CRT."""

from fractions import Fraction as F


def main():
    for d in (F(1,10),F(1,4),F(2,5),F(1,2),F(3,4),F(9,10)):
        # If both CRT terms were below 1+d, one would need:
        lo=(F(5)-d)/2
        hi=1+d
        assert lo>hi  # strict for d<1
    # Endpoint d=1 is exactly where the incompatible inequalities meet.
    assert (F(5)-1)/2 == 2
    print("pair-gcd cubic CRT aggregate exponent audit: PASS")


if __name__=="__main__":
    main()
