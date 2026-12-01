"""Exact modular/CRT witnesses and Fourier identity regression (not numerical asymptotics)."""
from itertools import product
from collections import Counter, defaultdict
import math
import random
import numpy as np


def run(p,k):
    f=lambda x:x**3+k*x
    N=np.zeros((p,p),dtype=np.int64)
    one=np.zeros_like(N)
    simple={}
    for x in range(p):one[x,f(x)%p]=1
    for x,y,z in product(range(p),repeat=3):
        s=(x+y+z)%p;v=(f(x)+f(y)+f(z))%p
        N[s,v]+=1
        if (3*(x*x-y*y))%p:simple[s,v]=(x,y,z)
        elif (3*(x*x-z*z))%p:simple[s,v]=(x,z,y)
    assert len(simple)==p*p
    X=np.indices(N.shape)[1]
    graph=(X==(np.arange(p)**3+k*np.arange(p))[:,None]%p)
    for s in range(p):assert N[s,f(s)%p]==3*p-3+(s==0)
    R=N-p-2*p*graph+2
    assert R.sum()==0
    F=np.fft.fft2(one)
    C=F**3-2*p*F;C[0,0]=0
    assert np.max(np.abs(np.fft.fft2(R)-C)) < 1e-8
    assert np.max(np.abs(C)) <= 12*p**1.5+1e-8

    # Two-variable Hensel step at every lift of every level (mod p²).
    for (s,v),(x,y,z) in simple.items():
        dx,dy=3*x*x+k,3*y*y+k
        inv=pow((dx-dy)%p,-1,p)
        for i,j in product(range(p),repeat=2):
            ss=s+i*p;vv=v+j*p
            b0=(ss-x-y-z)//p%p
            b1=(vv-f(x)-f(y)-f(z))//p%p
            u=(b1-dy*b0)*inv%p
            w=(b0-u)%p
            assert (x+p*u+y+p*w+z-ss)%(p*p)==0
            assert (f(x+p*u)+f(y+p*w)+f(z)-vv)%(p*p)==0

    # Exact L² compression with a genuine integer set and pair-specific integer mask.
    A=sorted(random.Random(p+k+11).sample(range(1,5*p),3*p))
    m=Counter(x%p for x in A)
    r=sum(t*t for t in m.values())
    for a,b in product((-1,1),repeat=2):
        cb=Counter()
        for x,y in product(A,repeat=2):
            w=((x+2*y)%3)-1
            cb[(a*x+b*y)%p,(a*f(x)+b*f(y))%p]+=w
        assert sum(z*z for z in cb.values())<=3*r*r

    return len(simple),p**4,round(float(np.max(np.abs(R))/math.sqrt(p)),6),round(float(np.max(np.abs(C))/(p**1.5)),6)


if __name__=='__main__':
    for p,k in ((11,0),(13,1),(19,-3),(23,2)):
        print(p,k,run(p,k))
