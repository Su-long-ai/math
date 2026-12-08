#!/usr/bin/env python3
"""Exercise actual two-view overlap and one-view Cauchy-source reconstruction."""
from collections import Counter, defaultdict
from itertools import product, combinations
from math import gcd, lcm

A=tuple(range(1,28))
f={a:a**3 for a in A}
n=len(A)
etriple=Counter(f[x]-f[y]+f[z] for x,y,z in product(A,repeat=3))
E6=sum(v*v for v in etriple.values())
roster=defaultdict(list)
th=Counter()
for x,y,X,Y in product(A,repeat=4):
    C=f[x]-f[y]-f[X]+f[Y]
    if C!=0 and len({x,y,X,Y})==4:
        roster[C].append((x,y,X,Y))
        th[C,x]+=1
assert sum(v*v for v in th.values())<=n*E6

P0,P1,K=5,29,7
primes=[5,7,11,13,17,19,23,29]
groups=defaultdict(list)
menu=defaultdict(set)
overlap=0
alphas=Counter()
reverse=0
for C,rr in roster.items():
    if len(rr)<10: continue
    for E in rr:
        x,y,X,Y=E
        g=f[x]-f[y]
        for F in rr:
            if len(set(E+F))!=8: continue
            h,z,H,Z=F
            gF=f[h]-f[z]
            t=g-gF
            if t==0 or not any(t%p==0 for p in primes): continue
            p=next(p for p in primes if t%p==0)
            d=abs(t)//p
            possible=[d//i for i in range(1,K+1) if d%i==0]
            Ds=min(possible)
            if Ds not in menu[E,h] and len(menu[E,h])>=3: continue
            menu[E,h].add(Ds)
            groups[E,h,Ds].append((F,p,d))
            for D1,D2 in product(possible,repeat=2):
                r1,r2=d//D1,d//D2
                assert lcm(r1,r2)==d//gcd(D1,D2)
                g1,g2=gcd(D1,3*h*h),gcd(D2,3*z*z)
                assert g1*g2<=lcm(D1,D2)*gcd(3*h*h,3*z*z)
                overlap+=1
W=sum(map(len,groups.values()))
assert W**2<=len(groups)*sum(len(r)**2 for r in groups.values())
for (E,h,D),lst in groups.items():
    for (F,p,d),(FF,pp,dd) in combinations(lst,2):
        if F[1]==FF[1]: continue
        x,y,X,Y=E
        z,zp=F[1],FF[1]
        assert F[0]==FF[0]==h
        assert f[z]!=f[zp] and (f[z]-f[zp])%D==0
        assert f[F[0]]-f[F[1]]-f[F[2]]+f[F[3]]==f[FF[0]]-f[FF[1]]-f[FF[2]]+f[FF[3]]
        gF=f[h]-f[z]
        assert (f[x]-gF-f[y])%D==0
        assert (f[y]-(f[x]-gF))%D==0
        tt=abs(f[x]-f[y]-gF)
        assert P0*D<=tt<=P1*K*D
        assert tt==p*d
        alphas[F,FF,D]+=1
        reverse+=1
assert reverse>=10 and overlap>=100
print("true_edges",W,"overlap_cases",overlap,"groups",len(groups),"reversed_sources",reverse,
      "fixed_receiver_keys",len(alphas),"max_fixture_source_load",max(alphas.values()),
      "nE6",n*E6,"private_shared_head_pairs",sum(v*v for v in th.values()))
