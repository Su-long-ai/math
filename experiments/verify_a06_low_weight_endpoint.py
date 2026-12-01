"""Exact A06 certificate for the low-weight auxiliaries exposed by
the genus-one/genus-two reductions in the short-physical-primary endpoint.

No floating-point decision is used.  We replace the whole high-u residual by
uniform worst constants:
    1/2 <= b < 33/40,
    Delta_3 <= 1/6,
    Delta_4 <= 0.
The good-bin clock is bounded below by
    min(47/240 + rho, 5/24 + 5 rho/4).
"""
from fractions import Fraction as F
from functools import lru_cache
from math import comb

M=F(2,3)
FIRST=F(39,200)   # 0.195 < 47/240
S0LOSS=F(1,10000)

@lru_cache(None)
def V(w):
    z=[(a,j,comb(j+2,2))
       for a in range(3)
       for j in range((w-a)//3+1)]
    return (
        sum(c*2*M*a for a,j,c in z),
        sum(c*(a+j) for a,j,c in z),
        sum(c for a,j,c in z),
    )

@lru_cache(None)
def vol(w,s):
    aa,j,r=V(w)
    return aa-s*j

@lru_cache(None)
def flat(d,s):
    return min(
        ((vol(w,s)-vol(w-d,s))/V(w-d)[2],w)
        for w in range(d,241)
    )

def cap(rho):
    # b/6 generic curve charge + scaled-plane alternative,
    # minimized uniformly over 1/2 <= b <= 33/40.
    return min(F(47,240)+rho,
               F(5,24)+F(5,4)*rho)

def run(d,Delta):
    assert cap(F(0))-FIRST == F(1,1200)
    s=FIRST
    path=[]
    for _ in range(30):
        terminal,w0=min(
            ((vol(w,s),w) for w in range(1,d)),
            default=(F(1),0),
        )
        if terminal<0:
            path.append((s,"F",w0,terminal))
            return path
        h,w=flat(d,s)
        rho=max(F(0),min(s,(-h-Delta)/d))
        if rho>1+S0LOSS:
            path.append((s,"I",w,rho))
            return path
        target=cap(rho)
        nxt=min(F(5,4),F(int(10000*target)-3,10000))
        assert target-nxt>0
        assert nxt>s,(d,s,rho,target,nxt)
        path.append((s,"Q",w,rho,target-nxt))
        s=nxt
    raise AssertionError(("no terminal",d))

# The only genuinely new worst profiles after the structural reductions:
# weight 3: coefficient hyperplane, Delta <= 1/6;
# weight 4: all subprofiles of (1,1,0), Delta <= 0.
p3=run(3,F(1,6))
p4=run(4,F(0))

assert p3[-1][1]=="I"
assert p4[-1][1]=="F"
assert len(p3)==8
assert len(p4)==4

for d,path in ((3,p3),(4,p4)):
    print("weight",d)
    for row in path:
        print(" ",*map(str,row))
print("PASS: A06 exposed weight-3/4 auxiliaries terminate uniformly in the high-u short-primary residual")
