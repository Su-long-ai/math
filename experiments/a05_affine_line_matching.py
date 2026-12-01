#!/usr/bin/env python3
"""Exact regression for the affine-line fixed-level matching family."""

def rec(a,c,k,s):
    x=a*s+c*c*k
    y=a*s-c*c*k
    z=c*s+a*a*k
    w=c*s-a*a*k
    return x,y,z,w

def resultant(r):
    x,y,z,w=r
    return (x-y)*(x-z)*(w-y)*(w-z)

def check(a=2,c=3,k=1):
    t0=2*k**3*(c**6-a**6)
    seen=set()
    for s in range(20,40):
        r=rec(a,c,k,s)
        x,y,z,w=r
        assert len(set(r))==4
        assert x**3-y**3-z**3+w**3==t0
        R=resultant(r)
        rhs=4*a*a*c*c*k*k*(a-c)**2*(s*s-(a+c)**2*k*k)
        assert R==rhs
        assert R%(2*c*c*k)==0
        assert R%(2*a*a*k)==0
        for v in r:
            assert v not in seen
            seen.add(v)
    print("verified",len(seen)//4,"pairwise-disjoint records at level",t0)

if __name__=="__main__":
    check()
