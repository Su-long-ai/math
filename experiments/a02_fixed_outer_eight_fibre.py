#!/usr/bin/env python3
"""Regression for the A02 fixed-outer <=8 switching fibre."""

from collections import defaultdict
from itertools import product


def sums(U):
    x, w = U
    return x+w, x*x+w*w, x**3+w**3


def resultant(U, V):
    x, w = U
    y, z = V
    return (x-y)*(x-z)*(w-y)*(w-z)


def record_level(U, V):
    return sums(U)[2] - sums(V)[2]


def code(U0, U1, V0, V1):
    s0, q0, t0 = sums(U0)
    s1, q1, t1 = sums(U1)
    S0, Q0, T0 = sums(V0)
    S1, Q1, T1 = sums(V1)

    a = s1-s0
    b = S0-S1
    c = q1-q0
    d = Q0-Q1
    h = s0-S0
    Delta = t1-t0

    R00 = resultant(U0, V0)
    R01 = resultant(U0, V1)
    R10 = resultant(U1, V0)
    R11 = resultant(U1, V1)
    Dsq = R00-R01-R10+R11
    W = 9*c*d

    K = 6*h*h + 6*h*(a+b) + 2*a*a + 3*a*b + 2*b*b
    assert 6*Dsq == a*b*K + 2*Delta*(a-b) + 3*c*d
    return a,b,c,d,Delta,Dsq,W


def main():
    A = list(range(1, 9))
    pairs = [(x,y) for x in A for y in A if x != y]

    checked = 0
    for U0 in pairs:
        for U1 in pairs:
            if U0 == U1:
                continue
            s0,q0,t0 = sums(U0)
            s1,q1,t1 = sums(U1)
            a = s1-s0
            c = q1-q0
            if a == 0 or c == 0:
                continue

            buckets = defaultdict(int)
            for V0 in pairs:
                level = record_level(U0,V0)
                for V1 in pairs:
                    if record_level(U1,V1) != level:
                        continue
                    vals = code(U0,U1,V0,V1)
                    _,b,_,_,_,Dsq,W = vals
                    if b == 0:
                        continue
                    buckets[(b,Dsq,W)] += 1

            if buckets:
                assert max(buckets.values()) <= 8
                checked += 1
            if checked >= 150:
                print("A02 fixed-outer <=8 switching-fibre regression: PASS")
                return

    assert checked > 0
    print("A02 fixed-outer <=8 switching-fibre regression: PASS")


if __name__ == "__main__":
    main()
