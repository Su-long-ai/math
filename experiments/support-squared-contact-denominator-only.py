#!/usr/bin/env python3
"""True q-square contact: the known integer denominator, not phase numerator."""
from itertools import product
from math import isqrt

A=(10,188,28,147,40,103,135,1)
first=((10,188),(28,147))
given_den=38228047
expected=((40,103),(135,1))
def gap(e): return e[0]-e[1]
def g(e): return e[0]**3-e[1]**3
def primes(a,b):
    return [p for p in range(a,b+1) if all(p%d for d in range(2,isqrt(p)+1))]
def lift(m,m0):
    H=max(A)-min(A)
    return [u for u in range(-2*H,2*H+1) if (u-m)%m0==0]
def decode(den,row):
    e,i=row
    j,k=gap(e),gap(i)
    m,t=j-k,g(e)-g(i)
    width=max(A)-min(A)
    out=set()
    for q in primes(19,29):
        if den%q or not j*k*(j+k)%q:
            continue
        assert q*q>2*width
        for P in primes(59,197):
            if den%P or P==q:
                continue
            assert P*q>4*width
            m0=(m*pow(P,-1,q)%q)*P
            mm=lift(m0,P*q)
            if not mm:
                continue
            assert len(mm)==1
            mp=mm[0]
            if mp==m:
                continue
            B=(mp-m)//q
            assert (mp-m)%q==0
            ar=j*B*pow(j+k,-1,q)%q
            aa=[a for a in range(-2*width//q-1,2*width//q+2)
                if (a-ar)%q==0 and abs(j+q*a)<=width]
            assert len(aa)<=1
            for a in aa:
                r=j+q*a
                s=r-mp
                if abs(s)>width or not a:
                    continue
                for c,d in product(product(A,repeat=2),repeat=2):
                    if gap(c)==r and gap(d)==s and g(c)-g(d)==t and len(set(e+i+c+d))==8:
                        out.add((c,d,q,P,mp,a))
    return out

z=decode(given_den,first)
assert z=={(expected[0],expected[1],23,197,-197,5)},z
print("From only the integer contrast denominator",given_den,"decoded",z)
