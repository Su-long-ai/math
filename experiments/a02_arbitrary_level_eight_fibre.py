#!/usr/bin/env python3
"""Regression for A02 arbitrary-level fixed-outer <=8 transition fibre."""

from collections import defaultdict


def stats(U):
    x,w=U
    return x+w, x*x+w*w, x**3+w**3


def resultant(U,V):
    x,w=U
    y,z=V
    return (x-y)*(x-z)*(w-y)*(w-z)


def code(U0,U1,V0,V1):
    s0,q0,t0=stats(U0)
    s1,q1,t1=stats(U1)
    S0,Q0,T0=stats(V0)
    S1,Q1,T1=stats(V1)
    a=s1-s0
    b=S0-S1
    c=q1-q0
    d=Q0-Q1
    alpha=t1-t0
    beta=T1-T0
    h=s0-S0
    R00=resultant(U0,V0)
    R01=resultant(U0,V1)
    R10=resultant(U1,V0)
    R11=resultant(U1,V1)
    D=R00-R01-R10+R11
    W=9*c*d
    K=6*h*h+6*h*(a+b)+2*a*a+3*a*b+2*b*b
    assert 6*D == a*b*K + 2*a*beta - 2*b*alpha + 3*c*d
    return a,b,c,alpha,beta,D,W


def main():
    A=list(range(1,8))
    pairs=[(x,y) for x in A for y in A if x!=y]
    checked=0
    for U0 in pairs:
        for U1 in pairs:
            if U0==U1:
                continue
            s0,q0,_=stats(U0)
            s1,q1,_=stats(U1)
            if s1-s0==0 or q1-q0==0:
                continue
            buckets=defaultdict(int)
            for V0 in pairs:
                for V1 in pairs:
                    vals=code(U0,U1,V0,V1)
                    _,b,_,_,beta,D,W=vals
                    if b==0:
                        continue
                    buckets[(beta,b,D,W)]+=1
            if buckets:
                assert max(buckets.values())<=8
                checked+=1
            if checked>=100:
                print("A02 arbitrary-level <=8 transition-fibre regression: PASS")
                return
    assert checked
    print("A02 arbitrary-level <=8 transition-fibre regression: PASS")


if __name__=="__main__":
    main()
