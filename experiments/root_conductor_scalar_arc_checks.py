#!/usr/bin/env python3
"""Deterministic finite audit of exact local identities, stationarity, CRT primitive
projections, and dyadic estimates. No asymptotic inference. Python 3 + NumPy."""
from collections import defaultdict
from functools import lru_cache
from math import gcd, prod
import json
import numpy as np

@lru_cache(None)
def fac(n):
    p, v = 2, []
    while p*p <= n:
        j=0
        while n%p==0:
            n//=p; j+=1
        if j: v.append((p,j))
        p+=1
    if n>1:v.append((n,1))
    return tuple(v)

def vcap(x,p,k):
    j=0
    while j<k and x%p==0:
        j+=1; x//=p
    return j

def prim(d):
    return [a for a in range(d) if gcd(a,d)==1]

def poly(c,x):
    a,b,l,t=c
    return ((a*x+b)*x+l)*x+t

def der(c,x):
    a,b,l,_=c
    return (3*a*x+2*b)*x+l

def ph(a,q):
    return np.exp((2j*np.pi/q)*(np.array(a)%q))

def assert_close(x,y):
    np.testing.assert_allclose(x,y,atol=1e-8,rtol=1e-8)

def check_partition(c,X,q,cube):
    """Check exact support partition and scalar phases for every root, numerator."""
    fs=fac(q); deg=3 if cube else 2; groups=defaultdict(list)
    X=[x for x in X if (x!=0 if cube else der(c,x)!=0)]
    for x in X:
        v=x if cube else der(c,x)
        h=prod(p**vcap(v,p,(e+deg-1)//deg) for p,e in fs)
        r=0 if cube else x%h
        groups[h,r].append(x)
    aa=np.array(prim(q))
    for (h,r),Y in groups.items():
        g=gcd(q,h**deg); d=q//g
        assert len(set(aa*(h**deg//g)%d))==len(prim(d))
        counts=np.bincount(aa*(h**deg//g)%d,minlength=d)
        assert max(counts)<=g
        R=(1,0,0,0) if cube else (c[0]*h,3*c[0]*r+c[1],der(c,r)//h,0)
        Y2=[x for x in X if x%h==r and gcd((x-r)//h if cube else der(R,(x-r)//h),d)==1]
        assert Y==Y2, (q,h,r,Y,Y2)
        for x in Y:
            z=(x-r)//h
            assert poly(c,x)==poly(c,r)+h**deg*poly(R,z)
        # Phase equality for every a, using integer modular arithmetic.
        if Y:
            lhs=np.array([poly(c,x) for x in Y],dtype=np.int64)
            rhs=np.array([poly(R,(x-r)//h) for x in Y],dtype=np.int64)
            assert np.all((aa[:,None]*lhs[None,:]-aa[:,None]*poly(c,r)
                           -(g*((aa*(h**deg//g))%d))[:,None]*rhs[None,:])%q==0)
    return sum(map(len,groups.values()))

def test_stationarity():
    count=0
    polys=[(1,0,0,0),(1,3,1,7),(6,-4,2,0),(3,2,-5,0),(2,9,5,-3),
           (0,4,3,1),(0,0,7,1),(0,0,0,1)]
    for p in [2,3,5,7,11]:
      for k in range(2,8):
        q=p**k
        if q>1600:break
        y=np.arange(q)
        for c in polys:
            f=np.array([poly(c,int(t)) for t in y])
            filt=np.array([der(c,int(t))%p!=0 for t in y])
            _,mult=np.unique(f[filt]%q,return_counts=True)
            assert max(mult,default=0)<=3
            for a in prim(q)[::max(1,len(prim(q))//8)]:
                kern=filt*ph(a*(f%q),q)
                assert np.max(np.abs(np.fft.fft(kern)[::p]))<1e-8
                count+=1
    return count

def test_crt():
    rng=np.random.default_rng(771993)
    mods=[1,6,12,18,25,30,36,60,72,90,105,120,180,210,225,270,315,420,630,720]
    cases=0
    for q in mods:
        x=np.arange(q)
        W=rng.integers(-3,4,size=q)+1j*rng.integers(-3,4,size=q)
        for c in [(1,0,1,0),(1,0,0,0),(6,2,2,3)]:
            ns=np.array([gcd(int(der(c,t)),q)==1 for t in x])
            f=np.array([poly(c,int(t))%q for t in x]); primq=prim(q)
            for a in primq[::max(1,len(primq)//7)]:
                ref=np.dot(W,ns*ph(a*f,q)); total=0j
                for l in range(1,q+1):
                    if q%l or gcd(l,q//l)>1 or any(e>1 for _,e in fac(l)):continue
                    s=q//l
                    J=np.bincount(x%s,weights=W.real,minlength=s)+1j*np.bincount(x%s,weights=W.imag,minlength=s)
                    for p,_ in fac(s):J=J-sum(np.roll(J,(s//p)*k) for k in range(p))/p
                    ys=np.arange(s); a_s=0 if s==1 else a*pow(l,-1,s)%s
                    U=np.dot(J,[gcd(der(c,int(t)),s)==1 and ph(a_s*(poly(c,int(t))%s),s) for t in ys])
                    C=1+0j
                    for p,_ in fac(l):
                        ap=a*pow(q//p,-1,p)%p
                        C*=sum(ph(ap*(poly(c,t)%p),p) for t in range(p) if der(c,t)%p!=0)/p
                    total+=U*C
                assert_close(ref,total);cases+=1
    return cases

def test_3():
    cases=0
    for d in range(3,301,3):
        c=gcd(d,9);s=d//c
        for r in (1,2):
            for t in range(-11,12):
                x=r+3*t; T=r*r*t+3*r*t*t+3*t**3
                assert x**3==r**3+9*T
                assert (gcd(x,d)==1)==(gcd((r+3*t)**2,s)==1)
                for a in prim(d)[::max(1,len(prim(d))//6)]:
                    assert (a*x**3-a*r**3-c*((a*(9//c))%s)*T)%d==0;cases+=1
    return cases

def v8_exact(c,A,Q):
    # Real integer signed coefficients. Width and moments are exact integers.
    # Full sum over a(q) via cyclic fourfold convolution; subtract all lower
    # primitive conductors. This gives no numerical cancellation errors.
    moments={}; cumulative=0
    for q in range(1,Q+1):
        w=[0]*q
        for x,u in A:w[poly(c,x)%q]+=u
        def sq(t):
            nz=[(a,b) for a,b in enumerate(t) if b]
            h=[0]*q
            for a,b in nz:
                for j,k in nz:h[(a+j)%q]+=b*k
            return h
        v=sq(sq(w))
        all_a=q*sum(b*b for b in v)
        moments[q]=all_a-sum(k for dd,k in moments.items() if q%dd==0)
        assert moments[q]>=0
        if q<=13:
            vals=np.array([poly(c,x)%q for x,_ in A]); w0=np.array([u for _,u in A])
            direct=sum(abs(np.dot(w0,ph(a*vals,q)))**8 for a in prim(q))
            assert_close(direct,moments[q])
        cumulative+=moments[q]
    return cumulative,moments

def main():
    report={}
    X=list(range(-37,114))
    report['exact_root_cell_memberships']=sum(check_partition(c,X,q,cube)
        for c,cube in [((1,0,0,0),True),((1,0,1,0),False),((1,0,-3,7),False),
                       ((6,-4,2,1),False),((2,-8,7,3),False),((1,0,-15,0),False)]
        for q in list(range(1,140))+[192,216,225,243,256,270,360,512,625,729,1000])
    report['prime_power_stationarity_checks']=test_stationarity()
    report['crt_projection_numerical_checks']=test_crt()
    report['three_adic_reduction_exact_phase_checks']=test_3()
    rng=np.random.default_rng(20261201); cases=[]
    for c,cube in [((1,0,0,0),True),((1,0,-3,0),False),((2,4,-1,-2),False)]:
      for tag,S in [('interval',list(range(1,25))),('step',list(range(5,101,5))),
                    ('random',sorted(rng.choice(np.arange(1,97),size=18,replace=False).tolist())),
                    ('cluster',[x for x in range(1,97) if x%9 in [1,0,8]])]:
        for signed in (False,True):
            A=[(x,(1 if not signed or (x*x+x//3)%5<2 else -1)) for x in S]
            Q=80; M=max(S);n=len(S)
            v,_=v8_exact(c,A,Q)
            den=(M**3*n**5 if cube else M**2*n**6)+Q**2*n**7
            cases.append((v/den, str((c,tag,signed)),v,den))
    report['exact_aggregate_moments']=len(cases)
    report['largest_illustrative_ratio_V_over_unmultiplied_rhs']=max(cases)
    for h,n in [(2,27),(3,18),(4,12),(5,9)]:
        _,mom=v8_exact((1,0,0,0),[(h*x,1) for x in range(1,n+1)],h**3)
        assert sum(v for d,v in mom.items() if h**3%d==0)==h**3*n**8
    report['sharp_valuation_lower_bound_examples']=4
    print(json.dumps(report,indent=2));print("PASS; diagnostics do not prove the theorem.")
if __name__=='__main__':main()
