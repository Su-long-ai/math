#!/usr/bin/env python3
"""Unweighted actual pairs and exact primitive norm-partition audit."""
import math
from collections import Counter,defaultdict
def cf(n):
    r=n; a=2
    while a**3<=r:
        while r%a**3==0:r//=a**3
        a+=1
    return r
def factor(n):
    out=[];i=2
    while i*i<=n:
        if n%i==0:
            j=0
            while n%i==0:j+=1;n//=i
            out.append((i,j))
        i+=1
    if n>1:out.append((n,1))
    return out
def divisors(fs):
    ds=[1]
    for p,e in fs: ds=[d*p**j for j in range(e+1) for d in ds]
    return ds
def run(M=200):
    D=Counter();prim=0; norm=defaultdict(set)
    for x in range(2,M+1):
        for y in range(1,x):
            v=x**3-y**3;D[v]+=1
            if math.gcd(x,y)!=1:continue
            N=x*x+x*y+y*y; z=(x*pow(y,-1,N))%N
            assert (z*z+z+1)%N==0 and N%2 and math.gcd(x-y,N) in [1,3] and N%9
            norm[(N,z)].add((x,y));prim+=1
    checks=0; worst=(0,None)
    Klist=(1,2,4,8,16,32,64,125,256,512,1000,4096)
    qs=list(range(1,382))+[512,729,1024,2160,3125,4913,6859,99991]
    for q in qs:
        assert cf(q)==math.prod(p**(e%3) for p,e in factor(q))
        for K in Klist:
            ct=2*sum(D[k*q] for k in range(1,min(K,M**3//q)+1))
            b=math.sqrt(K)+K**(2/3)/cf(q)**(1/3)
            if ct/b>worst[0]:worst=(ct/b,(q,K,ct,cf(q)))
            checks+=1
    print('primitive positive point/norm checks:',prim,'; max points per primitive norm phase lattice in positive sextant:',max(map(len,norm.values())))
    print('exact centered nonzero chord quotient checks:',checks,'; max ratio to displayed main scales:',round(worst[0],6),'at',worst[1])
if __name__=='__main__':run()
