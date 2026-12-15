#!/usr/bin/env python3
"""Exact physical complementary-edge and prime-square Fourier fixtures."""
from collections import defaultdict
from itertools import combinations, product
from math import gcd, isqrt, log, prod

EDGES=tuple(combinations(range(4),2))
S=(1,1,-1,-1)


def edge(i,j):
    return tuple(sorted((i,j)))


def smooth(n,Y):
    for p in range(2,isqrt(n)+1):
        if n%p==0:
            if p>Y:
                return False
            while n%p==0:
                n//=p
    return n<=Y


def check_word(x):
    g=gcd(*x)
    a=tuple(v//g for v in x)
    d={ij:gcd(a[ij[0]],a[ij[1]]) for ij in EDGES}
    assert all(gcd(d[e],d[f])==1 for e,f in combinations(EDGES,2))
    Q=[prod(v for ij,v in d.items() if i in ij) for i in range(4)]
    assert all(a[i]%Q[i]==0 for i in range(4))
    i,j,k,l=sorted(range(4),key=lambda u:-Q[u])
    m,n1,n2=d[edge(k,l)],d[edge(i,l)],d[edge(j,l)]
    assert gcd(a[j],m)==gcd(a[k],n1*n2)==1
    assert (S[i]*a[i]+S[j]*a[j])%m==0
    assert (S[j]*a[j]+S[k]*a[k])%n1==0
    assert (S[i]*a[i]+S[k]*a[k])%n2==0
    assert -S[l]*sum(S[t]*a[t] for t in (i,j,k))==a[l]
    return len(set(x))==4,prod(d.values())


def boxes():
    checks=saturated=pair_budget=0
    for h in range(1,6):
        for ee in product(range(h+1),repeat=6):
            e=dict(zip(EDGES,ee))
            q=[sum(v for ij,v in e.items() if i in ij) for i in range(4)]
            if max(q)>h:
                continue
            i,j,k,l=sorted(range(4),key=lambda u:-q[u])
            mu=sum(ee)
            lhs=mu+h-q[i]+max(0,h-q[j]-e[edge(k,l)])+max(0,h-q[k]-e[edge(i,l)]-e[edge(j,l)])
            rhs=3*h-mu+max(0,mu-h-e[edge(i,k)]-e[edge(i,l)])+max(0,mu-h-e[edge(i,j)])
            assert lhs==rhs
            assert lhs==(3*h-mu) if mu<h else lhs<=2*h
            checks+=1
            saturated+=mu>=h
            if 100*mu<=76*h:
                best=min(2*min(q[k],q[l])+max(q[k],q[l])-2*e[k,l] for k,l in EDGES)
                assert 6*best<=7*mu and 100*best<90*h
                pair_budget+=1
    return checks,saturated,pair_budget


def cyc(counts,p):
    d=len(counts)//p
    return tuple(counts[r]-counts[r%d+(p-1)*d] for r in range((p-1)*d))


def masks(p):
    squares={m*m%p for m in range(1,p)}
    opts=[(k,l) for k,l in product(range(1,p),repeat=2) if -k*l%p not in squares]
    assert len(opts)==(p-1)**2//2
    checks=0
    for P in (1,2,3):
        for h in (0,1,2,p,2*p):
            q=p*p
            if h%p:
                hist=[0]*q
                for u in range(p):
                    hist[h*((opts[0][0]+p*u)*pow(P,-1,q)+opts[0][1]*P)%q]+=1
                assert not any(cyc(hist,p))
            else:
                hist=[0]*p
                for k,l in opts:
                    hist[(h//p)*(k*pow(P,-1,p)+l*P)%p]+=1
                expect=len(opts) if h%q==0 else -(p-1)//2
                assert cyc(hist,p)==(expect,)+(0,)*(p-2)
            checks+=1
    return checks


def common(p):
    q=p*p
    fixtures=((1,1,1,1),(1,2,3,4),(1,2,-1,-2),(1,1,-1,-1),(2,3,5,7))
    checks=0
    for z in fixtures:
        if any(v%p==0 for v in z):
            continue
        for k,l in ((1,1),(1,2),(2,1)):
            H,P=sum(z),prod(z)%q
            A=k*pow(P,-1,q)+l*P
            B=-k*pow(P,-1,q)+l*P
            hist=[0]*q
            for raw in product(range(p),repeat=3):
                u=(*raw,-sum(raw))
                v=tuple(x+p*y for x,y in zip(z,u))
                PP=prod(v)%q
                hist[sum(v)*(k*pow(PP,-1,q)+l*PP)%q]+=1
            expected=[0]*q
            if H*B%p==0 or len({x%p for x in z})==1:
                expected[H*A%q]=p**3
            assert cyc(hist,p)==cyc(expected,p)
            checks+=1
    return checks


def main():
    actual=distinct=shared=0
    for X in (700,1600,5200):
        Y=log(X)**1.5
        A=[n for n in range(2,X+1,2) if n>X/2 and smooth(n,Y)]
        buckets=defaultdict(list)
        for a,b in product(A,repeat=2):
            buckets[a+b].append((a,b))
        for bucket in buckets.values():
            for L,R in product(bucket,repeat=2):
                proper,tag=check_word(L+R)
                actual+=1
                distinct+=proper
                shared+=proper and tag>1
    assert distinct and shared
    W=(686,700,392,416)
    assert all(v%2==0 and 350<v<=700 and smooth(v,log(700)**1.5) and v%17 for v in W)
    assert W[0]+W[1]-W[2]-W[3]==2*17**2
    low=(4374,4802,3610,5566)
    assert all(v%2==0 and 2783<v<=5566 and smooth(v,log(5566)**1.5) for v in low)
    assert check_word(low)==(True,1)
    charts,sat,pair_budget=boxes()
    banks=sum(masks(p) for p in (7,11,19))
    projections=sum(common(p) for p in (7,11))
    print(f"true smooth complementary edges: {actual} words, {distinct} four-distinct, {shared} with sharing; {charts} exponent boxes ({sat} saturated), {pair_budget} averaged pair budget tests")
    print(f"signed primitive averages: {banks} exact cyclotomic ledgers, {projections} common-block inverse masks, one true p^2 alias")


if __name__=="__main__":
    main()
