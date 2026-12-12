"""Finite exact old-ledger square sieve identities, not an asymptotic proof."""
from collections import Counter,defaultdict
from itertools import combinations,product
from math import isqrt

def chi(x,p):
    v=pow(x%p,(p-1)//2,p)
    return -1 if v==p-1 else v

def sq(x):
    return x>=0 and isqrt(x)**2==x

def D(v,t,s):
    return (v-t)*(v-s)

def odd(t,s):
    return () if t==s else tuple(sorted((t,s)))

def run():
    A=range(3,15)
    f=lambda x:x**3-2*x
    mark_p=17
    owners=defaultdict(list)
    for X in product(A,repeat=4):
        a,b,c,d=(f(x) for x in X)
        t,s=a+b,c+d
        target_t=a+c
        owners[t+s,t%mark_p].append((t,s,target_t))
    W=sum(len(B)**2 for B in owners.values())
    true_Z=0
    accepted=0
    for B in owners.values():
        O=Counter(odd(t,s) for t,s,_ in B)
        true_Z+=sum(v*v for v in O.values())
        accepted+=sum(sq(D(y,t,s)) for (t,s,_),(_,_,y) in product(B,repeat=2))
    outs=[]
    for q,r in combinations([5,7,11],2):
        m=q*r
        A2=B2=rhs=lhs=checks=0
        for B in owners.values():
            cols=Counter(u%m for _,_,u in B)
            A2+=sum(v*v for v in cols.values())
            src=Counter((t,s) for t,s,u in B)
            rowvals=[
                sum(mult*chi(D(v,t,s),q)*chi(D(v,t,s),r)
                    for (t,s),mult in src.items())
                for v in range(m)
            ]
            lhs+=sum(rowvals[k]*v for k,v in cols.items())
            B2+=sum(u*u for u in rowvals)
            if len(B)>1:
                for ((t,s),a),((tt,ss),bb) in product(src.items(),repeat=2):
                    Cq=sum(chi(D(x,t,s)*D(x,tt,ss),q) for x in range(q))
                    Cr=sum(chi(D(x,t,s)*D(x,tt,ss),r) for x in range(r))
                    rhs+=a*bb*Cq*Cr
                    checks+=1
            else:
                t,s,_=B[0]
                rhs+=sum(chi(D(x,t,s)**2,q) for x in range(q))*sum(
                    chi(D(x,t,s)**2,r) for x in range(r))
        assert lhs*lhs<=A2*B2 and rhs==B2
        outs.append((q,r,lhs,A2,B2,checks))
    assert 0<true_Z<=W and 0<accepted<=W
    return len(owners),W,true_Z,accepted,outs

if __name__=="__main__":
    print("same old true p cells, source square classes and CRT Gram:",run())
