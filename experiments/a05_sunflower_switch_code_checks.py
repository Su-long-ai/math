#!/usr/bin/env python3
"""Finite identity check for the A05 center-tagged switching code.

This is a regression only, not a proof.  It uses the exact rooted-star
family already present in A05 and checks that, for a fixed center, switching
differences are exactly binary cubic differences of the varying same-sign
mates.
"""

from collections import Counter

def triple(s):
    A = 9*s**4
    B = 9*s**4 - 3*s
    C = 9*s**3 - 1
    return A, B, C

def P(x):
    return x**3

def check(T=30, X=2):
    petals=[]
    t0=P(X)+1
    for s in range(1,T+1):
        A,B,C=triple(s)
        # +--+ record (X,B,C,A)
        assert P(X)-P(B)-P(C)+P(A)==t0
        outer=P(X)+P(A)
        petals.append((s,A,B,C,outer))

    ctr=Counter()
    for i in range(len(petals)):
        for j in range(len(petals)):
            if i==j:
                continue
            _,Ai,_,_,Ci=petals[i]
            _,Aj,_,_,Cj=petals[j]
            tau=Ci-Cj
            assert tau==P(Ai)-P(Aj)
            ctr[tau]+=1

    print("petals",T)
    print("ordered petal pairs",T*(T-1))
    print("distinct exact switches",len(ctr))
    print("max switch multiplicity",max(ctr.values()))

if __name__=="__main__":
    check()
