#!/usr/bin/env python3
"""Regression for pure-cubic homogeneous exact-level scaling divisibility."""
from math import gcd

def check(H=200, B=80):
    for h in range(-H,H+1):
        if h==0:
            continue
        for a in range(-B,B+1):
            for b in range(1,B+1):
                if gcd(abs(a),b)!=1:
                    continue
                d=b**3-a**3
                if d==0:
                    continue
                # If S = h*b^3/d is integral, divisibility d|h must hold.
                if (h*b**3) % d == 0:
                    assert h % d == 0
                    S=(h*b**3)//d
                    assert S-h == a**3*(S//b**3) if S % b**3==0 else True
    print("pure-cubic homogeneous scaling divisibility: PASS")

if __name__=="__main__":
    check()
