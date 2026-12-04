#!/usr/bin/env python3
"""Exact native/ordinary receiver ledger; no empirical claim about asymptotics."""
from collections import defaultdict
from itertools import permutations, product
from math import gcd

def native_line():
    count=0
    for p in (7,11,13,17,19):
        for A,B in product(range(-3,4),repeat=2):
            if gcd(A,B)!=1:
                continue
            bins=defaultdict(list)
            for j,k in product(range(1,p),repeat=2):
                bins[(A*j+B*k)%p,j*k%p].append((j,k))
            assert max(map(len,bins.values()))<=2
            count+=len(bins)
    return count

def crt_regression():
    checks=0
    for p,D,d in product((11,13),(7,11,22,42,143),(2,5,7,11,13)):
        if d%p==0:
            continue
        g0=gcd(d,D)
        m=D//g0
        for A,B in ((1,-1),(1,0),(0,1),(2,5),(11,4)):
            amax=max(abs(A),abs(B))
            for C in (0,1,2,3,5,8,11,-5):
                observed=defaultdict(list)
                bound=19
                for J,K in product(range(-bound,bound+1),repeat=2):
                    raw=(A*d*J+B*d*K-C)%D==0
                    scaled=(C%g0==0 and (m==1 or
                       (A*J+B*K-(C//g0)*pow(d//g0,-1,m))%m==0))
                    assert raw==scaled
                    P=d*d*J*K%p
                    if raw and P:
                        observed[P].append((J,K))
                    checks+=1
                for vals in observed.values():
                    # Exact line numerators span no more than 4 bound amax;
                    # for each of at most two native lift pairs the step is
                    # p*(B,-A) in a box of diameter 2 bound.
                    assert len(vals)<=2*(1+4*bound*amax//m)*(1+2*bound//(p*amax))
    return checks

def off_prime():
    p,q=17,19
    M=p*q
    vals=[]
    for j in range(1,M+1):
        if j%p==0:
            continue
        k0=pow(j,-1,p)
        k=(k0+p*((j-k0)*pow(p,-1,q)%q))%M
        if k==0:
            k=M
        assert 1<=k<=M and (j-k)%q==0 and j*k%p==1
        vals.append((j,k))
    assert len(vals)==q*(p-1)
    return len(vals)

def actual():
    p,t=53,1855
    A=list(range(1,27))
    f=lambda x:x**3
    bank={x%p:x for x in A}
    C=defaultdict(list)
    for x,y in permutations(A,2):
        C[f(x)-f(y)].append((x,y))
    actual=[]
    for g,ab in C.items():
        for a,b in product(ab,C.get(g-t,[])):
            if len(set(a+b))!=4:
                continue
            j,k=(a[0]-a[1])%p,(b[0]-b[1])%p
            if not j or not k or j*j%p==k*k%p:
                continue
            d=gcd(a[0]-a[1],b[0]-b[1])
            assert t%d==0 and d%p!=0
            actual.append((a,b,j,k,g%p))
    assert len(actual)==52
    gaps={(j,k) for a,b,j,k,g in actual}
    for j,k in gaps:
        decoded=set()
        for x in A:
            y=bank.get((x-j)%p)
            if y is None:
                continue
            G=(f(x)-f(y))%p
            # Verify complete quadratic lookup before literal injection.
            options=[z for z in range(p) if (f(z)-f(z-k))%p==G]
            assert len(options)<=2
            for z0 in options:
                z,w=bank.get(z0),bank.get((z0-k)%p)
                if z is not None and w is not None and len({x,y,z,w})==4 \
                   and f(x)-f(y)-f(z)+f(w)==t:
                    decoded.add(((x,y),(z,w)))
        assert decoded=={(a,b) for a,b,r,s,_ in actual if (j,k)==(r,s)}
        assert len(decoded)<=2*len(A)
    hchecks=0
    for a,b,j,k,g in actual:
        for c,d,r,s,h in actual:
            if j==r or k==s:
                continue
            J,P=(r-s)%p,r*s%p
            H=(g-h)*(j*k-P)*pow(((j-r)*(k-s))%p,-1,p)%p
            roots=[x for x in range(1,p) if (x*(x-J))%p==P]
            assert r in roots and len(roots)<=2
            if j*k%p==P:
                assert H==0
            else:
                assert (g-H*(j-r)*(k-s)*pow((j*k-P)%p,-1,p))%p==h
            hchecks+=1
    return len(gaps),hchecks

if __name__=="__main__":
    actual_checks=actual()
    print("ordinary/native receiver regression PASS:",native_line(),
          "finite line-label fibres;",crt_regression(),"CRT checks;",
          off_prime(),"off-prime gap candidates;",actual_checks[0],
          "genuine native gap rosters;",actual_checks[1],"actual voltage comparisons")
