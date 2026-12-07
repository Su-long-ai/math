#!/usr/bin/env python3
"""Synchronized two-chord reflection gates on actual fixed-score residue products."""
from itertools import product
from collections import Counter


def f(x,k):return x**3+k*x


def cubic(p,k,a):
    return [(x,y) for x in range(p) for y in range(p)
            if (f(x,k)-f(y,k)-a)%p==0]


def upper(E,p):
    x,y,X,Y=E
    return ((-y)%p,(-x)%p,X,Y)


def ratio_bit(x,y,p):
    if not (x*y)%p:return None
    r=x*pow(y%p,-1,p)%p
    ri=pow(r,-1,p)
    if r==ri:return None
    return int(r<ri)


def ratios(E,p):
    x,y,X,Y=E
    a=ratio_bit(x-y,X-Y,p)
    b=ratio_bit(x-X,y-Y,p)
    Z=upper(E,p)
    c=ratio_bit(Z[0]-Z[2],Z[1]-Z[3],p)
    if None in (a,b,c):return None
    return a,b,c


def witnesses(p,k,a,d):
    rows=[A+B for A,B in product(cubic(p,k,a),cubic(p,k,d))
          if len(set(A+B))==4 and ratios(A+B,p) is not None]
    live=n0=dup=double=badmix=0
    bins=Counter(ratios(E,p) for E in rows)
    assert 8*sum(m*m for m in bins.values())>=len(rows)**2
    for E,F in product(rows,repeat=2):
        if ratios(E,p)!=ratios(F,p):continue
        for X,Y in ((E,F),(upper(E,p),upper(F,p))):
            j,r=X[0]-X[1],X[2]-X[3]
            jj,rr=Y[0]-Y[1],Y[2]-Y[3]
            J,R=X[0]-X[2],X[1]-X[3]
            JJ,RR=Y[0]-Y[2],Y[1]-Y[3]
            assert (j*jj-r*rr)%p
            assert (J*JJ-R*RR)%p
        x,y,X,Y=E; u,v,U,V=F
        raw=[(x-u)%p,(y-v)%p,(X-U)%p,(Y-V)%p]
        q1,q2,q3,q4=raw
        g1=(f(x,k)-f(u,k))%p;g2=(f(X,k)-f(U,k))%p
        if not g1 or not g2:
            dup+=1
            continue
        if not (q1*q2-q3*q4)%p:
            n0+=1
            continue
        base_den=(q1-q3)*(q2-q4)%p
        flip_den=(q2+q3)*(q1+q4)%p
        base_score=(g1-g2)%p;flip_score=(-g1-g2)%p
        assert base_score or flip_score
        if base_den*base_score%p or flip_den*flip_score%p:
            live+=1
            continue
        if not base_den and not flip_den:
            assert not (q1+q2)%p or not (q3+q4)%p
            double+=1
        else:
            assert ((not base_score and not flip_den
                     and ((v+U-y-X)%p==0 or (u+V-x-Y)%p==0))
                    or (not flip_score and not base_den
                       and ((u-U-x+X)%p==0 or (v-V-y+Y)%p==0)))
            badmix+=1
    return len(rows),live,n0,dup,double,badmix


if __name__=='__main__':
    for test in [(13,0,2,3),(23,-111,10,9),(29,0,1,4),(31,3,1,4)]:
        print(test,witnesses(*test))
