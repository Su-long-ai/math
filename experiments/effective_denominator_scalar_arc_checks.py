#!/usr/bin/env python3
"""Exact integer audit of the effective height, critical valuations and inclusion."""
from math import gcd, prod, isqrt
from root_conductor_scalar_arc_checks import fac, v8_exact
import json
def b2(e,k):return 0 if not e else max(e+1,2*((k-1)*e//k))
def Dsq(q,k):return prod(p**b2(e,k) for p,e in fac(q))
def run():
    cnt=0;qincl=0
    out={}
    for k in [2,3]:
        for e in range(1,225):
            valid=[min(e,k*i)-i for i in range((e+k-1)//k+1)]
            assert max(valid)==((k-1)*e)//k
            assert 2*max(valid)<=b2(e,k)
            assert b2(e,k)>=e+1 and 0<=b2(e,k)-b2(e-1,k)<=2
            cnt+=len(valid)
        for q in range(1,4501):
            assert q<=Dsq(q,k)<=q*q
            for p,e in fac(q):
                assert Dsq(q//p,k)<=Dsq(q,k)
            if k==2:
                assert Dsq(q,k)==q*prod(p for p,e in fac(q))
            for j in [1,2,3,7]:
                assert Dsq(j*q,k)<=j*j*Dsq(q,k)
            qincl+=1
        for h in range(1,450):
            assert Dsq(h*h,k)<=h**3 and Dsq(h**3,k)<=h**4
            if k==3:assert Dsq(h**3,k)==h**4
        # Any q with D(q)<=X has q<=X^2, so this enumeration is exhaustive.
        for X in [32,64,128]:
            ds=[q for q in range(1,X*X+1) if Dsq(q,k)<=X*X]
            assert all(q in ds for q in range(1,X+1))
            sums={}
            # Enumerate all admissible h and sum the actual exponents g/h.
            for q in ds:
                hh=[1]
                for p,e in fac(q):
                    hh=[v*p**j for v in hh for j in range((e+k-1)//k+1)]
                for h in hh:
                    g=gcd(q,h**k)
                    assert g%h==0 and (g//h)**2<=Dsq(q,k)
                    sums[h]=sums.get(h,0)+g//h
            top=max(sums,key=sums.get)
            out[f'k{k}_X{X}']={"count":len(ds),"max_q":max(ds),
                "sum_q":sum(ds),"max_fixed_h_sum_g_over_h":sums[top],"h":top}
    vals={}
    for c,k in [((1,0,0,0),3),((1,0,-3,7),2)]:
        for X in [6,10,16]:
            S=[(x,1) for x in list(range(5,51,5))+[1,2]]
            ds=[q for q in range(1,X*X+1) if Dsq(q,k)<=X*X]
            _,vs=v8_exact(c,S,max(ds))
            vals[f'k{k}_X{X}']=sum(vs[q] for q in ds)
    print(json.dumps({"valuation_cells":cnt,"divisibility_and_affine_height_checks":qincl,
        "exhaustive_modulus_families":out,"exact_eighth_samples":vals},indent=2))
    print('PASS; finite diagnostic, not an asymptotic proof.')
if __name__=='__main__':run()
