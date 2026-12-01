#!/usr/bin/env python3
import sympy as sp, itertools, math, random
from collections import Counter
from functools import reduce
from fractions import Fraction
rng=random.Random(3851)
def primitive(v):return reduce(math.gcd,v)==1 and next((w for w in v if w),0)>0
def normal_checks():
    x=sp.Symbol('x');ff=[sp.Poly((x+i)**7,x,domain=sp.QQ)for i in range(3)]
    fdeg=Counter();critical=Counter();nt=0
    for a in itertools.product(range(-6,7),repeat=3):
        if not primitive(a):continue
        b=next(i for i,z in enumerate(a)if z)
        ls=[a[b]*ff[j]-a[j]*ff[b] for j in range(3) if j!=b]
        h=sp.gcd(*ls); deg=h.degree()
        assert deg<=2
        fdeg[deg]+=1
        if a==(1,1,1):assert deg==0
        if a[0]-2*a[1]+a[2]==0:
            critical[deg]+=1
            if deg:assert a==(1,0,-1) and h==sp.Poly(x+1,x,domain=sp.QQ)
        nt+=1
    print('exact symbolic primitive normals checked:',nt,'; degree distribution',dict(fdeg),'; critical-plane distribution',dict(critical))
    # Verify actual large example supports exceptional quadratic common factor
    # if present; numeric controls cross/divisor arithmetic only.
    for t in [2**16,3**16,10**16]:
        d=[(t+i)**7 for i in range(3)]
        assert max(math.gcd(d[i],d[j]) for i,j in itertools.combinations(range(3),2))<=128
        for v in itertools.product(range(-5,6),repeat=3):
            if v==(0,0,0):continue
            e=next(k for k in range(3) if sum(v[j]*j**k for j in range(3))!=0)
            d0=abs(sum(u*w for u,w in zip(d,v)))
            assert d0>=t**(7-e)//2
    print('exact small-direction leading-power checks:',3*(11**3-1))
def slope_checks():
    cases=0;bad=0;false=0
    # Real slope sequences have monotone speed m <= |alpha_{i+1}-alpha_i| <= m1.
    # Compare the exact union to the explicit integer-target covering cap.
    for _ in range(250):
        I=rng.randrange(7,90);J=rng.randrange(5,80); hmax=rng.randrange(1,J+1)
        m=10**rng.uniform(-4,-.6);epsilon=10**rng.uniform(-5,-1.2)
        aa=[rng.uniform(-4,3)]
        for k in range(I-1): aa.append(aa[-1]+m*rng.uniform(1,1.9))
        hits=set()
        for h in range(1,hmax+1):
            hg=[i for i,v in enumerate(aa)if abs(h*v-round(h*v))<=2*epsilon]
            hits.update(hg)
            lo=math.ceil(h*min(aa)-2*epsilon);hi=math.floor(h*max(aa)+2*epsilon)
            assert len(hg)<=max(0,hi-lo+1)*(1+int(4*epsilon/(h*m)))
        candidate=[round(.37+v*j)for v in aa for j in range(J)] # exact label fixture
        for i,s in enumerate(aa):
            js=[j for j in range(J)if abs(.37+s*j-round(.37+s*j))<=epsilon]
            if len(js)>1 and min(b-a for a,b in zip(js,js[1:]))<=hmax:
                assert i in hits;bad+=1
        cases+=1
    print('tangent union exact arithmetic grids:',cases,'; nonvacuous rich-row gap matches:',bad)
if __name__=='__main__':normal_checks();slope_checks()
