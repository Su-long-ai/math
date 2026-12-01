#!/usr/bin/env python3
"""Finite checks for A07 outer-inner adjacent-gap norm fibres."""

from itertools import combinations
from collections import defaultdict


def f(x,k):
    return x**3+k*x


def audit(a,b,c,d,k,tau):
    assert a<b<c<d
    assert f(a,k)+f(d,k)-f(b,k)-f(c,k)==tau
    assert tau!=0

    p=b-a
    q=c-b
    r=d-c
    h=r-p
    X=2*p+h
    Y=2*(p+q)+h
    sq=a*a-b*b-c*c+d*d
    R=(a-b)*(a-c)*(d-b)*(d-c)

    assert 4*p*r==X*X-h*h
    assert 4*(p+q)*(q+r)==Y*Y-h*h
    assert 16*R==(X*X-h*h)*(Y*Y-h*h)
    assert 12*R==h**4+4*k*h*h+3*sq*sq-4*tau*h

    lhs=3*(X*X-h*h)*Y*Y-12*sq*sq
    rhs=h*(3*h*X*X+h**3+16*k*h-16*tau)
    assert lhs==rhs

    if h!=0:
        rhs_sq=h*h+4*h*p+2*h*q+2*h*a+2*p*p+2*p*q
        assert sq==rhs_sq

    N=rhs
    if N==0 and h==0:
        assert tau==3*p*(c-a)*(c+a+p)
    if N==0 and h!=0:
        assert h*(3*X*X+h*h+16*k)==16*tau


def main():
    tested=0
    for k in (-4,0,3):
        vals=range(3,45)
        for a,b,c,d in combinations(vals,4):
            tau=f(a,k)+f(d,k)-f(b,k)-f(c,k)
            if tau==0:
                continue
            audit(a,b,c,d,k,tau)
            tested+=1
            if tested>=20000:
                print("outer-inner gap norm checks: PASS",tested)
                return
    print("outer-inner gap norm checks: PASS",tested)


if __name__=="__main__":
    main()
