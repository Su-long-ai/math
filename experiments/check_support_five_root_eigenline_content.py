#!/usr/bin/env python3
"""Exact five-root primitive relative eigenline regression."""
from collections import defaultdict
from itertools import product
from math import gcd
from functools import reduce


def encode(r,kap):
    x,y,u,v=r
    return x-y,u-v,u*u+u*v+v*v+kap,x*x+x*y+y*y+kap


def det(E):
    a,b,B,A=E
    return a*A-b*B


def adjprod(E,F):
    a,b,B,A=E
    h,k,K,H=F
    return A*h-b*K,A*k-b*H,a*K-B*h,a*H-B*k


def test(E,F,x,kap):
    a,b,B,A=E;h,k,K,H=F
    s=det(E)
    d1,e1,e2,d2=adjprod(E,F)
    g=reduce(gcd,(e2,d2-d1,e1))
    if not g:
        return False
    good=g
    while gcd(good,2*s)>1:
        good//=gcd(good,2*s)
    # The full outside part of the content, including all valuations, is paid.
    Bplus=a*a-3*a*x+3*x*x+kap-A
    Bminus=a*a+3*a*x+3*x*x+kap+A
    assert (Bplus*Bminus)%good==0
    if good==1 or Bplus*Bminus==0:
        return False
    for r,w in ((1,0),(0,1),(1,1),(-13,9)):
        U,V=a*r+b*w,B*r+A*w
        q=U*(r*K+w*H)-V*(r*h+w*k)
        assert q==e2*r*r+(d2-d1)*r*w-e1*w*w
        assert q%g==0
        if U*r:
            assert (U*r)*K==V*r*h+V*w*k-U*w*H+q
    return True


def main():
    count=0
    fixture=None
    for kap in (-2,0,5):
        for p in (3,5,7):
            slots=defaultdict(list)
            for r in product(range(-7,8),repeat=4):
                if len(set(r))!=4:
                    continue
                F=encode(r,kap); s=det(F)
                if not s or (2*s)%p==0 or not F[0]*F[1]:
                    continue
                fm=tuple(z%p for z in F)
                key=s,min(fm,tuple(-z%p for z in F))
                prev=slots[key]
                for E,roots in prev:
                    if len(set(roots+r))!=8:
                        continue
                    if test(E,F,r[0],kap):
                        count+=1
                        if fixture is None:
                            fixture=(kap,p,roots,r)
                if len(prev)<10:
                    prev.append((F,r))
    assert count>0
    print(f'{count} exact distinct-eight-root five-prefix content contacts; example {fixture}')


if __name__=='__main__':
    main()
