"""Exact small checks for the local inverse and physical (without replacement) selector."""
from collections import defaultdict,Counter
from itertools import product,combinations
from math import comb,gcd
from fractions import Fraction
def val(z,p):
    if not z:return 9999
    out=0
    while z%p==0:out+=1;z//=p
    return out
ct=0
for a,b,c,d in [(2,0,1,0),(3,-6,3,5),(1,0,0,0),(-2,9,-16,12),(6,3,9,1),(0,6,-12,5)]:
    f=lambda x:((a*x+b)*x+c)*x+d
    fp=lambda x:(3*a*x+2*b)*x+c
    for p in [2,3,5,7,11]:
        for e in range(1,5):
            if p**e>2600:continue
            for t in range(e+1):
                A=defaultdict(set)
                for x in range(p**e):
                    if val(fp(x),p)<=t:A[f(x)%p**e].add(x%(p**max(0,e-t)))
                assert max(map(len,A.values()),default=0)<=(3 if a else 2)
                ct+=sum(map(len,A.values()))
    for D in [4,6,10,12,18,30]:
        primes=[p for p in [2,3,5] if D%p==0]
        m=91; rows=defaultdict(list)
        for x in range(1,m+1):
            if fp(x):rows[tuple(val(fp(x),p) for p in primes)].append(x)
        for ts,X in rows.items():
            G=1
            for p,t in zip(primes,ts):G*=p**t
            Q=1
            while Q<2*m*G:Q*=D
            buckets=Counter(f(x)%Q for x in X)
            assert max(buckets.values())<=(3 if a else 2)**len(primes)
            ct+=len(X)
print('PASS local inverse/profile witnesses',ct)
def moments(U,n,P):
    def data(A):
        reduced=Counter()
        full=Counter()
        for x,y,z,w in product(A,repeat=4):
            t=P(x)+P(y)-P(z)-P(w)
            full[t]+=1
            if {x,y}.isdisjoint({z,w}):reduced[t]+=1
        binary=Counter(P(x)-P(y) for x,y in product(A,repeat=2))
        for t,c in full.items():assert c<=reduced[t]+4*len(A)*binary[t]
        return reduced,full
    root=defaultdict(list)
    for x,y,z,w in product(U,repeat=4):
        if {x,y}.isdisjoint({z,w}):root[P(x)+P(y)-P(z)-P(w)].append(frozenset((x,y,z,w)))
    S=Counter()
    # Count the exact second moments of EVERY level of an enumerated hypergeometric mask.
    for A in combinations(U,n):
        R,F=data(A);S.update({t:v*v for t,v in R.items()})
    for t,E in root.items():
        fit=0
        for a in E:
            for b in E:
                v=len(a|b)
                if v<=n:fit+=comb(len(U)-v,n-v)
        assert fit==S[t]
    return len(root),sum(map(len,root.values()))
for P in [lambda x:x**3,lambda x:-3*x**3+2*x**2+5*x-1]:
    for U,n in [(range(3,12),3),([3,5,6,9,13,15,17,21,27,31],3)]:
        print('PASS selector exact all-t second/pair-cancellation moments',moments(U,n,P))
