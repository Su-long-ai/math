"""Exact checks for pooled maxima and alias inventories. No asymptotic claims."""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd

one_third=F(1,3)
for beta,gamma in [(F(".7498"),F(".334")),(F(".748"),F(".270"))]:
    for b in [F(0),one_third]:
        endpoint=1/(1+F(3,2)*(beta-gamma-b))
        assert endpoint > F(1,2)
        for nu in [F(1,2),endpoint-F(1,100000)]:
            margin=(1-nu)/6-(beta-gamma-b)*nu/4
            t=min((1-nu)/4,margin/2)
            assert t>0 and (1-t)/2 <= nu
            assert max(-t/3,-(1-nu)/6+t/3,-margin+(F(1,12)+beta/4)*t)<0
        s0=(1+gamma+b)/(beta+one_third)
        s=min(F(3,2),s0)
        assert s-1<=s/3
        assert s*(1+beta)/2-(1+gamma+b)/2<=s/3
        if b==one_third and gamma==F(".334"):
            assert s0>F(3,2) and s0-1>s0/3 and 1-s/3==F(1,2)
        print("gamma, bank, AP endpoint, moment length, rare exponent:",
              *(round(float(x),9) for x in (gamma,b,endpoint,s,1-s/3)))


def factors(n):
    p=2
    while p*p<=n:
        while n%p==0:
            yield p
            n//=p
        p+=1
    if n>1:
        yield n


def prefix(n,L):
    l=1
    for p in factors(n):
        if l>=L: break
        l*=p
    assert n%l==0 and L<=l<=Y*L
    return l


Y=19
T,Q,Z=4096,64,8
L=T//(Q*Z)
stock=[n for n in range(1,2*T+1) if max(factors(n),default=1)<=Y]
bank=[n for n in stock if Q<=n<2*Q]
short=[n for n in stock if n<=2*Q*Z]
marks={n for n in stock if L<=n<=Y*L}
actual=0
pooled=Counter()
M=Counter()
grows=Counter()
for d in bank:
    addresses=defaultdict(list)
    for n in stock:
        if T<=n<=2*T and gcd(n,d)==1:
            addresses[n%d].append(n)
    a=max(addresses,key=lambda k:len(addresses[k]))
    marked=defaultdict(list)
    for n in addresses[a]:
        l=prefix(n,L)
        marked[l].append(n//l)
    M[d]=len(addresses[a])
    for l,vs in marked.items():
        for v,w in product(vs,repeat=2):
            if v==w: continue
            actual+=1
            assert (v-w)%d==0 and 0<abs(v-w)//d<=Z
            assert l%d==a*pow(v,-1,d)%d
            pooled[d,v,w]+=1
    residues=defaultdict(list)
    for v in short:
        if gcd(v,d)==1: residues[v%d].append(v)
    for vs in residues.values():
        for v,w in product(vs,repeat=2):
            if v==w or abs(v-w)>Z*d: continue
            k=(v-w)//d
            g=gcd(v,w)
            assert gcd(g,d)==1 and k%g==0
            assert (v//g-w//g)==d*(k//g) and gcd(v//g,w//g)==1
            grows[g,d,k//g]+=1
assert actual and max(pooled.values())<=1+Y*L//Q
assert sum(v*v for v in M.values())<=len(marks)*(sum(M.values())+actual)
assert actual<=(1+Y*L//Q)*sum(grows.values())
assert any(g>1 for g,d,k in grows)
for g in range(1,Z+1):
    assert sum(1 for h,d,k in grows if h==g)<=2*len(bank)*(Z//g)
print("moduli / maximizing roots / same marks / all aliases / gcd rows:",
      len(bank),sum(M.values()),actual,sum(grows.values()),len(grows))
print("All checks passed.")
